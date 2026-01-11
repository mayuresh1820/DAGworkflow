import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';


export const LoggerNode = ({ id }) => (
  <BaseNode
    title="Logger"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-in` },
    ]}
  >
    <span>Log value</span>
  </BaseNode>
);
