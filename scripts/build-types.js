/*
 * Writes the TypeScript types into dist, so people using TypeScript get checking and autocomplete.
 * They're made from the JSDoc comments, which stay the only place that props are described:
 *   - Each `@param {type} [props.name] Description` becomes a prop. The [] make it optional.
 *   - "native `<div>` attributes" in the description adds every attribute that element accepts.
 *   - `@returns {type}` is what a hook returns. Without one, it returns nothing.
 *   - "Needed if there's no `title`", at the end of accessibleLabel's description, makes TypeScript
 *     ask for one or the other.
 * Stops the build if a comment is missing something, or the finished types have errors or fail the
 * test in types-test.tsx.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import ts from 'typescript';

const root = resolve(import.meta.dirname, '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

/* The ref goes to the box around the image, which is a <figure> when there's a caption */
const REF_ELEMENTS = { ImageBox: 'HTMLElement' };

const parse = (file) =>
  ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX);

const getText = (comment) => (ts.getTextOfJSDocComment(comment) ?? '').trim();

const toComment = (text, indent = '') =>
  text ? `${indent}/** ${text.replace(/\s*\n\s*/g, ' ')} */\n` : '';

/* Finds everything an index.js exports, as { name, file }, following `export *` */
const getExports = (file) =>
  parse(file).statements.filter(ts.isExportDeclaration).flatMap((statement) => {
    const path = resolve(dirname(file), statement.moduleSpecifier.text);
    if (!statement.exportClause) return getExports(join(path, 'index.js'));
    return statement.exportClause.elements.map(({ name }) => ({ name: name.text, path }));
  });

/* Reads the comment above `const <name> = …` */
const readDocs = ({ name, path }) => {
  const file = ts.sys.fileExists(`${path}.jsx`) ? `${path}.jsx` : `${path}.js`;
  const statement = parse(file).statements.find(
    (node) => ts.isVariableStatement(node) && node.declarationList.declarations[0].name.text === name,
  );
  const docs = statement?.jsDoc?.at(-1);
  if (!docs) throw new Error(`${file} needs a JSDoc comment above ${name}`);

  const params = (docs.tags ?? []).filter(ts.isJSDocParameterTag).map((tag) => ({
    name: tag.name.getText(),
    isOptional: tag.isBracketed,
    // `@param {object} props` holds the params named props.something
    children: tag.typeExpression?.type.jsDocPropertyTags?.map((child) => ({
      name: child.name.right.text,
      isOptional: child.isBracketed,
      type: child.typeExpression.type.getText(),
      description: getText(child.comment),
    })),
    type: tag.typeExpression?.type.getText(),
    description: getText(tag.comment),
  }));
  const returns = docs.tags?.find(ts.isJSDocReturnTag)?.typeExpression?.type.getText();
  return { file, description: getText(docs.comment), params, returns };
};

/* The () around a function stop the `undefined` joining its return type */
const toOptional = (type) => `${type.includes('=>') ? `(${type})` : type} | undefined`;

const toMembers = (props) =>
  props
    .map(({ name, isOptional, type, description }) =>
      `${toComment(description, '  ')}  ${name}${isOptional ? '?' : ''}: ${isOptional ? toOptional(type) : type};\n`)
    .join('');

const getElementType = (tag) => (tag === 'svg' ? 'SVGSVGElement' : `HTMLElementTagNameMap['${tag}']`);

/* Native attributes can name a component too. The title can't be something that shows nothing. */
const NEEDS_NAME = `/** Needs a \`title\`, or an \`accessibleLabel\` if there's no visible text */
type NeedsName =
  | { title: Exclude<import('react').ReactNode, null | undefined | boolean> }
  | { accessibleLabel: string }
  | { 'aria-label': string }
  | { 'aria-labelledby': string };
`;

