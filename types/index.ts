// TypeScript types and interfaces for the lottery app

export type Language = 'en' | 'zh';

export interface Participant {
  id: string;
  name: string;
}

export interface Prize {
  id: string;
  number: number;
}

export interface DrawResult {
  id: string;
  participantName: string;
  prizeNumber: number;
  timestamp: number;
}

export interface AppSettings {
  allowDuplicates: boolean;
  language: Language;
  backgroundType: 'gradient' | 'video';
  videoUrl?: string;
}

export interface AppState {
  participants: Participant[];
  totalPrizes: number;
  availablePrizes: Prize[];
  availableParticipants: Participant[];
  results: DrawResult[];
  settings: AppSettings;
}
