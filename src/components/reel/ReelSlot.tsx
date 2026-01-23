/**
 * ReelSlot - Individual slot in the reel with proper positioning.
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import type { Argument, NodeSlot } from '@/types';
import { getSlotVisuals, REEL_SPRING } from '@/lib';
import { ArgumentCard } from './ArgumentCard';

interface ReelSlotProps {
  readonly argument: Argument | null;
  readonly slot: NodeSlot;
}

/** Slot position mapping (percentage from center) */
const SLOT_POSITIONS: Record<NodeSlot, number> = {
  context: 25,   // 25% from top
  focus: 50,     // Center
  preview: 75,   // 75% from top
};

export const ReelSlot = memo<ReelSlotProps>(({ argument, slot }) => {
  const visuals = getSlotVisuals(slot);
  const position = SLOT_POSITIONS[slot];

  if (!argument) {
    // Empty slot placeholder
    if (slot === 'context') {
      return (
        <motion.div
          className="absolute inset-x-0 px-4 md:px-8"
          style={{ top: `${position}%`, transform: 'translateY(-50%)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
        >
          <div className="max-w-2xl mx-auto p-6 text-center text-neutral-600 text-sm">
            Root argument — no parent
          </div>
        </motion.div>
      );
    }
    if (slot === 'preview') {
      return (
        <motion.div
          className="absolute inset-x-0 px-4 md:px-8"
          style={{ top: `${position}%`, transform: 'translateY(-50%)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
        >
          <div className="max-w-2xl mx-auto p-6 text-center text-neutral-600 text-sm">
            No counter-arguments yet
          </div>
        </motion.div>
      );
    }
    return null;
  }

  return (
    <motion.div
      className="absolute inset-x-0 px-4 md:px-8"
      style={{ 
        top: `${position}%`,
        zIndex: visuals.zIndex,
        transformStyle: 'preserve-3d',
      }}
      initial={{
        opacity: 0,
        scale: 0.8,
        y: '-50%',
        rotateX: slot === 'context' ? 45 : slot === 'preview' ? -45 : 0,
      }}
      animate={{
        opacity: visuals.opacity,
        scale: visuals.scale,
        y: '-50%',
        rotateX: visuals.rotateX,
      }}
      exit={{
        opacity: 0,
        scale: 0.8,
        rotateX: slot === 'context' ? 45 : slot === 'preview' ? -45 : 0,
      }}
      transition={REEL_SPRING}
    >
      <ArgumentCard argument={argument} slot={slot} />
    </motion.div>
  );
});

ReelSlot.displayName = 'ReelSlot';
