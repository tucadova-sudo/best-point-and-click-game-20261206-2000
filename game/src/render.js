// Canvas painting for Warung Senja: a dusk warung interior, all drawn in code —
// no images, no network. Warm plaster, a rain window, shelves of jars, a
// portrait, Pak Darto at his table, the counter with its drawer, Mochi the cat,
// and the hanging lamp that the whole game is about.
import { W, H, HOTSPOTS, INV, DIALOGUE } from './config.js';
import { SCREEN_TITLE, SCREEN_PLAY, SCREEN_PAUSED, SCREEN_WIN } from './world.js';

const CREAM = '#f7e8c9';
const INK = '#241a12';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;

  function drawWindow(state) {
    // Dusk sky, rooftops, rain.
    const sky = ctx.createLinearGradient(70, 60, 70, 300);
    sky.addColorStop(0, '#2c2140');
    sky.addColorStop(0.55, '#8a4a3a');
    sky.addColorStop(1, '#e08a4e');
    ctx.fillStyle = sky;
    ctx.fillRect(70, 60, 230, 240);
    ctx.fillStyle = '#f4c95d';
    ctx.beginPath();
    ctx.arc(250, 105, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d1420';
    ctx.beginPath();
    ctx.moveTo(70, 300);
    ctx.lineTo(70, 250); ctx.lineTo(130, 250); ctx.lineTo(130, 228);
    ctx.lineTo(180, 228); ctx.lineTo(180, 262); ctx.lineTo(240, 262);
    ctx.lineTo(240, 240); ctx.lineTo(300, 240); ctx.lineTo(300, 300);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,220,255,0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const drop of state.rain) {
      if (drop.x < 70 || drop.x > 300 || drop.y < 60 || drop.y > 300) continue;
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - 3, drop.y + drop.len);
    }
    ctx.stroke();
    // Window frame.
    ctx.strokeStyle = '#5a3a22';
    ctx.lineWidth = 10;
    ctx.strokeRect(70, 60, 230, 240);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(185, 60); ctx.lineTo(185, 300);
    ctx.moveTo(70, 180); ctx.lineTo(300, 180);
    ctx.stroke();
  }

  function drawShelves() {
    // Two shelves of jars and tins, right wall.
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(856, 196, 360, 12);
    ctx.fillRect(856, 296, 360, 12);
    const jars = [
      [880, 138, 34, 58, '#a85b2a'], [928, 150, 30, 46, '#7a6a3a'],
      [972, 132, 36, 64, '#4a6a5a'], [1024, 146, 30, 50, '#8a3a3a'],
      [1070, 140, 34, 56, '#c98a3a'], [1120, 152, 30, 44, '#5a4a7a'],
      [1160, 136, 32, 60, '#3a5a3a'],
      [884, 240, 32, 56, '#6a4a2a'], [930, 248, 34, 48, '#9a7a4a'],
      [980, 238, 30, 58, '#4a3a5a'], [1030, 246, 36, 50, '#7a2a2a'],
      [1080, 242, 30, 54, '#2a5a4a'], [1130, 250, 34, 46, '#a86a4a'],
    ];
    for (const [x, y, w, h, c] of jars) {
      ctx.fillStyle = c;
      rr(ctx, x, y, w, h, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(x + 5, y + 5, 5, h - 10);
      ctx.fillStyle = '#e8d8b0';
      ctx.fillRect(x + 3, y + h * 0.4, w - 6, 12);
    }
  }

  function drawPortrait() {
    // Grandmother's framed portrait on the wall.
    ctx.fillStyle = '#6a4a1a';
    ctx.fillRect(408, 84, 116, 136);
    ctx.fillStyle = '#e8c890';
    ctx.fillRect(418, 94, 96, 116);
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath();
    ctx.arc(466, 138, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a4a';
    ctx.beginPath();
    ctx.arc(466, 132, 30, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#5a3a6a';
    ctx.beginPath();
    ctx.moveTo(436, 210); ctx.lineTo(466, 168); ctx.lineTo(496, 210);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.font = '11px serif';
    ctx.textAlign = 'center';
    ctx.fillText('Mbah Sari', 466, 232);
  }

  function drawDarto() {
    // Pak Darto, the old regular, at his side table with a cup.
    ctx.fillStyle = '#4a2c14';
    ctx.fillRect(1020, 420, 190, 14);
    ctx.fillRect(1100, 434, 12, 110);
    ctx.fillStyle = '#6a4a2a';
    ctx.beginPath();
    ctx.arc(1115, 372, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c98a5a';
    ctx.beginPath();
    ctx.arc(1115, 322, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8e0d0';
    ctx.beginPath();
    ctx.arc(1115, 300, 28, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(1118, 408, 8, 6);
    ctx.fillStyle = '#f0e8d8';
    ctx.beginPath();
    ctx.arc(1052, 412, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6a2a1a';
    ctx.beginPath();
    ctx.arc(1052, 410, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.font = '12px serif';
    ctx.textAlign = 'center';
    ctx.fillText('Pak Darto', 1115, 470);
  }

  function drawCounter(state) {
    // Wooden counter across the lower scene.
    const wood = ctx.createLinearGradient(0, 460, 0, 560);
    wood.addColorStop(0, '#7a4a26');
    wood.addColorStop(1, '#4a2c14');
    ctx.fillStyle = wood;
    ctx.fillRect(40, 456, 1200, 104);
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(40, 456, 1200, 12);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 2;
    for (let x = 160; x < 1240; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, 472);
      ctx.lineTo(x, 556);
      ctx.stroke();
    }
    // Drawer under the counter, centre.
    ctx.fillStyle = state.drawerOpen ? '#2a1a0e' : '#6a3a1a';
    rr(ctx, 548, 468, 184, 76, 6);
    ctx.fill();
    ctx.strokeStyle = '#c98a4a';
    ctx.lineWidth = 2;
    ctx.strokeRect(548, 468, 184, 76);
    if (state.drawerOpen) {
      ctx.fillStyle = '#e8d8b0';
      ctx.fillRect(560, 478, 160, 56);
      ctx.fillStyle = '#3a2a1a';
      ctx.font = '12px serif';
      ctx.textAlign = 'left';
      ctx.fillText('— gula aren, satu sendok', 568, 496);
      ctx.fillText('— sabar, dua sendok', 568, 514);
      if (state.matchesVisible) {
        ctx.fillStyle = '#a83a2a';
        ctx.fillRect(668, 512, 40, 16);
        ctx.fillStyle = '#f0e8d8';
        ctx.font = '9px sans-serif';
        ctx.fillText('KOREK', 672, 523);
      }
    } else {
      ctx.fillStyle = '#d8b060';
      ctx.beginPath();
      ctx.arc(640, 506, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2a1a0e';
      ctx.beginPath();
      ctx.arc(640, 506, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    // Coffee sack + Mochi the cat, left of the counter.
    ctx.fillStyle = '#8a6a3a';
    ctx.beginPath();
    ctx.ellipse(252, 452, 92, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6a4a2a';
    ctx.font = '13px serif';
    ctx.textAlign = 'center';
    ctx.fillText('KOPI ARABIKA', 252, 458);
    const tail = Math.sin(state.step / 28) * 8;
    ctx.strokeStyle = '#e8a03a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(180, 452);
    ctx.quadraticCurveTo(150, 440 + tail, 158, 414 + tail);
    ctx.stroke();
    ctx.fillStyle = '#e8a03a';
    ctx.beginPath();
    ctx.ellipse(252, 438, 62, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(306, 424, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(292, 406); ctx.lineTo(298, 390); ctx.lineTo(306, 404);
    ctx.moveTo(312, 404); ctx.lineTo(320, 390); ctx.lineTo(324, 406);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3a2a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(298, 422); ctx.lineTo(308, 422);
    ctx.moveTo(316, 422); ctx.lineTo(326, 422);
    ctx.stroke();
    if (state.catMoved) {
      // Mochi has padded aside; the brass key glints where she slept.
      ctx.fillStyle = '#e8a03a';
      ctx.beginPath();
      ctx.ellipse(216, 452, 40, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(252, 444, 15, 0, Math.PI * 2);
      ctx.fill();
      if (state.keyVisible) {
        ctx.fillStyle = '#ffd860';
        ctx.beginPath();
        ctx.arc(252, 446, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(258, 443, 18, 5);
        ctx.fillRect(270, 443, 4, 9);
        ctx.fillRect(276, 443, 4, 9);
      }
    }
  }

  function drawRadio(state) {
    // The old radio on the shelf.
    ctx.fillStyle = '#3a2a1a';
    rr(ctx, 872, 118, 128, 74, 8);
    ctx.fill();
    ctx.fillStyle = '#c98a3a';
    ctx.beginPath();
    ctx.arc(900, 156, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2a1a0e';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.moveTo(884, 146 + i * 4);
      ctx.lineTo(916, 146 + i * 4);
      ctx.stroke();
    }
    ctx.fillStyle = '#e8d8b0';
    ctx.fillRect(932, 132, 52, 22);
    ctx.fillStyle = state.radioOn ? '#3a8a3a' : '#6a2a2a';
    ctx.beginPath();
    ctx.arc(940, 143, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.font = '9px sans-serif';
    ctx.fillText(state.radioOn ? 'ON AIR' : '— —', 950, 146);
    ctx.fillStyle = '#d8b060';
    ctx.beginPath();
    ctx.arc(972, 172, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a8a8a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(990, 122);
    ctx.lineTo(1024, 84);
    ctx.stroke();
  }

  function drawLamp(state) {
    // Hanging lamp, centre-top. Lit: warm glow over the whole scene.
    ctx.strokeStyle = '#2a1a0e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(640, 0);
    ctx.lineTo(640, 60);
    ctx.stroke();
    ctx.fillStyle = '#3a5a3a';
    ctx.beginPath();
    ctx.moveTo(596, 96); ctx.lineTo(684, 96); ctx.lineTo(660, 52); ctx.lineTo(620, 52);
    ctx.closePath();
    ctx.fill();
    if (state.lampLit) {
      const glow = ctx.createRadialGradient(640, 108, 10, 640, 108, 420);
      glow.addColorStop(0, 'rgba(255,210,120,0.55)');
      glow.addColorStop(1, 'rgba(255,210,120,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath();
      ctx.arc(640, 104, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,220,140,0.16)';
      ctx.beginPath();
      ctx.moveTo(620, 100); ctx.lineTo(660, 100); ctx.lineTo(760, 560); ctx.lineTo(520, 560);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#8a8a8a';
      ctx.beginPath();
      ctx.arc(640, 104, 11, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawInventory(state) {
    ctx.fillStyle = '#1d130c';
    ctx.fillRect(0, INV.y, W, INV.h + 12);
    ctx.fillStyle = CREAM;
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Saku — Inventory', 432, INV.y + 24);
    for (const slot of INV.slots) {
      const owned = (slot.id === 'key' && state.hasKey) || (slot.id === 'matches' && state.hasMatches);
      ctx.fillStyle = state.selected === slot.id ? '#6a4a1a' : '#2e2118';
      rr(ctx, slot.x, INV.y + 6, slot.w, INV.h - 12, 8);
      ctx.fill();
      ctx.strokeStyle = state.selected === slot.id ? '#ffd860' : '#6a4a2a';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (owned) {
        if (slot.id === 'key') {
          ctx.fillStyle = '#ffd860';
          ctx.beginPath();
          ctx.arc(slot.x + 26, INV.y + 30, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(slot.x + 34, INV.y + 27, 22, 6);
          ctx.fillRect(slot.x + 50, INV.y + 27, 4, 11);
          ctx.fillRect(slot.x + 56, INV.y + 27, 4, 11);
        } else {
          ctx.fillStyle = '#a83a2a';
          ctx.fillRect(slot.x + 14, INV.y + 18, 26, 26);
          ctx.fillStyle = '#f0e8d8';
          ctx.font = '8px sans-serif';
          ctx.fillText('KOREK', slot.x + 16, INV.y + 33);
        }
        ctx.fillStyle = CREAM;
        ctx.font = '13px sans-serif';
        ctx.fillText(slot.label, slot.x + (slot.id === 'key' ? 66 : 52), INV.y + 34);
      } else {
        ctx.fillStyle = '#6a5a4a';
        ctx.font = '13px sans-serif';
        ctx.fillText('(empty)', slot.x + 52, INV.y + 34);
      }
    }
    ctx.fillStyle = '#8a7a6a';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Click a hotspot to use it · 1/2 select an item · Tab cycles · Esc pauses', 1256, INV.y + 34);
    ctx.textAlign = 'left';
  }

  function drawDialogue(state) {
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(20,12,6,0.88)';
    rr(ctx, 24, 566, 1232, 74, 10);
    ctx.fill();
    ctx.strokeStyle = '#6a4a2a';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = CREAM;
    ctx.font = '17px serif';
    const lines = wrapText(ctx, state.dialogue, 1190);
    lines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, 44, 594 + i * 24);
    });
  }

  function drawHotspotHints(state) {
    // Every hotspot carries a faint pulsing shimmer, so the scene always reads
    // as usable at a glance; the hovered/focused one gets the bright outline.
    if (state.screen === SCREEN_PLAY || state.screen === SCREEN_WIN) {
      const pulse = 0.22 + 0.12 * Math.sin(state.step / 22);
      ctx.strokeStyle = `rgba(255,216,96,${pulse.toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 8]);
      for (const id of Object.keys(HOTSPOTS)) {
        const r = HOTSPOTS[id];
        ctx.strokeRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8);
      }
      ctx.setLineDash([]);
    }
    const active = state.hover || state.focus;
    if (!active || state.screen !== SCREEN_PLAY) return;
    const r = HOTSPOTS[active];
    ctx.strokeStyle = state.hover ? '#ffd860' : '#f0a03a';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(r.x - 6, r.y - 6, r.w + 12, r.h + 12);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(20,12,6,0.9)';
    const label = r.label;
    ctx.font = 'bold 14px sans-serif';
    const w = ctx.measureText(label).width + 20;
    rr(ctx, r.x + r.w / 2 - w / 2, r.y - 34, w, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#ffd860';
    ctx.textAlign = 'center';
    ctx.fillText(label, r.x + r.w / 2, r.y - 16);
    ctx.textAlign = 'left';
  }

  function drawScene(state) {
    // Wall and floor.
    const wall = ctx.createLinearGradient(0, 0, 0, 560);
    wall.addColorStop(0, '#4a3220');
    wall.addColorStop(1, '#2e1f14');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, W, 566);
    ctx.fillStyle = '#241609';
    ctx.fillRect(0, 540, W, 26);
    drawWindow(state);
    drawShelves();
    drawPortrait();
    drawDarto();
    drawRadio(state);
    drawCounter(state);
    drawLamp(state);
    // Dust motes drifting in the lamplight.
    ctx.fillStyle = 'rgba(255,220,150,0.5)';
    for (const mote of state.motes) {
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawOverlay(state, score, best) {
    if (state.screen === SCREEN_TITLE) {
      ctx.fillStyle = 'rgba(16,8,4,0.72)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffd860';
      ctx.font = 'bold 64px serif';
      ctx.textAlign = 'center';
      ctx.fillText('Warung Senja', 640, 280);
      ctx.fillStyle = CREAM;
      ctx.font = '28px serif';
      ctx.fillText('— The Last Cup —', 640, 330);
      ctx.font = '18px serif';
      ctx.fillText('A point-and-click story. Light the warung again before the night settles in.', 640, 380);
      ctx.font = '16px sans-serif';
      ctx.fillText('Click or press Space to begin · hover the scene to find what can be used', 640, 430);
      ctx.textAlign = 'left';
    } else if (state.screen === SCREEN_PAUSED) {
      ctx.fillStyle = 'rgba(16,8,4,0.6)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = CREAM;
      ctx.font = 'bold 44px serif';
      ctx.textAlign = 'center';
      ctx.fillText('Paused', 640, 340);
      ctx.font = '18px sans-serif';
      ctx.fillText('Press Esc or click to keep playing.', 640, 380);
      ctx.textAlign = 'left';
    } else if (state.screen === SCREEN_WIN) {
      ctx.fillStyle = 'rgba(20,10,2,0.45)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#ffd860';
      ctx.font = 'bold 52px serif';
      ctx.textAlign = 'center';
      ctx.fillText('Warung Senja glows again', 640, 280);
      ctx.fillStyle = CREAM;
      ctx.font = '22px serif';
      ctx.fillText(DIALOGUE.win, 640, 330);
      ctx.font = '20px sans-serif';
      ctx.fillText(`Score ${score}  ·  ${state.clicks} clicks  ·  Best ${best}`, 640, 380);
      ctx.font = '16px sans-serif';
      ctx.fillText('Press R to play again.', 640, 420);
      ctx.textAlign = 'left';
    }
  }

  function draw(state, score, best) {
    ctx.clearRect(0, 0, W, H);
    drawScene(state);
    drawHotspotHints(state);
    drawDialogue(state);
    drawInventory(state);
    drawOverlay(state, score, best);
  }

  return { draw };
}
