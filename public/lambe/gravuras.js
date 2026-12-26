// Matrizes em coordenadas de impressão. A mesma arte serve para as miniaturas e o PNG.
const tau = Math.PI * 2;
function tools(c) {
  function path(d, fill, stroke, w = 1) {
    const p = typeof d === "string" ? new Path2D(d) : d;
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.lineWidth = w;
      c.strokeStyle = stroke;
      c.stroke(p);
    }
  }
  function circle(x, y, r, color) {
    const p = new Path2D();
    p.arc(x, y, r, 0, tau);
    path(p, color);
  }
  function spark(x, y, r, color) {
    c.save();
    c.translate(x, y);
    c.scale(r / 30, r / 30);
    path("M0 -40 Q3 -4 30 0 Q3 4 0 40 Q-3 4 -30 0 Q-3 -4 0 -40", color);
    c.restore();
  }
  return { path, circle, spark };
}
function tide(c, [ink, paper, sun]) {
  const { path, circle, spark } = tools(c);
  circle(636, 283, 244, sun);
  for (let j = 0; j < 5; j++) {
    const y = 505 + j * 27;
    for (let x = -30; x < 1060; x += 120)
      path("M" + x + " " + y + " q30 -24 60 0t60 0", null, paper, 7);
  }
  spark(139, 112, 41, paper);
  spark(290, 66, 18, sun);
  spark(70, 281, 21, sun);
  spark(917, 113, 30, paper);
  c.save();
  c.translate(495, 332);
  c.rotate(-0.29);
  c.translate(-495, -332);
  // Peixe voador e nadadeiras talhadas
  path(
    "M335 253 Q477 70 636 170L600 239 M378 396Q550 552 668 460L590 411",
    paper,
    ink,
    9,
  );
  for (let i = 0; i < 10; i++)
    path(
      "M" + (403 + i * 19) + " 237 l" + (32 + i * 2) + " " + (-50 - i * 2),
      null,
      ink,
      5,
    );
  path(
    "M749 318Q868 186 997 217L939 321L987 462Q879 459 747 374Z",
    paper,
    ink,
    9,
  );
  for (let i = -5; i < 6; i++)
    path(
      "M812 347L" + (906 + Math.abs(i) * 8) + " " + (332 + i * 18),
      null,
      ink,
      5,
    );
  const body =
    "M45 300Q203 132 495 207Q685 261 813 323L813 361Q589 466 382 464Q114 445 45 327L105 320Z";
  path(body, paper, ink, 10);
  c.save();
  c.clip(new Path2D(body));
  for (let x = 345; x < 840; x += 32)
    path("M" + x + " 186q-94 130 -4 290", null, ink, 16);
  for (let j = 0; j < 3; j++)
    path(
      "M275 " +
        (304 + 24 * j) +
        " Q476 " +
        (220 + 54 * j) +
        " 806 " +
        (335 + 9 * j),
      null,
      paper,
      8,
    );
  path("M240 173Q335 326 227 462", null, ink, 11);
  path("M228 185Q320 333 208 455", null, ink, 4);
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 9; i++)
      circle(113 + i * 11 + j * 6, 352 + j * 10, 2 + j * 0.21, ink);
  c.restore();
  path("M263 349Q380 292 529 359Q394 435 263 349", ink, paper, 6);
  path("M276 350Q357 330 481 358Q346 370 276 350", paper);
  circle(162, 285, 39, ink);
  circle(162, 285, 28, paper);
  circle(162, 285, 19, ink);
  circle(155, 279, 5, paper);
  c.restore();
  spark(852, 420, 24, paper);
  spark(511, 69, 26, paper);
}
function bloom(c, [ink, paper, red]) {
  const { path, circle, spark } = tools(c);
  for (const [x, y, r] of [
    [110, 86, 41],
    [890, 86, 41],
    [118, 540, 36],
    [880, 527, 36],
  ])
    spark(x, y, r, paper);
  c.save();
  c.translate(500, 320);
  c.scale(1.27, 1);
  for (let i = 0; i < 15; i++) {
    c.rotate(tau / 15);
    path("M-20 -91C-185 -285 99 -407 30 -94Z", i % 3 ? red : paper, ink, 7);
    path("M-6 -111Q-75 -242 10 -276Q-49 -247 -6 -111", ink);
  }
  circle(0, 0, 141, ink);
  circle(0, 0, 132, paper);
  for (let i = 0; i < 40; i++) {
    c.rotate(tau / 40);
    circle(0, 116, 5, ink);
  }
  path("M-99 0Q0 -110 99 0Q0 110 -99 0Z", ink);
  circle(0, 0, 49, red);
  circle(0, 0, 29, ink);
  circle(11, -10, 9, paper);
  c.restore();
}
function loop(c, [ink, paper, red]) {
  const { circle, path } = tools(c);
  circle(250, 318, 218, red);
  circle(750, 318, 218, red);
  for (let i = 0; i < 34; i++) {
    c.save();
    c.translate(
      500 + Math.cos((i / 33) * Math.PI) * 232,
      320 + Math.sin((i / 33) * tau) * 96,
    );
    c.rotate((i / 33) * 3.9);
    const p = new Path2D();
    p.ellipse(0, 0, 267, 151, 0, 0, tau);
    path(p, ink, paper, 8);
    c.restore();
  }
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 8; j++) {
      circle(62 + j * 18, 50 + i * 15, 3 + i * 0.5, paper);
      circle(938 - j * 18, 590 - i * 15, 3 + i * 0.5, paper);
    }
  }
}
let texture;
function grain() {
  if (texture) return texture;
  texture = document.createElement("canvas");
  texture.width = texture.height = 512;
  const c = texture.getContext("2d"),
    pix = c.createImageData(512, 512);
  let seed = 34;
  for (let i = 0; i < pix.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = seed >>> 31 ? 255 : 0;
    pix.data.set([v, v, v, seed % 199 === 0 ? 100 : (seed >>> 13) % 38], i);
  }
  c.putImageData(pix, 0, 0);
  return texture;
}
export const formats = [
  [1800, 2400],
  [1600, 2000],
  [1080, 1920],
  [1800, 1800],
];
export const palettes = [
  ["Ultramar", "#142fac", "#fff2cf", "#ff5732"],
  ["Caju", "#ff582e", "#201623", "#ffdf65"],
  ["Bosque", "#104833", "#f1f8bf", "#e69bbb"],
  ["Noite", "#20172f", "#ff95ca", "#fa4e28"],
  ["Lagoa", "#b6e6ed", "#152052", "#e94221"],
];
export function print(target, state, small = false) {
  const [w, h] = formats[state.format],
    height = (1000 * h) / w;
  const W = small ? 196 : w,
    H = small ? Math.round((W * h) / w) : h;
  if (target.width !== W || target.height !== H) {
    target.width = W;
    target.height = H;
  }
  const c = target.getContext("2d");
  c.setTransform(W / 1000, 0, 0, H / height, 0, 0);
  const pal = palettes[state.palette].slice(1),
    [ink, paper] = pal;
  c.fillStyle = ink;
  c.fillRect(0, 0, 1000, height);
  function text(str, y, width, size, font, color) {
    const s = str.trim().toLocaleUpperCase("pt-BR");
    if (!s) return;
    c.save();
    c.fillStyle = color;
    c.font = "400 100px " + font;
    c.textAlign = "center";
    const m = c.measureText(s),
      up = m.actualBoundingBoxAscent || 80,
      down = m.actualBoundingBoxDescent || 0;
    c.translate(500, y);
    c.scale(
      Math.min(width / Math.max(m.width, 1), size / 34),
      size / (up + down),
    );
    c.fillText(s, 0, up);
    c.restore();
  }
  const center = height * 0.495;
  c.save();
  c.translate(0, center);
  c.scale(1, (height * 0.478) / 640);
  c.translate(0, -320);
  [tide, bloom, loop][state.art](c, pal);
  c.restore();
  text(state.title, height * 0.036, 916, height * 0.205, "Anton", paper);
  text(state.line, height * 0.751, 894, height * 0.069, "Archivo", paper);
  c.fillStyle = paper;
  c.fillRect(44, height * 0.846, 912, 3);
  text(state.date, height * 0.865, 888, height * 0.049, "Archivo", paper);
  text(state.place, height * 0.937, 888, height * 0.029, "Archivo", paper);
  if (state.texture && !small) {
    c.resetTransform();
    c.fillStyle = c.createPattern(grain(), "repeat");
    c.fillRect(0, 0, W, H);
  }
}
