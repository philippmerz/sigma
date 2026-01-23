/**
 * Chevron state calculation hook.
 * Determines visibility and styling of navigation chevrons.
 */

import { useMemo } from 'react';
import { useNavigationStore } from '@/store';
import type { ChevronState } from '@/types';

export const useChevronState = (): ChevronState => {
  const context = useNavigationStore(s => s.context);

  return useMemo(() => {
    if (!context) {
      return {
        showLeft: false,
        showRight: false,
        leftIsOfficial: false,
        rightIsOfficial: false,
      };
    }

    const { focus, siblings } = context;
    const focusIndex = siblings.findIndex(s => s.id === focus.id);
    
    const leftSibling = focusIndex > 0 ? siblings[focusIndex - 1] : null;
    const rightSibling = focusIndex < siblings.length - 1 ? siblings[focusIndex + 1] : null;

    return {
      showLeft: leftSibling !== null,
      showRight: rightSibling !== null,
      leftIsOfficial: leftSibling?.isOfficial ?? false,
      rightIsOfficial: rightSibling?.isOfficial ?? false,
    };
  }, [context]);
};
