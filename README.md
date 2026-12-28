# Tic-Tac-Toe

A two-player Tic-Tac-Toe game for one screen, built with React.

**Live demo:** https://xtictactoe-sage.vercel.app

## Features

- X and O take turns, and X always starts.
- The three winning cells turn green when somebody wins.
- Wins and draws are counted across rounds.
- Restart Round clears the board and keeps the scores. It reads Play Again once a round is over.
- Reset All clears the board and the scores.
- Works on phones, tablets and desktops, and with a keyboard or screen reader.

Scores are kept in memory, so refreshing the page resets them.

## Built with

- React 18 (function component and `useState`)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xtictactoe.git
cd xtictactoe
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` keeps two things in state: the nine cells of the board and the scores.
- The turn, the winner, the winning cells and a draw are worked out from the board, so they can never disagree with it.
- After each move, the new board is checked against the eight winning lines, and the score goes up if the round is over.
- `src/App.css` holds the styles.
