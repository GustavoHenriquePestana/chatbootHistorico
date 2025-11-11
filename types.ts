
import type { Chat } from '@google/genai';

export interface Character {
  id: string;
  name: string;
  bio: string;
  iconUrl: string;
  imageUrl: string;
  systemInstruction: string;
  greeting: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export interface ChatSession {
  characterId: string;
  session: Chat;
}
