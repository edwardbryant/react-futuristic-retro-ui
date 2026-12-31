import { useState } from 'react';
import { Button } from '../components/Button';
import { CrtScreen } from '../components/CrtScreen';
import { Divider } from '../components/Divider';
import { FaderHorizontal, FaderVertical } from '../components/Fader';
import { Knob } from '../components/Knob';
import { Panel } from '../components/Panel';
import { ProgressBasic } from '../components/ProgressBasic';
import { PulsatingText } from '../components/PulsatingText';
import { Scope } from '../components/Scope';
import { Terminal } from '../components/Terminal';

const meta = {
  title: 'Demos/Communications',
  // A whole page rather than one component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true }
  },
};

export default meta;

/* Each is only heard with the radio near its frequency, and the antenna near its bearing */
const STATIONS = [
  {
    name: 'Relay 9',
    frequency: 421,
    bearing: -40,
    lines: ['Relay 9 to all ships.', 'Ion storm building near the outer belt.', 'Reroute through sector 12.'],
  },
  {
    name: 'Kepler Dock',
    frequency: 437,
    bearing: 15,
    lines: ['Kepler Dock control here.', 'Bay 4 is clear for your approach.', 'Keep your speed under 20.'],
  },
  {
    name: 'Unknown',
    frequency: 458,
    bearing: 60,
    lines: ['... - - - ...', 'Signal repeats every 11 seconds.', 'Origin does not match any known ship.'],
  },
];

const NO_SIGNAL_LINES = [{ type: 'response', text: 'Only static. Turn the frequency knob or the antenna.' }];

/* How far from a station the radio and antenna can be before it's lost, in MHz and degrees */
const TUNING_RANGE = 4;
const BEARING_RANGE = 45;

/* The spectrum shows this many MHz on each side of the frequency */
const SPECTRUM_RANGE = 10;

const LABEL_WIDTH = 120;

/* From 1 for a perfect match to 0 for out of range */
const getMatch = (value, target, range) => Math.max(0, 1 - Math.abs(value - target) / range);

/* Random-looking, but always the same at each frequency, so the static moves along with the knob */
const getStatic = (frequency) => Math.abs(Math.sin(frequency * 12.9898) * 43758.5453) % 1;

const formatFrequency = (value) => `${value.toFixed(1)} MHz`;

const formatBearing = (value) => `${value > 0 ? '+' : ''}${value}°`;

/* minmax(0, 1fr) lets the content shrink to fit small windows */
const stackStyle = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20 };

/* Never more than two columns, so the four panels don't leave a gap */
const panelsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, max(360px, 50% - 12px)), 1fr))',
  gap: 24,
};

const rowStyle = { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24 };

