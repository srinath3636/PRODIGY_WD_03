# NEON GRID — Cyberpunk Tic-Tac-Toe

A visually distinctive Tic-Tac-Toe web application built for the **Prodigy InfoTech Web Development Internship — Task 03**.

Instead of a classic black-and-white grid, this project reimagines the game as a **futuristic terminal interface** — a glassmorphism game board glowing with neon pink, purple, and blue, sitting on top of an animated cyberpunk grid background.

---

## 🎮 Live Features

### Core Gameplay
- Two-player mode — **Player X** vs **Player O**
- Classic 3×3 board
- Live "Player X's Turn / Player O's Turn" indicator with glowing dots
- Automatic winner detection (checks all 8 winning combinations)
- Automatic draw detection
- Winning combination is highlighted with a pulsing amber glow
- Board locks immediately once the round ends — no accidental extra moves
- **Restart Round** button — clears the board, keeps the scores
- **New Match** button — clears the board **and** resets the scoreboard

### Design
- Dark, near-black background with a drifting neon grid overlay
- Two soft ambient glow blobs (pink + blue) for atmosphere
- Glassmorphism board: frosted-glass panel with a glowing gradient border that pulses
- Smooth pop-in animation every time a mark (X or O) is placed
- Hover state on every empty cell (glow + lift effect)
- Stylish popup modal announcing the winner or a draw
- Scoreboard tracking **Player X Wins**, **Player O Wins**, and **Draws**
- Google Fonts: **Orbitron** (display/headings) + **Poppins** (body text)
- Font Awesome icons throughout (✕, ○, trophy, handshake, power, refresh)
- Fully responsive layout — tested down to small mobile widths
- Respects `prefers-reduced-motion` for users who disable animations

---

## 📁 Folder Structure

```
Task-03/
│── index.html     → Page structure (board, scoreboard, modal, header/footer)
│── style.css       → All cyberpunk/glassmorphism styling & animations
│── script.js       → Game logic (state, win/draw detection, events)
│── README.md       → This file
```

---

## 📄 File Explanations

### `index.html`
Contains the full page markup:
- A header with the "NEON GRID" logo
- A scoreboard section with three cards (X wins / draws / O wins)
- A turn indicator bar showing whose turn it is
- The 3×3 game board, built from 9 `<button>` cells inside a glowing glass panel
- A controls section with **Restart Round** and **New Match** buttons
- A hidden modal overlay used to announce the round's result
- Links to Google Fonts and Font Awesome, plus the local `style.css` and `script.js`

### `style.css`
Handles all visual design, organized into clear sections:
- CSS custom properties (`:root`) defining the neon color palette and fonts
- Animated background grid + glowing blobs
- Glassmorphism styling for the scoreboard cards and the game board (`backdrop-filter: blur()`, translucent backgrounds, glowing borders)
- Cell hover/active states, mark pop-in animation, and the pulsing "winning cell" highlight
- Button styling with neon gradient backgrounds
- Modal popup styling with a scale-in transition
- Media queries for responsiveness across mobile, tablet, and desktop
- A `prefers-reduced-motion` block to disable animations for users who prefer that

### `script.js`
Handles all game logic, fully commented:
- `board` — an array of 9 strings representing the state of every cell
- `currentPlayer` / `gameActive` — track whose turn it is and whether the round is still in progress
- `scores` — an object tracking X wins, O wins, and draws across a match
- `winningCombinations` — array of all 8 possible 3-in-a-row combinations
- `handleCellClick()` — reads a click, updates state, checks for a winner/draw, or passes the turn
- `checkWinner()` — loops through `winningCombinations` to detect a completed line
- `endRound()` — locks the board, highlights the winning line (or announces a draw), updates the scoreboard, and opens the popup
- `restartRound()` — clears the board only (scores stay)
- `startNewMatch()` — clears the board **and** the scoreboard
- Event listeners wire up every cell, both buttons, and the modal

---

## ▶️ How to Run the Project

No build tools, servers, or installations required — it's pure HTML, CSS, and JavaScript.

1. Download or clone the `Task-03` folder.
2. Make sure all four files (`index.html`, `style.css`, `script.js`, `README.md`) stay in the **same folder**.
3. Double-click `index.html` (or right-click → "Open with" your browser).
4. Play! Click any empty cell to place your mark, and use the buttons at the bottom to restart the round or start a brand-new match.

> Optional: for the best experience with live reload while editing, open the folder in VS Code and use the "Live Server" extension — but this is not required, since the game works simply by opening the HTML file directly.

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, Grid layout, glassmorphism (`backdrop-filter`), keyframe animations
- **Vanilla JavaScript (ES6)** — no frameworks or libraries, DOM APIs and array-based state management
- **Google Fonts** — Orbitron & Poppins
- **Font Awesome** — icon set (loaded via CDN)

---

## ✅ Internship Requirement Checklist

- [x] Separate `index.html`, `style.css`, `script.js`, `README.md` files
- [x] Two-player mode (X and O)
- [x] 3×3 board
- [x] Current turn display
- [x] Automatic winner detection
- [x] Draw detection
- [x] Winning combination highlighted
- [x] Moves blocked after game ends
- [x] Restart Game button
- [x] Cyberpunk dark theme with neon pink/purple/blue
- [x] Glassmorphism board with glowing borders
- [x] Smooth placement animations
- [x] Scoreboard (X wins / O wins / draws)
- [x] Stylish winner/draw popup
- [x] Hover effects on cells
- [x] Google Fonts (Orbitron + Poppins)
- [x] Font Awesome icons
- [x] Fully responsive (mobile/tablet/desktop)
- [x] Array-based game state
- [x] Event listeners for all moves
- [x] All 8 winning combinations checked
- [x] Scoreboard updates every round
- [x] "Restart Round" resets board only; "New Match" resets board + scores
- [x] Clean, commented, beginner-friendly code

---

Built with ⚡ for Prodigy InfoTech.
