/**
 * GraphView - DAG visualization of the argument tree.
 * Uses React Flow for rendering and interaction.
 */

import { memo, useMemo, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useNavigationStore, useUIStore } from '@/store';
import { MOCK_ARGUMENTS } from '@/data';
import { argumentsToNodes, argumentsToEdges } from '@/lib';
import { graphNodeTypes } from './ArgumentNode';
import type { GraphNode, GraphEdge } from '@/types';

/** Inner component that uses React Flow hooks */
const GraphViewInner = memo(() => {
  const context = useNavigationStore(s => s.context);
  const loadContext = useNavigationStore(s => s.loadContext);
  const setActiveView = useUIStore(s => s.setActiveView);
  
  const { fitView, setCenter } = useReactFlow();
  
  const focusedId = context?.focus.id ?? null;

  // Convert arguments to React Flow format
  const nodes = useMemo(() => 
    argumentsToNodes(MOCK_ARGUMENTS, focusedId),
    [focusedId]
  );
  
  const edges = useMemo(() => 
    argumentsToEdges(MOCK_ARGUMENTS, focusedId),
    [focusedId]
  );

  // Center on focused node when it changes
  useEffect(() => {
    if (focusedId) {
      const node = nodes.find(n => n.id === focusedId);
      if (node) {
        setTimeout(() => {
          setCenter(
            node.position.x + 140, // Half of node width
            node.position.y + 60,  // Half of node height
            { zoom: 0.9, duration: 500 }
          );
        }, 100);
      }
    }
  }, [focusedId, nodes, setCenter]);

  // Handle node click - navigate to that argument
  const handleNodeClick = useCallback((_event: React.MouseEvent, node: GraphNode) => {
    loadContext(node.id);
  }, [loadContext]);

  // Handle node double-click - switch to reel view
  const handleNodeDoubleClick = useCallback((_event: React.MouseEvent, node: GraphNode) => {
    loadContext(node.id);
    setActiveView('reel');
  }, [loadContext, setActiveView]);

  // Initial fit view
  useEffect(() => {
    const timer = setTimeout(() => {
      fitView({ padding: 0.2, duration: 300 });
    }, 100);
    return () => clearTimeout(timer);
  }, [fitView]);

  return (
    <ReactFlow<GraphNode, GraphEdge>
      nodes={nodes}
      edges={edges}
      nodeTypes={graphNodeTypes}
      onNodeClick={handleNodeClick}
      onNodeDoubleClick={handleNodeDoubleClick}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      minZoom={0.1}
      maxZoom={1.5}
      defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
      proOptions={{ hideAttribution: true }}
      className="bg-neutral-950"
    >
      {/* Background pattern */}
      <Background 
        color="#262626" 
        gap={24} 
        size={1}
      />
      
      {/* Zoom controls */}
      <Controls 
        showInteractive={false}
        className="!bg-neutral-900 !border-neutral-700 !rounded-lg !shadow-xl"
      />
      
      {/* Minimap */}
      <MiniMap
        nodeColor={(node) => {
          const data = node.data as { isFocused?: boolean; status?: string };
          if (data.isFocused) return '#ffffff';
          if (data.status === 'accepted') return '#f59e0b';
          if (data.status === 'flagged') return '#ef4444';
          return '#525252';
        }}
        maskColor="rgba(0, 0, 0, 0.8)"
        className="!bg-neutral-900 !border-neutral-700 !rounded-lg"
      />
    </ReactFlow>
  );
});

GraphViewInner.displayName = 'GraphViewInner';

/** Wrapper component that provides React Flow context */
export const GraphView = memo(() => {
  return (
    <div className="h-full w-full">
      <ReactFlowProvider>
        <GraphViewInner />
      </ReactFlowProvider>
    </div>
  );
});

GraphView.displayName = 'GraphView';
