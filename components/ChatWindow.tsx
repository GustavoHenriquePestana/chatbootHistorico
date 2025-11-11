
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Character, Message } from '../types';
import type { Chat } from '@google/genai';
import { createChatSession } from '../services/geminiService';
import ChatMessage from './ChatMessage';

interface ChatWindowProps {
  character: Character;
  onBack: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ character, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newChatSession = createChatSession(character);
    setChatSession(newChatSession);
    setMessages([
      {
        id: 'greeting-1',
        text: character.greeting,
        sender: 'ai',
      },
    ]);
  }, [character]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const sendMessage = useCallback(async (text: string) => {
    if (!chatSession || !text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setInput('');

    try {
      const stream = await chatSession.sendMessageStream({ message: text });
      
      let aiResponseText = '';
      const aiMessageId = (Date.now() + 1).toString();
      
      setMessages((prev) => [...prev, { id: aiMessageId, text: '...', sender: 'ai' }]);

      for await (const chunk of stream) {
        aiResponseText += chunk.text;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMessageId ? { ...msg, text: aiResponseText } : msg
          )
        );
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'I am sorry, but I am unable to respond at this moment. Please try again later.',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [chatSession]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="w-full max-w-4xl h-[95vh] flex flex-col md:flex-row bg-slate-800 rounded-lg shadow-2xl overflow-hidden">
      {/* Character Info Panel */}
      <div className="w-full md:w-1/3 bg-slate-900/50 p-6 flex flex-col items-center justify-center border-b md:border-r border-slate-700">
        <button
          onClick={onBack}
          className="absolute top-6 left-6 md:hidden text-cyan-400 hover:text-cyan-300 transition"
        >
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        <img
          src={character.imageUrl}
          alt={character.name}
          className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-cyan-500 shadow-lg object-cover"
        />
        <h2 className="text-3xl font-bold mt-4 text-slate-100">{character.name}</h2>
        <p className="text-center text-slate-400 mt-2">{character.bio}</p>
        <button
          onClick={onBack}
          className="hidden md:block mt-6 text-sm text-cyan-400 hover:text-cyan-300 transition"
        >
          ← Change Character
        </button>
      </div>

      {/* Chat Area */}
      <div className="w-full md:w-2/3 flex flex-col h-full">
        <div className="flex-1 p-6 overflow-y-auto bg-slate-800/80">
          <div className="flex flex-col space-y-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} characterIconUrl={character.iconUrl} />
            ))}
            {isLoading && (
              <ChatMessage 
                message={{ id: 'loading', text: '', sender: 'ai' }} 
                characterIconUrl={character.iconUrl} 
                isLoading={true} 
              />
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Form */}
        <div className="p-4 border-t border-slate-700 bg-slate-900">
          <form onSubmit={handleSubmit} className="flex items-center space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask ${character.name} a question...`}
              disabled={isLoading}
              className="flex-1 p-3 bg-slate-700 text-slate-100 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
