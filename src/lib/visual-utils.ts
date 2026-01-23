/**
 * Visual calculation utilities for the 3D reel effect.
 * Pure functions that compute CSS transform values.
 */

import type { NodeSlot, NodeVisuals } from '@/types';

/** Visual properties for each slot */
const SLOT_VISUALS: Record<NodeSlot, NodeVisuals> = {
  context: {
    opacity: 0.4,
    scale: 0.8,
    rotateX: 25,
    translateY: -85,
    zIndex: 1,
  },
  focus: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    translateY: 0,
    zIndex: 10,
  },
  preview: {
    opacity: 0.4,
    scale: 0.8,
    rotateX: -25,
    translateY: 85,
    zIndex: 1,
  },
};

/** Get visual properties for a slot */
export const getSlotVisuals = (slot: NodeSlot): NodeVisuals =>
  SLOT_VISUALS[slot];

/** Calculate interpolated visuals during transition */
export const interpolateVisuals = (
  from: NodeVisuals,
  to: NodeVisuals,
  progress: number
): NodeVisuals => {
  const lerp = (a: number, b: number) => a + (b - a) * progress;
  
  return {
    opacity: lerp(from.opacity, to.opacity),
    scale: lerp(from.scale, to.scale),
    rotateX: lerp(from.rotateX, to.rotateX),
    translateY: lerp(from.translateY, to.translateY),
    zIndex: progress > 0.5 ? to.zIndex : from.zIndex,
  };
};

/** Convert visuals to CSS transform string */
export const visualsToTransform = (visuals: NodeVisuals): string =>
  `translateY(${visuals.translateY}%) scale(${visuals.scale}) rotateX(${visuals.rotateX}deg)`;

/** Convert visuals to inline style object */
export const visualsToStyle = (visuals: NodeVisuals): React.CSSProperties => ({
  opacity: visuals.opacity,
  transform: visualsToTransform(visuals),
  zIndex: visuals.zIndex,
});

/** Calculate entry position for horizontal transitions */
export const getHorizontalEntryVisuals = (
  _direction: 'left' | 'right'
): NodeVisuals => ({
  opacity: 0,
  scale: 0.9,
  rotateX: 0,
  translateY: 0,
  zIndex: 10,
});

/** Calculate exit position for horizontal transitions */
export const getHorizontalExitVisuals = (
  _direction: 'left' | 'right'
): NodeVisuals => ({
  opacity: 0,
  scale: 0.9,
  rotateX: 0,
  translateY: 0,
  zIndex: 10,
});

/** Spring animation configuration for snappy feel */
export const REEL_SPRING = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 35,
  mass: 1,
};

/** Faster spring for horizontal swipes */
export const SWIPE_SPRING = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 40,
  mass: 0.8,
};
