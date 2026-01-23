/**
 * Swipe gesture hook using Framer Motion.
 * Handles vertical and horizontal swipes for navigation.
 */

import { useCallback } from 'react';
import type { PanInfo } from 'framer-motion';
import { useNavigationStore } from '@/store';
import type { NavigationDirection } from '@/types';

/** Minimum distance for a swipe to register */
const SWIPE_THRESHOLD = 50;

/** Velocity threshold for quick swipes */
const VELOCITY_THRESHOLD = 300;

export const useSwipeNavigation = () => {
  const navigate = useNavigationStore(s => s.navigate);
  const transition = useNavigationStore(s => s.transition);

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (transition !== 'idle') return;

      const { offset, velocity } = info;
      
      // Determine if this qualifies as a swipe
      const isHorizontalSwipe = 
        Math.abs(offset.x) > Math.abs(offset.y) &&
        (Math.abs(offset.x) > SWIPE_THRESHOLD || Math.abs(velocity.x) > VELOCITY_THRESHOLD);
      
      const isVerticalSwipe = 
        Math.abs(offset.y) > Math.abs(offset.x) &&
        (Math.abs(offset.y) > SWIPE_THRESHOLD || Math.abs(velocity.y) > VELOCITY_THRESHOLD);

      if (isHorizontalSwipe) {
        const direction: NavigationDirection = offset.x > 0 ? 'left' : 'right';
        navigate(direction);
      } else if (isVerticalSwipe) {
        // Swipe up = go down in tree (to children), swipe down = go up (to parent)
        const direction: NavigationDirection = offset.y > 0 ? 'up' : 'down';
        navigate(direction);
      }
    },
    [navigate, transition]
  );

  return { handleDragEnd };
};
