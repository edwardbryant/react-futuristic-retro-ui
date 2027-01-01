import { useEffect, useReducer, useState } from 'react';
import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Dialog } from '../components/Dialog';
import { DigitalReadout } from '../components/DigitalReadout';
import { Divider } from '../components/Divider';
import { Meter } from '../components/Meter';
import { Panel } from '../components/Panel';
import { PanelSwitcher } from '../components/PanelSwitcher';
import { PulsatingText } from '../components/PulsatingText';
import { Radar } from '../components/Radar';
import { SingleSelect } from '../components/SingleSelect';
import { SlideSwitch } from '../components/SlideSwitch';
import { SpecList } from '../components/SpecList';
import { Terminal } from '../components/Terminal';
import { Toast } from '../components/Toast';

const meta = {
  title: 'Demos/Tactical Station',
  // A whole page rather than one component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true }
  },
};

export default meta;

/*
 * Each one circles the ship, and drifts in and out. `turn` is in degrees per second, `middle` and `swing`
 * are in km, and `pace` is how quickly it drifts.
 */
const KNOWN_CONTACTS = [
  { id: 'dock', name: 'Kepler Dock', type: 'Station', reply: 'Bay 4 is clear', angle: 305, turn: 0, middle: 62, swing: 0, pace: 0 },
  { id: 'freighter', name: 'Halcyon', type: 'Freighter', reply: 'On course, all well', angle: 35, turn: 0.8, middle: 74, swing: 14, pace: 0.05 },
  { id: 'shuttle', name: 'Minnow', type: 'Shuttle', reply: 'Heading home', angle: 200, turn: -1.5, middle: 34, swing: 10, pace: 0.1 },
];

/* These turn up one at a time, and are only named once a drone has reached them */
const UNKNOWN_CONTACTS = [
  { id: 'unknown-1', found: 'Survey buoy', angle: 110, turn: 0.6, middle: 92, swing: -40, pace: 0.03 },
  { id: 'unknown-2', found: 'Lost cargo pod', angle: 250, turn: -0.5, middle: 88, swing: -30, pace: 0.04 },
  { id: 'unknown-3', found: 'Old satellite', angle: 350, turn: 1, middle: 95, swing: -50, pace: 0.03 },
];

const RANGES = [
  { value: 50, label: '50 km' },
  { value: 100, label: '100 km' },
  { value: 200, label: '200 km' },
];

const CONDITIONS = ['Green', 'Yellow', 'Red'];

/* All in seconds */
const TICK = 0.25;
const FIRST_UNKNOWN = 4;
const NEXT_UNKNOWN = 15;
const DRONE_FLIGHT = 8;

const TOAST_MS = 6000;

const padNumber = (number) => String(number).padStart(2, '0');

const formatTime = (time) => `${padNumber(Math.floor(time / 60))}:${padNumber(Math.floor(time % 60))}`;

/* Where a contact is now, in degrees and km. Follows from the time, so it doesn't need to be stored. */
const getPosition = ({ angle, turn, middle, swing, pace, since = 0 }, time) => ({
  angle: (angle + turn * (time - since) + 360) % 360,
  distance: middle + swing * Math.sin(pace * (time - since)),
});

const startState = {
  time: 0,
  contacts: KNOWN_CONTACTS,
  nextUnknownAt: FIRST_UNKNOWN,
  drone: null,
  targetId: 'freighter',
  toasts: [],
  toastCount: 0,
  log: ['Tactical station ready.'],
  hasShields: false,
  charge: 0,
};

const addLog = (state, text) => ({ ...state, log: [...state.log, `${formatTime(state.time)} ${text}`] });

const addToast = (state, toast) => ({
  ...state,
  toasts: [...state.toasts, { id: state.toastCount, ...toast }],
  toastCount: state.toastCount + 1,
});

const addUnknown = (state) => {
  const unknown = UNKNOWN_CONTACTS[state.contacts.length - KNOWN_CONTACTS.length];
  const contact = { ...unknown, name: 'Unknown', type: 'Unknown', isUnknown: true, since: state.time };
  return addToast(
    addLog({ ...state, contacts: [...state.contacts, contact], nextUnknownAt: null }, 'Unknown contact on radar.'),
    { text: 'Unknown contact', contactId: contact.id },
  );
};

const identify = (state) => {
  const { id, found } = state.contacts.find((contact) => contact.id === state.drone.targetId);
  const hasMore = state.contacts.length < KNOWN_CONTACTS.length + UNKNOWN_CONTACTS.length;
  return addToast(
    addLog({
      ...state,
      contacts: state.contacts.map((contact) => (
        contact.id === id ? { ...contact, name: found, type: 'Unmanned', isUnknown: false } : contact
      )),
      drone: null,
      nextUnknownAt: hasMore ? state.time + NEXT_UNKNOWN : null,
    }, `Contact identified: ${found}.`),
    { text: `Found: ${found}` },
  );
};

