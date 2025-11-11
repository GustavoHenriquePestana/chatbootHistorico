
import React from 'react';
import { CHARACTERS } from '../constants';
import type { Character } from '../types';

interface CharacterSelectorProps {
  onCharacterSelect: (character: Character) => void;
}

const CharacterSelector: React.FC<CharacterSelectorProps> = ({ onCharacterSelect }) => {
  return (
    <div className="w-full max-w-4xl text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-4">
        Chat with Women of Christian History
      </h1>
      <p className="text-lg text-slate-300 mb-12">
        Select a historical figure to begin a conversation and learn from her perspective.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {CHARACTERS.map((char) => (
          <div
            key={char.id}
            className="group cursor-pointer p-4 bg-slate-800 rounded-lg shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-1 transition-all duration-300"
            onClick={() => onCharacterSelect(char)}
          >
            <img
              src={char.iconUrl}
              alt={char.name}
              className="w-24 h-24 rounded-full mx-auto border-4 border-slate-700 group-hover:border-cyan-400 transition-colors duration-300"
            />
            <h3 className="mt-4 text-xl font-semibold text-slate-100">{char.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{char.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharacterSelector;
