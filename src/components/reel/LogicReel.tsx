/**
 * LogicReel - The main 3D carousel component.
 * Renders context, focus, and preview nodes with proper perspective.
 */

import { memo, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigationStore } from '@/store';
import { useSwipeNavigation } from '@/hooks';
import { getTopChild } from '@/lib';
import { ReelSlot } from './ReelSlot';

export const LogicReel = memo(() => {
  const context = useNavigationStore(s => s.context);
  const { handleDragEnd } = useSwipeNavigation();

  // Compute which arguments to show in each slot
  const slots = useMemo(() => {
    if (!context) return null;

    const preview = getTopChild(context.children);

    return {
      context: context.parent,
      focus: context.focus,
      preview,
    };
  }, [context]);

  if (!slots) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-neutral-500">Loading...</div>
      </div>
    );
  }

  return (
    <motion.div
      className="relative h-full w-full overflow-hidden"
      style={{ perspective: '1200px' }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.1}
      onDragEnd={handleDragEnd}
    >
      {/* Gradient masks for fade effect */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-neutral-950 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-950 to-transparent" />
      </div>

      {/* 3D Reel Container */}
      <div 
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <AnimatePresence mode="popLayout">
          {/* Context Node (Parent) */}
          <ReelSlot
            key={`context-${slots.context?.id ?? 'none'}`}
            argument={slots.context}
            slot="context"
          />

          {/* Focus Node (Current) */}
          <ReelSlot
            key={`focus-${slots.focus.id}`}
            argument={slots.focus}
            slot="focus"
          />

          {/* Preview Node (Top Child) */}
          <ReelSlot
            key={`preview-${slots.preview?.id ?? 'none'}`}
            argument={slots.preview}
            slot="preview"
          />
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

LogicReel.displayName = 'LogicReel';
