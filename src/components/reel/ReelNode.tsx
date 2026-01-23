/**
 * ReelNode - Positioned node in the 3D reel.
 * Handles transform animations for a single slot.
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import type { Argument, NodeSlot } from '@/types';
import { getSlotVisuals, REEL_SPRING } from '@/lib';
import { ArgumentCard } from './ArgumentCard';

interface ReelNodeProps {
  readonly argument: Argument | null;
  readonly slot: NodeSlot;
  readonly transitionKey?: string;
}

export const ReelNode = memo<ReelNodeProps>(({ 
  argument, 
  slot,
  transitionKey 
}) => {
  const visuals = getSlotVisuals(slot);

  if (!argument) {
    return null;
  }

  return (
    <motion.div
      key={transitionKey ?? argument.id}
      className="absolute inset-x-0 px-4 md:px-8"
      initial={{
        opacity: 0,
        scale: 0.9,
        y: `${visuals.translateY}%`,
        rotateX: visuals.rotateX,
      }}
      animate={{
        opacity: visuals.opacity,
        scale: visuals.scale,
        y: `${visuals.translateY}%`,
        rotateX: visuals.rotateX,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
      }}
      transition={REEL_SPRING}
      style={{
        zIndex: visuals.zIndex,
        transformStyle: 'preserve-3d',
        top: '50%',
        transform: `translateY(-50%)`,
      }}
    >
      <ArgumentCard argument={argument} slot={slot} />
    </motion.div>
  );
});

ReelNode.displayName = 'ReelNode';
