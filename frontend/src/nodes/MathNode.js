import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';


export const MathNode = ({ id }) => (
  <BaseNode
    title="Math"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-x`, style: { top: '33%' } },
      { type: 'target', position: Position.Left, id: `${id}-y`, style: { top: '66%' } },
      { type: 'source', position: Position.Right, id: `${id}-result` },
    ]}
  >
    <select>
      <option>+</option>
      <option>-</option>
      <option>*</option>
      <option>/</option>
    </select>
  </BaseNode>
);
