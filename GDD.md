# GAME DESIGN DOCUMENT: "Last Archer"

## 1. Core Concept
2D top-down arcade shooter. The player is stationary in the center of the screen.
Enemies spawn from outside the screen borders and move towards the center.

## 2. Technical Stack
- Engine: Antigravity WebGPU Engine (Lightweight)
- Language: TypeScript / JavaScript
- Architecture: Entity-Component-System (ECS) preferred for modularity.

## 3. Game Mechanics
- **Player:** Located at coordinates (CenterScreen).
  - **Visual:** Blue Circle (Radius 20).
  - **Movement:** Stationary (cannot walk).
  - **Actions:**
    - **Shoot:** Rotates indicator and fires yellow projectile (Radius 5) in 4 cardinal directions.

- **Controls (WASD):**
  - 'W/A/S/D': Rotates player and fires projectile in direction.
  - *Note:* Shooting has a cooldown (0.5 sec).
  - 'Space': Toggle Pause.

- **Enemies (Red Circle):**
  - **Spawn:** Randomly from centers of 4 edges (Top, Right, Bottom, Left).
  - **Behavior:** Move strictly towards the Player (Center).
  - **Visual:** Red Circle (Radius 20).
  - **Speed:** Constant (2).

- **Environment:**
  - **Background:** Dark, seamless dungeon floor (cracked stone).
  - **Visibility:** High contrast between entities and background.

- **Collision & Rules:**
  - Arrow hits Enemy -> Enemy triggers Death Animation, then destroyed. Score +1.
  - Enemy hits Player -> Game Over.
  - Game Over Screen -> Press Enter to Restart.