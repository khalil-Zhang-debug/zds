import React from 'react';
import { Action } from '@/types/game';

interface ControlPanelProps {
  playerId: 'player1' | 'player2';
  color: string;
  onAction: (action: Action) => void;
  keys: { left: string; right: string; attack: string; defend: string };
}

export function ControlPanel({ playerId, color, onAction, keys }: ControlPanelProps) {
  return (
    <div className="flex flex-col gap-4 items-center">
      <span className="text-white pixel-font text-sm" style={{ color }}>
        {playerId === 'player1' ? 'Player 1' : 'Player 2'}
      </span>
      <div className="grid grid-cols-3 gap-2">
        <div />
        <button
          onClick={() => onAction('attack')}
          className="pixel-button w-16 h-16 flex flex-col items-center justify-center text-white pixel-font text-xs"
        >
          <span className="text-lg">⚔️</span>
          <span>{keys.attack}</span>
        </button>
        <div />
        <button
          onClick={() => onAction('moveLeft')}
          className="pixel-button w-16 h-16 flex flex-col items-center justify-center text-white pixel-font text-xs"
        >
          <span className="text-lg">←</span>
          <span>{keys.left}</span>
        </button>
        <button
          onClick={() => onAction('defend')}
          className="pixel-button w-16 h-16 flex flex-col items-center justify-center text-white pixel-font text-xs"
        >
          <span className="text-lg">🛡️</span>
          <span>{keys.defend}</span>
        </button>
        <button
          onClick={() => onAction('moveRight')}
          className="pixel-button w-16 h-16 flex flex-col items-center justify-center text-white pixel-font text-xs"
        >
          <span className="text-lg">→</span>
          <span>{keys.right}</span>
        </button>
      </div>
    </div>
  );
}
