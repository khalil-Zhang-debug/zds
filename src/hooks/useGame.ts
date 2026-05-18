import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Mech, Action } from '@/types/game';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 400;
const GROUND_Y = 320;
const MECH_WIDTH = 60;
const MECH_HEIGHT = 80;
const MOVE_SPEED = 10;
const ATTACK_DAMAGE = 15;
const DEFEND_DAMAGE_REDUCTION = 0.5;
const ATTACK_RANGE = 100;
const ATTACK_COOLDOWN = 60;
const MOVE_COOLDOWN = 10;

const initialGameState: GameState = {
  player1: {
    id: 'player1',
    name: 'Blue Mech',
    color: '#00d4ff',
    x: 100,
    y: GROUND_Y - MECH_HEIGHT,
    hp: 100,
    maxHp: 100,
    isDefending: false,
    attackCooldown: 0,
    moveCooldown: 0,
    facing: 'right',
  },
  player2: {
    id: 'player2',
    name: 'Red Mech',
    color: '#ff4757',
    x: CANVAS_WIDTH - 160,
    y: GROUND_Y - MECH_HEIGHT,
    hp: 100,
    maxHp: 100,
    isDefending: false,
    attackCooldown: 0,
    moveCooldown: 0,
    facing: 'left',
  },
  gameOver: false,
  winner: null,
  messages: ['Game Start!'],
};

