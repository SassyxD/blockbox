'use client';

import React, { useCallback, useMemo, useState } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ContractNode, FunctionNode, VariableNode, EventNode } from './CustomNodes';
import { generateSolidity } from './generator';
import { Button } from '@/components/ui/button';
import { Download, Play } from 'lucide-react';

const initialNodes: Node[] = [
  { 
    id: '1', 
    type: 'contract', 
    position: { x: 250, y: 0 }, 
    data: { 
      label: 'MyContract', 
      name: 'MyContract', 
      type: 'contract', 
      isAbstract: false, 
      inheritance: [] 
    } 
  },
  { 
    id: '2', 
    type: 'variable', 
    position: { x: 100, y: 200 }, 
    data: { 
      label: 'owner', 
      name: 'owner', 
      type: 'variable', 
      dataType: 'address', 
      visibility: 'public',
      initialValue: ''
    } 
  },
  { 
    id: '3', 
    type: 'function', 
    position: { x: 400, y: 200 }, 
    data: { 
      label: 'constructor', 
      name: 'constructor', 
      type: 'function', 
      visibility: 'public', 
      mutability: 'nonpayable', 
      inputs: [], 
      outputs: [] 
    } 
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' },
];

export default function ContractBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [code, setCode] = useState('');

  const nodeTypes = useMemo<NodeTypes>(() => ({
    contract: ContractNode,
    function: FunctionNode,
    variable: VariableNode,
    event: EventNode,
  }), []);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const handleGenerate = () => {
    const generatedCode = generateSolidity(nodes, edges);
    setCode(generatedCode);
  };

  const handleSave = async () => {
    try {
      const response = await fetch('http://localhost:3000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'My Project', // TODO: Allow user to name project
          data: { nodes, edges },
        }),
      });
      if (response.ok) {
        alert('Project saved successfully!');
      } else {
        alert('Failed to save project');
      }
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Error saving project');
    }
  };

  const handleCompile = async () => {
    const generatedCode = generateSolidity(nodes, edges);
    try {
      const response = await fetch('http://localhost:3000/projects/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: generatedCode }),
      });
      const result = await response.json();
      if (result.errors) {
        alert('Compilation Failed: ' + JSON.stringify(result.errors));
      } else {
        alert('Compilation Successful!');
        console.log('Compilation Result:', result);
      }
    } catch (error) {
      console.error('Error compiling:', error);
      alert('Error compiling contract');
    }
  };

  return (
    <div className="flex gap-4 h-[80vh]">
      <div className="flex-1 relative border rounded-lg bg-slate-50 dark:bg-slate-950">
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <Button onClick={handleSave} size="sm" variant="secondary">
            Save
          </Button>
          <Button onClick={handleCompile} size="sm" variant="outline">
            Compile
          </Button>
          <Button onClick={handleGenerate} size="sm">
            <Play className="w-4 h-4 mr-2" />
            Generate Code
          </Button>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <MiniMap />
          <Background gap={12} size={1} />
        </ReactFlow>
      </div>
      
      <div className="w-1/3 border rounded-lg bg-slate-900 text-slate-50 p-4 overflow-auto font-mono text-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Generated Solidity</h3>
          <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(code)}>
            <Download className="w-4 h-4" />
          </Button>
        </div>
        <pre>{code || '// Click Generate to see code'}</pre>
      </div>
    </div>
  );
}
