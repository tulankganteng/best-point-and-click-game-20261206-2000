// The puzzle chain of Tanjung Senja: what happens when the player clicks a
// hotspot, with or without an object in hand. The chain is short and told by
// the story: key, chest, oil, match, light. Every dead end answers with a
// line that points at the next step, never silence.

import { addItem, hasItem } from './state.js';
import { keeperLine } from './keeper.js';
import { openDialogue } from './dialogue.js';
import {
  playClick, playPickup, playUnlock, playPour, playStrike, playBeacon, playThud,
} from './audio.js';

const NARRATOR = 'Tanjung Senja';

/** Talk to the keeper, or examine a hotspot with nothing in hand. */
function examine(state, id) {
  switch (id) {
    case 'keeper':
      state.talked = true;
      openDialogue(state, 'Pak Darma', keeperLine(state));
      playClick();
      return;
    case 'key':
      openDialogue(state, NARRATOR, 'A brass key hangs on a hook beside the cottage door, catching the last of the sun.');
      playClick();
      return;
    case 'chest':
      if (state.chestOpen) {
        openDialogue(state, NARRATOR, 'The old chest stands open, empty now. It smells of salt and lamp oil.');
      } else {
        openDialogue(state, NARRATOR, 'An old sea chest, its brass lock shut tight. It looks like it has waited years for its key.');
      }
      playClick();
      return;
    case 'lamp':
      if (state.lit) {
        openDialogue(state, NARRATOR, 'The beacon burns bright, sweeping the dusk. Ships far out at sea can see Tanjung Senja again.');
      } else if (state.oilPoured) {
        openDialogue(state, NARRATOR, 'The lamp is full of oil now. It only needs a spark.');
      } else {
        openDialogue(state, NARRATOR, 'The lamp room is dark and cold. The lamp inside is dry as a bone — no oil, no flame.');
      }
      playClick();
      return;
    default:
      return;
  }
}

/** Use the object in hand on a hotspot. Returns true when it did something. */
function useItemOn(state, itemId, hotspotId) {
  if (hotspotId === 'chest' && itemId === 'key') {
    if (state.chestOpen) {
      openDialogue(state, NARRATOR, 'The chest is already open.');
      playThud();
      return true;
    }
    state.chestOpen = true;
    addItem(state, 'flask');
    addItem(state, 'matches');
    state.selectedItem = null;
    openDialogue(state, NARRATOR, 'The key turns with a rusty click. Inside: a flask of lamp oil and a matchbox, wrapped in oilcloth. Pak Darma was keeping them safe all along.');
    playUnlock();
    playPickup();
    return true;
  }
  if (hotspotId === 'lamp' && itemId === 'flask') {
    if (state.oilPoured) {
      openDialogue(state, NARRATOR, 'The lamp is already full of oil.');
      playThud();
      return true;
    }
    state.oilPoured = true;
    state.selectedItem = null;
    openDialogue(state, NARRATOR, 'You pour the oil into the lamp until it glistens. One spark and it will burn.');
    playPour();
    return true;
  }
  if (hotspotId === 'lamp' && itemId === 'matches') {
    if (!state.oilPoured) {
      openDialogue(state, NARRATOR, 'A match flares and dies. The lamp is dry — it needs oil first.');
      playStrike();
      playThud();
      return true;
    }
    lightBeacon(state);
    return true;
  }
  return false;
}

/** The win: the lamp catches, the beam sweeps, the game is won. */
function lightBeacon(state) {
  state.lit = true;
  state.won = true;
  state.selectedItem = null;
  playStrike();
  setTimeout(() => playBeacon(), 350);
}

/** Click a hotspot: use the held object on it, or take / open / talk. */
export function activateHotspot(state, hotspotId) {
  if (state.won) {
    examine(state, hotspotId);
    return;
  }
  if (state.selectedItem) {
    if (useItemOn(state, state.selectedItem, hotspotId)) return;
    openDialogue(state, NARRATOR, 'That does not work here. Perhaps something else is needed.');
    playThud();
    state.selectedItem = null;
    return;
  }
  switch (hotspotId) {
    case 'key':
      state.hasKey = true;
      addItem(state, 'key');
      openDialogue(state, NARRATOR, 'You lift the brass key from its hook. It is heavier than it looks, and warm from the last sun.');
      playPickup();
      return;
    case 'chest':
      if (state.chestOpen) {
        examine(state, hotspotId);
        return;
      }
      if (hasItem(state, 'key')) {
        useItemOn(state, 'key', 'chest');
        return;
      }
      openDialogue(state, NARRATOR, 'Locked. The brass lock will not budge without its key.');
      playThud();
      return;
    case 'lamp':
      if (state.lit) {
        examine(state, hotspotId);
        return;
      }
      if (state.oilPoured && hasItem(state, 'matches')) {
        lightBeacon(state);
        openDialogue(state, 'Pak Darma', 'It burns! Look, Nak — the light is back! Tanjung Senja shines again!');
        return;
      }
      if (hasItem(state, 'flask') && !state.oilPoured) {
        useItemOn(state, 'flask', 'lamp');
        return;
      }
      examine(state, hotspotId);
      return;
    default:
      examine(state, hotspotId);
  }
}

/** Read the keeper's note: the hint the player starts with. */
export function readNote(state) {
  openDialogue(state, "Keeper's Note", '"If the light ever dies: the key hangs by my door. The chest holds oil and matches. Fill the lamp, strike a match, and Tanjung Senja will shine again. — Darma"');
  playClick();
}

/** Flick the pocket lantern: flavour only, a small light in the dark. */
export function flickLantern(state) {
  openDialogue(state, NARRATOR, 'Your pocket lantern is dark. Its flame went out with the beacon — the big light must come first.');
  playClick();
}
