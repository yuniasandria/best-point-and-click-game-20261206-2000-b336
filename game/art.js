// The Midnight Noodle Cart — all canvas painting. Two hand-painted scenes
// (the night-market stall and the pantry), three characters, the cart, the
// pot, the lanterns, and the inventory icons. No images, no network: every
// pixel is drawn here with gradients, glows and simple shapes.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}

function nightSky(ctx, lit) {
  const g = ctx.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, '#0a0d24');
  g.addColorStop(0.55, '#1a2148');
  g.addColorStop(1, '#2c2350');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 800);
  // stars
  ctx.fillStyle = '#fff8d6';
  const stars = [[60, 60], [180, 40], [320, 90], [470, 50], [640, 80], [820, 46], [1010, 70], [1180, 44], [240, 140], [760, 130], [1120, 150], [420, 160], [940, 110]];
  for (const [x, y] of stars) { ctx.globalAlpha = 0.75; ctx.fillRect(x, y, 3, 3); }
  ctx.globalAlpha = 1;
  // moon
  ctx.fillStyle = '#f7ead0';
  ellipse(ctx, 1150, 110, 44, 44); ctx.fill();
  ctx.fillStyle = '#e8d5a8';
  ellipse(ctx, 1136, 100, 9, 9); ctx.fill();
  ellipse(ctx, 1162, 122, 6, 6); ctx.fill();
  // rooftop silhouettes
  ctx.fillStyle = '#0d1129';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.lineTo(120, 210); ctx.lineTo(260, 300); ctx.lineTo(380, 230);
  ctx.lineTo(520, 300); ctx.lineTo(700, 215); ctx.lineTo(880, 300); ctx.lineTo(1040, 235);
  ctx.lineTo(1200, 300); ctx.lineTo(1280, 260); ctx.lineTo(1280, 800); ctx.lineTo(0, 800);
  ctx.closePath(); ctx.fill();
  // lit windows in the rooftops
  ctx.fillStyle = lit ? '#ffd97a' : '#8a7a4a';
  const wins = [[150, 250], [430, 260], [760, 250], [1090, 255], [620, 270]];
  for (const [x, y] of wins) ctx.fillRect(x, y, 16, 22);
}

function stringLights(ctx, t) {
  ctx.strokeStyle = '#3a2f1c';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 130); ctx.quadraticCurveTo(640, 210, 1280, 120); ctx.stroke();
  const colors = ['#ff5a4e', '#ffb347', '#7ee081', '#5ab8ff', '#ff8fd1'];
  for (let i = 0; i < 17; i++) {
    const x = 40 + i * 73;
    const y = 130 + Math.sin((x / 1280) * Math.PI) * 62;
    const tw = 0.65 + 0.35 * Math.sin(t / 500 + i);
    ctx.globalAlpha = tw;
    ctx.fillStyle = colors[i % colors.length];
    ellipse(ctx, x, y + 14, 7, 9); ctx.fill();
    glow(ctx, x, y + 14, 22, colors[i % colors.length], 0.5 * tw);
  }
  ctx.globalAlpha = 1;
}

function cobblestones(ctx) {
  const g = ctx.createLinearGradient(0, 640, 0, 800);
  g.addColorStop(0, '#3a3358');
  g.addColorStop(1, '#191427');
  ctx.fillStyle = g;
  ctx.fillRect(0, 640, 1280, 160);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 12; c++) {
      ctx.strokeRect(20 + c * 106 + (r % 2) * 40, 652 + r * 50, 96, 44);
    }
  }
  // wet reflections of the lanterns
  ctx.fillStyle = 'rgba(255, 183, 71, 0.10)';
  ellipse(ctx, 160, 720, 130, 26); ctx.fill();
  ellipse(ctx, 640, 740, 220, 30); ctx.fill();
}

