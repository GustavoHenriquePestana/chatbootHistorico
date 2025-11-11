
import { GoogleGenAI, Chat } from '@google/genai';
import type { Character } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder check. In a real environment, the key would be set.
  // In this playground, it's injected automatically.
  console.warn("API_KEY environment variable not set. The app will not function without it.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const createChatSession = (character: Character): Chat => {
  // FIX: The `systemInstruction` property must be nested inside a `config` object.
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: character.systemInstruction,
    },
  });
  return chat;
};
