/**
 * Graph-specific types for DAG visualization.
 */

import type { ArgumentId, ConsensusStatus } from './argument';

/** Data attached to a graph node */
export interface GraphNodeData extends Record<string, unknown> {
  readonly id: ArgumentId;
  readonly content: string;
  readonly status: ConsensusStatus;
  readonly isOfficial: boolean;
  readonly isFocused: boolean;
  readonly depth: number;
  readonly score: number;
}

/** Node in the graph visualization */
export interface GraphNode {
  readonly id: ArgumentId;
  readonly position: { x: number; y: number };
  readonly data: GraphNodeData;
  readonly type: 'argument';
}

/** Edge connecting two nodes */
export interface GraphEdge {
  readonly id: string;
  readonly source: ArgumentId;
  readonly target: ArgumentId;
  readonly type: 'smoothstep';
  readonly animated: boolean;
}

/** Layout configuration for the graph */
export interface GraphLayout {
  readonly nodeWidth: number;
  readonly nodeHeight: number;
  readonly horizontalSpacing: number;
  readonly verticalSpacing: number;
}

/** Graph viewport state */
export interface GraphViewport {
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
}
