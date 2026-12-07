// The Midnight Noodle Cart — mouse + keyboard input. Click a hotspot to use
// it; click a pocket object (or press 1-3) to hold it; Tab cycles hotspots,
// Enter uses the highlighted one, Esc closes the dialogue line.

import { HOTSPOTS } from './story.js';
import { hotspotAt, useHotspot } from './puzzles.js';

export function attachInput(canvas, state, onChange) {
  canvas.addEventListener('click', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 1280;
    const y = ((ev.clientY - rect.top) / rect.height) * 800;
    const hit = hotspotAt(state, x, y);
    if (hit) {
      useHotspot(state, hit.id);
      onChange();
    }
  });

  window.addEventListener('keydown', (ev) => {
    const list = HOTSPOTS[state.scene];
    if (ev.key === 'Tab') {
      ev.preventDefault();
      state.focus = (state.focus + 1) % list.length;
      onChange();
    } else if (ev.key === 'Enter') {
      const hit = list[state.focus % list.length];
      if (hit) { useHotspot(state, hit.id); onChange(); }
    } else if (ev.key === 'Escape') {
      state.speaker = '';
      state.line = '';
      state.held = null;
      onChange();
    } else if (ev.key >= '1' && ev.key <= '3') {
      const idx = Number(ev.key) - 1;
      const id = state.inventory[idx];
      if (id) {
        state.held = state.held === id ? null : id;
        onChange();
      }
    }
  });
}
