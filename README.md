# Memory Game

A simple browser-based memory card matching game built with JavaScript, HTML, and CSS. The game challenges players to find matching pairs of cards as quickly as possible and track their number of moves.

---

## Features

- **Grid-based card layout**: Supports dynamic grid sizes.
- **Flip cards**: Click on cards to reveal symbols.
- **Match detection**: Cards are matched and locked when two symbols are the same.
- **Timer**: Tracks how long it takes to finish the game.
- **Move counter**: Tracks the number of card flips (moves) taken.
- **Restart functionality**: Reset the game at any time.
- **Victory message**: Displays time taken and total moves once all cards are matched.

---

## How to Play

1. Open `index.html` in your browser.
2. Click on a card to flip it.
3. Click another card to try to find a match.
4. If the cards match, they will stay flipped. If not, they will flip back over.
5. Continue until all cards are matched.
6. Once finished, a message will display your total time and flips.
7. Use the **Restart Game** button to start a new game at any time.

---

## Game Structure

- `index.html`: The main HTML file containing the game board and UI elements.
- `src/scripts/memory_game_ui.js`: Handles the game logic, timer, move counter, and UI updates.
- `src/memory_game.js`: Contains helper functions for deck creation and matching logic.
- `style.css`: Styles the game board, cards, and messages.

---

## Customization

- **Grid size**: Change the grid size dynamically using the size buttons.
- **Card symbols**: Customize the symbols used in the deck in `memory_game.js`.

---

## Dependencies

- Built with vanilla JavaScript, no external libraries required.
- Works in modern browsers (Chrome, Firefox, Edge, Safari).

---

## License

This project is open-source and free to use.# memorygame
