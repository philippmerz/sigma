/**
 * UI store - manages modals, toasts, view state, and visual state.
 */

import { create } from 'zustand';
import type { ModalType, Toast, ViewMode } from '@/types';

interface UIState {
  // View state
  activeView: ViewMode;
  
  // Modal state
  activeModal: ModalType;
  modalData: unknown;
  
  // Toasts
  toasts: Toast[];
  
  // Keyboard focus
  keyboardEnabled: boolean;
}

interface UIActions {
  // View controls
  setActiveView: (view: ViewMode) => void;
  toggleView: () => void;
  
  // Modal controls
  openModal: (type: ModalType, data?: unknown) => void;
  closeModal: () => void;
  
  // Toast controls
  showToast: (message: string, type?: Toast['type'], duration?: number) => void;
  dismissToast: (id: string) => void;
  
  // Keyboard controls
  setKeyboardEnabled: (enabled: boolean) => void;
}

type UIStore = UIState & UIActions;

const initialState: UIState = {
  activeView: 'reel',
  activeModal: 'none',
  modalData: null,
  toasts: [],
  keyboardEnabled: true,
};

let toastCounter = 0;

export const useUIStore = create<UIStore>()((set, get) => ({
  ...initialState,

  setActiveView: (view: ViewMode) => {
    set({ activeView: view });
  },

  toggleView: () => {
    const current = get().activeView;
    set({ activeView: current === 'reel' ? 'graph' : 'reel' });
  },

  openModal: (type: ModalType, data?: unknown) => {
    set({ activeModal: type, modalData: data, keyboardEnabled: false });
  },

  closeModal: () => {
    set({ activeModal: 'none', modalData: null, keyboardEnabled: true });
  },

  showToast: (message: string, type: Toast['type'] = 'info', duration = 3000) => {
    const id = `toast-${++toastCounter}`;
    const toast: Toast = { id, message, type, duration };
    
    set(state => ({ toasts: [...state.toasts, toast] }));
    
    // Auto-dismiss
    setTimeout(() => {
      get().dismissToast(id);
    }, duration);
  },

  dismissToast: (id: string) => {
    set(state => ({ 
      toasts: state.toasts.filter(t => t.id !== id) 
    }));
  },

  setKeyboardEnabled: (enabled: boolean) => {
    set({ keyboardEnabled: enabled });
  },
}));

/** Selector hooks */
export const useActiveView = () => useUIStore(s => s.activeView);
export const useActiveModal = () => useUIStore(s => s.activeModal);
export const useModalData = () => useUIStore(s => s.modalData);
export const useToasts = () => useUIStore(s => s.toasts);
export const useKeyboardEnabled = () => useUIStore(s => s.keyboardEnabled);
