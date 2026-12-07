// The Midnight Noodle Cart — story: dialogue, hotspot definitions, hints.
// Every hotspot has a big readable rect, a label, and a plain-English hint so
// the player always knows what looks usable and what it might do.

export const DIALOGUE = {
  minaIntro: [
    'Mina: "No coin, no noodles — and no noodles, no dawn train, kid."',
    'Mina: "Bram the inspector is over there with his clipboard of doom. He tastes ONE bowl. Make it the fire broth, or we are finished."',
    'Mina: "The recipe is in the pantry drawer. The chili oil hides where the light doesn\'t reach. Now move — the pot is already steaming."',
  ],
  minaAfter: 'Mina: "Less talking, more stirring. The broth won\'t spice itself."',
  minaSpiced: 'Mina: "THAT smell! That is the fire broth! Ladle it into your bowl and serve it before it cools!"',
  bramIntro: 'Bram: "I have shut down twelve carts this month. Make me care, apprentice."',
  bramWaiting: 'Bram: "My clipboard is ready. My spoon is ready. Is your broth?"',
  bramWin: 'Bram: "...The heat arrives late, like a good punchline. APPROVED. The dawn train eats tonight."',
  catHint: 'Miso: "Mrrp." (Translation: the oil hides where the light doesn\'t reach. Light the lantern, then look at the shelf.)',
  catFed: 'Miso: "Mrrp!" (Translation: good luck, kid. The inspector likes it HOT.)',
};

export const HINTS = [
  'Light the paper lantern — the pantry shelf is too dark to search.',
  'The lantern is lit. Search the spice shelf in the pantry.',
  'You have the chili oil. Pour it into the steaming pot.',
  'The broth is fire-red. Ladle it into your wooden bowl.',
  'Serve the full bowl to Inspector Bram.',
  'APPROVED! The dawn train eats tonight.',
];

// Hotspots per scene. x/y/w/h are canvas pixels (1280x800).
export const HOTSPOTS = {
  stall: [
    { id: 'lantern', label: 'Paper Lantern', x: 96, y: 96, w: 128, h: 190 },
    { id: 'pantrydoor', label: 'Pantry Door', x: 8, y: 330, w: 104, h: 330 },
    { id: 'pot', label: 'Steaming Pot', x: 500, y: 420, w: 280, h: 210 },
    { id: 'cat', label: 'Miso the Cat', x: 196, y: 566, w: 150, h: 130 },
    { id: 'mina', label: 'Mina the Vendor', x: 830, y: 270, w: 190, h: 380 },
    { id: 'bram', label: 'Inspector Bram', x: 1064, y: 280, w: 170, h: 370 },
  ],
  pantry: [
    { id: 'shelf', label: 'Spice Shelf', x: 300, y: 150, w: 620, h: 260 },
    { id: 'chilies', label: 'Dried Chilies', x: 960, y: 170, w: 210, h: 220 },
    { id: 'drawer', label: 'Recipe Drawer', x: 400, y: 520, w: 320, h: 130 },
    { id: 'back', label: 'Back to the Stall', x: 40, y: 640, w: 190, h: 110 },
  ],
};

export const SCENE_NAMES = {
  stall: 'The Night Market — Mina\u2019s Cart',
  pantry: 'The Pantry — Behind the Cart',
};
