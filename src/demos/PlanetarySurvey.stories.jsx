import { useEffect, useState } from 'react';
import { Background } from '../components/Background';
import { Button } from '../components/Button';
import { Divider } from '../components/Divider';
import { List } from '../components/List';
import { Panel } from '../components/Panel';
import { Planet } from '../components/Planet';
import { ProgressModules } from '../components/ProgressModules';
import { SpecList } from '../components/SpecList';
import { Terrain } from '../components/Terrain';

const meta = {
  title: 'Demos/Planetary Survey',
  // A whole page rather than one component, so it has no Docs page or controls
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true }
  },
};

export default meta;

/* `spin` and `scale` are for the Planet, and `hills` is for the Terrain */
const WORLDS = [
  {
    name: 'Astraea-IV',
    spin: 1,
    scale: 0.8,
    hills: 0.5,
    details: [
      { label: 'Gravity', value: '0.9 g' },
      { label: 'Day', value: '26 hours' },
      { label: 'Surface', value: '-12°C' },
      { label: 'Air', value: 'Thin' },
    ],
    findings: ['Frozen lake', 'Iron-rich ridges', 'Abandoned outpost'],
  },
  {
    name: 'Corvus Minor',
    spin: 2.5,
    scale: 0.55,
    hills: 1,
    details: [
      { label: 'Gravity', value: '0.3 g' },
      { label: 'Day', value: '9 hours' },
      { label: 'Surface', value: '-140°C' },
      { label: 'Air', value: 'None' },
    ],
    findings: ['Impact craters', 'Cobalt deposits', 'Deep caves'],
  },
  {
    name: 'Thessaly',
    spin: -0.5,
    scale: 1.1,
    hills: 0.15,
    details: [
      { label: 'Gravity', value: '1.4 g' },
      { label: 'Day', value: '61 hours' },
      { label: 'Surface', value: '48°C' },
      { label: 'Air', value: 'Dense' },
    ],
    findings: ['Salt flats', 'Buried river', 'Moving lights'],
  },
];

/* How much of the map is done when each finding turns up, as a percentage */
const FINDING_STEPS = [25, 60, 100];

const MAX_ALTITUDE = 1000;

/* The probe gently climbs and dips as it goes, from 0 (the ground) to 1 */
const getAltitude = (mapped) => 0.5 + 0.25 * Math.sin(mapped / 8);

/* minmax(0, 1fr) lets the content shrink to fit small windows */
const stackStyle = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24 };

const panelsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
  gap: 24,
};

const pageStyle = { ...stackStyle, boxSizing: 'border-box', maxWidth: 1200, margin: '0 auto', padding: 24 };

const headerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
};

const headingStyle = {
  margin: 0,
  color: 'var(--fr-theme-200)',
  font: '2.5rem/1 var(--fr-font-display)',
};

const PlanetarySurveyDemo = () => {
  const [world, setWorld] = useState(WORLDS[0]);
  const [mapped, setMapped] = useState(35);
  const [isFlying, setIsFlying] = useState(false);
  const isDone = mapped >= 100;
  const isSurveying = isFlying && !isDone;

  useEffect(() => {
    if (!isSurveying) return undefined;
    const timer = setTimeout(() => setMapped(mapped + 1), 200);
    return () => clearTimeout(timer);
  }, [isSurveying, mapped]);

  const handleWorldChange = (next) => {
    setWorld(next);
    setMapped(0);
    setIsFlying(false);
  };

  // Starts again from nothing once the whole map is done
  const handleSurvey = () => {
    if (isDone) setMapped(0);
    setIsFlying(!isSurveying);
  };

  const getStatus = () => {
    if (isDone) return 'Survey complete';
    return isSurveying ? 'Probe surveying' : 'Probe hovering';
  };

  const getAction = () => {
    if (isDone) return 'Survey again';
    return isSurveying ? 'Pause probe' : 'Launch probe';
  };

  const altitude = getAltitude(mapped);
  const findings = world.findings.filter((_, index) => mapped >= FINDING_STEPS[index]);

  return (
    <Background variant="stars" fullPage>
      <main style={pageStyle}>
        <header style={headerStyle}>
          <h1 style={headingStyle}>Planetary survey</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {WORLDS.map((item) => (
              <Button
                key={item.name}
                size="small"
                variant={item === world ? 'accent' : 'default'}
                aria-pressed={item === world}
                onClick={() => handleWorldChange(item)}
              >
                {item.name}
              </Button>
            ))}
          </div>
        </header>
        <Terrain
          title="Probe camera"
          headingLevel={2}
          accessibleLabel={`Probe camera over ${world.name}`}
          speed={isSurveying ? 1.5 : 0}
          hills={world.hills}
          reading={{ value: altitude, label: `${Math.round(altitude * MAX_ALTITUDE)} m` }}
          stars
          crosshair
          style={{ height: 340 }}
        />
        <Divider variant="accent">{getStatus()}</Divider>
        <div style={panelsStyle}>
          <Planet
            title={world.name}
            headingLevel={2}
            accessibleLabel={`${world.name} from orbit`}
            speed={world.spin}
            scale={world.scale}
            stars
            style={{ height: '100%', minHeight: 260 }}
          />
          <Panel title="Survey" headingLevel={2} background="3d-grid">
            <div style={stackStyle}>
              <ProgressModules title="Area mapped" value={mapped} rows={5} />
              <Button onClick={handleSurvey}>{getAction()}</Button>
            </div>
          </Panel>
          <Panel title="Data" headingLevel={2} variant="bracket">
            <div style={stackStyle}>
              <SpecList title="Conditions" items={world.details} />
              <List title="Findings" items={findings.length > 0 ? findings : ['Nothing yet']} />
            </div>
          </Panel>
        </div>
      </main>
    </Background>
  );
};

export const PlanetarySurvey = {
  render: () => <PlanetarySurveyDemo />,
};
