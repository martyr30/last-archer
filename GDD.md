# GAME DESIGN DOCUMENT: "Last Archer"

## 1. Core Concept
2D top-down arcade shooter. The player is stationary in the center of the screen.
Enemies spawn from outside the screen borders and move towards the center.

## 2. Technical Stack
- Engine: Antigravity WebGPU Engine (Lightweight)
- Language: TypeScript / JavaScript
- Architecture: Entity-Component-System (ECS) preferred for modularity.

## 3. Game Mechanics
- **Player:** Located at coordinates (0,0) or CenterScreen.
  - **Visual:** Hooded Archer.
  - **Movement:** Stationary (cannot walk).
  - **Actions:**
    - **Idle:** Default state when not shooting.
    - **Shoot:** Rotates and fires arrow in 4 cardinal directions.

- **Controls (WASD):**
  - 'W': Rotates player UP (Back view) and fires an arrow UP.
  - 'S': Rotates player DOWN (Front view) and fires an arrow DOWN.
  - 'A': Rotates player LEFT (Profile) and fires an arrow LEFT.
  - 'D': Rotates player RIGHT (Profile) and fires an arrow RIGHT.
  - *Note:* Shooting has a cooldown (e.g., 0.5 sec).

- **Enemies (Skeleton Warrior):**
  - **Spawn:** Random intervals at the edges of the screen (Top, Bottom, Left, Right).
  - **Behavior:** Move strictly towards the Player (Center).
  - **Visual:** Skeleton with rusted armor.
  - **Animation:** Walk cycle while moving, Death animation upon hit.
  - **Speed:** Constant.

- **Environment:**
  - **Background:** Dark, seamless dungeon floor (cracked stone).
  - **Visibility:** High contrast between entities and background.

- **Collision & Rules:**
  - Arrow hits Enemy -> Enemy triggers Death Animation, then destroyed. Score +1.
  - Enemy hits Player -> Game Over.
  - Game Over Screen -> Press Enter to Restart.