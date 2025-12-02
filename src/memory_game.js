const symbols = ["🍎", "🍌", "🍇", "🍓", "🍒", "🍍", "🍉", "🥝"];

function shuffle(array) {
  const copied = [...array];
  for (let i = copied.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }
  return copied;
}

function createDeck(totalCards) {
  const neededPairs = totalCards / 2;

  const selectedSymbols = symbols.slice(0, neededPairs);
  return shuffle([...selectedSymbols, ...selectedSymbols]);
}

function isMatch(card1, card2) {
  return card1.dataset.symbol === card2.dataset.symbol;
}

module.exports = {
  symbols,
  shuffle,
  createDeck,
  isMatch,
};
