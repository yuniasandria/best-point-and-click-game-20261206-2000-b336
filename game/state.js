// The Midnight Noodle Cart — game state (fresh session state machine).
// The player is Pip, a young cook's apprentice. One night, one cart, one pot
// of broth, and Inspector Bram, who will stamp the cart APPROVED or shut it
// down before the dawn train leaves.

export const ITEMS = {
  coin: { name: 'Brass Coin', blurb: 'One brass coin. Warm from your pocket.' },
  bowl: { name: 'Wooden Bowl', blurb: 'Your own bowl, empty and waiting.' },
  oil: { name: 'Chili Oil', blurb: 'A jar of fire-red chili oil. It smells like courage.' },
};

export function freshState() {
  return {
    scene: 'stall',           // 'stall' | 'pantry'
    flags: {
      lanternLit: false,
      oilTaken: false,
      brothSpiced: false,
      bowlFilled: false,
      served: false,
      won: false,
      talkedMina: false,
      talkedBram: false,
      metCat: false,
      drawerOpened: false,
    },
    inventory: ['coin', 'bowl'], // the strip always starts with TWO objects
    held: null,               // item id currently held, or null
    speaker: '',
    line: '',
    toast: '',
    focus: 0,                 // keyboard focus index into current hotspots
    steps: 0,                 // puzzle steps completed
    log: [],
  };
}

export function say(state, speaker, line) {
  state.speaker = speaker;
  state.line = line;
  state.log.push(`${speaker}: ${line}`);
}

export function toast(state, text) {
  state.toast = text;
  state.log.push(text);
}

// The five-step chain, in order. stepOf() tells the hint system where we are.
export function stepOf(state) {
  const f = state.flags;
  if (f.won) return 5;
  if (f.bowlFilled) return 4;
  if (f.brothSpiced) return 3;
  if (f.oilTaken) return 2;
  if (f.lanternLit) return 1;
  return 0;
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.held === id) state.held = null;
}
