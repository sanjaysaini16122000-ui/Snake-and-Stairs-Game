# Neon Snakes & Stairs 🎮✨

A premium, modern, cyberpunk-themed web-based version of the classic Snakes and Ladders board game. Built entirely from scratch using HTML5, CSS3, and Vanilla JavaScript, it features a glassmorphic dark interface, dynamic canvas drawing, a particle engine, synthesized sound effects, and interactive 3D elements.

---

## 🚀 How to Play

### 1. Launching the Game
Since this is a fully client-side application with zero external framework dependencies:
1. Locate the project folder in your filesystem.
2. Double-click the **`index.html`** file to open it directly in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.
3. No server commands, terminal operations, or `npm install` packages are required!

### 2. Game Setup & Initialization
Upon launching, you will be presented with the **Initialize Game** panel:
* **Player Count Selection**: Play with **2, 3, or 4** players.
* **Character Customization**:
  * Customize names for all players.
  * Toggle between a **Human** player (local pass-and-play) and an **AI Bot** by clicking the type indicator button.
* **Board Complexity**:
  * **Classic**: Balanced distribution of snakes and stairs.
  * **Stairway Haven**: Perfect for quick games—more climbing stairs, fewer sliding snakes.
  * **Snake Pit**: High difficulty—packed with snakes, few staircases.
  * **Extreme Neon**: High density of both stairs and snakes for intense, volatile matches.
* **Rolling Interaction**:
  * **Interactive 3D Click**: Players manually click the 3D dice (or roll button) to roll, and AI bots roll after a short planning delay.
  * **Auto-Roll Bots**: Speeds up gameplay. Bots roll immediately on their turn without clicking, keeping human actions focused.

Click **LAUNCH GAME** to boot up the playing field.

### 3. Gameplay Mechanics
* **Grid Layout**: The board is numbered from cell **1** (bottom-left) to cell **100** (top-left).
* **Movement Rules**:
  * On your turn, roll the dice. Your token will march forward cell-by-cell matching the roll.
  * **Stairs**: If you land on the bottom cell of a staircase, your token will automatically climb to the top of the stairs.
  * **Snakes**: If you land on the head of a glowing snake, it will hiss and slide you down its back to its tail cell.
  * **Bonus Turn**: Rolling a **6** triggers a bonus roll!
* **Multiple Tokens in one Cell**: The game dynamically recalculates layouts. If multiple players land on the same number, their tokens arrange in offsets so everyone remains clearly visible.
* **Objective**: The first player to reach cell **100** wins! (An exact roll is **not** required to land on 100; landing on or going past 100 triggers the win state).

---

## 🎨 Design & Technology Stack

### 🔮 Modern Cyberpunk Aesthetics
* **Glassmorphism Layout**: Frosted glass borders and panels utilizing CSS `backdrop-filter: blur()`, giving the widgets a translucent feel over a rotating neon nebula backdrop.
* **Glow Styling**: Curated HSL colors, neon borders, and drop-shadows defining distinct player tokens and UI components.
* **3D Interactive Dice**: Constructed using CSS 3D Transforms (`rotateX`, `rotateY`, `translateZ`) to render a realistic, rotating cube that rolls with momentum.

### ⚡ Custom Engines (app.js)
1. **Dynamic Canvas Renderer**:
   * Draws glowing stair rails and steps using calculated angles.
   * Draws animated, curved snakes using Bezier mathematical nodes. An animation render loop updates wiggles dynamically, making the snakes look like they are slithering on the grid!
2. **Audio Synthesizer (Web Audio API)**:
   * Playable sound effects are synthesized inside the browser in real-time. No external sound assets are needed.
   * Synthesizes mechanical dice rolling, token footsteps, stair climbing bells, snake bite slides, and victory chimes.
3. **Particle Engine**:
   * Triggers neon sparks on dice rolls, token trails, star-showers on climbing, red smoke explosions on snake bites, and endless falling confetti on victory.

---

## 📁 File Structure

* **`index.html`** - Core layouts, navigation toolbars, setup forms, widgets, and layout boundaries.
* **`style.css`** - Glassmorphism, 3D dice animations, token bounces, particle layering, and responsive queries.
* **`app.js`** - Coordination grid math, sound synth, render canvas drawings, particle arrays, state handlers, and AI routines.
* **`README.md`** - Game user manual (this document).
