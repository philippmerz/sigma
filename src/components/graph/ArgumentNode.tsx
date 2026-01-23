/**
 * ArgumentNode - Custom node component for the graph view.
 * Renders a single argument as a graph node.
 */

import { memo } from 'react';
import type { NodeProps } from '@xyflow/react';
import type { GraphNodeData } from '@/types';
import { getStatusColor, truncateText } from '@/lib';

type ArgumentNodeProps = NodeProps & {
  data: GraphNodeData;
};

export const ArgumentNode = memo<ArgumentNodeProps>(({ data }) => {
  const { content, status, isOfficial, isFocused } = data;
  const statusColor = getStatusColor(status);
  
  return (
    <div
      className={`
        w-[280px] p-4 rounded-xl
        bg-neutral-900 
        border-2 ${statusColor}
        ${isFocused ? 'ring-2 ring-white ring-offset-2 ring-offset-neutral-950' : ''}
        ${isFocused ? 'shadow-lg shadow-white/10' : 'shadow-md shadow-black/20'}
        transition-all duration-200
        cursor-pointer
        hover:scale-[1.02]
      `}
    >
      {/* Official badge */}
      {isOfficial && (
        <div className="absolute -top-2 -right-2">
          <span className="px-2 py-0.5 text-[10px] font-semibold bg-amber-500 text-neutral-900 rounded-full">
            ✓
          </span>
        </div>
      )}
      
      {/* Content */}
      <p className="text-sm text-neutral-200 leading-relaxed line-clamp-4">
        {truncateText(content, 180)}
      </p>
      
      {/* Focus indicator */}
      {isFocused && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      )}
    </div>
  );
});

ArgumentNode.displayName = 'ArgumentNode';

/** Node types registry for React Flow */
export const graphNodeTypes = {
  argument: ArgumentNode,
};
