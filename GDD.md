# GAME DESIGN DOCUMENT: "Last Archer"

## 1. Core Concept
2D top-down arcade shooter. The player is stationary in the center of the screen.
Enemies spawn from outside the screen borders and move towards the center.

## 2. Technical Stack
- Engine: Antigravity WebGPU Engine (Lightweight)
- Language: TypeScript / JavaScript
- Architecture: Entity-Component-System (ECS) preferred for modularity.

## 3. Game Mechanics
- **Player:** Located at coordinates (0,0) or CenterScreen. Cannot move.
- **Controls (WASD):**
  - 'W': Rotates player UP and fires an arrow UP.
  - 'S': Rotates player DOWN and fires an arrow DOWN.
  - 'A': Rotates player LEFT and fires an arrow LEFT.
  - 'D': Rotates player RIGHT and fires an arrow RIGHT.
  - *Note:* Shooting has a cooldown (e.g., 0.5 sec).

- **Enemies:**
  - Spawn at random intervals at the edges of the screen (Top, Bottom, Left, Right).
  - Move strictly towards the Player (Center).
  - Speed: Constant.

- **Collision & Rules:**
  - Arrow hits Enemy -> Enemy destroyed, Score +1.
  - Enemy hits Player -> Game Over.
  - Game Over Screen -> Press Enter to Restart.