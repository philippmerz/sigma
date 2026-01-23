/**
 * UI-specific types for the HUD and visual components.
 */

/** Application view mode */
export type ViewMode = 'reel' | 'graph';

/** Modal types that can be displayed */
export type ModalType = 
  | 'merge'
  | 'vote-breakdown'
  | 'citation'
  | 'none';

/** Toast notification */
export interface Toast {
  readonly id: string;
  readonly message: string;
  readonly type: 'info' | 'success' | 'error';
  readonly duration: number;
}

/** Visual node slot in the reel */
export type NodeSlot = 'context' | 'focus' | 'preview';

/** Node visual properties based on slot */
export interface NodeVisuals {
  readonly opacity: number;
  readonly scale: number;
  readonly rotateX: number;      // degrees
  readonly translateY: number;   // percentage
  readonly zIndex: number;
}

/** Chevron visibility state */
export interface ChevronState {
  readonly showLeft: boolean;
  readonly showRight: boolean;
  readonly leftIsOfficial: boolean;
  readonly rightIsOfficial: boolean;
}

/** Keyboard shortcut definition */
export interface KeyboardShortcut {
  readonly key: string;
  readonly modifiers: readonly ('ctrl' | 'alt' | 'shift' | 'meta')[];
  readonly action: string;
  readonly description: string;
}
