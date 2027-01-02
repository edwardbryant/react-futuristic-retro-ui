import { Divider } from '../components/Divider';
import LinkCards from './LinkCards';

const REPO = 'https://github.com/edwardbryant/react-futuristic-retro-ui';

const ITEMS = [
  {
    title: 'Found a bug?',
    text: 'Say what you expected and what happened instead. A screenshot helps.',
    link: 'Report a bug',
    href: `${REPO}/issues/new`,
    target: '_blank',
  },
  {
    title: 'Want to help?',
    text: 'Ideas and pull requests are welcome. The guide explains how to set up the project.',
    link: 'Read the guide',
    href: `${REPO}/blob/main/CONTRIBUTING.md`,
    target: '_blank',
  },
];

/* Shown at the bottom of the welcome, what's included, design foundations, themes, icons, sounds and changelog pages, and of every Docs page by .storybook/DocsPage.jsx */
const GetInvolved = () => (
  <>
    <Divider variant="accent" />
    <LinkCards title="Get Involved" items={ITEMS} variant="bracket" />
  </>
);

export default GetInvolved;
