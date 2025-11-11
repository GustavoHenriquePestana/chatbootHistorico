
import React, { useState } from 'react';
import type { Character } from './types';
import CharacterSelector from './components/CharacterSelector';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const handleCharacterSelect = (character: Character) => {
    setSelectedCharacter(character);
  };

  const handleBackToSelection = () => {
    setSelectedCharacter(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col items-center p-4">
      {selectedCharacter ? (
        <ChatWindow
          character={selectedCharacter}
          onBack={handleBackToSelection}
        />
      ) : (
        <CharacterSelector onCharacterSelect={handleCharacterSelect} />
      )}
    </div>
  );
};

export default App;
