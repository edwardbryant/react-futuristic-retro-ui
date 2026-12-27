import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { CrtScreen } from '../components/CrtScreen';
import { Divider } from '../components/Divider';
import { IconButton } from '../components/IconButton';
import { Panel } from '../components/Panel';
import { ProgressBasic } from '../components/ProgressBasic';
import { ProgressModules } from '../components/ProgressModules';
import { ProgressTravel } from '../components/ProgressTravel';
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

const SpaceshipDemo = () => {
  const [distance, setDistance] = useState(62);
  const [isMoving, setIsMoving] = useState(false);
  const isTravelling = isMoving && distance < 100;

  useEffect(() => {
    if (!isTravelling) return undefined;
    const timer = setTimeout(() => setDistance(distance + 1), 120);
    return () => clearTimeout(timer);
  }, [isTravelling, distance]);

  // Sets out again from Earth
  const handleLaunch = () => {
    setDistance(0);
    setIsMoving(true);
  };

  // Carries on from wherever the ship is
  const handleEngage = () => setIsMoving(true);

  useHotkey('F1', handleLaunch);
  useHotkey('F2', handleEngage);

  return (
    <CrtScreen frameVariant="black">
      {/* minmax(0, 1fr) lets the content shrink to fit small windows */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 22 }}>
        <ProgressTravel
          name="Mastodon"
          origin="Earth"
          destination="Astraea-IV"
          value={distance}
          waypoints={WAYPOINTS}
        />
        <Divider variant="accent" />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: 24,
          }}
        >
          <Panel title="Life support" actions={<IconButton label="Close"><CloseIcon /></IconButton>}>
            <div style={{ display: 'grid', gap: 20 }}>
              <ProgressBasic label="Oxygen" value={98} />
              <ProgressBasic label="Fusion" value={74} variant="accent" />
              <ProgressBasic label="Shield" value={61} variant="squares" />
              <ProgressBasic label="Engine" value={86} variant="characters" />
            </div>
          </Panel>
          <Panel
            title="Cryo bay"
            variant="accent"
            actions={<IconButton label="Sound"><SoundOnIcon /></IconButton>}
          >
            <ProgressModules label="Pods online" rows={6} value={68} />
          </Panel>
        </div>
        <Divider>{isTravelling ? 'In transit' : 'Awaiting input'}</Divider>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
          <Button hotkey="F1" onClick={handleLaunch}>Launch</Button>
          <Button variant="accent" hotkey="F2" onClick={handleEngage}>Engage</Button>
          <Button variant="bracket">Diagnostics</Button>
          <Button loading>Scanning</Button>
          <Button variant="ghost" onClick={() => setIsMoving(false)}>Abort</Button>
        </div>
      </div>
    </CrtScreen>
  );
};

/* The scene in the README's screenshot, which uses the amber theme */
export const Spaceship = {
  render: () => <SpaceshipDemo />,
};
