# ART STYLE GUIDE

## 1. Visual Theme
- **Genre:** Dark Fantasy / Gothic Pixel Art.
- **Reference Vibe:** Diablo 1, Castlevania, Hyper Light Drifter.
- **Color Palette:**
  - **Environment:** Muted dark tones (purples, blacks, dark greys). Low contrast to ensure gameplay readability.
  - **Characters:** Distinct silhouettes.
  - **Accents:** High contrast neon (purple/blue) for magic and arrows.

## 2. Technical Constraints
- **Perspective:** Top-Down (Strict 90 degrees or slightly tilted 3/4).
- **Pixel Density:**
  - **Characters:** 32x32 pixels per tile.
  - **Background:** 64x64 pixels per tile (Seamless).
- **Lighting:** Flat lighting, no realistic shadows (handled by engine).

## 3. Asset Specifications

### Heroes (Archer)
- **Appearance:** Hooded, mysterious, purple/dark grey robes.
- **Sprite Sheet Layout:**
  - 32x32 grid.
  - **Row 1:** Idle (Facing Down).
  - **Row 2:** Shoot Up (Distinct Back View).
  - **Row 3:** Shoot Down (Distinct Front View).
  - **Row 4:** Shoot Left.
  - **Row 5:** Shoot Right.

### Enemies (Skeleton Warrior)
- **Appearance:** Rusted armor, sword/axe, skeletal features.
- **Scale:** Slightly smaller than Player.
- **Sprite Sheet Layout:**
  - 32x32 grid.
  - **Row 1:** Walk Cycle (Moving towards player).
  - **Row 2:** Death Animation (Collapsing into bones).

### Projectiles (Arrow)
- **Appearance:** Silver tip, dark wooden shaft, purple/neon fletching.
- **Effect:** Slight magical neon glow trail.
- **Orientation:** Horizontal (Right) in sprite, rotated by code.

### Environment (Dungeon Floor)
- **Texture:** Cracked stone slabs / old bricks.
- **Contrast:** Very low (darker than characters) to ensure sprites pop.
- **Format:** Seamless tileable 64x64 texture.