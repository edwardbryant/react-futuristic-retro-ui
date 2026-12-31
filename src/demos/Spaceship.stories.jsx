import { useEffect, useState } from 'react';
import crewImage from '../../docs/example-image.jpg';
import { AlertBanner } from '../components/AlertBanner';
import { Button } from '../components/Button';
import { CrtScreen } from '../components/CrtScreen';
import { Divider } from '../components/Divider';
import { IconButton } from '../components/IconButton';
import { ImageBox } from '../components/ImageBox';
import { List } from '../components/List';
import { Meter } from '../components/Meter';
import { Panel } from '../components/Panel';
import { ProgressBasic } from '../components/ProgressBasic';
import { ProgressModules } from '../components/ProgressModules';
import { ProgressTravel } from '../components/ProgressTravel';
import { PulsatingText } from '../components/PulsatingText';
import { Rating, RatingGroup } from '../components/Rating';
import { Scope } from '../components/Scope';
import { SpecList } from '../components/SpecList';
import { Terminal } from '../components/Terminal';
import { TextInput } from '../components/TextInput';
import { Tooltip } from '../components/Tooltip';
import { useHotkey } from '../hotkeys/useHotkey';
import { CloseIcon, SoundOnIcon } from '../icons';

const meta = {
  title: 'Demos/Spaceship',
  // A whole page rather than one component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true }
  },
};

export default meta;

const WAYPOINTS = [{ name: 'Burns-Dalton Wormhole', after: 12 }];

const CREW_DETAILS = [
  { label: 'Name', value: 'G. MacLeod' },
  { label: 'Role', value: 'Field technician' },
  { label: 'Status', value: 'On duty' },
];

const SHIP_DETAILS = [
  { label: 'Class', value: 'Heavy freighter' },
  { label: 'Length', value: '412 m' },
  {
    label: <>Cargo <Tooltip accessibleLabel="About cargo">Each pod holds one passenger in cryo sleep.</Tooltip></>,
    value: '86 pods',
  },
];

const ENGINE_CHECKS = ['Coolant flowing', 'Fuel lines sealed', 'Reactor shielded'];

const CORE_LIMITS = [
  { value: 750, warn: 'above' },
  { value: 900, warn: 'above', type: 'urgent' },
];

const ANTENNA_ALERT = {
  type: 'warning',
  title: 'Antenna offline',
  message: 'Messages will be sent once it has been realigned.',
};

const FIRST_LINES = ['Mastodon ship computer ready.', 'Type help for a list of commands.'];

/* minmax(0, 1fr) lets the content shrink to fit small windows */
const stackStyle = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20 };

const panelsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
  gap: 24,
};

