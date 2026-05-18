## 1. Architecture Design
```mermaid
flowchart LR
    subgraph Frontend
        A[Game Canvas]
        B[UI Components]
        C[Game State]
    end
    A --> C
    B --> C
    C --> A
    C --> B
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端游戏)
- Game Rendering: HTML5 Canvas

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 游戏主页面 |

## 4. Data Model
### 4.1 游戏状态定义
```typescript
interface Mech {
  id: 'player1' | 'player2';
  name: string;
  color: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  isDefending: boolean;
  attackCooldown: number;
  moveCooldown: number;
}

interface GameState {
  player1: Mech;
  player2: Mech;
  gameOver: boolean;
  winner: 'player1' | 'player2' | null;
  messages: string[];
}
```

### 4.2 按键映射
| 玩家 | 左移 | 右移 | 攻击 | 防御 |
|------|------|------|------|------|
| 玩家1 | A | D | W | S |
| 玩家2 | ← | → | ↑ | ↓ |