const passTime = (current) => {
  let state = {
    ...current,
    time: current.time + TICK,
    charge: Math.min(Math.max(current.charge + (current.hasShields ? 2 : -4), 0), 100),
  };
  if (state.nextUnknownAt !== null && state.time >= state.nextUnknownAt) state = addUnknown(state);
  if (state.drone && state.time >= state.drone.launchedAt + DRONE_FLIGHT) state = identify(state);
  return state;
};

/* A contact's toast isn't needed once they've looked at it */
const clearToast = (state, contactId) => ({
  ...state,
  toasts: state.toasts.filter((toast) => toast.contactId !== contactId),
});

const reduce = (state, action) => {
  switch (action.type) {
    case 'tick':
      return passTime(state);
    case 'target':
      return { ...clearToast(state, action.id), targetId: action.id };
    case 'hail': {
      const { name, reply } = state.contacts.find(({ id }) => id === state.targetId);
      const text = reply ? `${name}: ${reply}` : 'No answer';
      return addToast(addLog(state, `Hailed ${name}. ${reply ?? 'No answer'}.`), { text });
    }
    case 'launch':
      return addLog({ ...state, drone: { targetId: state.targetId, launchedAt: state.time } }, 'Drone launched.');
    case 'shields':
      return addLog({ ...state, hasShields: action.isOn }, `Shields ${action.isOn ? 'up' : 'down'}.`);
    case 'dismiss':
      return { ...state, toasts: state.toasts.filter(({ id }) => id !== action.id) };
    default:
      return state;
  }
};

/* minmax(0, 1fr) lets the content shrink to fit small windows */
const stackStyle = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24 };

const pageStyle = { ...stackStyle, boxSizing: 'border-box', maxWidth: 1200, margin: '0 auto', padding: 24 };

const columnsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
  alignItems: 'start',
  gap: 32,
};

const rowStyle = { display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 24 };

const headingStyle = {
  margin: 0,
  color: 'var(--fr-theme-200)',
  font: '2.5rem/44px var(--fr-font-display)',
};

/* Over the page, so nothing moves when a toast comes or goes */
const toastsStyle = {
  position: 'fixed',
  zIndex: 2,
  top: 24,
  right: 24,
  display: 'grid',
  justifyItems: 'end',
  gap: 8,
  maxWidth: 'calc(100% - 48px)',
};

