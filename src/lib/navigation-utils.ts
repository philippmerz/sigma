/**
 * Pure functions for navigation calculations.
 * Handles position updates without side effects.
 */

import type { 
  NavigationDirection,
  NavigationResult,
  ArgumentContext,
  ArgumentId 
} from '@/types';
import { canNavigate, getSiblingAtOffset, getTopChild } from './argument-utils';

/** Calculate new position after vertical navigation */
export const navigateVertical = (
  context: ArgumentContext,
  direction: 'up' | 'down'
): NavigationResult => {
  if (!canNavigate(context, direction)) {
    return {
      success: false,
      reason: direction === 'up' ? 'no_parent' : 'no_children',
    };
  }

  if (direction === 'up' && context.parent) {
    return {
      success: true,
      newPosition: {
        focusId: context.parent.id,
        siblingIndex: context.parent.siblingIndex,
        depth: context.parent.parentId === null ? 0 : -1, // Will be resolved
      },
    };
  }

  if (direction === 'down') {
    const topChild = getTopChild(context.children);
    if (topChild) {
      return {
        success: true,
        newPosition: {
          focusId: topChild.id,
          siblingIndex: 0,
          depth: -1, // Will be resolved by store
        },
      };
    }
  }

  return { success: false, reason: direction === 'up' ? 'no_parent' : 'no_children' };
};

/** Calculate new position after horizontal navigation */
export const navigateHorizontal = (
  context: ArgumentContext,
  direction: 'left' | 'right'
): NavigationResult => {
  if (!canNavigate(context, direction)) {
    return {
      success: false,
      reason: direction === 'left' ? 'no_left_sibling' : 'no_right_sibling',
    };
  }

  const offset = direction === 'left' ? -1 : 1;
  const newSibling = getSiblingAtOffset(
    context.siblings, 
    context.focus.id, 
    offset
  );

  if (!newSibling) {
    return { 
      success: false, 
      reason: direction === 'left' ? 'no_left_sibling' : 'no_right_sibling' 
    };
  }

  return {
    success: true,
    newPosition: {
      focusId: newSibling.id,
      siblingIndex: newSibling.siblingIndex,
      depth: -1, // Same depth, will be resolved
    },
  };
};

/** Combined navigation function */
export const navigate = (
  context: ArgumentContext,
  direction: NavigationDirection
): NavigationResult => {
  switch (direction) {
    case 'up':
    case 'down':
      return navigateVertical(context, direction);
    case 'left':
    case 'right':
      return navigateHorizontal(context, direction);
  }
};

/** Calculate which argument to show in preview slot */
export const getPreviewId = (context: ArgumentContext): ArgumentId | null => {
  const topChild = getTopChild(context.children);
  return topChild?.id ?? null;
};

/** Calculate which argument to show in context slot */
export const getContextId = (context: ArgumentContext): ArgumentId | null =>
  context.parent?.id ?? null;
