export type NodeType = 'contract' | 'function' | 'event' | 'variable';

export interface NodeData {
  label: string;
  type: NodeType;
  [key: string]: any;
}

export interface ContractData extends NodeData {
  type: 'contract';
  name: string;
  isAbstract: boolean;
  inheritance: string[];
}

export interface FunctionData extends NodeData {
  type: 'function';
  name: string;
  visibility: 'public' | 'private' | 'internal' | 'external';
  mutability: 'pure' | 'view' | 'payable' | 'nonpayable';
  inputs: { name: string; type: string }[];
  outputs: { name: string; type: string }[];
}

export interface VariableData extends NodeData {
  type: 'variable';
  name: string;
  dataType: string;
  visibility: 'public' | 'private' | 'internal';
  initialValue?: string;
}

export interface EventData extends NodeData {
  type: 'event';
  name: string;
  inputs: { name: string; type: string; indexed: boolean }[];
}
