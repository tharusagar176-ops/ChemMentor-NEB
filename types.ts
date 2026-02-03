
export type Role = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  timestamp: Date;
  image?: string; // base64
}

export interface QuickAction {
  label: string;
  prompt: string;
}
