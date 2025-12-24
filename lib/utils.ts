// Utility functions for the lottery app

import { AppState } from '@/types';

/**
 * Fisher-Yates shuffle algorithm for random array shuffling
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * LocalStorage keys
 */
export const STORAGE_KEYS = {
  APP_STATE: 'lucky-draw-app-state',
};

/**
 * Save app state to localStorage
 */
export function saveToLocalStorage(state: AppState): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

/**
 * Load app state from localStorage
 */
export function loadFromLocalStorage(): AppState | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.APP_STATE);
    if (!stored) return null;
    
    return JSON.parse(stored) as AppState;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
}

/**
 * Clear all data from localStorage
 */
export function clearLocalStorage(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEYS.APP_STATE);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
}

/**
 * Get initial app state
 */
export function getInitialState(): AppState {
  return {
    participants: [],
    totalPrizes: 0,
    availablePrizes: [],
    availableParticipants: [],
    results: [],
    settings: {
      allowDuplicates: false,
      language: 'en',
      backgroundType: 'gradient',
    },
  };
}