const SpaceshipDemo = () => {
  const [distance, setDistance] = useState(62);
  const [isMoving, setIsMoving] = useState(false);
  const [destination, setDestination] = useState('Astraea-IV');
  const [destinationError, setDestinationError] = useState();
  const [alert, setAlert] = useState(ANTENNA_ALERT);
  const [lines, setLines] = useState(FIRST_LINES);
  const isTravelling = isMoving && distance < 100;

  useEffect(() => {
    if (!isTravelling) return undefined;
    const timer = setTimeout(() => {
      setDistance(distance + 1);
      if (distance + 1 === 100) {
        setAlert({ type: 'success', title: 'Arrived', message: `Now in orbit around ${destination}.` });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [isTravelling, distance, destination]);

  // Sets out again from Earth
  const handleLaunch = () => {
    setDistance(0);
    setIsMoving(true);
    setAlert(null);
  };

  // Carries on from wherever the ship is
  const handleEngage = () => {
    if (distance >= 100) return;
    setIsMoving(true);
    setAlert(null);
  };

  const handleAbort = () => {
    if (!isTravelling) return;
    setIsMoving(false);
    setAlert({ type: 'urgent', title: 'Journey aborted', message: 'Engage to carry on.' });
  };

  const getStatus = () => [
    `Journey: ${distance}% complete`,
    `Engines: ${isTravelling ? 'engaged' : 'idle'}`,
    'Life support: stable',
  ];

  const handleDiagnostics = () => {
    setLines((current) => [
      ...current,
      'Running diagnostics',
      ...getStatus().map((text) => ({ type: 'response', text })),
    ]);
  };

  /* Does what a command says, and returns the lines to show for it */
  const runCommand = (command) => {
    switch (command.toLowerCase()) {
      case 'help':
        return ['Commands: status, launch, engage, abort, clear'];
      case 'status':
        return getStatus();
      case 'launch':
        handleLaunch();
        return [`Leaving Earth for ${destination}.`];
      case 'engage':
        handleEngage();
        return [distance < 100 ? 'Engines engaged.' : 'Already there. Launch to set out again.'];
      case 'abort':
        handleAbort();
        return [isTravelling ? 'Engines stopped.' : 'The ship is not moving.'];
      default:
        return [`Unknown command: ${command}`];
    }
  };

  const handleCommand = (command) => {
    if (command.toLowerCase() === 'clear') {
      setLines([]);
      return;
    }
    const replies = runCommand(command);
    setLines((current) => [
      ...current,
      { type: 'command', text: command },
      ...replies.map((text) => ({ type: 'response', text })),
    ]);
  };

  const handleDestinationSubmit = (event) => {
    event.preventDefault();
    const name = event.currentTarget.elements.destination.value.trim();
    if (!name) {
      setDestinationError('Enter a destination');
    } else if (isTravelling) {
      setDestinationError('Abort the journey first');
    } else {
      setDestinationError(undefined);
      setDestination(name);
    }
  };

  useHotkey('F1', handleLaunch);
  useHotkey('F2', handleEngage);

  return (
    <CrtScreen frameVariant="black">
      <div style={{ ...stackStyle, gap: 22 }}>
        <ProgressTravel
          name="Mastodon"
          origin="Earth"
          destination={destination}
          value={distance}
          waypoints={WAYPOINTS}
        />
        <Divider variant="accent" />
        <div style={panelsStyle}>
          <Panel title="Life support" actions={<IconButton accessibleLabel="Close"><CloseIcon /></IconButton>}>
            <div style={{ ...stackStyle, gap: 4 }}>
              <ProgressBasic title="Oxygen" value={98} />
              <ProgressBasic title="Fusion" value={74} variant="accent" />
              <ProgressBasic title="Shield" value={61} variant="squares" />
              <ProgressBasic title="Engine" value={86} variant="characters" />
            </div>
          </Panel>
          <Panel
            title="Cryo bay"
            variant="accent"
            actions={<IconButton accessibleLabel="Sound"><SoundOnIcon /></IconButton>}
          >
            <ProgressModules title="Pods online" rows={6} value={68} />
          </Panel>
        </div>
        <Divider>
          {isTravelling ? <PulsatingText>In transit</PulsatingText> : 'Awaiting input'}
        </Divider>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
          <Button hotkey="F1" onClick={handleLaunch}>Launch</Button>
          <Button variant="accent" hotkey="F2" onClick={handleEngage}>Engage</Button>
          <Button variant="bracket" onClick={handleDiagnostics}>Diagnostics</Button>
          <Button loading>Scanning</Button>
          <Button variant="ghost" onClick={handleAbort}>Abort</Button>
        </div>
        {alert && (
          <AlertBanner type={alert.type} title={alert.title} onClose={() => setAlert(null)}>
            {alert.message}
          </AlertBanner>
        )}
        <div style={panelsStyle}>
          <Panel title="Ship's computer">
            <Terminal
              accessibleLabel="Ship's computer"
              lines={lines}
              onCommand={handleCommand}
              style={{ height: 240 }}
            />
          </Panel>
          <Panel title="Engine room" variant="accent" background="grid">
            <div style={stackStyle}>
              <Scope
                title="Output"
                level={isTravelling ? 0.8 : 0.15}
                accessibleLabel={`Engine output: ${isTravelling ? 'high' : 'idle'}`}
              />
              <Meter
                title="Core temp"
                value={isTravelling ? 790 : 540}
                max={1000}
                unit="°C"
                thresholds={CORE_LIMITS}
              />
              <List title="Checks passed" items={ENGINE_CHECKS} blur={false} />
            </div>
          </Panel>
          <Panel title="Crew" variant="bracket">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
              <ImageBox
                src={crewImage}
                alt="Field technician with a red beard, wearing navy overalls"
                height={180}
                width={144}
                sweep
              />
              <div style={{ ...stackStyle, flex: '1 1 200px' }}>
                <SpecList items={CREW_DETAILS} />
                <RatingGroup>
                  <Rating title="Repairs" value={9} />
                  <Rating title="Piloting" value={4.5} />
                  <Rating title="Morale" value={7} />
                </RatingGroup>
              </div>
            </div>
          </Panel>
          <Panel title="Navigation" background="stars">
            <div style={stackStyle}>
              <form onSubmit={handleDestinationSubmit} style={{ ...stackStyle, justifyItems: 'start', gap: 12 }}>
                <TextInput
                  title="Destination"
                  instructions="Can't be changed in transit."
                  name="destination"
                  defaultValue={destination}
                  error={destinationError}
                  onChange={() => setDestinationError(undefined)}
                  clearable
                />
                <Button type="submit" size="small">Set course</Button>
              </form>
              <SpecList title="Mastodon" items={SHIP_DETAILS} />
            </div>
          </Panel>
        </div>
      </div>
    </CrtScreen>
  );
};

/*
 * The top of the scene, down to the row of buttons, is in the README's screenshot, which uses the
 * amber theme
 */
export const Spaceship = {
  render: () => <SpaceshipDemo />,
};
