import { Handle } from 'reactflow';
import './node.css';

export const BaseNode = ({ title, handles = [], children }) => {
  return (
    <div className="node">
      {handles.map((h) => (  //Loops through the handles array
        <Handle                    //Creates a React Flow Handle for each configuration
          key={h.id}      //Required by React for lists.     .
          type={h.type}  
          position={h.position} //Where the handle appears on the node
          id={h.id}  //Used to uniquely identify connections
          style={h.style} //Inline CSS for customization
        />
      ))}

      <div className="node-header">{title}</div>
      <div className="node-body">{children}</div>         
    </div>
    // above code Renders whatever JSX is passed inside basenode
  );
};
