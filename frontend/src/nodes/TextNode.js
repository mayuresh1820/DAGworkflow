import { useState, useEffect, useMemo, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

const VARIABLE_REGEX = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const textareaRef = useRef(null);
  const prevVariablesRef = useRef([]);

  // const edges = useStore((s) => s.edges);
  const setEdges = useStore((s) => s.setEdges); //This gives you direct control over connections

  // -----------------------------
  // Auto-resize textarea
  // -----------------------------
  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = 'auto'; //Textarea grows with content,No scrollbars
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  }, [text]);

  // -----------------------------
  // Extract variables
  // -----------------------------
  const variables = useMemo(() => { //useMemo prevents unnecessary recalculation
    const found = new Set(); //no duplicates
    let match;
    while ((match = VARIABLE_REGEX.exec(text))) { //scans text for variables
      found.add(match[1]);
    }
    return Array.from(found);
  }, [text]);

  // -----------------------------
  // Cleanup edges for removed variables
  // -----------------------------
  useEffect(() => {
    const prevVars = prevVariablesRef.current;
    const removed = prevVars.filter((v) => !variables.includes(v));

    if (removed.length > 0) { //If user deletes {{score}}:then The handle disappearsThe handle disappears and The edge must also disappear
      setEdges((eds) =>
        eds.filter(
          (e) =>
            !(
              e.target === id &&
              removed.some(
                (v) => e.targetHandle === `${id}-${v}`
              )
            )
        )
      );
    }

    prevVariablesRef.current = variables;
  }, [variables, id, setEdges]);

  // -----------------------------
  // Build handles
  // -----------------------------
  const handles = [
    ...variables.map((variable, index) => ({ //Each variable becomes an input handle
      type: 'target',
      position: Position.Left,
      id: `${id}-${variable}`,
      style: {
        top: 48 + index * 24, // stable pixel positioning
      },
    })),
    {
      type: 'source',
      position: Position.Right,
      id: `${id}-output`,
    },
  ];

  return (
    <BaseNode title="Text" handles={handles}>
      <textarea //Controlled input,Auto-resizing
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text with {{variables}}"
        style={{
          width: '100%',
          resize: 'none',
          overflow: 'hidden',
        }}
      />

      {variables.length > 0 && ( //This improves discoverability and debugging.
        <div className="variable-list">
          {variables.map((v) => (
            <div key={v} className="variable-item">
              {v}
            </div>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