function lantern(ctx, x, y, lit, t) {
  if (lit) glow(ctx, x + 64, y + 90, 190, '#ffb347', 0.55);
  ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 64, y - 18); ctx.lineTo(x + 64, y); ctx.stroke();
  const g = ctx.createLinearGradient(x, y, x + 128, y);
  if (lit) { g.addColorStop(0, '#ff8f3d'); g.addColorStop(0.5, '#ffd97a'); g.addColorStop(1, '#ff8f3d'); }
  else { g.addColorStop(0, '#8a6a52'); g.addColorStop(0.5, '#a8876a'); g.addColorStop(1, '#8a6a52'); }
  ctx.fillStyle = g;
  ellipse(ctx, x + 64, y + 95, 62, 88); ctx.fill();
  ctx.strokeStyle = lit ? '#c0392b' : '#6a4a32';
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.ellipse(x + 64, y + 35 + i * 40, 58 - Math.abs(i - 1.5) * 6, 10, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x + 44, y - 8, 40, 12);
  ctx.fillRect(x + 44, y + 182, 40, 12);
  if (lit) {
    ctx.fillStyle = '#3a1c00';
    ctx.font = 'bold 26px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('\u9762', x + 64, y + 106); // noodle character on the lantern
  }
}

function cart(ctx, t, spiced) {
  // awning
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#f5e9c8' : '#c0392b';
    ctx.beginPath();
    ctx.moveTo(330 + i * 70, 330);
    ctx.lineTo(400 + i * 70, 330);
    ctx.lineTo(392 + i * 70, 392);
    ctx.lineTo(338 + i * 70, 392);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(330, 322, 560, 12);
  // counter
  const g = ctx.createLinearGradient(0, 470, 0, 660);
  g.addColorStop(0, '#8a5a30'); g.addColorStop(1, '#5a3416');
  ctx.fillStyle = g;
  rr(ctx, 350, 470, 520, 190, 10); ctx.fill();
  ctx.strokeStyle = '#3a2010'; ctx.lineWidth = 3;
  rr(ctx, 350, 470, 520, 190, 10); ctx.stroke();
  ctx.fillStyle = '#c98f2e';
  ctx.font = 'bold 30px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('MINA\u2019S FIRE BROTH', 610, 520);
  ctx.font = 'italic 17px Georgia';
  ctx.fillStyle = '#f5e9c8';
  ctx.fillText('one bowl \u00b7 one coin \u00b7 no refunds', 610, 548);
  // steaming pot on the counter
  const px = 610, py = 600;
  glow(ctx, px, py - 40, 120, spiced ? '#ff5a2a' : '#ffcf8a', spiced ? 0.5 : 0.28);
  ctx.fillStyle = '#2c2c34';
  ellipse(ctx, px, py, 105, 34); ctx.fill();
  ctx.fillStyle = '#3d3d48';
  rr(ctx, px - 105, py - 52, 210, 60, 12); ctx.fill();
  ctx.fillStyle = spiced ? '#d63c14' : '#c98a4a';
  ellipse(ctx, px, py - 48, 92, 20); ctx.fill();
  if (spiced) {
    ctx.fillStyle = '#ff7a3c';
    ellipse(ctx, px - 30, py - 50, 26, 8); ctx.fill();
    ellipse(ctx, px + 34, py - 52, 20, 7); ctx.fill();
  }
  // steam curls
  ctx.strokeStyle = 'rgba(245, 233, 200, 0.75)';
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const sx = px - 52 + i * 52;
    const wob = Math.sin(t / 600 + i * 2) * 12;
    ctx.beginPath();
    ctx.moveTo(sx, py - 62);
    ctx.quadraticCurveTo(sx + wob, py - 100, sx - wob, py - 132);
    ctx.stroke();
  }
  // chopsticks + bowls on the counter
  ctx.fillStyle = '#f5e9c8';
  ctx.fillRect(380, 560, 8, 60);
  ctx.fillRect(392, 560, 8, 60);
  ctx.fillStyle = '#7a4a22';
  ellipse(ctx, 820, 600, 34, 14); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ellipse(ctx, 820, 596, 30, 11); ctx.fill();
}

