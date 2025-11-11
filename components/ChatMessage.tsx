
import React from 'react';
import type { Message } from '../types';

interface ChatMessageProps {
  message: Message;
  characterIconUrl: string;
  isLoading?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, characterIconUrl, isLoading = false }) => {
  const isAI = message.sender === 'ai';

  const textToHtml = (text: string) => {
    return text
      .split('\n')
      .map((line, index) => <p key={index}>{line}</p>);
  };

  const LoadingDots: React.FC = () => (
    <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
    </div>
  );

  if (isAI) {
    return (
      <div className="flex items-start space-x-3">
        <img src={characterIconUrl} alt="AI" className="w-8 h-8 rounded-full border-2 border-slate-600" />
        <div className="px-4 py-3 bg-slate-700 rounded-lg max-w-lg">
          {isLoading ? <LoadingDots/> : <div className="text-slate-200 whitespace-pre-wrap">{textToHtml(message.text)}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start justify-end space-x-3">
      <div className="px-4 py-3 bg-cyan-700 rounded-lg max-w-lg">
        <p className="text-white">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
