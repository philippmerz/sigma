/**
 * Scroll wheel navigation hook.
 * Handles mouse wheel events for Y-axis navigation.
 */

import { useEffect, useCallback, useRef } from 'react';
import { useNavigationStore } from '@/store';
import { useUIStore } from '@/store';

/** Debounce time to prevent rapid-fire navigation */
const SCROLL_DEBOUNCE_MS = 300;

/** Minimum delta to trigger navigation */
const SCROLL_THRESHOLD = 30;

export const useWheelNavigation = () => {
  const navigate = useNavigationStore(s => s.navigate);
  const transition = useNavigationStore(s => s.transition);
  const activeView = useUIStore(s => s.activeView);
  
  const lastScrollTime = useRef(0);
  const accumulatedDelta = useRef(0);

  const handleWheel = useCallback((event: WheelEvent) => {
    // Only handle scroll in reel view
    if (activeView !== 'reel') return;
    
    // Don't navigate during transitions
    if (transition !== 'idle') return;

    // Prevent default scroll behavior
    event.preventDefault();

    const now = Date.now();
    
    // Reset accumulated delta if enough time has passed
    if (now - lastScrollTime.current > SCROLL_DEBOUNCE_MS) {
      accumulatedDelta.current = 0;
    }
    
    // Accumulate scroll delta
    accumulatedDelta.current += event.deltaY;
    lastScrollTime.current = now;

    // Check if we've accumulated enough scroll to trigger navigation
    if (Math.abs(accumulatedDelta.current) >= SCROLL_THRESHOLD) {
      // Scroll down (positive deltaY) = go down in tree (to children)
      // Scroll up (negative deltaY) = go up in tree (to parent)
      const direction = accumulatedDelta.current > 0 ? 'down' : 'up';
      
      navigate(direction);
      
      // Reset accumulated delta after navigation
      accumulatedDelta.current = 0;
    }
  }, [navigate, transition, activeView]);

  useEffect(() => {
    // Use passive: false to allow preventDefault
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);
};