function drawMina(ctx, t) {
  const x = 925, y = 300;
  glow(ctx, x, y + 180, 150, '#ffb347', 0.25);
  // body: apron over a teal dress
  ctx.fillStyle = '#1f6f6b';
  ctx.beginPath(); ctx.moveTo(x - 62, 640); ctx.lineTo(x - 48, 430); ctx.lineTo(x + 48, 430); ctx.lineTo(x + 62, 640); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f5e9c8';
  ctx.beginPath(); ctx.moveTo(x - 46, 640); ctx.lineTo(x - 34, 440); ctx.lineTo(x + 34, 440); ctx.lineTo(x + 46, 640); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - 34, 560, 68, 10);
  // arms
  ctx.strokeStyle = '#e8b98a'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 44, 460); ctx.lineTo(x - 78, 540); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 44, 460); ctx.lineTo(x + 80, 520); ctx.stroke();
  // ladle in her right hand
  ctx.strokeStyle = '#8a8f98'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x + 80, 520); ctx.lineTo(x + 96, 570); ctx.stroke();
  ctx.fillStyle = '#8a8f98';
  ellipse(ctx, x + 98, y + 280, 14, 10); ctx.fill();
  // head + headscarf
  ctx.fillStyle = '#e8b98a';
  ellipse(ctx, x, y + 60, 46, 52); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath(); ctx.arc(x, y + 44, 52, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 52, y + 44); ctx.lineTo(x - 70, y + 110); ctx.lineTo(x - 34, y + 70); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 52, y + 44); ctx.lineTo(x + 70, y + 110); ctx.lineTo(x + 34, y + 70); ctx.closePath(); ctx.fill();
  // face
  ctx.fillStyle = '#241a12';
  ellipse(ctx, x - 18, y + 56, 5, 7); ctx.fill();
  ellipse(ctx, x + 18, y + 56, 5, 7); ctx.fill();
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y + 72, 14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 90, 90, 0.55)';
  ellipse(ctx, x - 30, y + 76, 8, 5); ctx.fill();
  ellipse(ctx, x + 30, y + 76, 8, 5); ctx.fill();
  // name tag
  ctx.fillStyle = '#f5e9c8';
  rr(ctx, x - 34, y + 400, 68, 24, 6); ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('MINA', x, y + 417);
}

function drawBram(ctx, t) {
  const x = 1148, y = 310;
  // long coat
  ctx.fillStyle = '#23283a';
  ctx.beginPath(); ctx.moveTo(x - 58, 640); ctx.lineTo(x - 42, 430); ctx.lineTo(x + 42, 430); ctx.lineTo(x + 58, 640); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a415c';
  ctx.fillRect(x - 42, 430, 84, 10);
  // clipboard
  ctx.fillStyle = '#c9a86a';
  rr(ctx, x - 84, 500, 56, 76, 6); ctx.fill();
  ctx.fillStyle = '#f5f5e8';
  rr(ctx, x - 78, 508, 44, 60, 4); ctx.fill();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - 72, 522 + i * 12); ctx.lineTo(x - 40, 522 + i * 12); ctx.stroke(); }
  // head + bowler hat
  ctx.fillStyle = '#d9a878';
  ellipse(ctx, x, y + 66, 42, 48); ctx.fill();
  ctx.fillStyle = '#1c1c22';
  ellipse(ctx, x, y + 30, 52, 12); ctx.fill();
  ctx.fillRect(x - 36, y - 22, 72, 46);
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - 36, y + 18, 72, 8);
  // stern face: heavy brows, moustache
  ctx.fillStyle = '#1c1c22';
  ctx.fillRect(x - 30, y + 44, 24, 7);
  ctx.fillRect(x + 6, y + 44, 24, 7);
  ctx.fillStyle = '#241a12';
  ellipse(ctx, x - 17, y + 58, 4, 5); ctx.fill();
  ellipse(ctx, x + 17, y + 58, 4, 5); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ellipse(ctx, x, y + 84, 20, 7); ctx.fill();
  // name tag
  ctx.fillStyle = '#f5e9c8';
  rr(ctx, x - 36, y + 400, 72, 24, 6); ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 14px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('BRAM', x, y + 417);
}

