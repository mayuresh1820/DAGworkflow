import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';


export const MergeNode = ({ id }) => (
  <BaseNode
    title="Merge"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-a`, style: { top: '33%' } },
      { type: 'target', position: Position.Left, id: `${id}-b`, style: { top: '66%' } },
      { type: 'source', position: Position.Right, id: `${id}-out` },
    ]}
  >
    <span>Merge inputs</span>
  </BaseNode>
);
