// apps/web/src/components/minigames/ingredientArt.ts

const INK = '#23201E';

/**
 * Plump red tomato with 5-point green star calyx & dimple;
 * when sliced, exposes juicy crimson cross-section with pale core & yellow seed chambers.
 */
export function drawTomato(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  sliced = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  if (sliced) {
    // Outer red skin ring
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = '#D93B2B';
    ctx.fill();
    ctx.lineWidth = Math.max(1.8, r * 0.1);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Inner juicy flesh
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.84, 0, Math.PI * 2);
    ctx.fillStyle = '#F25C4B';
    ctx.fill();

    // 4 juicy dark-crimson locules (seed chambers)
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(r * 0.4, 0, r * 0.25, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#C92A22';
      ctx.fill();

      // Tiny pale-yellow tomato seeds inside each chamber
      ctx.fillStyle = '#FBE28A';
      ctx.beginPath();
      ctx.ellipse(r * 0.34, -r * 0.05, r * 0.06, r * 0.035, 0.3, 0, Math.PI * 2);
      ctx.ellipse(r * 0.46, r * 0.04, r * 0.06, r * 0.035, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Pale fleshy center core & radiating ribs
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = '#F9A99B';
    ctx.fill();

    // Glossy juice highlight
    ctx.beginPath();
    ctx.arc(-r * 0.32, -r * 0.32, r * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fill();
  } else {
    // Whole slightly oblate plump red tomato
    const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.15, 0, 0, r * 1.1);
    grad.addColorStop(0, '#F55B45');
    grad.addColorStop(0.65, '#D93B2B');
    grad.addColorStop(1, '#A62317');

    ctx.beginPath();
    ctx.ellipse(0, r * 0.06, r * 1.06, r * 0.92, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = Math.max(2, r * 0.1);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Top stem dimple
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.62, r * 0.28, r * 0.1, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#9E2216';
    ctx.fill();

    // 5-point green star calyx
    ctx.fillStyle = '#3B8B4F';
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.2, r * 0.06);
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outerA = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const innerA = outerA + Math.PI / 5;
      const ox = Math.cos(outerA) * r * 0.44;
      const oy = -r * 0.65 + Math.sin(outerA) * r * 0.22;
      const ix = Math.cos(innerA) * r * 0.16;
      const iy = -r * 0.65 + Math.sin(innerA) * r * 0.09;
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tiny green stem
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.68);
    ctx.quadraticCurveTo(r * 0.08, -r * 0.92, r * 0.16, -r * 0.96);
    ctx.strokeStyle = '#2E6B3E';
    ctx.lineWidth = Math.max(2, r * 0.1);
    ctx.lineCap = 'round';
    ctx.stroke();

    // Specular shine
    ctx.beginPath();
    ctx.ellipse(-r * 0.42, -r * 0.18, r * 0.22, r * 0.11, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Warm beige eggshell or cracked raw egg (translucent white albumen + plump glossy orange-gold yolk).
 */
export function drawEgg(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  cracked = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  if (cracked) {
    // Organic translucent egg white albumen
    ctx.beginPath();
    ctx.moveTo(-r * 1.15, -r * 0.15);
    ctx.bezierCurveTo(-r * 1.25, -r * 0.95, -r * 0.15, -r * 1.1, r * 0.45, -r * 0.85);
    ctx.bezierCurveTo(r * 1.25, -r * 0.55, r * 1.2, r * 0.55, r * 0.55, r * 0.92);
    ctx.bezierCurveTo(-r * 0.1, r * 1.18, -r * 1.05, r * 0.72, -r * 1.15, -r * 0.15);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 252, 244, 0.92)';
    ctx.fill();
    ctx.lineWidth = Math.max(1.8, r * 0.09);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Plump glossy orange-gold yolk
    const yolkGrad = ctx.createRadialGradient(-r * 0.15, -r * 0.15, r * 0.08, 0, 0, r * 0.56);
    yolkGrad.addColorStop(0, '#FFD452');
    yolkGrad.addColorStop(0.65, '#F59B1A');
    yolkGrad.addColorStop(1, '#D96B0F');

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.54, 0, Math.PI * 2);
    ctx.fillStyle = yolkGrad;
    ctx.fill();
    ctx.lineWidth = Math.max(1.6, r * 0.08);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Specular yolk shine
    ctx.beginPath();
    ctx.ellipse(-r * 0.18, -r * 0.18, r * 0.16, r * 0.09, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.fill();
  } else {
    // Whole warm beige-tan eggshell (ovoid silhouette)
    const shellGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r * 1.2);
    shellGrad.addColorStop(0, '#FFF5E1');
    shellGrad.addColorStop(0.65, '#E9C99B');
    shellGrad.addColorStop(1, '#C99B66');

    ctx.beginPath();
    ctx.moveTo(0, -r * 1.15);
    ctx.bezierCurveTo(r * 0.72, -r * 1.12, r * 0.92, -r * 0.2, r * 0.84, r * 0.42);
    ctx.bezierCurveTo(r * 0.76, r * 0.98, -r * 0.76, r * 0.98, -r * 0.84, r * 0.42);
    ctx.bezierCurveTo(-r * 0.92, -r * 0.2, -r * 0.72, -r * 1.12, 0, -r * 1.15);
    ctx.closePath();
    ctx.fillStyle = shellGrad;
    ctx.fill();
    ctx.lineWidth = Math.max(2, r * 0.1);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Soft shell highlight
    ctx.beginPath();
    ctx.ellipse(-r * 0.28, -r * 0.25, r * 0.18, r * 0.34, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Fluffy golden scrambled egg curd for wok cooking & plating.
 */
export function drawScrambledEgg(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  ctx.beginPath();
  ctx.moveTo(-r * 0.95, 0);
  ctx.bezierCurveTo(-r * 1.1, -r * 0.75, -r * 0.35, -r * 0.95, r * 0.15, -r * 0.72);
  ctx.bezierCurveTo(r * 0.85, -r * 0.95, r * 1.15, -r * 0.25, r * 0.85, r * 0.35);
  ctx.bezierCurveTo(r * 0.72, r * 0.92, -r * 0.25, r * 0.9, -r * 0.65, r * 0.65);
  ctx.bezierCurveTo(-r * 1.05, r * 0.55, -r * 1.0, r * 0.22, -r * 0.95, 0);
  ctx.closePath();

  const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, r * 1.1);
  grad.addColorStop(0, '#FFE47A');
  grad.addColorStop(0.7, '#F5BD38');
  grad.addColorStop(1, '#D88D1D');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = Math.max(1.8, r * 0.1);
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Fluffy fold crease
  ctx.beginPath();
  ctx.moveTo(-r * 0.45, -r * 0.12);
  ctx.quadraticCurveTo(0, r * 0.28, r * 0.48, -r * 0.18);
  ctx.strokeStyle = '#C97B12';
  ctx.lineWidth = Math.max(1.2, r * 0.08);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Gloss highlight
  ctx.beginPath();
  ctx.ellipse(-r * 0.3, -r * 0.35, r * 0.22, r * 0.1, -0.35, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fill();

  ctx.restore();
}

/**
 * Slightly oblate crimson hawthorn berry with tiny dark calyx pit, subtle white skin speckles,
 * and glossy glass-like amber sugar highlight when glazed.
 */
export function drawHawthorn(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  glazed = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  // Glassy amber sugar coat halo when glazed
  if (glazed) {
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.2, r * 1.12, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(248, 198, 92, 0.42)';
    ctx.fill();
    ctx.lineWidth = Math.max(1.6, r * 0.09);
    ctx.strokeStyle = 'rgba(232, 152, 36, 0.9)';
    ctx.stroke();
  }

  // Oblate crimson berry body
  const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
  grad.addColorStop(0, '#EE4C3A');
  grad.addColorStop(0.6, '#C8281D');
  grad.addColorStop(1, '#8C1610');

  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.06, r * 0.94, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = Math.max(2, r * 0.1);
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Tiny dark calyx pit at bottom/side
  ctx.beginPath();
  ctx.ellipse(0, r * 0.72, r * 0.18, r * 0.09, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#3B1A12';
  ctx.fill();

  // Subtle white hawthorn lenticel speckles
  ctx.fillStyle = 'rgba(255, 240, 220, 0.72)';
  const dots: Array<[number, number]> = [
    [-0.45, 0.2],
    [0.35, -0.22],
    [0.48, 0.25],
    [-0.12, 0.38],
    [0.12, -0.45],
  ];
  for (const [dx, dy] of dots) {
    ctx.beginPath();
    ctx.arc(dx * r, dy * r, Math.max(1, r * 0.055), 0, Math.PI * 2);
    ctx.fill();
  }

  // Specular highlight (sharper glassy arc when glazed)
  ctx.beginPath();
  ctx.ellipse(
    -r * 0.38,
    -r * 0.32,
    r * (glazed ? 0.32 : 0.22),
    r * (glazed ? 0.16 : 0.11),
    -0.6,
    0,
    Math.PI * 2,
  );
  ctx.fillStyle = glazed ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.65)';
  ctx.fill();

  if (glazed) {
    // Crisp sugar sparkle glint
    ctx.strokeStyle = '#FFFDF5';
    ctx.lineWidth = Math.max(1.2, r * 0.07);
    ctx.beginPath();
    ctx.moveTo(r * 0.45, -r * 0.55);
    ctx.lineTo(r * 0.45, -r * 0.35);
    ctx.moveTo(r * 0.35, -r * 0.45);
    ctx.lineTo(r * 0.55, -r * 0.45);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Peking Roast Duck, carved from a hanging-oven whole bird:
 * - whole (sliced=false): jujube-red lacquered body with a plump glossy breast,
 *   a gracefully curved neck rising to a tucked head with a flat bill, wings folded
 *   against the back and legs tucked in — the iconic roast-duck silhouette.
 * - sliced (sliced=true): a single willow-leaf slice — crisp mahogany skin cap on top,
 *   pale rendered-fat seam, and tender rosy meat below.
 */
export function drawRoastDuck(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  sliced = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  if (sliced) {
    const hw = w / 2;
    const hh = h / 2;
    // Tender rosy duck meat base
    ctx.beginPath();
    ctx.roundRect(-hw, -hh, w, h, Math.min(w, h) * 0.28);
    ctx.fillStyle = '#D98674';
    ctx.fill();

    // Pale golden-cream rendered fat seam
    ctx.beginPath();
    ctx.roundRect(-hw + 1, -hh + 1, w - 2, h * 0.44, Math.min(w, h) * 0.2);
    ctx.fillStyle = '#F7DFBE';
    ctx.fill();

    // Crispy jujube-mahogany lacquered skin cap
    ctx.beginPath();
    ctx.roundRect(-hw, -hh, w, h * 0.28, [
      Math.min(w, h) * 0.28,
      Math.min(w, h) * 0.28,
      2,
      2,
    ]);
    ctx.fillStyle = '#9C3116';
    ctx.fill();

    // Glossy lacquer shine line along skin
    ctx.beginPath();
    ctx.moveTo(-hw * 0.65, -hh + h * 0.13);
    ctx.lineTo(hw * 0.55, -hh + h * 0.13);
    ctx.strokeStyle = 'rgba(255, 224, 178, 0.72)';
    ctx.lineWidth = Math.max(1.2, h * 0.07);
    ctx.lineCap = 'round';
    ctx.stroke();

    // Ink outline
    ctx.beginPath();
    ctx.roundRect(-hw, -hh, w, h, Math.min(w, h) * 0.28);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else {
    const hw = w / 2;
    const hh = h / 2;

    // Glossy jujube-red lacquered body gradient (light catches the breast)
    const bodyGrad = ctx.createRadialGradient(-hw * 0.2, -hh * 0.3, hw * 0.08, 0, 0, hw * 1.15);
    bodyGrad.addColorStop(0, '#E2592B');
    bodyGrad.addColorStop(0.5, '#B03A16');
    bodyGrad.addColorStop(1, '#711D0A');

    // --- Body: a plump breast tapering toward the neck ---
    ctx.beginPath();
    ctx.moveTo(-hw * 0.82, hh * 0.42);
    ctx.bezierCurveTo(-hw * 0.98, -hh * 0.28, -hw * 0.55, -hh * 0.78, -hw * 0.05, -hh * 0.72);
    ctx.bezierCurveTo(hw * 0.42, -hh * 0.7, hw * 0.82, -hh * 0.32, hw * 0.82, hh * 0.2);
    ctx.bezierCurveTo(hw * 0.82, hh * 0.66, hw * 0.3, hh * 0.86, -hw * 0.28, hh * 0.82);
    ctx.bezierCurveTo(-hw * 0.72, hh * 0.78, -hw * 0.85, hh * 0.62, -hw * 0.82, hh * 0.42);
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // --- Curved neck rising from the breast to a tucked head ---
    ctx.beginPath();
    ctx.moveTo(-hw * 0.2, -hh * 0.58);
    ctx.bezierCurveTo(-hw * 0.06, -hh * 1.02, hw * 0.18, -hh * 1.02, hw * 0.3, -hh * 0.68);
    ctx.lineWidth = Math.max(7, w * 0.14);
    ctx.strokeStyle = bodyGrad;
    ctx.lineCap = 'round';
    ctx.stroke();

    // --- Head ---
    ctx.beginPath();
    ctx.ellipse(hw * 0.34, -hh * 0.7, w * 0.12, h * 0.11, -0.25, 0, Math.PI * 2);
    ctx.fillStyle = '#A33214';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // --- Flat orange bill ---
    ctx.beginPath();
    ctx.moveTo(hw * 0.44, -hh * 0.74);
    ctx.lineTo(hw * 0.62, -hh * 0.68);
    ctx.lineTo(hw * 0.46, -hh * 0.62);
    ctx.closePath();
    ctx.fillStyle = '#E8A838';
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // --- Tiny eye ---
    ctx.beginPath();
    ctx.arc(hw * 0.36, -hh * 0.74, Math.max(1.4, w * 0.025), 0, Math.PI * 2);
    ctx.fillStyle = '#23201E';
    ctx.fill();

    // --- Folded wing against the upper back ---
    ctx.beginPath();
    ctx.moveTo(-hw * 0.52, -hh * 0.18);
    ctx.bezierCurveTo(-hw * 0.3, -hh * 0.52, hw * 0.18, -hh * 0.48, hw * 0.34, -hh * 0.16);
    ctx.bezierCurveTo(hw * 0.18, -hh * 0.12, -hw * 0.18, -hh * 0.08, -hw * 0.52, -hh * 0.18);
    ctx.closePath();
    ctx.fillStyle = '#9C2F13';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // --- Tucked leg / drumstick at the lower front ---
    ctx.beginPath();
    ctx.ellipse(hw * 0.22, hh * 0.4, hw * 0.26, hh * 0.22, 0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#8F2910';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // --- Glossy fruitwood lacquer highlight on the breast ---
    ctx.beginPath();
    ctx.ellipse(-hw * 0.3, -hh * 0.3, hw * 0.26, hh * 0.13, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 228, 184, 0.5)';
    ctx.fill();

    // --- Secondary neck shine ---
    ctx.beginPath();
    ctx.moveTo(-hw * 0.1, -hh * 0.88);
    ctx.bezierCurveTo(-hw * 0.02, -hh * 0.96, hw * 0.06, -hh * 0.94, hw * 0.12, -hh * 0.8);
    ctx.strokeStyle = 'rgba(255, 228, 184, 0.4)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Silky ivory-white tofu block with subtle bevel & moisture sheen;
 * when braised in Mapo Tofu, coated in glossy red chili oil, ground pork bits, & peppercorn speckles.
 */
export function drawTofuCube(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  braised = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const h = size / 2;
  const r = Math.max(2.5, size * 0.16);

  // Chili oil aura underneath when braised
  if (braised) {
    ctx.beginPath();
    ctx.roundRect(-h - 2, -h - 2, size + 4, size + 4, r + 2);
    ctx.fillStyle = 'rgba(196, 40, 26, 0.45)';
    ctx.fill();
  }

  // Main silky tofu body
  ctx.beginPath();
  ctx.roundRect(-h, -h, size, size, r);
  ctx.fillStyle = braised ? '#FFF4E0' : '#FFFDF8';
  ctx.fill();

  // Subtle 3D bevel bottom-right shadow
  ctx.beginPath();
  ctx.moveTo(-h + r, h - 2);
  ctx.lineTo(h - 2, h - 2);
  ctx.lineTo(h - 2, -h + r);
  ctx.strokeStyle = braised ? 'rgba(217, 78, 59, 0.45)' : 'rgba(212, 200, 178, 0.75)';
  ctx.lineWidth = Math.max(2, size * 0.12);
  ctx.stroke();

  // Crisp ink border
  ctx.beginPath();
  ctx.roundRect(-h, -h, size, size, r);
  ctx.lineWidth = Math.max(1.8, size * 0.09);
  ctx.strokeStyle = INK;
  ctx.stroke();

  if (braised) {
    // Glossy red chili oil glaze corner
    ctx.beginPath();
    ctx.ellipse(h * 0.25, h * 0.25, size * 0.34, size * 0.24, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(217, 56, 36, 0.55)';
    ctx.fill();

    // Ground beef/pork bits & dark Sichuan peppercorn speckles
    ctx.fillStyle = '#5C2415';
    ctx.beginPath();
    ctx.arc(-h * 0.35, h * 0.25, Math.max(1.2, size * 0.09), 0, Math.PI * 2);
    ctx.arc(h * 0.32, -h * 0.28, Math.max(1.1, size * 0.08), 0, Math.PI * 2);
    ctx.fill();

    // Tiny emerald scallion speck
    ctx.fillStyle = '#2E7D73';
    ctx.fillRect(-h * 0.1, -h * 0.45, Math.max(2.5, size * 0.2), Math.max(1.8, size * 0.12));
  }

  // Silky moisture sheen top-left
  ctx.beginPath();
  ctx.roundRect(-h * 0.65, -h * 0.65, size * 0.36, size * 0.15, 2);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.fill();

  ctx.restore();
}

/**
 * Unmistakable 3-layer pork belly strip (golden/caramelized skin, creamy fat layer, rich red/brown lean meat).
 */
export function drawPorkBellySlice(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  cooked = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(w, h) * 0.24;

  // Clip to slightly curled slice contour
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-hw, -hh, w, h, rad);
  ctx.clip();

  // Layer 1 (top 22%): skin
  ctx.fillStyle = cooked ? '#A65423' : '#E6B88A';
  ctx.fillRect(-hw, -hh, w, h * 0.24);

  // Layer 2 (middle 34%): creamy white fat
  ctx.fillStyle = cooked ? '#F6E2C4' : '#FFF7EE';
  ctx.fillRect(-hw, -hh + h * 0.24, w, h * 0.34);

  // Layer 3 (bottom 42%): rich lean meat
  ctx.fillStyle = cooked ? '#8C3321' : '#C94B43';
  ctx.fillRect(-hw, -hh + h * 0.58, w, h * 0.44);

  // Thin marbled fat vein inside lean meat
  ctx.fillStyle = cooked ? 'rgba(246, 226, 196, 0.55)' : 'rgba(255, 240, 230, 0.55)';
  ctx.fillRect(-hw, -hh + h * 0.74, w, h * 0.09);

  // Sizzling oil sheen when cooked
  if (cooked) {
    ctx.fillStyle = 'rgba(255, 230, 175, 0.35)';
    ctx.beginPath();
    ctx.ellipse(-hw * 0.2, -hh * 0.1, hw * 0.55, hh * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Ink outline
  ctx.beginPath();
  ctx.roundRect(-hw, -hh, w, h, rad);
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.restore();
}

/**
 * Dark soy-braised cured pork chunk (腊汁肉) for Roujiamo — glossy mahogany-brown, tender,
 * with lighter strands of fat glistening through the rich braise.
 */
export function drawBraisedPorkChunk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  const h = size / 2;
  const r = Math.max(3, size * 0.28);

  const grad = ctx.createRadialGradient(-h * 0.28, -h * 0.3, size * 0.08, 0, 0, size * 0.95);
  grad.addColorStop(0, '#8A4A2A');
  grad.addColorStop(0.55, '#63301C');
  grad.addColorStop(1, '#3E1D10');

  // Irregular shredded/chunked braised pork blob
  ctx.beginPath();
  ctx.moveTo(-h * 0.85, -h * 0.15);
  ctx.bezierCurveTo(-h * 0.7, -h * 0.95, h * 0.25, -h * 0.9, h * 0.82, -h * 0.35);
  ctx.bezierCurveTo(h * 1.05, -h * 0.1, h * 0.7, h * 0.75, h * 0.15, h * 0.9);
  ctx.bezierCurveTo(-h * 0.55, h * 1.05, -h * 1.0, h * 0.55, -h * 0.85, -h * 0.15);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Glistening pale fat strands woven through the braise
  ctx.strokeStyle = 'rgba(247, 223, 190, 0.55)';
  ctx.lineWidth = Math.max(1.2, size * 0.08);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-h * 0.45, -h * 0.35);
  ctx.quadraticCurveTo(0, -h * 0.05, h * 0.4, -h * 0.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-h * 0.25, h * 0.15);
  ctx.quadraticCurveTo(h * 0.15, h * 0.45, h * 0.5, h * 0.2);
  ctx.stroke();

  // Glossy braise shine
  ctx.beginPath();
  ctx.ellipse(-h * 0.28, -h * 0.3, size * 0.2, size * 0.09, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 228, 184, 0.4)';
  ctx.fill();

  ctx.restore();
}

/**
 * Curved wrinkled emerald Hunan screw chili pepper with stem and optional dark charred "tiger-skin" blisters (虎皮纹).
 */
export function drawScrewChili(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  blistered = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hl = len / 2;
  const thick = Math.max(5, len * 0.24);

  // Curved tapered chili pod
  ctx.beginPath();
  ctx.moveTo(-hl * 0.85, -thick * 0.45);
  ctx.quadraticCurveTo(0, -thick * 1.15, hl * 0.95, thick * 0.12);
  ctx.quadraticCurveTo(0, thick * 0.65, -hl * 0.85, thick * 0.52);
  ctx.closePath();

  const grad = ctx.createLinearGradient(-hl, -thick, hl, thick);
  grad.addColorStop(0, blistered ? '#2F7A43' : '#3CA357');
  grad.addColorStop(1, blistered ? '#1F5930' : '#25753C');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 1.9;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Signature screw-chili spiral wrinkle ridges
  ctx.strokeStyle = 'rgba(20, 62, 32, 0.55)';
  ctx.lineWidth = 1.2;
  for (let i = -2; i <= 2; i++) {
    const rx = i * (len * 0.14);
    ctx.beginPath();
    ctx.moveTo(rx - 2, -thick * 0.42);
    ctx.quadraticCurveTo(rx + 2, 0, rx - 1, thick * 0.38);
    ctx.stroke();
  }

  // Dark charred "tiger-skin" blisters (虎皮纹)
  if (blistered) {
    ctx.fillStyle = '#3B2314';
    ctx.beginPath();
    ctx.ellipse(-hl * 0.25, -thick * 0.15, len * 0.12, thick * 0.22, 0.2, 0, Math.PI * 2);
    ctx.ellipse(hl * 0.22, -thick * 0.05, len * 0.1, thick * 0.18, -0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Green stem at base
  ctx.beginPath();
  ctx.moveTo(-hl * 0.85, 0);
  ctx.quadraticCurveTo(-hl * 1.12, -thick * 0.2, -hl * 1.18, -thick * 0.52);
  ctx.strokeStyle = '#2B6E3A';
  ctx.lineWidth = Math.max(2, thick * 0.24);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Crisp highlight
  ctx.beginPath();
  ctx.moveTo(-hl * 0.45, -thick * 0.32);
  ctx.quadraticCurveTo(0, -thick * 0.62, hl * 0.42, -thick * 0.18);
  ctx.strokeStyle = 'rgba(210, 255, 210, 0.55)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.restore();
}

/**
 * Tender caramelized Kung Pao chicken cube.
 */
export function drawChickenCube(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  const h = size / 2;
  const r = Math.max(3, size * 0.26);

  const grad = ctx.createRadialGradient(-h * 0.3, -h * 0.3, size * 0.1, 0, 0, size * 0.9);
  grad.addColorStop(0, '#F5C487');
  grad.addColorStop(0.65, '#CF7D3B');
  grad.addColorStop(1, '#9E4C1B');

  ctx.beginPath();
  ctx.roundRect(-h, -h, size, size, r);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Subtle glaze shine
  ctx.beginPath();
  ctx.ellipse(-h * 0.28, -h * 0.32, size * 0.2, size * 0.09, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 245, 220, 0.72)';
  ctx.fill();

  ctx.restore();
}

/**
 * Curved shiny crimson dried chili pod.
 */
export function drawDriedChili(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hl = len / 2;
  const t = Math.max(3.5, len * 0.22);

  ctx.beginPath();
  ctx.moveTo(-hl * 0.85, -t * 0.3);
  ctx.quadraticCurveTo(0, -t * 1.15, hl * 0.92, t * 0.25);
  ctx.quadraticCurveTo(0, t * 0.38, -hl * 0.85, t * 0.45);
  ctx.closePath();
  ctx.fillStyle = '#B82118';
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Shiny crimson highlight
  ctx.beginPath();
  ctx.moveTo(-hl * 0.45, -t * 0.22);
  ctx.quadraticCurveTo(0, -t * 0.55, hl * 0.42, -t * 0.05);
  ctx.strokeStyle = 'rgba(255, 200, 170, 0.7)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.restore();
}

/**
 * Plump roasted peanut half with golden skin & center seam.
 */
export function drawPeanut(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.18, r * 0.78, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#E5B263';
  ctx.fill();
  ctx.lineWidth = 1.7;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Center roasted seam
  ctx.beginPath();
  ctx.moveTo(-r * 0.85, 0);
  ctx.quadraticCurveTo(0, r * 0.14, r * 0.85, 0);
  ctx.strokeStyle = '#9C6222';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Specular dot
  ctx.beginPath();
  ctx.ellipse(-r * 0.35, -r * 0.28, r * 0.26, r * 0.12, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fill();

  ctx.restore();
}

/**
 * Puffy, crispy charcoal-black Changsha stinky tofu square with golden-brown fried blister spots;
 * when poked, shows a cratered center exposing creamy-white porous interior;
 * when sauced, overflowing with glistening crimson chili-garlic broth & green cilantro specks.
 */
export function drawStinkyTofu(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  poked = false,
  sauced = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const h = size / 2;
  const r = Math.max(4, size * 0.18);

  // Puffy charcoal-black square body
  const grad = ctx.createRadialGradient(-h * 0.25, -h * 0.25, size * 0.1, 0, 0, size * 0.85);
  grad.addColorStop(0, '#3D3734');
  grad.addColorStop(0.65, '#25211F');
  grad.addColorStop(1, '#141211');

  ctx.beginPath();
  ctx.roundRect(-h, -h, size, size, r);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = Math.max(2.2, size * 0.06);
  ctx.strokeStyle = '#0E0C0B';
  ctx.stroke();

  // Crispy golden-brown fried blister spots
  const blisters: Array<[number, number, number]> = [
    [-0.48, -0.42, 0.11],
    [0.44, -0.36, 0.09],
    [-0.38, 0.44, 0.085],
    [0.45, 0.42, 0.1],
  ];
  for (const [bx, by, br] of blisters) {
    ctx.beginPath();
    ctx.arc(bx * h, by * h, size * br, 0, Math.PI * 2);
    ctx.fillStyle = '#8F6235';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(bx * h - 1, by * h - 1, size * br * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#C99552';
    ctx.fill();
  }

  if (poked) {
    // Cratered jagged center exposing creamy-white porous interior
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.26, 0, Math.PI * 2);
    ctx.fillStyle = '#F7EBD0';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#B87E3B';
    ctx.stroke();

    // Porous tofu honeycomb dimples inside crater
    ctx.fillStyle = '#D9C398';
    ctx.beginPath();
    ctx.arc(-size * 0.07, -size * 0.05, size * 0.045, 0, Math.PI * 2);
    ctx.arc(size * 0.08, size * 0.04, size * 0.04, 0, Math.PI * 2);
    ctx.arc(-size * 0.02, size * 0.09, size * 0.035, 0, Math.PI * 2);
    ctx.fill();
  }

  if (sauced) {
    // Glistening crimson chili-garlic broth overflowing crater
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(204, 38, 28, 0.9)';
    ctx.fill();

    // White minced garlic & red chili flakes
    ctx.fillStyle = '#FFF6DC';
    ctx.beginPath();
    ctx.arc(-size * 0.08, -size * 0.04, size * 0.05, 0, Math.PI * 2);
    ctx.arc(size * 0.07, size * 0.07, size * 0.045, 0, Math.PI * 2);
    ctx.fill();

    // Green cilantro specks
    ctx.fillStyle = '#38A169';
    ctx.fillRect(-size * 0.02, -size * 0.14, size * 0.14, size * 0.07);
    ctx.fillRect(-size * 0.16, size * 0.05, size * 0.12, size * 0.06);

    // Broth gloss highlight
    ctx.beginPath();
    ctx.arc(-size * 0.08, -size * 0.1, size * 0.05, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Puffed ivory glutinous rice cake bar with optional golden seared spots (Brown Sugar Ciba).
 */
export function drawRiceCakeBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seared = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(w, h) * 0.34;

  const grad = ctx.createLinearGradient(0, -hh, 0, hh);
  if (seared) {
    grad.addColorStop(0, '#FFE4A8');
    grad.addColorStop(0.55, '#F5C469');
    grad.addColorStop(1, '#D68D36');
  } else {
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.7, '#F7EEDB');
    grad.addColorStop(1, '#E5D5B5');
  }

  ctx.beginPath();
  ctx.roundRect(-hw, -hh, w, h, rad);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  if (seared) {
    // Crispy golden-brown pan-seared puff spots
    ctx.fillStyle = 'rgba(181, 95, 24, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-hw * 0.35, -hh * 0.1, w * 0.16, h * 0.24, 0.15, 0, Math.PI * 2);
    ctx.ellipse(hw * 0.25, hh * 0.12, w * 0.14, h * 0.22, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft puffy highlight
  ctx.beginPath();
  ctx.roundRect(-hw * 0.65, -hh * 0.58, w * 0.5, h * 0.22, 4);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.fill();

  ctx.restore();
}

/**
 * Plump round glutinous rice cake (Tangyou Baba);
 * turns glossy mahogany-amber in brown sugar glaze with golden osmanthus petals when glazed.
 */
export function drawTangyouBaba(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  glazed: boolean | number = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const glazeAmt = typeof glazed === 'number' ? Math.max(0, Math.min(1, glazed)) : glazed ? 1 : 0;

  // Interpolate from ivory raw dough to glossy mahogany-amber
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.05);
  if (glazeAmt > 0.55) {
    grad.addColorStop(0, '#E38A35');
    grad.addColorStop(0.55, '#B04A1A');
    grad.addColorStop(1, '#6E260A');
  } else if (glazeAmt > 0.15) {
    grad.addColorStop(0, '#F7D28B');
    grad.addColorStop(0.6, '#D98E3E');
    grad.addColorStop(1, '#A6541C');
  } else {
    grad.addColorStop(0, '#FFFDF8');
    grad.addColorStop(0.7, '#F6ECD8');
    grad.addColorStop(1, '#E2D0B0');
  }

  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.08, r * 0.92, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = Math.max(2, r * 0.1);
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Specular syrup gloss
  ctx.beginPath();
  ctx.ellipse(-r * 0.35, -r * 0.32, r * 0.28, r * 0.13, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = glazeAmt > 0.2 ? 'rgba(255, 244, 210, 0.85)' : 'rgba(255, 255, 255, 0.72)';
  ctx.fill();

  // Golden osmanthus petals when fully glazed
  if (glazeAmt >= 0.85) {
    drawOsmanthusPetal(ctx, r * 0.28, -r * 0.18, r * 0.16);
    drawOsmanthusPetal(ctx, -r * 0.18, r * 0.26, r * 0.14);
    drawOsmanthusPetal(ctx, r * 0.08, r * 0.05, r * 0.13);
  }

  ctx.restore();
}

/**
 * Tiny 4-petal golden osmanthus blossom.
 */
export function drawOsmanthusPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#F7C948';
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.ellipse(r * 0.55, 0, r * 0.55, r * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = '#D9822B';
  ctx.fill();
  ctx.restore();
}

/**
 * Authentic oval steamed bighead carp fish head contour (gill plate, mouth, round fish eye, fin,
 * scored diagonal knife cuts on cheek); when seasoned, half blanketed in bright red chopped chilies
 * and half in golden yellow chilies!
 */
export function drawFishHead(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seasoned = false,
  scoreCuts = 3,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;

  // Pectoral fin at bottom-right
  ctx.beginPath();
  ctx.moveTo(hw * 0.2, hh * 0.55);
  ctx.quadraticCurveTo(hw * 0.72, hh * 0.98, hw * 0.88, hh * 0.42);
  ctx.quadraticCurveTo(hw * 0.55, hh * 0.42, hw * 0.2, hh * 0.55);
  ctx.fillStyle = '#B8C4C2';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Main fish head contour (tapered snout on left, flared collar on right)
  const bodyGrad = ctx.createLinearGradient(0, -hh, 0, hh);
  bodyGrad.addColorStop(0, '#9DAFB0');
  bodyGrad.addColorStop(0.5, '#D7E0DF');
  bodyGrad.addColorStop(1, '#EEF2EE');

  ctx.beginPath();
  ctx.moveTo(-hw * 0.95, 0);
  ctx.bezierCurveTo(-hw * 0.82, -hh * 0.9, hw * 0.25, -hh * 0.98, hw * 0.88, -hh * 0.62);
  ctx.quadraticCurveTo(hw * 1.0, 0, hw * 0.88, hh * 0.62);
  ctx.bezierCurveTo(hw * 0.25, hh * 0.98, -hw * 0.82, hh * 0.9, -hw * 0.95, 0);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Curved gill plate arc
  ctx.beginPath();
  ctx.arc(hw * 0.02, 0, hh * 0.68, -Math.PI * 0.42, Math.PI * 0.42);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Fish mouth line
  ctx.beginPath();
  ctx.moveTo(-hw * 0.94, hh * 0.04);
  ctx.quadraticCurveTo(-hw * 0.72, hh * 0.16, -hw * 0.58, hh * 0.08);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Round glossy fish eye
  ctx.beginPath();
  ctx.arc(-hw * 0.48, -hh * 0.22, Math.max(4, hh * 0.18), 0, Math.PI * 2);
  ctx.fillStyle = '#FFFDF9';
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(-hw * 0.5, -hh * 0.22, Math.max(2.2, hh * 0.095), 0, Math.PI * 2);
  ctx.fillStyle = INK;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(-hw * 0.53, -hh * 0.26, Math.max(1, hh * 0.035), 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Diagonal score cuts on fish cheek
  const cutsToShow = Math.max(0, Math.min(6, scoreCuts));
  for (let i = 0; i < cutsToShow; i++) {
    const cx = hw * 0.12 + i * (hw * 0.12);
    ctx.beginPath();
    ctx.moveTo(cx - hw * 0.05, -hh * 0.34);
    ctx.lineTo(cx + hw * 0.07, hh * 0.32);
    ctx.strokeStyle = '#7A3024';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Twin-color chopped chili blanket (red top half, golden yellow bottom half)
  if (seasoned) {
    // Red chopped chilies (upper half)
    const redDots: Array<[number, number]> = [
      [-0.18, -0.42],
      [0.05, -0.48],
      [0.28, -0.44],
      [0.52, -0.38],
      [-0.06, -0.22],
      [0.18, -0.24],
      [0.42, -0.2],
      [0.64, -0.18],
    ];
    for (const [rx, ry] of redDots) {
      ctx.save();
      ctx.translate(rx * hw, ry * hh);
      ctx.rotate(rx * 2);
      ctx.fillStyle = '#D93223';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-hw * 0.08, -hh * 0.08, hw * 0.16, hh * 0.15, 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Golden yellow chopped chilies (lower half)
    const yellowDots: Array<[number, number]> = [
      [-0.15, 0.24],
      [0.08, 0.28],
      [0.32, 0.24],
      [0.56, 0.2],
      [-0.02, 0.48],
      [0.22, 0.46],
      [0.46, 0.42],
    ];
    for (const [yx, yy] of yellowDots) {
      ctx.save();
      ctx.translate(yx * hw, yy * hh);
      ctx.rotate(-yx * 2);
      ctx.fillStyle = '#F2B929';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-hw * 0.08, -hh * 0.08, hw * 0.16, hh * 0.15, 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Authentic wavy-edged golden fried crispy 薄脆 cracker sheet with air bubbles.
 */
export function drawBaocuiCracker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;

  const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
  grad.addColorStop(0, '#F5C156');
  grad.addColorStop(0.55, '#DC8C2C');
  grad.addColorStop(1, '#B8661A');

  // Wavy fried dough edges
  ctx.beginPath();
  ctx.moveTo(-hw, -hh + 4);
  ctx.quadraticCurveTo(-hw * 0.4, -hh - 4, 0, -hh + 2);
  ctx.quadraticCurveTo(hw * 0.45, -hh + 6, hw, -hh + 2);
  ctx.quadraticCurveTo(hw + 4, 0, hw - 2, hh - 3);
  ctx.quadraticCurveTo(hw * 0.35, hh + 4, 0, hh - 2);
  ctx.quadraticCurveTo(-hw * 0.45, hh - 5, -hw + 2, hh - 2);
  ctx.quadraticCurveTo(-hw - 4, 0, -hw, -hh + 4);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Crispy blister air bubbles across surface
  const bubbles: Array<[number, number, number, number]> = [
    [-0.36, -0.32, 0.18, 0.12],
    [0.25, -0.22, 0.2, 0.14],
    [-0.18, 0.12, 0.22, 0.13],
    [0.32, 0.34, 0.16, 0.11],
    [-0.38, 0.38, 0.14, 0.1],
  ];
  for (const [bx, by, rx, ry] of bubbles) {
    ctx.beginPath();
    ctx.ellipse(bx * hw, by * hh, w * rx * 0.5, h * ry * 0.5, 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#FCE09B';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#9C5514';
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Realistic mung-bean crepe texture with cracked egg spread, scallions, and black sesame seeds.
 */
export function drawCrepeBatter(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  progress: number,
): void {
  const p = Math.max(0, Math.min(1, progress));
  ctx.save();
  ctx.translate(cx, cy);

  // Mung-bean crepe base disc
  const crepeGrad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
  crepeGrad.addColorStop(0, p > 0.65 ? '#EBC16B' : '#F4DF9F');
  crepeGrad.addColorStop(0.8, p > 0.65 ? '#DFAC50' : '#ECD082');
  crepeGrad.addColorStop(1, '#BE8634');

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = crepeGrad;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#8F5D1E';
  ctx.stroke();

  // Subtle concentric wooden spreader swirl grooves
  ctx.strokeStyle = 'rgba(168, 114, 42, 0.28)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, r * (i * 0.26), 0, Math.PI * 1.65);
    ctx.stroke();
  }

  // Cracked egg spread (albumen + golden yolk ribbons) after 30%
  if (p > 0.3) {
    const eggAlpha = Math.min(1, (p - 0.3) / 0.32);
    ctx.save();
    ctx.globalAlpha = eggAlpha * 0.88;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = '#F7C23C';
    ctx.fill();

    // Ribbons of set egg white
    ctx.strokeStyle = 'rgba(255, 251, 232, 0.78)';
    ctx.lineWidth = Math.max(3, r * 0.08);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.46, 0.2, Math.PI * 1.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.62, Math.PI * 1.2, Math.PI * 1.85);
    ctx.stroke();
    ctx.restore();
  }

  // Crisp green scallion rings & roasted black sesame seeds after 55%
  if (p > 0.55) {
    const density = (p - 0.55) / 0.45;
    const scallionCount = Math.floor(density * 14);
    for (let i = 0; i < scallionCount; i++) {
      const a = i * 2.39996;
      const dist = r * 0.68 * Math.sqrt((i + 1) / (scallionCount + 2));
      drawScallionRing(ctx, Math.cos(a) * dist, Math.sin(a) * dist, Math.max(3.2, r * 0.065));
    }

    const sesameCount = Math.floor(density * 18);
    ctx.fillStyle = '#23201E';
    for (let i = 0; i < sesameCount; i++) {
      const a = i * 2.39996 + 0.9;
      const dist = r * 0.72 * Math.sqrt((i + 1) / (sesameCount + 2));
      ctx.save();
      ctx.translate(Math.cos(a) * dist, Math.sin(a) * dist);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.4, 1.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

/**
 * Wavy golden alkaline wheat noodle strands bundled neatly.
 */
export function drawNoodleBundle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  // Soft noodle nest backing
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.05, r * 0.76, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#F7DF9C';
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Layered wavy golden alkaline noodle strands
  for (let row = -3; row <= 3; row++) {
    const ry = row * (r * 0.2);
    const halfSpan = Math.sqrt(Math.max(0.1, 1 - (ry / (r * 0.78)) ** 2)) * r * 0.92;
    ctx.beginPath();
    ctx.moveTo(-halfSpan, ry);
    ctx.bezierCurveTo(
      -halfSpan * 0.45,
      ry - r * 0.16,
      halfSpan * 0.45,
      ry + r * 0.16,
      halfSpan,
      ry,
    );
    ctx.strokeStyle = row % 2 === 0 ? '#D99E38' : '#EBC364';
    ctx.lineWidth = Math.max(2.4, r * 0.11);
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.strokeStyle = 'rgba(35, 32, 30, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Crisp concentric green-white scallion ring.
 */
export function drawScallionRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#2E8B57';
  ctx.fill();
  ctx.lineWidth = Math.max(1.2, r * 0.18);
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Pale tender inner ring
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
  ctx.fillStyle = '#EBF7D8';
  ctx.fill();

  // Hollow center dot
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = '#2E8B57';
  ctx.fill();

  ctx.restore();
}

/**
 * Pleated Guochao dim sum dumpling:
 * - 'har_gow': translucent crystal-skin crescent shrimp dumpling with rosy-pink prawn glow & curved pleats
 * - 'xiaolongbao': plump soup dumpling bun pinched into a pleated crown topknot with golden crab-roe tint
 */
export function drawPleatedDumpling(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  variant: 'har_gow' | 'xiaolongbao' = 'har_gow',
): void {
  ctx.save();
  ctx.translate(x, y);

  if (variant === 'har_gow') {
    // Translucent crystal wheat-starch crescent body
    const bodyGrad = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.1, 0, 0, r * 1.15);
    bodyGrad.addColorStop(0, '#FFFFFF');
    bodyGrad.addColorStop(0.6, '#F7F1E7');
    bodyGrad.addColorStop(1, '#E6D8C5');

    ctx.beginPath();
    ctx.moveTo(-r * 1.05, r * 0.25);
    ctx.bezierCurveTo(-r * 0.88, -r * 0.92, r * 0.88, -r * 0.92, r * 1.05, r * 0.25);
    ctx.quadraticCurveTo(0, r * 0.78, -r * 1.05, r * 0.25);
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.lineWidth = Math.max(1.8, r * 0.1);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Rosy-pink shrimp filling glowing through translucent skin
    ctx.beginPath();
    ctx.ellipse(0, r * 0.12, r * 0.56, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(242, 128, 114, 0.58)';
    ctx.fill();

    // Delicate fan pleats radiating from top crest
    ctx.strokeStyle = 'rgba(120, 102, 86, 0.72)';
    ctx.lineWidth = Math.max(1.1, r * 0.06);
    ctx.lineCap = 'round';
    for (let i = -3; i <= 3; i++) {
      const px = i * r * 0.24;
      ctx.beginPath();
      ctx.moveTo(px * 0.75, -r * 0.52 + Math.abs(i) * r * 0.08);
      ctx.quadraticCurveTo(px * 0.9, -r * 0.05, px * 0.55, r * 0.24);
      ctx.stroke();
    }

    // Translucent steam sheen
    ctx.beginPath();
    ctx.ellipse(-r * 0.35, -r * 0.22, r * 0.22, r * 0.09, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.fill();
  } else {
    // Plump Xiaolongbao soup dumpling with golden crab-roe tint
    const bunGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.1);
    bunGrad.addColorStop(0, '#FFFDF7');
    bunGrad.addColorStop(0.68, '#F6E6C6');
    bunGrad.addColorStop(1, '#DEC18E');

    ctx.beginPath();
    ctx.ellipse(0, r * 0.1, r * 1.02, r * 0.82, 0, 0, Math.PI * 2);
    ctx.fillStyle = bunGrad;
    ctx.fill();
    ctx.lineWidth = Math.max(1.8, r * 0.1);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Subtle golden crab-roe soup glow inside belly
    ctx.beginPath();
    ctx.ellipse(0, r * 0.28, r * 0.62, r * 0.34, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(236, 158, 42, 0.35)';
    ctx.fill();

    // Radial spiral pleats converging to topknot
    ctx.strokeStyle = 'rgba(130, 102, 66, 0.68)';
    ctx.lineWidth = Math.max(1.1, r * 0.06);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.28);
      ctx.quadraticCurveTo(
        Math.cos(a + 0.35) * r * 0.45,
        -r * 0.28 + Math.sin(a + 0.35) * r * 0.35,
        Math.cos(a) * r * 0.78,
        r * 0.08 + Math.sin(a) * r * 0.48,
      );
      ctx.stroke();
    }

    // Pinched crown topknot with tiny crab-roe dot
    ctx.beginPath();
    ctx.arc(0, -r * 0.28, r * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = '#F3DFBA';
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, r * 0.07);
    ctx.strokeStyle = INK;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -r * 0.28, r * 0.09, 0, Math.PI * 2);
    ctx.fillStyle = '#E8831E';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Wide flat noodles / rice rolls / belt noodles / grilled cold noodle sheet:
 * - 'ho_fun': caramelized soy-glazed flat Cantonese rice noodles
 * - 'belt': thick ivory-cream hand-pulled Biangbiang / Big Plate Chicken belt noodles
 * - 'rice_roll': silky translucent white steamed Cheung Fun rice noodle roll
 * - 'cold_noodle': golden egg-glazed rectangular grilled cold noodle sheet
 */
export function drawWideNoodles(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  variant: 'ho_fun' | 'belt' | 'rice_roll' | 'cold_noodle' = 'ho_fun',
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;

  if (variant === 'rice_roll') {
    // Silky translucent white Cantonese Cheung Fun rolled tubes
    const rows = 2;
    const tubeH = h * 0.42;
    for (let i = 0; i < rows; i++) {
      const ty = (i === 0 ? -hh * 0.46 : hh * 0.46) - tubeH / 2;
      const grad = ctx.createLinearGradient(0, ty, 0, ty + tubeH);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.65, '#F6F1E6');
      grad.addColorStop(1, '#E2D8C7');

      ctx.beginPath();
      ctx.roundRect(-hw * 0.92, ty, w * 0.92, tubeH, tubeH * 0.45);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = INK;
      ctx.stroke();

      // Rosy shrimp silhouette inside translucent roll
      ctx.fillStyle = 'rgba(236, 122, 102, 0.55)';
      ctx.beginPath();
      ctx.ellipse(-hw * 0.3, ty + tubeH * 0.52, w * 0.12, tubeH * 0.24, 0, 0, Math.PI * 2);
      ctx.ellipse(hw * 0.22, ty + tubeH * 0.52, w * 0.12, tubeH * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glossy steamed sheen
      ctx.beginPath();
      ctx.roundRect(-hw * 0.7, ty + tubeH * 0.18, w * 0.65, tubeH * 0.18, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      ctx.fill();
    }
  } else if (variant === 'cold_noodle') {
    // Golden-amber rectangular grilled cold noodle sheet with egg glaze & sausage strip
    const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
    grad.addColorStop(0, '#FBE295');
    grad.addColorStop(0.55, '#EAB24A');
    grad.addColorStop(1, '#C97A24');

    ctx.beginPath();
    ctx.roundRect(-hw, -hh, w, h, 8);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Subtle vertical noodle sheet score lines
    ctx.strokeStyle = 'rgba(138, 76, 20, 0.35)';
    ctx.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      const lx = i * (w * 0.16);
      ctx.beginPath();
      ctx.moveTo(lx, -hh + 3);
      ctx.lineTo(lx, hh - 3);
      ctx.stroke();
    }

    // Grilled crimson sausage strip across center
    ctx.beginPath();
    ctx.roundRect(-hw * 0.65, -hh * 0.18, w * 0.65, h * 0.26, 6);
    ctx.fillStyle = '#C94435';
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else {
    // Wide flat ribbons: 'ho_fun' (amber soy glaze) or 'belt' (ivory wheat)
    const isHoFun = variant === 'ho_fun';
    const ribbonCount = 3;
    const ribbonH = Math.max(7, h * 0.28);
    for (let i = 0; i < ribbonCount; i++) {
      const ry = (i - 1) * (h * 0.3);
      ctx.beginPath();
      ctx.moveTo(-hw * 0.9, ry);
      ctx.bezierCurveTo(-hw * 0.35, ry - ribbonH * 0.7, hw * 0.35, ry + ribbonH * 0.7, hw * 0.9, ry);
      ctx.strokeStyle = INK;
      ctx.lineWidth = ribbonH + 3.2;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.strokeStyle = isHoFun ? (i % 2 === 0 ? '#A85F2A' : '#C4773B') : i % 2 === 0 ? '#F9F0D8' : '#EFE0BE';
      ctx.lineWidth = ribbonH;
      ctx.stroke();

      // Glossy wok-oil highlight
      ctx.strokeStyle = isHoFun ? 'rgba(255, 232, 185, 0.55)' : 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = Math.max(1.4, ribbonH * 0.22);
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Iconic Hangzhou Dongpo Pork: square pagoda-cut pork belly block tied crosswise with reed grass string (草绳).
 */
export function drawDongpoPork(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  braised = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const h = size / 2;
  const rad = Math.max(4, size * 0.16);

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(-h, -h, size, size, rad);
  ctx.clip();

  // Top glistening mahogany-amber skin
  ctx.fillStyle = braised ? '#8B2A10' : '#E3B082';
  ctx.fillRect(-h, -h, size, size * 0.28);

  // Melt-in-mouth fat layer
  ctx.fillStyle = braised ? '#F1D0A0' : '#FFF4E6';
  ctx.fillRect(-h, -h + size * 0.28, size, size * 0.3);

  // Rich soy-braised lean meat base
  ctx.fillStyle = braised ? '#6E2514' : '#C94D43';
  ctx.fillRect(-h, -h + size * 0.58, size, size * 0.44);

  if (braised) {
    // Lacquer gloss sheen
    ctx.fillStyle = 'rgba(255, 224, 168, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-h * 0.25, -h * 0.68, size * 0.32, size * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Outer ink border
  ctx.beginPath();
  ctx.roundRect(-h, -h, size, size, rad);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Signature crosswise pale-green reed grass string (草绳)
  ctx.strokeStyle = '#9BB86F';
  ctx.lineWidth = Math.max(2.6, size * 0.1);
  ctx.beginPath();
  ctx.moveTo(-h, 0);
  ctx.lineTo(h, 0);
  ctx.moveTo(0, -h);
  ctx.lineTo(0, h);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1;
  ctx.strokeRect(-h, -size * 0.05, size, size * 0.1);
  ctx.strokeRect(-size * 0.05, -h, size * 0.1, size);

  // Center knot
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(3, size * 0.12), 0, Math.PI * 2);
  ctx.fillStyle = '#B5CF8A';
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.restore();
}

/**
 * Crispy golden-amber Northeast Guobaorou (锅包肉) battered pork loin slice.
 */
export function drawGuobaorouSlice(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  glazed = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;

  const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
  if (glazed) {
    grad.addColorStop(0, '#FFD46B');
    grad.addColorStop(0.55, '#E89228');
    grad.addColorStop(1, '#B85414');
  } else {
    grad.addColorStop(0, '#FFF1CC');
    grad.addColorStop(0.6, '#EFC26E');
    grad.addColorStop(1, '#C98A36');
  }

  // Slightly ruffled crispy cutlet contour
  ctx.beginPath();
  ctx.moveTo(-hw * 0.9, -hh * 0.25);
  ctx.bezierCurveTo(-hw * 0.75, -hh * 1.05, hw * 0.45, -hh * 1.05, hw * 0.92, -hh * 0.18);
  ctx.bezierCurveTo(hw * 1.05, hh * 0.55, hw * 0.25, hh * 1.02, -hw * 0.55, hh * 0.85);
  ctx.bezierCurveTo(-hw * 1.02, hh * 0.68, -hw * 1.0, hh * 0.15, -hw * 0.9, -hh * 0.25);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Crispy starch-batter blisters
  ctx.fillStyle = glazed ? 'rgba(255, 245, 200, 0.75)' : 'rgba(255, 252, 235, 0.65)';
  ctx.beginPath();
  ctx.ellipse(-hw * 0.28, -hh * 0.25, w * 0.16, h * 0.14, -0.3, 0, Math.PI * 2);
  ctx.ellipse(hw * 0.26, hh * 0.18, w * 0.14, h * 0.12, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Glossy honey-lacquered ruby Cantonese Char Siu (叉烧) roast pork slice.
 */
export function drawCharSiuSlice(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(w, h) * 0.34;

  // Ruby-crimson honey-lacquered outer rim
  ctx.beginPath();
  ctx.roundRect(-hw, -hh, w, h, rad);
  ctx.fillStyle = '#A61F1C';
  ctx.fill();
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Tender rosy-pink interior meat
  ctx.beginPath();
  ctx.roundRect(-hw * 0.78, -hh * 0.66, w * 0.78, h * 0.66, rad * 0.65);
  ctx.fillStyle = '#E59A8B';
  ctx.fill();

  // Charred caramel edge accent on top
  ctx.beginPath();
  ctx.roundRect(-hw * 0.88, -hh, w * 0.88, h * 0.2, [rad, rad, 2, 2]);
  ctx.fillStyle = '#5C1410';
  ctx.fill();

  // Honey glaze shine
  ctx.beginPath();
  ctx.ellipse(-hw * 0.28, -hh * 0.76, w * 0.22, h * 0.08, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 235, 195, 0.75)';
  ctx.fill();

  ctx.restore();
}

/**
 * Circular Jiangnan lotus root slice with 7 symmetrical petal-arranged air holes;
 * optional creamy glutinous rice stuffing & amber-red brown sugar syrup glaze.
 */
export function drawLotusRootSlice(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  candied = false,
  stuffed = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.05);
  if (candied) {
    grad.addColorStop(0, '#E39A6C');
    grad.addColorStop(0.65, '#B85A34');
    grad.addColorStop(1, '#7D2F18');
  } else {
    grad.addColorStop(0, '#FFF8EC');
    grad.addColorStop(0.75, '#EDD8BA');
    grad.addColorStop(1, '#C9A47B');
  }

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = Math.max(2, r * 0.09);
  ctx.strokeStyle = INK;
  ctx.stroke();

  // 7 symmetrical lotus root holes (center + 6 outer petal holes)
  const holeR = r * 0.16;
  const drawHole = (hx: number, hy: number, hr: number) => {
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fillStyle = stuffed ? '#FFFDF7' : candied ? '#5E2210' : '#C2A078';
    ctx.fill();
    ctx.lineWidth = Math.max(1.1, r * 0.05);
    ctx.strokeStyle = INK;
    ctx.stroke();
  };

  drawHole(0, 0, holeR * 0.72);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    drawHole(Math.cos(a) * r * 0.54, Math.sin(a) * r * 0.54, holeR);
  }

  if (candied) {
    // Amber honey sheen
    ctx.beginPath();
    ctx.ellipse(-r * 0.35, -r * 0.35, r * 0.22, r * 0.1, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 240, 200, 0.7)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Flaky layered Yunnan Rose Flower Cake (鲜花饼) with concentric pastry crust & crimson rose stamp.
 */
export function drawRosePastry(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  baked = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.05);
  if (baked) {
    grad.addColorStop(0, '#FFF1CC');
    grad.addColorStop(0.65, '#E9B96E');
    grad.addColorStop(1, '#C48136');
  } else {
    grad.addColorStop(0, '#FFFDF8');
    grad.addColorStop(0.75, '#F5E7CE');
    grad.addColorStop(1, '#DEC6A0');
  }

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = Math.max(2, r * 0.09);
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Flaky concentric pastry layers
  ctx.strokeStyle = baked ? 'rgba(166, 98, 32, 0.45)' : 'rgba(176, 146, 108, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  // Crimson Yunnan rose blossom stamp in center
  ctx.fillStyle = '#C9384F';
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2, r * 0.17, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
  ctx.fillStyle = '#8F1D32';
  ctx.fill();

  ctx.restore();
}

/**
 * Shaanxi Baiji bun (白吉馍) — a plump, pale-golden round wheat bun with a smooth surface,
 * a golden tiger-stripe scorch ring, and an optional split reveal (open pocket) for Roujiamo.
 * when `split` is true, the top half tilts open to show the dark braised-pork filling.
 */
export function drawBaijiBun(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  baked = false,
  split = false,
): void {
  ctx.save();
  ctx.translate(x, y);

  if (split) {
    // Lower bun half (pocket base)
    ctx.beginPath();
    ctx.ellipse(0, r * 0.14, r * 0.92, r * 0.42, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = '#FFF9EE';
    ctx.fill();
    ctx.lineWidth = Math.max(2, r * 0.09);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Braised-pork filling spilling out
    ctx.beginPath();
    ctx.ellipse(0, r * 0.08, r * 0.6, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#7A3320';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-r * 0.22, r * 0.16, r * 0.18, r * 0.1, 0.2, 0, Math.PI * 2);
    ctx.ellipse(r * 0.24, r * 0.18, r * 0.16, r * 0.09, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#9C4626';
    ctx.fill();

    // Upper bun lid tilted open
    ctx.save();
    ctx.translate(-r * 0.06, -r * 0.3);
    ctx.rotate(-0.24);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.9, r * 0.46, 0, 0, Math.PI * 2);
    const topGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.0);
    topGrad.addColorStop(0, baked ? '#F3D9A4' : '#FFFDF7');
    topGrad.addColorStop(0.7, baked ? '#E2B26A' : '#F5E9D2');
    topGrad.addColorStop(1, baked ? '#C08A3E' : '#E0CCAA');
    ctx.fillStyle = topGrad;
    ctx.fill();
    ctx.lineWidth = Math.max(2, r * 0.09);
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();
  } else {
    // Pale golden round bun with smooth surface
    const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.05);
    if (baked) {
      grad.addColorStop(0, '#F7E3B4');
      grad.addColorStop(0.62, '#E8C078');
      grad.addColorStop(1, '#C9913F');
    } else {
      grad.addColorStop(0, '#FFFDF7');
      grad.addColorStop(0.72, '#F5E9D2');
      grad.addColorStop(1, '#E0CCAA');
    }

    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.88, 0, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = Math.max(2, r * 0.09);
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Golden tiger-stripe scorch ring (铁圈虎皮)
    if (baked) {
      ctx.strokeStyle = 'rgba(150, 92, 26, 0.6)';
      ctx.lineWidth = Math.max(1.4, r * 0.07);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(150, 92, 26, 0.35)';
      ctx.stroke();
    }

    // Soft puffy highlight
    ctx.beginPath();
    ctx.ellipse(-r * 0.3, -r * 0.3, r * 0.24, r * 0.12, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Irregular hob-cut golden sweet potato / potato chunk; glossy amber caramel glaze when candied.
 */
export function drawSweetPotatoChunk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  candied = false,
): void {
  ctx.save();
  ctx.translate(x, y);
  const h = size / 2;

  const grad = ctx.createRadialGradient(-h * 0.25, -h * 0.25, size * 0.1, 0, 0, size * 0.9);
  if (candied) {
    grad.addColorStop(0, '#FFE082');
    grad.addColorStop(0.55, '#F09B24');
    grad.addColorStop(1, '#B85410');
  } else {
    grad.addColorStop(0, '#FFE799');
    grad.addColorStop(0.65, '#F2B84B');
    grad.addColorStop(1, '#D18A28');
  }

  // Faceted hob-cut chunk polygon
  ctx.beginPath();
  ctx.moveTo(-h * 0.85, -h * 0.2);
  ctx.lineTo(-h * 0.2, -h * 0.92);
  ctx.lineTo(h * 0.88, -h * 0.42);
  ctx.lineTo(h * 0.72, h * 0.78);
  ctx.lineTo(-h * 0.42, h * 0.9);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  if (candied) {
    // Glassy caramel highlight & spun sugar glint
    ctx.beginPath();
    ctx.ellipse(-h * 0.22, -h * 0.32, size * 0.22, size * 0.09, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Earthy Northeast hazel mushroom (榛蘑) with rounded brown cap and curved pale stem.
 */
export function drawHazelMushroom(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
): void {
  ctx.save();
  ctx.translate(x, y);

  // Curved pale stem
  ctx.beginPath();
  ctx.moveTo(-r * 0.2, 0);
  ctx.quadraticCurveTo(-r * 0.25, r * 0.72, r * 0.08, r * 0.88);
  ctx.lineTo(r * 0.32, r * 0.78);
  ctx.quadraticCurveTo(r * 0.14, r * 0.52, r * 0.22, 0);
  ctx.closePath();
  ctx.fillStyle = '#E8D6B5';
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Earthy brown umbrella cap
  const capGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.45, r * 0.1, 0, -r * 0.2, r);
  capGrad.addColorStop(0, '#A87444');
  capGrad.addColorStop(0.7, '#754924');
  capGrad.addColorStop(1, '#4D2E14');

  ctx.beginPath();
  ctx.moveTo(-r * 0.92, r * 0.06);
  ctx.bezierCurveTo(-r * 0.85, -r * 0.98, r * 0.85, -r * 0.98, r * 0.92, r * 0.06);
  ctx.quadraticCurveTo(0, r * 0.22, -r * 0.92, r * 0.06);
  ctx.closePath();
  ctx.fillStyle = capGrad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.restore();
}

/**
 * Regional Mandarin / River Fish fillet:
 * - 'squirrel': diamond-scored crispy golden-red Squirrel-Shaped Mandarin Fish (松鼠鳜鱼)
 * - 'sour_soup': tender pale-ivory river fish fillet for Kaili Sour Soup Fish (凯里酸汤鱼)
 */
export function drawMandarinFish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  style: 'squirrel' | 'sour_soup' = 'squirrel',
  scoreCuts = 4,
): void {
  ctx.save();
  ctx.translate(x, y);
  const hw = w / 2;
  const hh = h / 2;

  // Tail fin on right
  ctx.beginPath();
  ctx.moveTo(hw * 0.62, 0);
  ctx.lineTo(hw * 1.02, -hh * 0.56);
  ctx.quadraticCurveTo(hw * 0.86, 0, hw * 1.02, hh * 0.56);
  ctx.closePath();
  ctx.fillStyle = style === 'squirrel' ? '#D97228' : '#C8D6D4';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Plump fish body
  const bodyGrad = ctx.createLinearGradient(0, -hh, 0, hh);
  if (style === 'squirrel') {
    bodyGrad.addColorStop(0, '#F5B841');
    bodyGrad.addColorStop(0.55, '#DC6B24');
    bodyGrad.addColorStop(1, '#B8341E');
  } else {
    bodyGrad.addColorStop(0, '#FFFDF8');
    bodyGrad.addColorStop(0.65, '#EFE9DC');
    bodyGrad.addColorStop(1, '#D6CCC0');
  }

  ctx.beginPath();
  ctx.moveTo(-hw * 0.92, 0);
  ctx.bezierCurveTo(-hw * 0.65, -hh * 0.92, hw * 0.42, -hh * 0.88, hw * 0.72, 0);
  ctx.bezierCurveTo(hw * 0.42, hh * 0.88, -hw * 0.65, hh * 0.92, -hw * 0.92, 0);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Crisscross diamond score cuts (signature for Squirrel Mandarin Fish)
  const cuts = Math.max(0, Math.min(6, scoreCuts));
  ctx.strokeStyle = style === 'squirrel' ? '#7D2412' : '#9C8D7E';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < cuts; i++) {
    const cx = -hw * 0.45 + i * (hw * 0.2);
    ctx.beginPath();
    ctx.moveTo(cx - hw * 0.1, -hh * 0.36);
    ctx.lineTo(cx + hw * 0.12, hh * 0.36);
    if (style === 'squirrel') {
      ctx.moveTo(cx + hw * 0.1, -hh * 0.36);
      ctx.lineTo(cx - hw * 0.12, hh * 0.36);
    }
    ctx.stroke();
  }

  // Bright green peas / scallion accents on Squirrel Mandarin Fish
  if (style === 'squirrel') {
    ctx.fillStyle = '#4CAF50';
    ctx.beginPath();
    ctx.arc(-hw * 0.2, -hh * 0.16, 3.2, 0, Math.PI * 2);
    ctx.arc(hw * 0.16, hh * 0.14, 3.2, 0, Math.PI * 2);
    ctx.arc(hw * 0.34, -hh * 0.1, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