function drawCat(ctx, t) {
  const x = 268, y = 640;
  const bob = Math.sin(t / 700) * 2;
  // crate
  ctx.fillStyle = '#6a4a26';
  ctx.fillRect(x - 62, y - 26, 124, 60);
  ctx.strokeStyle = '#4a3016'; ctx.lineWidth = 3;
  ctx.strokeRect(x - 62, y - 26, 124, 60);
  ctx.beginPath(); ctx.moveTo(x - 62, y - 26); ctx.lineTo(x + 62, y + 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 62, y - 26); ctx.lineTo(x - 62, y + 34); ctx.stroke();
  // cat body
  ctx.fillStyle = '#e8782a';
  ellipse(ctx, x, y - 52 + bob, 46, 30); ctx.fill();
  ellipse(ctx, x + 44, y - 40 + bob, 30, 18); ctx.fill();
  // tail, slowly waving
  ctx.strokeStyle = '#e8782a'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 44, y - 46 + bob);
  ctx.quadraticCurveTo(x - 78, y - 70 + bob, x - 70 + Math.sin(t / 500) * 10, y - 100 + bob);
  ctx.stroke();
  // head + ears
  ellipse(ctx, x + 48, y - 78 + bob, 26, 24); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 28, y - 96 + bob); ctx.lineTo(x + 32, y - 116 + bob); ctx.lineTo(x + 46, y - 98 + bob); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 52, y - 98 + bob); ctx.lineTo(x + 64, y - 116 + bob); ctx.lineTo(x + 70, y - 96 + bob); ctx.closePath(); ctx.fill();
  // stripes
  ctx.strokeStyle = '#b85a1a'; ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - 30 + i * 18, y - 76 + bob); ctx.lineTo(x - 26 + i * 18, y - 58 + bob); ctx.stroke(); }
  // face
  ctx.fillStyle = '#1c3a1c';
  ellipse(ctx, x + 40, y - 80 + bob, 3, 5); ctx.fill();
  ellipse(ctx, x + 56, y - 80 + bob, 3, 5); ctx.fill();
  ctx.fillStyle = '#d96a8a';
  ctx.beginPath(); ctx.moveTo(x + 46, y - 70 + bob); ctx.lineTo(x + 52, y - 70 + bob); ctx.lineTo(x + 49, y - 65 + bob); ctx.closePath(); ctx.fill();
  // name tag
  ctx.fillStyle = '#f5e9c8';
  rr(ctx, x - 26, y + 44, 52, 22, 6); ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 14px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('MISO', x, y + 60);
}

function drawPantryDoor(ctx) {
  ctx.fillStyle = '#241a2e';
  rr(ctx, 14, 340, 92, 300, 40); ctx.fill();
  ctx.strokeStyle = '#c98f2e'; ctx.lineWidth = 4;
  rr(ctx, 14, 340, 92, 300, 40); ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 15px Georgia'; ctx.textAlign = 'center';
  ctx.save();
  ctx.translate(60, 490); ctx.rotate(-Math.PI / 2);
  ctx.fillText('PANTRY', 0, 5);
  ctx.restore();
}

function drawStall(ctx, state, t) {
  nightSky(ctx, state.flags.lanternLit);
  stringLights(ctx, t);
  cobblestones(ctx);
  drawPantryDoor(ctx);
  lantern(ctx, 96, 96, state.flags.lanternLit, t);
  cart(ctx, t, state.flags.brothSpiced);
  drawCat(ctx, t);
  drawMina(ctx, t);
  drawBram(ctx, t);
  if (state.flags.won) drawWin(ctx, t);
}

