// import './submit.css';

// export const SubmitButton = () => (
//   <div className="submit-wrapper">
//     <button className="submit-button">Submit</button>
//   </div>
// );
import './submit.css';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      alert(
        `Pipeline Analysis\n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
      );
    } catch (err) {
      alert('Failed to submit pipeline');
      console.error(err);
    }
  };

  return (
    <div className="submit-wrapper">
      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
