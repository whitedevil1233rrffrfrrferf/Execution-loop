import { useState, useEffect } from 'react';
import ReactFlow, { Position } from 'reactflow';
import 'reactflow/dist/style.css';

const testCases = ['TC-01', 'TC-02', 'TC-03', 'TC-04', 'TC-05'];
const stages = ['Interface', 'Target', 'Response', 'DB'];

export default function ExecutionFlow() {
  const [activeTC, setActiveTC] = useState(0);
  const [activeStage, setActiveStage] = useState(-1);

  useEffect(() => {
    const run = async () => {
      for (let tc = 0; tc < testCases.length; tc++) {
        setActiveTC(tc);

        for (let s = 0; s < stages.length; s++) {
          setActiveStage(s);
          await new Promise((r) => setTimeout(r, 800));
        }

        setActiveStage(-1); // reset pipeline
        await new Promise((r) => setTimeout(r, 400));
      }
    };

    run();
  }, []);

  const nodes = [
    // Test case list
    ...testCases.map((tc, i) => ({
      id: `tc-${i}`,
      position: { x: 0, y: i * 70 },
      data: {
        label:
          i < activeTC
            ? `✓ ${tc}`
            : i === activeTC
            ? `▶ ${tc}`
            : tc,
      },
      style: {
        background:
          i < activeTC ? '#22C55E' : i === activeTC ? '#FB923C' : '#E5E7EB',
        padding: 8,
        width: 120,
      },
    })),

    // Pipeline
    ...stages.map((stage, i) => ({
      id: `stage-${i}`,
      position: { x: 300 + i * 160, y: 140 },
      data: { label: stage },
      targetPosition: Position.Left,
      sourcePosition: Position.Right,
      style: {
        background:
          i < activeStage
            ? '#22C55E'
            : i === activeStage
            ? '#FB923C'
            : '#E5E7EB',
        padding: 10,
        width: 130,
        textAlign: 'center',
      },
    })),
  ];

  const edges = [
    {
      id: 'tc-pointer',
      source: `tc-${activeTC}`,
      target: 'stage-0',
      animated: true,
    },
    ...stages.slice(1).map((_, i) => ({
      id: `e-${i}`,
      source: `stage-${i}`,
      target: `stage-${i + 1}`,
      animated: true,
    })),
  ];

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow nodes={nodes} edges={edges} fitView />
    </div>
  );
}
