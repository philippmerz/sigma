/**
 * Navigation state types for the Logic Reel.
 * Defines the X/Y axis navigation model.
 */

import type { ArgumentId } from './argument';

/** Direction of navigation on Y-axis (depth) */
export type DepthDirection = 'up' | 'down';

/** Direction of navigation on X-axis (breadth) */
export type BreadthDirection = 'left' | 'right';

/** Combined navigation direction */
export type NavigationDirection = DepthDirection | BreadthDirection;

/** Current position in the argument tree */
export interface NavigationPosition {
  readonly focusId: ArgumentId;
  readonly siblingIndex: number;
  readonly depth: number;  // How deep in the tree (0 = root)
}

/** Navigation history entry for back/forward */
export interface HistoryEntry {
  readonly position: NavigationPosition;
  readonly timestamp: number;
}

/** Result of a navigation action */
export type NavigationResult = 
  | { success: true; newPosition: NavigationPosition }
  | { success: false; reason: NavigationBlockReason };

/** Reasons why navigation might be blocked */
export type NavigationBlockReason =
  | 'no_parent'       // At root, can't go up
  | 'no_children'     // No counter-arguments, can't go down
  | 'no_left_sibling' // At first sibling
  | 'no_right_sibling'// At last sibling
  | 'loading';        // Data still loading

/** Animation state for transitions */
export type TransitionState = 
  | 'idle'
  | 'transitioning-up'
  | 'transitioning-down'
  | 'transitioning-left'
  | 'transitioning-right';