const writeComponent = ({ name, path }) => {
  const { file, description, params } = readDocs({ name, path });
  const props = params.find((param) => param.name === 'props')?.children;
  const tag = description.match(/native `<(\w+)>`\s+attributes/)?.[1];
  if (!props || !tag) throw new Error(`${file} needs its props, and "Also accepts all native \`<…>\` attributes"`);

  const own = `${name}OwnProps`;
  const withNative = (element) => `Omit<ComponentPropsWithoutRef<'${element}'>, keyof ${own}>`;
  const withRef = (element) => `RefAttributes<${REF_ELEMENTS[name] ?? getElementType(element)}>`;
  const start = `interface ${own} {\n${toMembers(props.filter((prop) => prop.name !== 'href'))}}\n\n`;

  // With an href it's a link, which accepts different attributes and has a different ref. Listing
  // the two forms separately lets TypeScript tell which event a handler gets.
  const href = props.find((prop) => prop.name === 'href');
  if (href) {
    const hrefDocs = toComment(href.description, '  ');
    return `${start}export type ${name}AsButtonProps = ${own} & Omit<ComponentPropsWithoutRef<'${tag}'>, keyof ${own}> & {
${hrefDocs}  href?: null | undefined;
} & {
  // Attributes that only links have, such as target
  [Key in Exclude<keyof ComponentPropsWithoutRef<'a'>, keyof ComponentPropsWithoutRef<'${tag}'> | 'href'>]?: undefined;
};

export type ${name}AsLinkProps = ${own} & Omit<ComponentPropsWithoutRef<'a'>, keyof ${own} | 'href' | 'type'> & {
${hrefDocs}  href: string | null | undefined;
};

export type ${name}Props = ${name}AsButtonProps | ${name}AsLinkProps;

${toComment(description)}export declare const ${name}: {
  (props: ${name}AsLinkProps & ${withRef('a')}): ReactElement | null;
  (props: ${name}AsButtonProps & ${withRef(tag)}): ReactElement | null;
} & ForwardRefExoticComponent<
  (${name}AsButtonProps & ${withRef(tag)}) | (${name}AsLinkProps & ${withRef('a')})
>;
`;
  }

  const needsName = props.some((prop) =>
    prop.name === 'accessibleLabel' && prop.description.endsWith("Needed if there's no `title`"));

  return `${start}export type ${name}Props = ${own} & ${withNative(tag)}${needsName ? ' & NeedsName' : ''};

${toComment(description)}export declare const ${name}: ForwardRefExoticComponent<${name}Props & ${withRef(tag)}>;
`;
};

const writeIcons = (names) => `/** Any \`<svg>\` attribute. Add an \`aria-label\` to describe the icon to screen readers, which otherwise skip it */
export type IconProps = Omit<ComponentPropsWithoutRef<'svg'>, 'children'>;

${names.map((name) => `export declare const ${name}: ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;\n`).join('')}`;

const writeHook = (item) => {
  const { description, params, returns = 'void' } = readDocs(item);
  const list = params.map(({ name, isOptional, type, children }) =>
    `${name}${isOptional ? '?' : ''}: ${children ? `{\n${toMembers(children)}}` : type}`);
  return `${toComment(description)}export declare const ${item.name}: (${list.join(', ')}) => ${returns};\n`;
};

const writeProvider = (item) => {
  const { description, params } = readDocs(item);
  return `export interface ${item.name}Props {\n${toMembers(params[0].children)}}

${toComment(description)}export declare const ${item.name}: (props: ${item.name}Props) => ReactElement;
`;
};

const write = (name, sections) => {
  const text = sections.join('\n');
  const imports = ['ComponentPropsWithoutRef', 'ForwardRefExoticComponent', 'ReactElement', 'RefAttributes']
    .filter((type) => text.includes(type));
  // The empty export keeps the types that aren't marked `export` private
  const content = `import type { ${imports.join(', ')} } from 'react';\n\n${text}\nexport {};\n`;
  // One for import and one for require, which need different extensions
  writeFileSync(join(dist, `${name}.d.ts`), content);
  writeFileSync(join(dist, `${name}.d.cts`), content);
};

/* Checks the finished types, such as for a typo in a comment, and that they work in types-test.tsx */
const check = (files) => {
  const program = ts.createProgram(files, {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    noEmit: true,
    strict: true,
    types: [],
  });
  const problems = ts.getPreEmitDiagnostics(program);
  if (problems.length === 0) return;
  process.stderr.write(ts.formatDiagnostics(problems, {
    getCanonicalFileName: (file) => file,
    getCurrentDirectory: () => root,
    getNewLine: () => '\n',
  }));
  process.exit(1);
};

const main = getExports(join(src, 'index.js'));
const isIcon = ({ path }) => path.startsWith(join(src, 'icons'));
const isHook = ({ name }) => name.startsWith('use');

write('index', [
  NEEDS_NAME,
  ...main.filter((item) => !isIcon(item) && !isHook(item)).map(writeComponent),
  ...main.filter(isHook).map(writeHook),
  writeIcons(main.filter(isIcon).map(({ name }) => name)),
]);
write('sounds', getExports(join(src, 'sounds/index.js')).map(writeProvider));
// Lets TypeScript accept importing the stylesheet
writeFileSync(join(dist, 'style.d.ts'), 'export {};\n');

check([
  ...['index.d.ts', 'index.d.cts', 'sounds.d.ts', 'sounds.d.cts', 'style.d.ts'].map((file) => join(dist, file)),
  join(import.meta.dirname, 'types-test.tsx'),
]);