function drawWin(ctx, t) {
  ctx.fillStyle = 'rgba(10, 8, 24, 0.55)';
  ctx.fillRect(0, 0, 1280, 800);
  // fireworks
  const cols = ['#ff5a4e', '#ffb347', '#7ee081', '#5ab8ff'];
  for (let i = 0; i < 5; i++) {
    const fx = 200 + i * 220, fy = 150 + (i % 2) * 60;
    for (let s = 0; s < 10; s++) {
      const a = (s / 10) * Math.PI * 2 + t / 900;
      ctx.strokeStyle = cols[i % 4];
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + Math.cos(a) * 46, fy + Math.sin(a) * 46);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#f5e9c8';
  rr(ctx, 340, 300, 600, 210, 18); ctx.fill();
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 6;
  rr(ctx, 340, 300, 600, 210, 18); ctx.stroke();
  ctx.fillStyle = '#c0392b';
  ctx.font = 'bold 64px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('APPROVED', 640, 400);
  ctx.fillStyle = '#241a12';
  ctx.font = 'italic 24px Georgia';
  ctx.fillText('The dawn train eats tonight.', 640, 452);
  ctx.font = '17px Georgia';
  ctx.fillText('Mina\u2019s Fire Broth \u00b7 one bowl, one coin, one happy inspector', 640, 486);
}

function drawPantry(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 800);
  g.addColorStop(0, '#191024');
  g.addColorStop(1, '#2e1f16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 800);
  const lit = state.flags.lanternLit;
  // hanging lantern glow
  if (lit) glow(ctx, 640, 120, 420, '#ffb347', 0.4);
  ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 0); ctx.lineTo(640, 60); ctx.stroke();
  lantern(ctx, 576, 60, lit, t);
  // floor
  ctx.fillStyle = '#3a2a1e';
  ctx.fillRect(0, 660, 1280, 140);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 90) { ctx.beginPath(); ctx.moveTo(x, 660); ctx.lineTo(x - 40, 800); ctx.stroke(); }
  // spice shelf
  ctx.fillStyle = '#5a3a20';
  ctx.fillRect(280, 140, 660, 280);
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(280, 140, 660, 16);
  ctx.fillRect(280, 270, 660, 14);
  ctx.fillRect(280, 400, 660, 16);
  // jars: dark silhouettes until the lantern is lit
  const jarCols = ['#b85a2a', '#7a8a3a', '#c0392b', '#d9a03a', '#5a7a8a', '#8a5a7a'];
  for (let s = 0; s < 2; s++) {
    for (let i = 0; i < 6; i++) {
      const jx = 320 + i * 104, jy = 196 + s * 132;
      ctx.fillStyle = lit ? jarCols[(s * 6 + i) % 6] : '#241a12';
      rr(ctx, jx, jy, 64, 72, 10); ctx.fill();
      ctx.fillStyle = lit ? '#f5e9c8' : '#3a2a1a';
      ctx.fillRect(jx + 18, jy - 12, 28, 14);
      if (lit) {
        ctx.fillStyle = '#241a12';
        ctx.font = '11px Georgia'; ctx.textAlign = 'center';
        ctx.fillText(['ANISE', 'CUMIN', 'CHILI', 'GINGER', 'CLOVE', 'MISO', 'SAGE', 'PEPPER', 'GARLIC', 'SESAME', 'BAY', 'FENNEL'][(s * 6 + i) % 12], jx + 32, jy + 42);
      }
    }
  }
  // the chili oil jar glows when revealed
  if (lit && !state.flags.oilTaken) {
    glow(ctx, 448, 230, 90, '#ff5a2a', 0.6 + 0.2 * Math.sin(t / 400));
    ctx.fillStyle = '#ff5a2a';
    rr(ctx, 416, 196, 64, 72, 10); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('CHILI OIL', 448, 236);
  }
  if (lit && state.flags.oilTaken) {
    ctx.fillStyle = '#f5e9c8';
    ctx.font = 'italic 20px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('An empty space where the chili oil was.', 610, 240);
  }
  if (!lit) {
    ctx.fillStyle = '#f5e9c8';
    ctx.font = 'italic 22px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('It is too dark to see the shelf. Something here smells of fire...', 640, 470);
  }
  // dried chilies string
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(960, 170); ctx.lineTo(1170, 170); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const cx = 980 + i * 36;
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.moveTo(cx, 176); ctx.quadraticCurveTo(cx + 12, 220, cx, 246); ctx.quadraticCurveTo(cx - 12, 220, cx, 176); ctx.fill();
  }
  // recipe drawer
  ctx.fillStyle = '#6a4a26';
  rr(ctx, 400, 520, 320, 130, 10); ctx.fill();
  ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 3;
  rr(ctx, 400, 520, 320, 130, 10); ctx.stroke();
  ctx.fillStyle = '#c98f2e';
  ellipse(ctx, 560, 585, 14, 14); ctx.fill();
  ctx.fillStyle = '#f5e9c8';
  ctx.font = 'bold 18px Georgia'; ctx.textAlign = 'center';
  ctx.fillText('RECIPE DRAWER', 560, 560);
  if (state.flags.drawerOpened) {
    ctx.fillStyle = '#f5ead0';
    rr(ctx, 420, 540, 280, 92, 8); ctx.fill();
    ctx.fillStyle = '#241a12';
    ctx.font = 'italic 16px Georgia';
    ctx.fillText('"Fire broth: oil in the pot,', 560, 572);
    ctx.fillText('bowl full, inspector fed."', 560, 596);
  }
  // back arrow
  ctx.fillStyle = '#c98f2e';
  ctx.font = 'bold 22px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('\u2190 BACK TO THE STALL', 40, 700);
}

