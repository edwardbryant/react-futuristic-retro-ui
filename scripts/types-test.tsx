/*
 * Uses the library as a TypeScript app would, to test the types that build-types.js makes. The build
 * checks this file but never runs it, and it isn't published. It's the project's only TypeScript.
 * Each `@ts-expect-error` marks a mistake that the types should catch, and fails the build if they don't.
 */
import { useRef } from 'react';
import {
  AddIcon,
  Button,
  Dialog,
  DigitalReadout,
  IconButton,
  ImageBox,
  Knob,
  List,
  Meter,
  Panel,
  PanelSwitcher,
  ProgressBasic,
  Radar,
  SingleSelect,
  Table,
  Terminal,
  TextInput,
  TimeSelect,
  Toast,
  ToastStack,
  useHotkey,
  useReducedMotion,
  useSound,
  useToasts,
} from 'react-futuristic-retro-ui';
import type { ButtonProps, MeterProps } from 'react-futuristic-retro-ui';
import { SoundProvider } from 'react-futuristic-retro-ui/sounds';
import 'react-futuristic-retro-ui/style.css';

/* Fails if a type has turned into `any`, which would accept everything */
type IsAny<Type> = 0 extends 1 & Type ? true : false;
export const areAny: [IsAny<ButtonProps>, IsAny<MeterProps>, IsAny<MeterProps['value']>] = [false, false, false];

interface Crew {
  id: number;
  name: string;
  age?: number;
}
const crew: Crew[] = [{ id: 1, name: 'Ripley', age: 30 }];

export const CorrectUses = () => {
  const button = useRef<HTMLButtonElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const figure = useRef<HTMLElement>(null);

  useHotkey('F2', (event) => event.preventDefault());
  useHotkey('CTRL+S', () => {}, { enabled: false });

  const reducedMotion: boolean = useReducedMotion();
  const playSound = useSound();
  const playQuietly = useSound(!reducedMotion);
  playSound('click');
  playQuietly('complete');

  const { toasts, addToast, removeToast } = useToasts();
  const toastId: number = addToast('Saved', { duration: 5000, variant: 'accent' });
  removeToast(toastId);

  return (
    <SoundProvider volume={0.3} sounds={{ click: null, hover: '/hover.wav' }}>
      {/* Native attributes, and events with the right element */}
      <Button ref={button} type="submit" variant="accent" onClick={(event) => event.currentTarget.form}>Save</Button>
      <Panel className="wide" style={{ margin: 0 }} aria-label="Cargo" data-testid="cargo">Ore</Panel>
      <TextInput ref={input} title="Name" onChange={(event) => event.target.value.trim()} />

      {/* With an href, it's a link */}
      <Button ref={link} href="/docs" target="_blank" onClick={(event) => event.currentTarget.href}>Docs</Button>
      <IconButton ref={link} href="/add" accessibleLabel="Add"><AddIcon aria-label="Add" width={16} /></IconButton>

      <ImageBox ref={figure} src="/cat.png" alt="Jones" width="50%" />
      <List items={['Ore', <b key="fuel">Fuel</b>]} />
      <Meter title="Oxygen" value={18} titleWidth={150} thresholds={[50, { value: 25, warn: 'below', type: 'urgent' }]} />
      <DigitalReadout title="Altitude" value={1984} />
      <DigitalReadout accessibleLabel="Ship time" value="12:45" />
      <ProgressBasic title="Loading" value={undefined} titleWidth="10em" />
      {/* Something other than a title can name it */}
      <Knob accessibleLabel="Volume" />
      <Knob aria-labelledby="volume-heading" />
      <TextInput id="ship" />
      <Radar blips={[{ angle: 40, distance: 0.7 }, { angle: 90, distance: 1, label: 'Sulaco' }]} />
      <Toast duration={5000} onClick={(event) => event.currentTarget.form} onClose={() => undefined}>Saved</Toast>
      <ToastStack toasts={toasts} onClose={removeToast} position="bottom-left" />
      <ToastStack toasts={[{ id: 'new', message: <b>New</b>, onClick: (event) => event.currentTarget.form }]} onClose={(id) => id} />
      <Dialog open title="Dock" onClose={() => undefined} variant="accent" footer={<Button>Dock</Button>}>Ready</Dialog>
      <PanelSwitcher title="Systems" defaultSelected="cargo" onChange={(id) => id?.trim()}><Panel id="cargo" title="Cargo" /></PanelSwitcher>
      <SingleSelect title="Airlock" name="airlock" options={['Cargo', 2, { value: 3, label: 'Medical', disabled: true }]} onChange={(event) => event.target.value.trim()} />

      <TimeSelect title="Departure" variant="standard" step={30} start="09:00" end="17:00" exclude={['15:00', { from: '12:00', to: '13:00' }]} hourFormat={24} name="departure" onChange={(event) => event.target.value.trim()} />
      <Table
        title="Crew"
        columns={[{ key: 'name', title: 'Name', sortable: true }, { key: 'age', title: 'Age', align: 'end', render: (row: Crew) => row.age?.toFixed() }]}
        rows={crew}
        defaultSort={{ key: 'name', direction: 'ascending' }}
        renderDetails={(row: Crew) => row.name.trim()}
        defaultExpanded={[1]}
        onSort={({ key, direction, ids }) => [key.trim(), direction === null, ids.length]}
        onExpandRow={({ id, row, expanded, expandedIds }: { id: string | number, row: Crew, expanded: boolean, expandedIds: (string | number)[] }) => expanded && expandedIds.includes(id) && row.name}
        empty={<Button>Add crew</Button>}
      />

      {/* A handler can return something, which is ignored */}
      <Terminal lines={['Ready', { text: 'OK', type: 'response' }]} onCommand={(command) => command.trim()} />
    </SoundProvider>
  );
};

