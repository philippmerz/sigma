/**
 * BreadcrumbTrail - Shows current depth in argument tree.
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import { useNavigationStore } from '@/store';

export const BreadcrumbTrail = memo(() => {
  const context = useNavigationStore(s => s.context);

  if (!context) return null;

  // Calculate depth based on parent chain
  const depth = context.parent ? 1 : 0; // Simplified for now

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed top-4 right-4 z-30"
    >
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/80 backdrop-blur-sm border border-neutral-800">
        {/* Depth indicator */}
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(depth + 1, 5) }).map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${
                i === depth ? 'bg-neutral-100' : 'bg-neutral-600'
              }`}
            />
          ))}
        </div>
        
        {/* Position text */}
        <span className="text-xs text-neutral-500">
          Depth {depth}
        </span>
      </div>
    </motion.div>
  );
});

BreadcrumbTrail.displayName = 'BreadcrumbTrail';