const CommunicationsDemo = () => {
  const [frequency, setFrequency] = useState(436.5);
  const [bearing, setBearing] = useState(10);
  const [gain, setGain] = useState(80);
  const [squelch, setSquelch] = useState(30);
  const [volume, setVolume] = useState(75);
  const [microphone, setMicrophone] = useState(60);
  const [power, setPower] = useState(80);
  const [isTransmitting, setIsTransmitting] = useState(false);

  const boost = 0.4 + 0.6 * (gain / 100);

  /* Strength of everything heard at a frequency, from 0 to 100 */
  const getStrength = (at) => {
    const strengths = STATIONS.map((station) =>
      getMatch(at, station.frequency, TUNING_RANGE) * getMatch(bearing, station.bearing, BEARING_RANGE));
    return Math.max(...strengths) * boost * 100;
  };

  const spectrum = Array.from({ length: SPECTRUM_RANGE * 4 + 1 }, (_, index) => {
    const at = frequency - SPECTRUM_RANGE + index / 2;
    return Math.max(getStrength(at), getStatic(at) * boost * 14);
  });

  // The stations are too far apart for more than one to be in range
  const nearest = STATIONS.find((station) => getMatch(frequency, station.frequency, TUNING_RANGE) > 0);
  const tuning = nearest ? getMatch(frequency, nearest.frequency, TUNING_RANGE) * 100 : 0;
  const alignment = nearest ? getMatch(bearing, nearest.bearing, BEARING_RANGE) * 100 : 0;
  const signal = getStrength(frequency);
  const station = signal > 0 && signal >= squelch ? nearest : undefined;

  const handleTune = (target) => {
    setFrequency(target.frequency);
    setBearing(target.bearing);
  };

  const getStatus = () => {
    if (isTransmitting) return <PulsatingText>Transmitting</PulsatingText>;
    return station ? `Receiving ${station.name}` : 'No signal';
  };

  return (
    <CrtScreen frameVariant="metal">
      <div style={{ ...stackStyle, gap: 22 }}>
        <div style={panelsStyle}>
          <Scope
            title="Incoming"
            level={station ? (signal / 100) * (volume / 100) : 0}
            accessibleLabel={station ? `Incoming voice from ${station.name}` : 'Incoming: silent'}
            grid
          />
          <Scope
            title="Spectrum"
            values={spectrum}
            min={0}
            max={100}
            thresholds={[{ value: squelch, label: 'Squelch' }]}
            accessibleLabel={`Signals near ${formatFrequency(frequency)}`}
            grid
          />
        </div>
        <Divider variant="accent">{getStatus()}</Divider>
        <div style={panelsStyle}>
          <Panel title="Receiver">
            <div style={stackStyle}>
              <div style={{ ...rowStyle, alignItems: 'end' }}>
                <Knob
                  title="Gain"
                  value={gain}
                  unit="%"
                  onChange={(event) => setGain(event.target.valueAsNumber)}
                />
                <Knob
                  title="Frequency"
                  size="large"
                  value={frequency}
                  min={410}
                  max={470}
                  step={0.5}
                  formatValue={formatFrequency}
                  onChange={(event) => setFrequency(event.target.valueAsNumber)}
                />
                <Knob
                  title="Squelch"
                  value={squelch}
                  unit="%"
                  onChange={(event) => setSquelch(event.target.valueAsNumber)}
                />
              </div>
              <FaderHorizontal
                title="Antenna bearing"
                value={bearing}
                min={-90}
                max={90}
                formatValue={formatBearing}
                onChange={(event) => setBearing(event.target.valueAsNumber)}
              />
            </div>
          </Panel>
          <Panel title="Signal strength" variant="accent">
            <div style={stackStyle}>
              {/* No sounds, as these go up and down all the time */}
              <div style={{ ...stackStyle, gap: 4 }}>
                <ProgressBasic title="Tuning" value={tuning} variant="squares" titleWidth={LABEL_WIDTH} sound={false} />
                <ProgressBasic title="Antenna" value={alignment} variant="squares" titleWidth={LABEL_WIDTH} sound={false} />
                <ProgressBasic title="Signal" value={signal} titleWidth={LABEL_WIDTH} sound={false} />
              </div>
              <Divider variant="dashed">Stations</Divider>
              <div style={{ ...rowStyle, gap: 12 }}>
                {STATIONS.map((item) => (
                  <Button
                    key={item.name}
                    size="small"
                    variant={item === station ? 'accent' : 'default'}
                    aria-pressed={item === station}
                    onClick={() => handleTune(item)}
                  >
                    {item.name}
                  </Button>
                ))}
              </div>
            </div>
          </Panel>
          <Panel title="Messages" variant="bracket">
            {/* The key starts a new message for each station, instead of adding to the last one */}
            <Terminal
              key={station?.name}
              accessibleLabel="Messages"
              lines={station?.lines ?? NO_SIGNAL_LINES}
              style={{ height: 200 }}
            />
          </Panel>
          <Panel title="Mixer" background="dots">
            <div style={{ ...rowStyle, alignItems: 'center' }}>
              <FaderVertical
                title="Volume"
                value={volume}
                unit="%"
                onChange={(event) => setVolume(event.target.valueAsNumber)}
              />
              <FaderVertical
                title="Mic"
                value={microphone}
                unit="%"
                onChange={(event) => setMicrophone(event.target.valueAsNumber)}
              />
              <FaderVertical
                title="Power"
                value={power}
                unit="%"
                onChange={(event) => setPower(event.target.valueAsNumber)}
              />
              <div style={{ ...stackStyle, flex: '1 1 160px', gap: 12 }}>
                <Scope
                  title="Outgoing"
                  level={isTransmitting ? (microphone / 100) * (power / 100) : 0}
                  accessibleLabel={`Outgoing: ${isTransmitting ? 'transmitting' : 'silent'}`}
                  style={{ height: 80 }}
                />
                <Button
                  variant={isTransmitting ? 'accent' : 'default'}
                  aria-pressed={isTransmitting}
                  onClick={() => setIsTransmitting(!isTransmitting)}
                >
                  Transmit
                </Button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </CrtScreen>
  );
};

export const Communications = {
  render: () => <CommunicationsDemo />,
};