const TacticalStationDemo = () => {
  const [state, dispatch] = useReducer(reduce, startState);
  const [range, setRange] = useState(100);
  const [hasNames, setHasNames] = useState(true);
  const [condition, setCondition] = useState('Green');
  const [isAsking, setIsAsking] = useState(false);
  const { time, contacts, drone, targetId, toasts, log, hasShields, charge } = state;

  useEffect(() => {
    const timer = setInterval(() => dispatch({ type: 'tick' }), TICK * 1000);
    return () => clearInterval(timer);
  }, []);

  const tracked = contacts.map((contact) => ({ ...contact, ...getPosition(contact, time) }));
  const target = tracked.find(({ id }) => id === targetId);
  const inRange = tracked.filter(({ distance }) => distance <= range);
  const nearest = Math.min(...tracked.map(({ distance }) => distance));

  const blips = inRange.map(({ angle, distance, name }) => ({
    angle,
    distance: distance / range,
    label: hasNames ? name : undefined,
  }));
  if (drone) {
    const { angle, distance } = tracked.find(({ id }) => id === drone.targetId);
    const flown = (distance * (time - drone.launchedAt)) / DRONE_FLIGHT;
    if (flown <= range) blips.push({ angle, distance: flown / range });
  }

  const handleInspect = (id) => {
    dispatch({ type: 'target', id });
    setIsAsking(true);
  };

  const handleLaunch = () => {
    dispatch({ type: 'launch' });
    setIsAsking(false);
  };

  const getStatus = () => {
    if (!target.isUnknown) return 'Identified';
    return drone ? 'Drone on its way' : 'Not identified';
  };

  const status = `Condition ${condition}`;

  return (
    <Background variant="grid" shade={600} fullPage>
      <main style={pageStyle}>
        <h1 style={headingStyle}>Tactical station</h1>
        <div style={toastsStyle}>
          {toasts.map(({ id, text, contactId }) => (
            <Toast
              key={id}
              variant={contactId ? 'accent' : 'default'}
              // A new contact stays until they've dealt with it
              duration={contactId ? undefined : TOAST_MS}
              onClick={contactId ? () => handleInspect(contactId) : undefined}
              onClose={() => dispatch({ type: 'dismiss', id })}
            >
              {text}
            </Toast>
          ))}
        </div>
        <Divider variant="accent">
          {condition === 'Red' ? <PulsatingText>{status}</PulsatingText> : status}
        </Divider>
        <div style={columnsStyle}>
          <div style={{ ...stackStyle, justifyItems: 'center' }}>
            <Radar
              blips={blips}
              accessibleLabel={`Radar: ${inRange.length} contacts within ${range} km`}
              width={460}
            />
            <div style={{ ...rowStyle, justifyContent: 'center' }}>
              <SingleSelect
                title="Range"
                options={RANGES}
                value={range}
                onChange={(event) => setRange(Number(event.target.value))}
                width={160}
              />
              <SlideSwitch
                title="Names"
                size="medium"
                checked={hasNames}
                onChange={(event) => setHasNames(event.target.checked)}
              />
            </div>
          </div>
          <div style={stackStyle}>
            <div style={{ ...rowStyle, justifyContent: 'space-between' }}>
              <DigitalReadout title="Mission time" value={formatTime(time)} digits={4} />
              <DigitalReadout title="Contacts" value={contacts.length} digits={2} leadingZeros />
              <DigitalReadout title="Nearest km" value={nearest.toFixed(1)} digits={3} />
            </div>
            <PanelSwitcher variant="tabs" accessibleLabel="Tactical systems">
              <Panel id="target" title="Target" headingLevel={2}>
                <div style={stackStyle}>
                  <SingleSelect
                    title="Tracking"
                    options={contacts.map(({ id, name }) => ({ value: id, label: name }))}
                    value={targetId}
                    onChange={(event) => dispatch({ type: 'target', id: event.target.value })}
                    width="100%"
                  />
                  <div style={rowStyle}>
                    <DigitalReadout title="Distance km" size="small" value={target.distance.toFixed(1)} digits={4} />
                    <DigitalReadout title="Bearing" size="small" value={Math.floor(target.angle)} digits={3} leadingZeros />
                  </div>
                  <SpecList
                    aria-label="Target details"
                    items={[
                      { label: 'Type', value: target.type },
                      { label: 'Status', value: getStatus() },
                    ]}
                  />
                  <div style={{ ...rowStyle, gap: 12 }}>
                    <Button onClick={() => dispatch({ type: 'hail' })}>Hail</Button>
                    <Button
                      variant="accent"
                      disabled={!target.isUnknown || Boolean(drone)}
                      onClick={() => setIsAsking(true)}
                    >
                      Launch drone
                    </Button>
                  </div>
                </div>
              </Panel>
              <Panel id="defense" title="Defense" headingLevel={2}>
                <div style={stackStyle}>
                  <SingleSelect
                    title="Condition"
                    options={CONDITIONS}
                    value={condition}
                    onChange={(event) => setCondition(event.target.value)}
                    width="100%"
                  />
                  <SlideSwitch
                    title="Shields"
                    size="medium"
                    variant="accent"
                    checked={hasShields}
                    onChange={(event) => dispatch({ type: 'shields', isOn: event.target.checked })}
                  />
                  <Meter title="Shield charge" value={charge} unit="%" />
                </div>
              </Panel>
              <Panel id="log" title="Log" headingLevel={2}>
                <Terminal accessibleLabel="Log" lines={log} style={{ height: 260 }} />
              </Panel>
            </PanelSwitcher>
          </div>
        </div>
      </main>
      <Dialog
        open={isAsking}
        onClose={() => setIsAsking(false)}
        title="Launch a drone?"
        variant="accent"
        footer={(
          <>
            <Button autoFocus onClick={() => setIsAsking(false)}>Not now</Button>
            <Button variant="accent" disabled={Boolean(drone)} onClick={handleLaunch}>Launch drone</Button>
          </>
        )}
      >
        <div style={stackStyle}>
          <div>Something unknown is on the radar. A drone can reach it in {DRONE_FLIGHT} seconds and find out what it is.</div>
          <SpecList
            aria-label="Contact"
            items={[
              { label: 'Distance', value: `${target.distance.toFixed(1)} km` },
              { label: 'Bearing', value: `${Math.floor(target.angle)}°` },
            ]}
          />
        </div>
      </Dialog>
    </Background>
  );
};

export const TacticalStation = {
  render: () => <TacticalStationDemo />,
};
