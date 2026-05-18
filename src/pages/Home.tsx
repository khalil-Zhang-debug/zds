import React from 'react';
import { useGame } from '@/hooks/useGame';
import { GameCanvas } from '@/components/GameCanvas';
import { HealthBar } from '@/components/HealthBar';
import { ControlPanel } from '@/components/ControlPanel';
import { MessageLog } from '@/components/MessageLog';

export default function Home() {
  const { gameState, resetGame, performAction, constants } = useGame();

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center py-8 px-4">
      <h1 className="text-white pixel-font text-2xl mb-8 text-center">
        <span className="text-[#00d4ff]">PIXEL</span>
        <span className="text-[#ff4757]"> MECH</span>
        <span className="text-white"> BATTLE</span>
      </h1>

      <div className="flex justify-between items-center w-full max-w-[800px] mb-4">
        <HealthBar mech={gameState.player1} align="left" />
        <HealthBar mech={gameState.player2} align="right" />
      </div>

      <GameCanvas
        gameState={gameState}
        width={constants.CANVAS_WIDTH}
        height={constants.CANVAS_HEIGHT}
        groundY={constants.GROUND_Y}
        mechWidth={constants.MECH_WIDTH}
        mechHeight={constants.MECH_HEIGHT}
      />

      <div className="mt-6 mb-4">
        <MessageLog messages={gameState.messages} />
      </div>

      <div className="flex justify-between items-start w-full max-w-[600px] mt-6 gap-8">
        <ControlPanel
          playerId="player1"
          color="#00d4ff"
          onAction={(action) => performAction('player1', action)}
          keys={{ left: 'A', right: 'D', attack: 'W', defend: 'S' }}
        />
        <div className="flex flex-col gap-4 items-center">
          <button
            onClick={resetGame}
            className="pixel-button px-6 py-3 text-white pixel-font text-xs"
          >
            RESTART
          </button>
        </div>
        <ControlPanel
          playerId="player2"
          color="#ff4757"
          onAction={(action) => performAction('player2', action)}
          keys={{ left: '←', right: '→', attack: '↑', defend: '↓' }}
        />
      </div>

      <div className="mt-8 text-gray-500 pixel-font text-xs text-center max-w-md">
        <p>Use keyboard or buttons to play!</p>
        <p className="mt-2">Get close to attack, hold defend to reduce damage</p>
      </div>
    </div>
  );
}
