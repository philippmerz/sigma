/**
 * Navigation store - manages position in argument tree.
 * Single source of truth for navigation state.
 */

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { 
  ArgumentContext, 
  TransitionState,
  NavigationDirection,
  HistoryEntry 
} from '@/types';
import { fetchArgumentContext } from '@/data';
import { navigate as computeNavigation } from '@/lib';

interface NavigationState {
  // Current context (loaded data)
  context: ArgumentContext | null;
  
  // Loading state
  isLoading: boolean;
  error: string | null;
  
  // Animation state
  transition: TransitionState;
  
  // History for back/forward
  history: HistoryEntry[];
  historyIndex: number;
}

interface NavigationActions {
  // Load context for a specific argument
  loadContext: (focusId: string) => Promise<void>;
  
  // Navigate in a direction
  navigate: (direction: NavigationDirection) => Promise<boolean>;
  
  // Direct navigation
  goToArgument: (id: string) => Promise<void>;
  
  // Set transition state (for animations)
  setTransition: (state: TransitionState) => void;
  
  // History navigation
  goBack: () => Promise<void>;
  goForward: () => Promise<void>;
  canGoBack: () => boolean;
  canGoForward: () => boolean;
}

type NavigationStore = NavigationState & NavigationActions;

const initialState: NavigationState = {
  context: null,
  isLoading: false,
  error: null,
  transition: 'idle',
  history: [],
  historyIndex: -1,
};

export const useNavigationStore = create<NavigationStore>()(
  subscribeWithSelector((set, get) => ({
    ...initialState,

    loadContext: async (focusId: string) => {
      set({ isLoading: true, error: null });
      
      try {
        const context = await fetchArgumentContext(focusId);
        
        if (!context) {
          set({ isLoading: false, error: 'Argument not found' });
          return;
        }
        
        const { history, historyIndex } = get();
        const newEntry: HistoryEntry = {
          position: {
            focusId: context.focus.id,
            siblingIndex: context.focus.siblingIndex,
            depth: context.parent ? 1 : 0,
          },
          timestamp: Date.now(),
        };
        
        // Add to history (truncate forward history if navigating from middle)
        const newHistory = [...history.slice(0, historyIndex + 1), newEntry];
        
        set({ 
          context, 
          isLoading: false,
          history: newHistory,
          historyIndex: newHistory.length - 1,
        });
      } catch (e) {
        set({ 
          isLoading: false, 
          error: e instanceof Error ? e.message : 'Unknown error' 
        });
      }
    },

    navigate: async (direction: NavigationDirection) => {
      const { context, isLoading, transition } = get();
      
      if (!context || isLoading || transition !== 'idle') {
        return false;
      }
      
      const result = computeNavigation(context, direction);
      
      if (!result.success) {
        return false;
      }
      
      // Set transition state for animation
      set({ transition: `transitioning-${direction}` as TransitionState });
      
      // Load new context
      await get().loadContext(result.newPosition.focusId);
      
      // Reset transition after a brief delay for animation
      setTimeout(() => {
        set({ transition: 'idle' });
      }, 50);
      
      return true;
    },

    goToArgument: async (id: string) => {
      set({ transition: 'idle' });
      await get().loadContext(id);
    },

    setTransition: (transition: TransitionState) => {
      set({ transition });
    },

    goBack: async () => {
      const { history, historyIndex } = get();
      if (historyIndex <= 0) return;
      
      const prevEntry = history[historyIndex - 1];
      if (!prevEntry) return;
      
      set({ historyIndex: historyIndex - 1 });
      
      const context = await fetchArgumentContext(prevEntry.position.focusId);
      if (context) {
        set({ context, isLoading: false });
      }
    },

    goForward: async () => {
      const { history, historyIndex } = get();
      if (historyIndex >= history.length - 1) return;
      
      const nextEntry = history[historyIndex + 1];
      if (!nextEntry) return;
      
      set({ historyIndex: historyIndex + 1 });
      
      const context = await fetchArgumentContext(nextEntry.position.focusId);
      if (context) {
        set({ context, isLoading: false });
      }
    },

    canGoBack: () => get().historyIndex > 0,
    canGoForward: () => {
      const { history, historyIndex } = get();
      return historyIndex < history.length - 1;
    },
  }))
);

/** Selector hooks for specific slices */
export const useContext = () => useNavigationStore(s => s.context);
export const useIsLoading = () => useNavigationStore(s => s.isLoading);
export const useTransition = () => useNavigationStore(s => s.transition);
export const useNavigate = () => useNavigationStore(s => s.navigate);