export function useGame() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const keysPressed = useRef<Record<string, boolean>>({});

  const addMessage = useCallback((message: string) => {
    setGameState(prev => ({
      ...prev,
      messages: [message, ...prev.messages].slice(0, 5),
    }));
  }, []);

  const checkCollision = useCallback((mech1: Mech, mech2: Mech): boolean => {
    return (
      mech1.x < mech2.x + MECH_WIDTH &&
      mech1.x + MECH_WIDTH > mech2.x &&
      mech1.y < mech2.y + MECH_HEIGHT &&
      mech1.y + MECH_HEIGHT > mech2.y
    );
  }, []);

  const checkInAttackRange = useCallback((attacker: Mech, defender: Mech): boolean => {
    const attackerCenterX = attacker.x + MECH_WIDTH / 2;
    const defenderCenterX = defender.x + MECH_WIDTH / 2;
    const distance = Math.abs(attackerCenterX - defenderCenterX);
    return distance <= ATTACK_RANGE;
  }, []);

  const updateMech = useCallback((
    mech: Mech,
    action: Action | null,
    opponent: Mech
  ): Mech => {
    let newMech = { ...mech };

    if (newMech.attackCooldown > 0) newMech.attackCooldown--;
    if (newMech.moveCooldown > 0) newMech.moveCooldown--;

    if (action) {
      switch (action) {
        case 'moveLeft':
          if (newMech.moveCooldown === 0) {
            newMech.x = Math.max(0, newMech.x - MOVE_SPEED);
            newMech.facing = 'left';
            newMech.moveCooldown = MOVE_COOLDOWN;
            newMech.isDefending = false;
          }
          break;
        case 'moveRight':
          if (newMech.moveCooldown === 0) {
            newMech.x = Math.min(CANVAS_WIDTH - MECH_WIDTH, newMech.x + MOVE_SPEED);
            newMech.facing = 'right';
            newMech.moveCooldown = MOVE_COOLDOWN;
            newMech.isDefending = false;
          }
          break;
        case 'attack':
          if (newMech.attackCooldown === 0) {
            newMech.attackCooldown = ATTACK_COOLDOWN;
            newMech.isDefending = false;
          }
          break;
        case 'defend':
          newMech.isDefending = true;
          break;
      }
    } else {
      newMech.isDefending = false;
    }

    if (checkCollision(newMech, opponent)) {
      if (newMech.x < opponent.x) {
        newMech.x = opponent.x - MECH_WIDTH;
      } else {
        newMech.x = opponent.x + MECH_WIDTH;
      }
    }

    return newMech;
  }, [checkCollision]);

  const handleAttack = useCallback((attacker: Mech, defender: Mech): { attacker: Mech; defender: Mech; damage: number } => {
    let newDefender = { ...defender };
    let newAttacker = { ...attacker };
    let damage = 0;

    if (attacker.attackCooldown === ATTACK_COOLDOWN - 1 && checkInAttackRange(attacker, defender)) {
      damage = ATTACK_DAMAGE;
      if (defender.isDefending) {
        damage = Math.floor(damage * DEFEND_DAMAGE_REDUCTION);
      }
      newDefender.hp = Math.max(0, newDefender.hp - damage);
    }

    return { attacker: newAttacker, defender: newDefender, damage };
  }, [checkInAttackRange]);

  const resetGame = useCallback(() => {
    setGameState(initialGameState);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (gameState.gameOver) return;

    const gameLoop = setInterval(() => {
      setGameState(prev => {
        if (prev.gameOver) return prev;

        let player1Action: Action | null = null;
        let player2Action: Action | null = null;

        if (keysPressed.current['a']) player1Action = 'moveLeft';
        else if (keysPressed.current['d']) player1Action = 'moveRight';
        else if (keysPressed.current['w']) player1Action = 'attack';
        else if (keysPressed.current['s']) player1Action = 'defend';

        if (keysPressed.current['arrowleft']) player2Action = 'moveLeft';
        else if (keysPressed.current['arrowright']) player2Action = 'moveRight';
        else if (keysPressed.current['arrowup']) player2Action = 'attack';
        else if (keysPressed.current['arrowdown']) player2Action = 'defend';

        let newPlayer1 = updateMech(prev.player1, player1Action, prev.player2);
        let newPlayer2 = updateMech(prev.player2, player2Action, prev.player1);

        let newMessages = [...prev.messages];

        const result1 = handleAttack(newPlayer1, newPlayer2);
        newPlayer1 = result1.attacker;
        newPlayer2 = result1.defender;
        if (result1.damage > 0) {
          newMessages = [`Blue Mech hits for ${result1.damage} damage!`, ...newMessages].slice(0, 5);
        }

        const result2 = handleAttack(newPlayer2, newPlayer1);
        newPlayer2 = result2.attacker;
        newPlayer1 = result2.defender;
        if (result2.damage > 0) {
          newMessages = [`Red Mech hits for ${result2.damage} damage!`, ...newMessages].slice(0, 5);
        }

        let gameOver = false;
        let winner: 'player1' | 'player2' | null = null;

        if (newPlayer1.hp <= 0) {
          gameOver = true;
          winner = 'player2';
          newMessages = ['Red Mech Wins!', ...newMessages].slice(0, 5);
        } else if (newPlayer2.hp <= 0) {
          gameOver = true;
          winner = 'player1';
          newMessages = ['Blue Mech Wins!', ...newMessages].slice(0, 5);
        }

        return {
          ...prev,
          player1: newPlayer1,
          player2: newPlayer2,
          gameOver,
          winner,
          messages: newMessages,
        };
      });
    }, 1000 / 60);

    return () => clearInterval(gameLoop);
  }, [gameState.gameOver, updateMech, handleAttack]);

  const performAction = useCallback((playerId: 'player1' | 'player2', action: Action) => {
    setGameState(prev => {
      if (prev.gameOver) return prev;

      const mech = playerId === 'player1' ? prev.player1 : prev.player2;
      const opponent = playerId === 'player1' ? prev.player2 : prev.player1;
      const updatedMech = updateMech(mech, action, opponent);

      return {
        ...prev,
        [playerId]: updatedMech,
      };
    });
  }, [updateMech]);

  return {
    gameState,
    resetGame,
    performAction,
    constants: {
      CANVAS_WIDTH,
      CANVAS_HEIGHT,
      GROUND_Y,
      MECH_WIDTH,
      MECH_HEIGHT,
      ATTACK_RANGE,
    },
  };
}
