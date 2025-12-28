export interface CakeItem {
  id: string;
  url: string;
  category: string;
  title: string;
  likes: number;
  isVideo?: boolean;
}

export interface Highlight {
  id: string;
  title: string;
  image: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
}
