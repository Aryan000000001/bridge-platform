'use client';

import { create } from 'zustand';

interface UiState {
  isNavigationOpen: boolean;
  setNavigationOpen: (isNavigationOpen: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  isNavigationOpen: false,
  setNavigationOpen: (isNavigationOpen) => set({ isNavigationOpen }),
}));
