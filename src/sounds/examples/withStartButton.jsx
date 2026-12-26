import StartButtonDemo from './StartButtonDemo';

/* Adds a button that runs a progress story from start to finish. Browsers block sound until a click. */
export const withStartButton = (Story, { args }) => <StartButtonDemo Story={Story} args={args} />;
