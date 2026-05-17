import { useEffect, useMemo, useCallback, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';

import anime from 'animejs';
import { gsap } from '@/lib/gsap';
import { parseResultToGraph } from '@/utils/parseResult';
import CenterNode      from './CenterNode';
import SourceNode      from './SourceNode';
import EdgeConnector   from './EdgeConnector';
import NodeDetailModal from './NodeDetailModal';

const nodeTypes = {
  centerNode: CenterNode,
  sourceNode: SourceNode,
};

const edgeTypes = {
  custom: EdgeConnector,
};

const defaultEdgeOptions = {
  type: 'smoothstep',
};

export default function GraphCanvas({ result, loading }) {
  const [selectedNode, setSelectedNode] = useState(null);

  const { nodes: initNodes, edges: initEdges } = useMemo(
    () => parseResultToGraph(result),
    [result]
  );

  // Inject onNodeClick callback into every source node's data
  const nodesWithCallback = useMemo(() =>
    initNodes.map((n) =>
      n.type === 'sourceNode'
        ? { ...n, data: { ...n.data, onNodeClick: setSelectedNode } }
        : n
    ),
    [initNodes]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(nodesWithCallback);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initEdges);

  // Update nodes/edges when result changes
  useEffect(() => {
    setNodes(nodesWithCallback);
    setEdges(initEdges);
  }, [nodesWithCallback, initEdges, setNodes, setEdges]);

  // GSAP entrance animations
  useEffect(() => {
    if (!result) return;

    const ctx = gsap.context(() => {
      gsap.from('.graph-center-node', {
        scale:   0.9,
        y:       60,
        opacity: 0,
        duration: 1.5,
        ease:    'power3.out',
        delay:   0.2,
      });

      gsap.from('.graph-source-node', {
        scale:   0.95,
        y:       40,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease:    'power3.out',
        delay:   0.6,
      });

      gsap.from('.graph-edge', {
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        delay: 0.8,
      });
    });

    return () => ctx.revert();
  }, [result]);

  const onInit = useCallback((instance) => {
    setTimeout(() => instance.fitView({ padding: 0.2 }), 100);
  }, []);

  // Anime.js Loading Animation
  useEffect(() => {
    if (!loading) return;

    const tl = anime.timeline({ loop: true });

    tl.add({
      targets: '.loading-dot',
      scale: [1, 2, 1],
      opacity: [1, 0.5, 1],
      duration: 1000,
      easing: 'easeInOutQuad',
    })
    .add({
      targets: '.loading-scan-line',
      translateY: ['-100%', '400px'],
      duration: 1500,
      easing: 'linear',
    }, '-=1000');

    const glitch = anime({
      targets: '.loading-text',
      opacity: [1, 0.8, 1, 0.5, 1],
      duration: 500,
      easing: 'steps(4)',
      loop: true,
      direction: 'alternate',
    });

    return () => {
      tl.pause();
      glitch.pause();
    };
  }, [loading]);

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-dot-matrix bg-gray-900 overflow-hidden relative">
        <div className="text-center w-[350px] border border-teal-400/30 bg-gray-900 p-10 relative shadow-[6px_6px_0_0_#D4FF33]">
          <div className="loading-scan-line absolute top-0 left-0 w-full h-[2px] bg-teal-400 blur-[1px] opacity-80" />
          <div className="w-16 h-16 mb-6 mx-auto border-2 border-teal-400 rounded-none flex items-center justify-center relative">
            <div className="absolute inset-0 bg-teal-400/10" />
            <div className="loading-dot w-4 h-4 bg-teal-400 rounded-none" />
          </div>
          <p className="loading-text text-teal-400 font-mono text-sm tracking-widest uppercase mb-3">AI Engine Active</p>
          <p className="text-gray-500 font-serif italic text-sm">Mengekstrak klaim dan mencocokkan pola data...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-dot-matrix bg-gray-900">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-none border border-teal-400 bg-teal-400/5 flex items-center justify-center mx-auto shadow-[4px_4px_0_0_#D4FF33]">
            <svg width="28" height="28" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="#D4FF33" strokeWidth="1.2" strokeLinejoin="round"/>
              <path d="M6 9L8 11L12 7" stroke="#D4FF33" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-gray-500 font-serif italic text-sm pt-4">Sistem siap menganalisis klaim.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        onInit={onInit}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.4}
        maxZoom={2}
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
        panOnDrag={[1, 2]}
        selectNodesOnDrag={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="rgba(255,255,255,0.1)" />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(node) => {
            if (node.type === 'centerNode') return '#D4FF33';
            const status = node.data?.status;
            const colors = {
              dikonfirmasi:  '#1D9E75',
              sebagian:      '#BA7517',
              tidak_relevan: '#888780',
              dibantah:      '#E24B4A',
            };
            return colors[status] || '#888780';
          }}
          maskColor="rgba(10,10,10,0.8)"
          style={{ background: '#0A0A0A', borderRadius: 0, border: '1px solid rgba(255,255,255,0.1)' }}
          className="react-flow__minimap-custom"
        />
      </ReactFlow>

      {/* Node Detail Modal */}
      {selectedNode && (
        <NodeDetailModal
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
        />
      )}
    </>
  );
}
