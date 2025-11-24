import { Edge, Node } from 'reactflow';
import { ContractData, FunctionData, VariableData, EventData } from './types';

export function generateSolidity(nodes: Node[], edges: Edge[]): string {
  const contractNode = nodes.find((n) => n.type === 'contract');
  if (!contractNode) return '// No contract definition found';

  const data = contractNode.data as ContractData;
  const inheritance = data.inheritance.length > 0 ? ` is ${data.inheritance.join(', ')}` : '';
  
  let code = `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\n`;
  code += `${data.isAbstract ? 'abstract ' : ''}contract ${data.name}${inheritance} {\n`;

  // Find connected nodes
  const connectedEdges = edges.filter((e) => e.source === contractNode.id);
  const connectedNodeIds = connectedEdges.map((e) => e.target);
  const children = nodes.filter((n) => connectedNodeIds.includes(n.id));

  // 1. Variables
  const variables = children.filter((n) => n.type === 'variable');
  variables.forEach((n) => {
    const v = n.data as VariableData;
    code += `    ${v.dataType} ${v.visibility} ${v.name};\n`;
  });
  if (variables.length > 0) code += '\n';

  // 2. Events
  const events = children.filter((n) => n.type === 'event');
  events.forEach((n) => {
    const e = n.data as EventData;
    const args = e.inputs.map((i) => `${i.type} ${i.indexed ? 'indexed ' : ''}${i.name}`).join(', ');
    code += `    event ${e.name}(${args});\n`;
  });
  if (events.length > 0) code += '\n';

  // 3. Functions
  const functions = children.filter((n) => n.type === 'function');
  functions.forEach((n) => {
    const f = n.data as FunctionData;
    const inputs = f.inputs.map((i) => `${i.type} ${i.name}`).join(', ');
    const outputs = f.outputs.length > 0 
      ? ` returns (${f.outputs.map((o) => `${o.type}${o.name ? ' ' + o.name : ''}`).join(', ')})` 
      : '';
    
    code += `    function ${f.name}(${inputs}) ${f.visibility} ${f.mutability}${outputs} {\n`;
    code += `        // Logic goes here\n`;
    code += `    }\n\n`;
  });

  code += `}`;
  return code;
}
