import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';


export const ConditionNode = ({ id }) => ( //Defines a stateless functional component called ConditionNode
  
  <BaseNode //The visual layout (header + body) comes from BaseNode
    title="Condition"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-in` },
      { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '33%' } },
      { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '66%' } },
    ]}
  >
    <span>if / else</span>
  </BaseNode>
);
