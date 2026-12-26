import { useEffect, useState } from 'react';
import { Button } from '../../components/Button';

const STEPS = 128;

const StartButtonDemo = ({ Story, args }) => {
  const [step, setStep] = useState(0);
  const isRunning = step > 0 && step < STEPS;

  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = setTimeout(() => setStep(step + 1), 40 + Math.random() * 100);
    return () => clearTimeout(timer);
  }, [isRunning, step]);

  return (
    <div style={{ display: 'grid', justifyItems: 'start', gap: 24 }}>
      <Button disabled={isRunning} onClick={() => setStep(1)}>
        {step === STEPS ? 'Run again' : 'Start'}
      </Button>
      <div style={{ width: '100%' }}>
        <Story args={{ ...args, value: step, max: STEPS }} />
      </div>
    </div>
  );
};

export default StartButtonDemo;