export const Mistakes = () => {
  const link = useRef<HTMLAnchorElement>(null);

  // @ts-expect-error The handler is missing
  useHotkey('F2');

  const playSound = useSound();
  // @ts-expect-error Not a sound
  playSound('beep');

  return (
    <>
      {/* @ts-expect-error Not one of the variants */}
      <Button variant="fancy" />
      {/* @ts-expect-error The message is missing */}
      <ToastStack toasts={[{ id: 1 }]} onClose={() => {}} />
      {/* @ts-expect-error No such prop */}
      <Button colour="red" />
      {/* @ts-expect-error Only links have a target */}
      <Button target="_blank" />
      {/* @ts-expect-error Without an href, the ref is a button */}
      <Button ref={link} />
      {/* @ts-expect-error The accessible label is required */}
      <IconButton><AddIcon /></IconButton>
      {/* @ts-expect-error The alt text is required */}
      <ImageBox src="/cat.png" />
      {/* @ts-expect-error The items are required */}
      <List />
      {/* @ts-expect-error The options are required */}
      <SingleSelect title="Airlock" />
      {/* @ts-expect-error Needs a title or an accessible label */}
      <PanelSwitcher><Panel title="Cargo" /></PanelSwitcher>
      {/* @ts-expect-error Needs a title or an accessible label */}
      <Dialog open />
      {/* @ts-expect-error Not a number */}
      <Meter title="Oxygen" value="18" />
      {/* @ts-expect-error The range has no end */}
      <TimeSelect title="Departure" exclude={[{ from: '12:00' }]} />
      {/* @ts-expect-error The heading is missing */}
      <Table title="Crew" columns={[{ key: 'name' }]} rows={[]} />
      {/* @ts-expect-error Not a side to warn on */}
      <Meter title="Oxygen" thresholds={[{ value: 25, warn: 'under' }]} />
      {/* @ts-expect-error Needs a title or an accessible label */}
      <Meter value={18} />
      {/* @ts-expect-error An empty title isn't enough */}
      <Knob title={undefined} />
      {/* @ts-expect-error Now called title */}
      <Knob label="Volume" />
      {/* @ts-expect-error Not a sound */}
      <SoundProvider sounds={{ beep: null }} />
    </>
  );
};