export function drawHotspots(ctx, state) {
  const spots = state.scene === 'stall'
    ? [[96, 96, 128, 190], [8, 330, 104, 330], [500, 420, 280, 210], [196, 566, 150, 130], [830, 270, 190, 380], [1064, 280, 170, 370]]
    : [[300, 150, 620, 260], [960, 170, 210, 220], [400, 520, 320, 130], [40, 640, 190, 110]];
  const pulse = 0.55 + 0.35 * Math.sin(Date.now() / 350);
  spots.forEach(([x, y, w, h], i) => {
    const focused = i === state.focus;
    ctx.save();
    ctx.strokeStyle = focused ? '#ffffff' : '#ffd97a';
    ctx.globalAlpha = focused ? 0.95 : pulse;
    ctx.lineWidth = focused ? 4 : 3;
    ctx.setLineDash([10, 8]);
    rr(ctx, x, y, w, h, 14);
    ctx.stroke();
    ctx.restore();
  });
}

export function drawScene(ctx, state, t) {
  if (state.scene === 'stall') drawStall(ctx, state, t);
  else drawPantry(ctx, state, t);
  if (!state.flags.won) drawHotspots(ctx, state);
}

// Small inventory icons, drawn onto 48x40 canvases by main.js.
export function drawIcon(ctx, id) {
  ctx.clearRect(0, 0, 48, 40);
  if (id === 'coin') {
    ctx.fillStyle = '#d9a03a';
    ellipse(ctx, 24, 20, 16, 16); ctx.fill();
    ctx.strokeStyle = '#8a6a1a'; ctx.lineWidth = 2;
    ellipse(ctx, 24, 20, 16, 16); ctx.stroke();
    ctx.fillStyle = '#8a6a1a';
    ctx.font = 'bold 18px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('1', 24, 27);
  } else if (id === 'bowl') {
    ctx.fillStyle = '#7a4a22';
    ctx.beginPath(); ctx.moveTo(6, 12); ctx.lineTo(42, 12); ctx.lineTo(36, 32); ctx.lineTo(12, 32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(6, 12, 36, 4);
  } else if (id === 'oil') {
    ctx.fillStyle = '#ff5a2a';
    rr(ctx, 14, 10, 20, 26, 6); ctx.fill();
    ctx.fillStyle = '#f5e9c8';
    ctx.fillRect(19, 4, 10, 8);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 9px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('HOT', 24, 26);
  }
}
