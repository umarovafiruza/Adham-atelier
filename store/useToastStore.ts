import { create } from 'zustand';

interface ToastState {
  message: string | null;
  type: 'default' | 'success';
  showToast: (message: string, type?: 'default' | 'success') => void;
  hideToast: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  type: 'default',
  showToast: (message, type = 'default') => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ message, type });
    toastTimer = setTimeout(() => {
      set({ message: null });
    }, 2800);
  },
  hideToast: () => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ message: null });
  },
}));
