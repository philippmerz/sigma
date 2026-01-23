/**
 * Pure utility functions for graph layout and transformation.
 * Converts argument tree to React Flow nodes and edges.
 */

import type { 
  Argument, 
  ArgumentId, 
  GraphNode, 
  GraphEdge, 
  GraphNodeData,
  GraphLayout 
} from '@/types';
import { calculateWeightedScore } from './argument-utils';

/** Default layout configuration */
export const DEFAULT_GRAPH_LAYOUT: GraphLayout = {
  nodeWidth: 280,
  nodeHeight: 120,
  horizontalSpacing: 80,
  verticalSpacing: 150,
};

/** Calculate depth of each node in the tree */
export const calculateDepths = (
  arguments_: readonly Argument[]
): Map<ArgumentId, number> => {
  const depths = new Map<ArgumentId, number>();
  const childrenMap = new Map<ArgumentId | null, Argument[]>();
  
  // Build children map
  for (const arg of arguments_) {
    const children = childrenMap.get(arg.parentId) ?? [];
    children.push(arg);
    childrenMap.set(arg.parentId, children);
  }
  
  // BFS to calculate depths
  const roots = childrenMap.get(null) ?? [];
  const queue: Array<{ arg: Argument; depth: number }> = 
    roots.map(arg => ({ arg, depth: 0 }));
  
  while (queue.length > 0) {
    const { arg, depth } = queue.shift()!;
    depths.set(arg.id, depth);
    
    const children = childrenMap.get(arg.id) ?? [];
    for (const child of children) {
      queue.push({ arg: child, depth: depth + 1 });
    }
  }
  
  return depths;
};

/** Calculate horizontal positions for nodes at each depth level */
export const calculateHorizontalPositions = (
  arguments_: readonly Argument[],
  depths: Map<ArgumentId, number>,
  layout: GraphLayout = DEFAULT_GRAPH_LAYOUT
): Map<ArgumentId, number> => {
  const positions = new Map<ArgumentId, number>();
  
  // Group nodes by depth
  const nodesByDepth = new Map<number, Argument[]>();
  for (const arg of arguments_) {
    const depth = depths.get(arg.id) ?? 0;
    const nodes = nodesByDepth.get(depth) ?? [];
    nodes.push(arg);
    nodesByDepth.set(depth, nodes);
  }
  
  // Calculate x position for each depth level
  for (const [_depth, nodes] of nodesByDepth) {
    // Sort by score for consistent ordering
    const sorted = [...nodes].sort((a, b) => 
      calculateWeightedScore(b.votes) - calculateWeightedScore(a.votes)
    );
    
    const totalWidth = sorted.length * layout.nodeWidth + 
      (sorted.length - 1) * layout.horizontalSpacing;
    const startX = -totalWidth / 2;
    
    sorted.forEach((arg, index) => {
      const x = startX + index * (layout.nodeWidth + layout.horizontalSpacing);
      positions.set(arg.id, x);
    });
  }
  
  return positions;
};

/** Convert argument to graph node data */
export const argumentToNodeData = (
  argument: Argument,
  depth: number,
  focusedId: ArgumentId | null
): GraphNodeData => ({
  id: argument.id,
  content: argument.content,
  status: argument.status,
  isOfficial: argument.isOfficial,
  isFocused: argument.id === focusedId,
  depth,
  score: calculateWeightedScore(argument.votes),
});

/** Convert arguments to React Flow nodes */
export const argumentsToNodes = (
  arguments_: readonly Argument[],
  focusedId: ArgumentId | null,
  layout: GraphLayout = DEFAULT_GRAPH_LAYOUT
): GraphNode[] => {
  const depths = calculateDepths(arguments_);
  const xPositions = calculateHorizontalPositions(arguments_, depths, layout);
  
  return arguments_.map(arg => {
    const depth = depths.get(arg.id) ?? 0;
    const x = xPositions.get(arg.id) ?? 0;
    const y = depth * (layout.nodeHeight + layout.verticalSpacing);
    
    return {
      id: arg.id,
      position: { x, y },
      data: argumentToNodeData(arg, depth, focusedId),
      type: 'argument' as const,
    };
  });
};

/** Convert arguments to React Flow edges */
export const argumentsToEdges = (
  arguments_: readonly Argument[],
  focusedId: ArgumentId | null
): GraphEdge[] => {
  return arguments_
    .filter(arg => arg.parentId !== null)
    .map(arg => ({
      id: `edge-${arg.parentId}-${arg.id}`,
      source: arg.parentId!,
      target: arg.id,
      type: 'smoothstep' as const,
      animated: arg.id === focusedId || arg.parentId === focusedId,
    }));
};

/** Get the path from root to a specific node */
export const getPathToNode = (
  arguments_: readonly Argument[],
  targetId: ArgumentId
): ArgumentId[] => {
  const argumentMap = new Map(arguments_.map(a => [a.id, a]));
  const path: ArgumentId[] = [];
  
  let current = argumentMap.get(targetId);
  while (current) {
    path.unshift(current.id);
    current = current.parentId ? argumentMap.get(current.parentId) : undefined;
  }
  
  return path;
};

/** Calculate viewport to center on a specific node */
export const calculateViewportForNode = (
  nodeId: ArgumentId,
  nodes: readonly GraphNode[],
  containerWidth: number,
  containerHeight: number,
  zoom: number = 0.8
): { x: number; y: number; zoom: number } => {
  const node = nodes.find(n => n.id === nodeId);
  
  if (!node) {
    return { x: 0, y: 0, zoom };
  }
  
  // Center the node in the viewport
  const x = -node.position.x * zoom + containerWidth / 2 - (DEFAULT_GRAPH_LAYOUT.nodeWidth * zoom) / 2;
  const y = -node.position.y * zoom + containerHeight / 2 - (DEFAULT_GRAPH_LAYOUT.nodeHeight * zoom) / 2;
  
  return { x, y, zoom };
};
