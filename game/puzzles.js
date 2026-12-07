// The Midnight Noodle Cart — puzzle logic. One function per hotspot; every
// wrong order and wrong item gets a specific reply, and a held item never
// blocks moving between scenes.

import { DIALOGUE, HOTSPOTS } from './story.js';
import { giveItem, say, stepOf, takeItem, toast } from './state.js';

export function hotspotAt(state, x, y) {
  const list = HOTSPOTS[state.scene];
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function useHotspot(state, id) {
  const f = state.flags;
  switch (id) {
    case 'lantern': {
      if (!f.lanternLit) {
        f.lanternLit = true;
        state.steps += 1;
        say(state, 'Pip', 'The lantern catches — warm light spills over the cart... and into the pantry.');
        toast(state, 'The paper lantern is lit. The pantry shelf is no longer dark.');
      } else {
        toast(state, 'The lantern burns steady. Its light reaches all the way into the pantry.');
      }
      return;
    }
    case 'pantrydoor': {
      state.scene = 'pantry';
      state.focus = 0;
      toast(state, 'You slip behind the cart, into the pantry.');
      return;
    }
    case 'back': {
      state.scene = 'stall';
      state.focus = 0;
      toast(state, 'Back out to the cart — the night air smells of star anise.');
      return;
    }
    case 'shelf': {
      if (!f.lanternLit) {
        toast(state, 'Too dark to see the jars. Something here smells of fire, though...');
        return;
      }
      if (!f.oilTaken) {
        f.oilTaken = true;
        state.steps += 1;
        giveItem(state, 'oil');
        say(state, 'Pip', 'There — the chili oil, glowing red on the shelf. Mina was right. It hides where the light doesn\'t reach.');
        toast(state, 'Chili oil added to your inventory.');
      } else {
        toast(state, 'Jars of anise, cumin and ginger. The chili oil is already in your pocket.');
      }
      return;
    }
    case 'chilies': {
      toast(state, 'Dried chilies, strung like red lanterns. Hot to look at, hotter to eat.');
      return;
    }
    case 'drawer': {
      if (!f.drawerOpened) {
        f.drawerOpened = true;
        say(state, 'Recipe', '"Fire broth: oil in the pot, bowl full, inspector fed."');
      } else {
        toast(state, 'The recipe card: oil in the pot, bowl full, inspector fed.');
      }
      return;
    }
    case 'pot': {
      if (f.won) return;
      if (state.held === 'oil' && !f.brothSpiced) {
        f.brothSpiced = true;
        state.steps += 1;
        takeItem(state, 'oil');
        say(state, 'Mina', 'THAT smell! That is the fire broth! Ladle it into your bowl and serve it before it cools!');
        toast(state, 'The broth turns fire-red. Steam rises like a small volcano.');
        return;
      }
      if (state.held === 'oil' && f.brothSpiced) {
        toast(state, 'The broth is already fire-red. Any more oil and Bram will melt.');
        return;
      }
      if (f.brothSpiced && state.held === 'bowl') {
        f.bowlFilled = true;
        state.steps += 1;
        say(state, 'Pip', 'A full bowl of fire broth, steaming and red as a lantern.');
        toast(state, 'Your bowl is full. Serve it to Inspector Bram.');
        return;
      }
      if (f.brothSpiced) {
        toast(state, 'The fire broth bubbles. Hold your wooden bowl (press 2) and click the pot to ladle some out.');
        return;
      }
      if (state.held === 'coin') {
        toast(state, 'The pot doesn\'t take coins. The broth needs chili oil first.');
        return;
      }
      toast(state, 'Plain, watery broth. It needs the chili oil from the pantry shelf.');
      return;
    }
    case 'cat': {
      if (!f.metCat) {
        f.metCat = true;
        say(state, 'Miso', '"Mrrp." (Translation: the oil hides where the light doesn\'t reach. Light the lantern, then look at the shelf.)');
      } else if (stepOf(state) < 3) {
        say(state, 'Miso', '"Mrrp!" (Translation: good luck, kid. The inspector likes it HOT.)');
      } else {
        say(state, 'Miso', '"Mrrp." (Translation: serve it NOW, before it cools.)');
      }
      return;
    }
    case 'mina': {
      if (!f.talkedMina) {
        f.talkedMina = true;
        say(state, 'Mina', DIALOGUE.minaIntro[0]);
        toast(state, 'Click Mina again to hear the rest — or check the recipe drawer in the pantry.');
      } else if (f.brothSpiced && !f.bowlFilled) {
        say(state, 'Mina', DIALOGUE.minaSpiced);
      } else if (f.bowlFilled) {
        say(state, 'Mina', 'Mina: "Go! Bram is waiting — and a cooling broth is a dying broth!"');
      } else {
        say(state, 'Mina', DIALOGUE.minaAfter);
      }
      return;
    }
    case 'bram': {
      if (f.won) return;
      if (f.bowlFilled) {
        f.served = true;
        f.won = true;
        state.steps += 1;
        takeItem(state, 'bowl');
        say(state, 'Bram', DIALOGUE.bramWin);
        toast(state, 'APPROVED! The dawn train eats tonight.');
      } else if (!f.talkedBram) {
        f.talkedBram = true;
        say(state, 'Bram', DIALOGUE.bramIntro);
      } else {
        say(state, 'Bram', DIALOGUE.bramWaiting);
      }
      return;
    }
    default:
      toast(state, 'Nothing happens.');
  }
}
