import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ContractData, FunctionData, VariableData, EventData } from './types';

const HandleStyle = { width: 8, height: 8, background: '#777' };

export const ContractNode = memo(({ data }: NodeProps<ContractData>) => {
  return (
    <Card className="min-w-[200px] border-2 border-blue-500 bg-white dark:bg-slate-900">
      <CardHeader className="p-3 pb-1">
        <CardTitle className="text-sm font-bold flex items-center justify-between">
          <span>📄 {data.name}</span>
          {data.isAbstract && <Badge variant="outline" className="text-[10px]">Abstract</Badge>}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-1 text-xs text-gray-500">
        {data.inheritance.length > 0 && <div>Inherits: {data.inheritance.join(', ')}</div>}
      </CardContent>
      <Handle type="source" position={Position.Bottom} style={HandleStyle} />
    </Card>
  );
});

export const FunctionNode = memo(({ data }: NodeProps<FunctionData>) => {
  return (
    <Card className="min-w-[180px] border-l-4 border-l-green-500 bg-white dark:bg-slate-900">
      <Handle type="target" position={Position.Top} style={HandleStyle} />
      <CardHeader className="p-2 pb-1">
        <CardTitle className="text-xs font-bold">ƒ {data.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-2 pt-0 text-[10px]">
        <div className="flex gap-1 mb-1">
          <Badge variant="secondary" className="text-[8px] px-1">{data.visibility}</Badge>
          <Badge variant="outline" className="text-[8px] px-1">{data.mutability}</Badge>
        </div>
        <div>Inputs: {data.inputs.map(i => i.type).join(', ') || 'None'}</div>
        <div>Outputs: {data.outputs.map(o => o.type).join(', ') || 'None'}</div>
      </CardContent>
    </Card>
  );
});

export const VariableNode = memo(({ data }: NodeProps<VariableData>) => {
  return (
    <Card className="min-w-[150px] border-l-4 border-l-purple-500 bg-white dark:bg-slate-900">
      <Handle type="target" position={Position.Top} style={HandleStyle} />
      <CardHeader className="p-2 pb-1">
        <CardTitle className="text-xs font-bold">📦 {data.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-2 pt-0 text-[10px]">
        <div className="font-mono text-purple-600">{data.dataType}</div>
        <Badge variant="secondary" className="text-[8px] px-1 mt-1">{data.visibility}</Badge>
      </CardContent>
    </Card>
  );
});

export const EventNode = memo(({ data }: NodeProps<EventData>) => {
  return (
    <Card className="min-w-[150px] border-l-4 border-l-orange-500 bg-white dark:bg-slate-900">
      <Handle type="target" position={Position.Top} style={HandleStyle} />
      <CardHeader className="p-2 pb-1">
        <CardTitle className="text-xs font-bold">📢 {data.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-2 pt-0 text-[10px]">
        <div>Args: {data.inputs.length}</div>
      </CardContent>
    </Card>
  );
});
