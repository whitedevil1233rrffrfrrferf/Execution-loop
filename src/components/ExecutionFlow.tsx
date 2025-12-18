import { useState, useEffect } from 'react';
import {
  ArrowRightLeft,
  Target,
  Inbox,
  Database,
} from 'lucide-react';

const TOTAL_TEST_CASES = 120;

const steps = [
  { id: 1, label: 'Interface', icon: ArrowRightLeft },
  { id: 2, label: 'Target', icon: Target },
  { id: 3, label: 'Response', icon: Inbox },
  { id: 4, label: 'Storage', icon: Database },
];

type StepStatus = 'pending' | 'running' | 'done';

export default function ExecutionFlow() {
  const [currentTestCase, setCurrentTestCase] = useState(1);
  const [currentStep, setCurrentStep] = useState<number | null>(null);
  const [running, setRunning] = useState(false);

  const progressPercent = Math.round(
    ((currentTestCase - 1) / TOTAL_TEST_CASES) * 100
  );

  useEffect(() => {
    if (!running) return;

    let stepIndex = 0;

    const runSteps = async () => {
      while (currentTestCase <= TOTAL_TEST_CASES) {
        for (stepIndex = 1; stepIndex <= steps.length; stepIndex++) {
          setCurrentStep(stepIndex);
          await delay(800);
        }

        // brief reset pause
        setCurrentStep(null);
        await delay(400);

        setCurrentTestCase((tc) => tc + 1);
      }

      setRunning(false);
    };

    runSteps();
  }, [running]);

  const getStepStatus = (stepId: number): StepStatus => {
    if (currentStep === null) return 'pending';
    if (stepId < currentStep) return 'done';
    if (stepId === currentStep) return 'running';
    return 'pending';
  };

  return (
    <div style={{ padding: 24, maxWidth: 900 }}>
      {/* Header */}
      <h2>Executing Test Cases</h2>
      <div style={{ marginBottom: 12, color: '#555' }}>
        TC-{String(currentTestCase).padStart(2, '0')} / {TOTAL_TEST_CASES}
      </div>

      {/* Overall Progress */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            height: 8,
            background: '#E5E7EB',
            borderRadius: 4,
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: '#22C55E',
              borderRadius: 4,
              transition: 'width 0.4s ease',
            }}
          />
        </div>
        <div style={{ fontSize: 12, marginTop: 4 }}>
          {progressPercent}%
        </div>
      </div>

      {/* Step Flow */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
        {steps.map((step) => {
          const status = getStepStatus(step.id);
          const Icon = step.icon;

          const colors = {
            pending: '#D1D5DB',
            running: '#FB923C',
            done: '#22C55E',
          };

          return (
            <div
              key={step.id}
              style={{
                flex: 1,
                padding: 16,
                borderRadius: 12,
                background: colors[status],
                color: '#111',
                textAlign: 'center',
                transition: 'background 0.3s ease',
              }}
            >
              <Icon size={28} />
              <div style={{ fontWeight: 600, marginTop: 8 }}>
                {step.id}. {step.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action */}
      <button
        disabled={running}
        onClick={() => {
          setCurrentTestCase(1);
          setCurrentStep(null);
          setRunning(true);
        }}
        style={{
          padding: '10px 20px',
          borderRadius: 8,
          border: 'none',
          background: '#2563EB',
          color: 'white',
          cursor: running ? 'not-allowed' : 'pointer',
        }}
      >
        Start Run
      </button>
    </div>
  );
}

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
