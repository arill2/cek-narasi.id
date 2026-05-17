import React from 'react';
import { getBezierPath, EdgeLabelRenderer } from 'reactflow';

const EdgeConnector = React.memo(function EdgeConnector({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
  markerEnd,
}) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <path
        id={id}
        className="graph-edge react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
        style={{
          strokeWidth: 1.5,
          fill:        'none',
          opacity:     0.6,
          ...style,
        }}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position:  'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              fontSize:  9,
              color:     style.stroke || '#888780',
              padding:   '2px 6px',
              borderRadius: 4,
              background:   'rgba(26,26,24,0.8)',
              pointerEvents: 'none',
            }}
            className="nodrag nopan"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
});

export default EdgeConnector;
