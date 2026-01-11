import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';


export const DelayNode = ({ id }) => (//this node represents wait for some time, then continue logic
  <BaseNode                       //This is a linear node (1 in → 1 out), unlike the branching ConditionNode
    title="Delay"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-in` },
      { type: 'source', position: Position.Right, id: `${id}-out` },
    ]}
  >
    <input type="number" placeholder="ms" />
  </BaseNode>
);
