// Game state for The Last Light of Tanjung Senja: one small object that every
// other module reads and the puzzle chain mutates. Nothing here draws or
// listens; it only remembers what the player has done, so the keeper's
// dialogue can remember it too.

export const ITEM_DEFS = {
  lantern: { id: 'lantern', name: 'Pocket Lantern', hint: 'A small brass lantern. Its flame is out.' },
  note: { id: 'note', name: "Keeper's Note", hint: 'A folded note in Pak Darma\'s handwriting.' },
  key: { id: 'key', name: 'Brass Key', hint: 'A heavy brass key, warm from the cottage wall.' },
  flask: { id: 'flask', name: 'Oil Flask', hint: 'A flask of lamp oil, sloshing gently.' },
  matches: { id: 'matches', name: 'Matchbox', hint: 'A matchbox. Three matches left, dry as bone.' },
};

/** A fresh game: title showing, two starting objects in the pocket. */
export function createGameState() {
  return {
    started: false,
    won: false,
    talked: false,
    hasKey: false,
    chestOpen: false,
    oilPoured: false,
    lit: false,
    inventory: [ITEM_DEFS.lantern, ITEM_DEFS.note],
    selectedItem: null,
    dialogue: null,
    hoveredHotspot: null,
    focusedHotspot: 0,
    tabFocused: false,
    hoverX: 0,
    hoverY: 0,
  };
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(ITEM_DEFS[id]);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

/** Which step of the puzzle the player has reached, for dialogue memory. */
export function progressStep(state) {
  if (state.lit) return 5;
  if (state.oilPoured) return 4;
  if (state.chestOpen) return 3;
  if (state.hasKey) return 2;
  if (state.talked) return 1;
  return 0;
}

/** One short line describing the current state, for the status element. */
export function statusLine(state) {
  if (state.won) return 'Beacon lit. Tanjung Senja is saved.';
  if (!state.started) return 'Title screen.';
  const items = state.inventory.map((item) => item.name).join(', ');
  return `Playing. Step ${progressStep(state)} of 5. Inventory: ${items}.`;
}
