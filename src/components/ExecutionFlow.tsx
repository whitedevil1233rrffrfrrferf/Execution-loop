import React, { useState, useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  applyNodeChanges,
  applyEdgeChanges,
  Node,
  Edge,
  NodeChange,
  EdgeChange
} from "reactflow";
import 'reactflow/dist/style.css';

const initialNodes: Node[] = [
  { id: "1", data: { label: "Interface Manager" }, position: { x: 50, y: 50 }, style: { background: "gray", color: "#fff", padding: 10 } },
  { id: "2", data: { label: "Routing" }, position: { x: 250, y: 50 }, style: { background: "gray", color: "#fff", padding: 10 } },
  { id: "3", data: { label: "Target Invocation" }, position: { x: 450, y: 50 }, style: { background: "gray", color: "#fff", padding: 10 } },
  { id: "4", data: { label: "Response Collection" }, position: { x: 650, y: 50 }, style: { background: "gray", color: "#fff", padding: 10 } },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
  { id: "e3-4", source: "3", target: "4", animated: true },
  { id: "e4-1", source: "4", target: "1", animated: true }, // loop back
];

export default function ExecutionFlow() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const startRun = async () => {
  for (let i = 0; i < nodes.length; i++) {
    setNodes((nds) =>
      nds.map((n, idx) => ({
        ...n,
        style: { ...(n.style || {}), background: idx === i ? "orange" : (n.style?.background || "gray") },
      }))
    );

    await new Promise((res) => setTimeout(res, 1000));

    setNodes((nds) =>
      nds.map((n, idx) => ({
        ...n,
        style: { ...(n.style || {}), background: idx === i ? "green" : (n.style?.background || "gray") },
      }))
    );
  }
};

  return (
    <div style={{ height: 300, width: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap nodeColor={(n: Node) => n.style?.background as string} />
      </ReactFlow>
      <button onClick={startRun} style={{ marginTop: 10, padding: "8px 16px" }}>
        Start Run
      </button>
    </div>
  );
}
