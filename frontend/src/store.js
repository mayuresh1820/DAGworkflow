// store.js

import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';

export const useStore = create((set, get) => ({
  // -----------------------------
  // State
  // -----------------------------
  nodes: [],
  edges: [],
  nodeIDs: {}, // ✅ REQUIRED (you were already using this)

  // -----------------------------
  // Node ID generator
  // -----------------------------
  getNodeID: (type) => { //React Flow requires unique node IDs
    const newIDs = { ...get().nodeIDs };

    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }

    newIDs[type] += 1;
    set({ nodeIDs: newIDs });

    return `${type}-${newIDs[type]}`;
     //This is essential for execution order, debugging, and backend validation.
  },

  // -----------------------------
  // Node operations
  // -----------------------------
  addNode: (node) => {  //Appends new node to graph,Used during drag-and-drop
    set({
      nodes: [...get().nodes, node],
    });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  // -----------------------------
  // Edge operations
  // -----------------------------
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          type: 'smoothstep',
          animated: true,
          markerEnd: {
            type: MarkerType.Arrow,
            height: '20px',
            width: '20px',
          },
        },
        get().edges
      ),
    });
  },

  // ✅ REQUIRED: allows safe edge cleanup
  setEdges: (updater) => {  //Your TextNode dynamically creates/removes handles.
    set((state) => ({       //When a variable is removed: Related edges must be deleted safely
      edges:
        typeof updater === 'function'
          ? updater(state.edges)
          : updater,
    }));
  },

  // -----------------------------
  // Node data update helper
  // -----------------------------
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              [fieldName]: fieldValue,
            },
          };
        }
        return node;
      }),
    });
  },
}));
