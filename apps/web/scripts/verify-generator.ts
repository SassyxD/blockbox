import { generateSolidity } from '../components/builder/generator';
import { Node, Edge } from 'reactflow';

const nodes: Node[] = [
  { 
    id: '1', 
    type: 'contract', 
    position: { x: 0, y: 0 }, 
    data: { 
      name: 'TestContract', 
      type: 'contract', 
      isAbstract: false, 
      inheritance: [] 
    } 
  },
  { 
    id: '2', 
    type: 'variable', 
    position: { x: 0, y: 0 }, 
    data: { 
      name: 'myVar', 
      type: 'variable', 
      dataType: 'uint256', 
      visibility: 'public' 
    } 
  },
  { 
    id: '3', 
    type: 'function', 
    position: { x: 0, y: 0 }, 
    data: { 
      name: 'myFunc', 
      type: 'function', 
      visibility: 'external', 
      mutability: 'view', 
      inputs: [{ name: 'a', type: 'uint256' }], 
      outputs: [{ name: '', type: 'uint256' }] 
    } 
  }
];

const edges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' }
];

console.log('Testing Solidity Generator...');
const code = generateSolidity(nodes, edges);
console.log('Generated Code:');
console.log(code);

if (code.includes('contract TestContract') && 
    code.includes('uint256 public myVar;') && 
    code.includes('function myFunc(uint256 a) external view returns (uint256)')) {
  console.log('✅ Verification Passed!');
} else {
  console.error('❌ Verification Failed!');
  process.exit(1);
}
