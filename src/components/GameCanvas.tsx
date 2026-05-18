import React, { useEffect, useRef } from 'react';
import { GameState } from '@/types/game';

interface GameCanvasProps {
  gameState: GameState;
  width: number;
  height: number;
  groundY: number;
  mechWidth: number;
  mechHeight: number;
}

export function GameCanvas({ gameState, width, height, groundY, mechWidth, mechHeight }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawMech = (ctx: CanvasRenderingContext2D, mech: GameState['player1']) => {
    ctx.save();
    
    const { x, y, color, facing, isDefending, attackCooldown } = mech;
    
    if (facing === 'left') {
      ctx.translate(x + mechWidth, y);
      ctx.scale(-1, 1);
      ctx.translate(-x, -y);
    }

    ctx.fillStyle = color;
    ctx.fillRect(x + 15, y + 20, 30, 40);
    
    ctx.fillStyle = lightenColor(color, 20);
    ctx.fillRect(x + 10, y, 40, 25);
    
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 30, y + 8, 8, 8);
    
    ctx.fillStyle = color;
    ctx.fillRect(x + 15, y + 60, 12, 20);
    ctx.fillRect(x + 33, y + 60, 12, 20);
    
    if (attackCooldown > 0) {
      ctx.fillStyle = lightenColor(color, 40);
      ctx.fillRect(x + 45, y + 25, 25, 10);
    } else {
      ctx.fillRect(x + 45, y + 30, 15, 8);
    }
    
    ctx.fillRect(x, y + 30, 15, 8);

    if (isDefending) {
      ctx.strokeStyle = '#ffff00';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x + mechWidth / 2, y + mechHeight / 2, mechWidth / 2 + 10, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  };

  const lightenColor = (color: string, percent: number): string => {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#16213e';
    ctx.lineWidth = 2;
    for (let i = 0; i < width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i < height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    ctx.fillStyle = '#0f3460';
    ctx.fillRect(0, groundY, width, height - groundY);

    ctx.strokeStyle = '#533483';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    drawMech(ctx, gameState.player1);
    drawMech(ctx, gameState.player2);

    if (gameState.gameOver) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = gameState.winner === 'player1' ? '#00d4ff' : '#ff4757';
      ctx.font = '24px "Press Start 2P"';
      ctx.textAlign = 'center';
      ctx.fillText(
        gameState.winner === 'player1' ? 'BLUE MECH WINS!' : 'RED MECH WINS!',
        width / 2,
        height / 2 - 20
      );
    }
  }, [gameState, width, height, groundY, mechWidth, mechHeight]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="border-4 border-gray-700"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
