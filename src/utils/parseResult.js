/**
 * Parses AI JSON response into React Flow nodes + edges format.
 * @param {Object} result - Groq AI result
 * @returns {{ nodes: Array, edges: Array }}
 */
export function parseResultToGraph(result) {
  if (!result) return { nodes: [], edges: [] };

  const centerX = 400;
  const centerY = 300;
  // Use ellipse to give more horizontal room since nodes are wider than they are tall
  const radiusX = 550;
  const radiusY = 350;

  const { sources = [] } = result;

  // Center node (the claim)
  const centerNode = {
    id:       'center',
    type:     'centerNode',
    position: { x: centerX - 120, y: centerY - 60 },
    data: {
      label:       result.claim,
      status:      result.status,
      confidence:  result.confidence,
      statusLabel: statusLabel(result.status),
    },
    draggable: false,
  };

  // Source nodes arranged in an ellipse
  const sourceNodes = sources.map((source, i) => {
    // Distribute nodes evenly around the ellipse
    const angle = (i / sources.length) * 2 * Math.PI - Math.PI / 2;
    // Nodes are ~180px wide and ~120px tall
    const x     = centerX + radiusX * Math.cos(angle) - 90;
    const y     = centerY + radiusY * Math.sin(angle) - 60;

    return {
      id:       `source-${i}`,
      type:     'sourceNode',
      position: { x, y },
      data: {
        ...source,
        statusLabel: statusLabel(source.status),
        index: i,
      },
    };
  });

  // Edges: center → each source
  const edges = sources.map((source, i) => ({
    id:            `edge-${i}`,
    source:        'center',
    target:        `source-${i}`,
    type:          'smoothstep',
    animated:      source.status === 'dikonfirmasi',
    style:         edgeStyleByStatus(source.status),
    className:     'graph-edge',
  }));

  return {
    nodes: [centerNode, ...sourceNodes],
    edges,
  };
}

function statusLabel(status) {
  const labels = {
    valid:          'Valid',
    sebagian:       'Sebagian',
    diragukan:      'Diragukan',
    hoaks:          'Hoaks',
    dikonfirmasi:   'Dikonfirmasi',
    tidak_relevan:  'Tidak Relevan',
    dibantah:       'Dibantah',
  };
  return labels[status] || status;
}

function edgeStyleByStatus(status) {
  const styles = {
    dikonfirmasi:  { stroke: '#1D9E75', strokeWidth: 2 },
    sebagian:      { stroke: '#BA7517', strokeWidth: 1.5, strokeDasharray: '5 3' },
    tidak_relevan: { stroke: '#888780', strokeWidth: 1,   strokeDasharray: '3 4' },
    dibantah:      { stroke: '#E24B4A', strokeWidth: 2 },
  };
  return styles[status] || styles.tidak_relevan;
}
