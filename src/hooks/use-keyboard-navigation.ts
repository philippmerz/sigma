/**
 * Keyboard navigation hook.
 * Handles arrow keys and other shortcuts for navigation.
 */

import { useEffect, useCallback } from 'react';
import { useNavigationStore, useUIStore } from '@/store';
import type { NavigationDirection } from '@/types';

/** Key to direction mapping */
const KEY_DIRECTION_MAP: Record<string, NavigationDirection> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
  k: 'up',    // vim style
  j: 'down',
  h: 'left',
  l: 'right',
};

export const useKeyboardNavigation = () => {
  const navigate = useNavigationStore(s => s.navigate);
  const keyboardEnabled = useUIStore(s => s.keyboardEnabled);
  const toggleView = useUIStore(s => s.toggleView);
  const activeView = useUIStore(s => s.activeView);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!keyboardEnabled) return;
    
    // Ignore if focus is in an input
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    // Toggle view with 'G' key
    if (event.key === 'g' || event.key === 'G') {
      event.preventDefault();
      toggleView();
      return;
    }

    // Escape key returns to reel view from graph
    if (event.key === 'Escape' && activeView === 'graph') {
      event.preventDefault();
      toggleView();
      return;
    }

    // Navigation only works in reel view
    if (activeView !== 'reel') return;

    const direction = KEY_DIRECTION_MAP[event.key];
    
    if (direction) {
      event.preventDefault();
      navigate(direction);
    }
  }, [navigate, keyboardEnabled, toggleView, activeView]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};
