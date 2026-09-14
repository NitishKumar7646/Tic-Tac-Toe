# Tic Tac Toe — Little Games

A complete responsive HTML, CSS and JavaScript game. No installation, API key, internet connection or build step required.

## Run
1. Extract the ZIP folder.
2. Open `Tic-Tac-Toe/index.html` in Chrome, Edge, Firefox or Safari.

For editing: open the extracted folder in VS Code. Edit `index.html` for content, `style.css` for design, and `script.js` for game logic. Refresh the browser after saving. VS Code Live Server is optional.

## Features
- Play against the computer or a friend on the same device.
- Easy computer chooses a random legal move; Unbeatable uses minimax.
- X starts; in computer mode you are X.
- Winning line highlight, automatic draw detection and input protection during computer turns.
- Scores saved separately for each mode and difficulty when browser storage is available.
- New round keeps scores. Reset scores clears the current mode/difficulty and starts a new round.
- Mobile layout, accessible button labels and keyboard controls.
- Keys 1–9 correspond to squares from top-left to bottom-right. Tab and Enter also work.

## Upload
Upload `index.html`, `style.css` and `script.js` together to any static web host, keeping them in the same directory. No backend required. Friend mode is local two-player, not online multiplayer.

## Optional verification
If Node.js is installed, run `node test.js` from this folder. Tests check win/draw rules and exhaustively verify that the hard computer cannot lose against any legal sequence of human moves.
