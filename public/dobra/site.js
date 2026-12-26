import * as T from "./three.min.js";
const $ = (id) => document.getElementById(id);
const colors = [
  ["Grafite", "#242934"],
  ["Marfim", "#f5f2e7"],
  ["Névoa", "#a8b4c5"],
  ["Oceano", "#234ab2"],
  ["Sálvia", "#91bcad"],
  ["Coral", "#ff5c27"],
];
const defaults = [0, 1, 5, 0];
const raw = location.hash.slice(1).split("-").map(Number);
let state =
  raw.length === 4
    ? raw.map((x, i) =>
        Number.isInteger(x) && x >= 0 && x < (i === 3 ? 3 : 6)
          ? x
          : defaults[i],
      )
    : [...defaults];
const color = (i) => colors[state[i]][1],
  shade = (i) => ([1, 2, 4].includes(state[i]) ? "#242934" : "#ffffff");
const rows = [
  "Esc 1 2 3 4 5 6 7 8 9 0 - = Back:2 Del",
  "Tab:1.5 Q W E R T Y U I O P [ ] \\:1.5 Home",
  "Caps:1.75 A S D F G H J K L ; ' Enter:2.25 PgUp",
  "Shift:2.25 Z X C V B N M , . / Shift:1.75 ↑ PgDn",
  "Ctrl:1.25 Win:1.25 Alt:1.25 Space:6.25 Alt Fn Ctrl ← ↓ →",
];
const keys = [];
rows.forEach((line, r) => {
  let x = -8;
  for (const entry of line.split(" ")) {
    const [name, size] = entry.split(":"),
      w = Number(size || 1);
    const type = ["Esc", "Enter", "↑", "↓", "←", "→"].includes(name)
      ? 2
      : name.length > 1 && name !== "Space"
        ? 0
        : 1;
    keys.push({ x: x + w / 2, z: r - 2, w, name, type });
    x += w;
  }
});
let toast;
function report(t) {
  $("message").textContent = t;
  clearTimeout(toast);
  toast = setTimeout(() => ($("message").textContent = ""), 2500);
}
let muted = true,
  ctx;
function sound() {
  if (muted || !ctx) return;
  const length = [0.038, 0.065, 0.09][state[3]],
    len = Math.floor(ctx.sampleRate * length),
    buffer = ctx.createBuffer(1, len, ctx.sampleRate),
    wave = buffer.getChannelData(0);
  let s = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len;
    s = 0.62 * s + 0.38 * (Math.random() * 2 - 1);
    wave[i] =
      s *
      0.6 *
      (Math.exp(-u * 12) +
        (u > 0.38 ? state[3] * 0.46 * Math.exp(-20 * (u - 0.38)) : 0));
  }
  const n = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = [1000, 2450, 6000][state[3]];
  n.buffer = buffer;
  n.connect(filter).connect(ctx.destination);
  n.start();
}
$("sound").onclick = async () => {
  try {
    ctx ??= new AudioContext();
    await ctx.resume();
    muted = !muted;
    $("sound").setAttribute("aria-pressed", String(!muted));
    sound();
  } catch {
    report("Áudio indisponível neste navegador.");
  }
};
const model = $("model");
let renderer;
try {
  if (document.createElement("canvas").getContext("webgl2"))
    renderer = new T.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
} catch {
  renderer = null;
}
const surface = renderer?.domElement || document.createElement("canvas");
model.append(surface);
const scene = new T.Scene(),
  board = new T.Group(),
  camera = new T.OrthographicCamera(-10, 10, 7, -7, 0.1, 120);
scene.add(board);

function rounded(w, d, r, y) {
  let points = [];
  for (let j = 0; j < 4; j++) {
    const a = (Math.PI * j) / 2,
      cx = (w / 2 - r) * [1, -1, -1, 1][j],
      cz = (d / 2 - r) * [1, 1, -1, -1][j];
    for (let i = 0; i <= 6; i++) {
      const angle = a + (i * Math.PI) / 12;
      points.push(cx + r * Math.cos(angle), y, cz + r * Math.sin(angle));
    }
  }
  return points;
}
function solid(layers, material, parent) {
  const g = new T.BufferGeometry(),
    pts = layers.flatMap((v) => rounded(...v)),
    ids = [],
    n = 28;
  for (let j = 0; j < layers.length - 1; j++)
    for (let k = 0; k < n; k++) {
      const a = j * n + k,
        b = j * n + ((k + 1) % n);
      ids.push(a, a + n, b, b, a + n, b + n);
    }
  const end = (layers.length - 1) * n;
  for (let i = 1; i < n - 1; i++)
    ids.push(end, end + i + 1, end + i, 0, i, i + 1);
  g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  g.setIndex(ids);
  g.computeVertexNormals();
  const m = new T.Mesh(g, material);
  parent.add(m);
  m.castShadow = m.receiveShadow = true;
  return m;
}
const materials = [0, 1, 2].map(
  () => new T.MeshStandardMaterial({ roughness: 0.68 }),
);
const housing = new T.MeshStandardMaterial({
  roughness: 0.54,
  metalness: 0.16,
});
const base = new T.MeshStandardMaterial({ color: 0x161721 });
const keyDownMat = new T.MeshStandardMaterial({
  color: 0xffad48,
  emissive: 0x663812,
});
function drawLabels() {
  for (const k of keys) {
    const w = k.w - 0.14,
      canvas = k.canvas,
      c = canvas.getContext("2d");
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = shade(k.type);
    c.font =
      "bold " +
      (k.name.length > 3 ? 32 : k.name.length > 1 ? 35 : 47) +
      "px Arial";
    c.textBaseline = "middle";
    c.textAlign = "center";
    if (k.name === "Space") {
      c.fillRect(canvas.width / 2 - 68, 62, 136, 5);
    } else c.fillText(k.name, canvas.width / 2, 67, Math.floor(w * 155));
    k.label.material.map.needsUpdate = true;
  }
}
if (renderer) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const sky = new T.HemisphereLight(0xffffff, 0xcbd0de, 1.67),
    sun = new T.DirectionalLight(0xfffaf4, 2.02);
  sun.position.set(-5, 14, -6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -10,
    right: 10,
    top: 10,
    bottom: -10,
    near: 0.5,
    far: 44,
  });
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.00015;
  scene.add(sky, sun);
  const floor = new T.Mesh(
    new T.PlaneGeometry(65, 65),
    new T.ShadowMaterial({ opacity: 0.08 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const ao = document.createElement("canvas");
  ao.width = 1024;
  ao.height = 512;
  const ac = ao.getContext("2d");
  ac.filter = "blur(22px)";
  ac.fillStyle = "#0009";
  ac.fillRect(88, 118, 848, 286);
  const contact = new T.Mesh(
    new T.PlaneGeometry(20, 10),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(ao),
      transparent: true,
      depthWrite: false,
    }),
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(0.06, 0.015, 0.15);
  board.add(contact);
  solid(
    [
      [16.45, 5.45, 0.27, 0.05],
      [16.67, 5.67, 0.32, 0.17],
      [16.67, 5.67, 0.32, 0.51],
      [16.6, 5.6, 0.29, 0.58],
      [16.48, 5.48, 0.26, 0.6],
      [16.42, 5.42, 0.24, 0.6],
    ],
    housing,
    board,
  );
  solid(
    [
      [16.1, 5.1, 0.12, 0.59],
      [16.1, 5.1, 0.12, 0.61],
    ],
    base,
    board,
  );
  solid(
    [
      [16.69, 5.69, 0.33, 0.21],
      [16.69, 5.69, 0.33, 0.25],
    ],
    materials[2],
    board,
  );
  for (const k of keys) {
    const u = k.w - 1;
    k.cap = solid(
      [
        [0.94 + u, 0.94, 0.094, 0],
        [0.965 + u, 0.965, 0.104, 0.05],
        [0.833 + u, 0.811, 0.104, 0.4],
        [0.804 + u, 0.782, 0.109, 0.434],
        [0.75 + u, 0.728, 0.095, 0.457],
        [0.68 + u, 0.658, 0.065, 0.46],
      ],
      materials[k.type],
      board,
    );
    k.cap.position.set(k.x, 0.625, k.z);
    k.cap.userData.key = k;
    k.canvas = document.createElement("canvas");
    k.canvas.height = 128;
    k.canvas.width = Math.ceil(196 * (k.w - 0.25));
    const texture = new T.CanvasTexture(k.canvas);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    k.label = new T.Mesh(
      new T.PlaneGeometry(k.w - 0.25, 0.65),
      new T.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
      }),
    );
    k.label.rotation.x = -Math.PI / 2;
    k.label.position.y = 0.463;
    k.cap.add(k.label);
  }
}
const views = [
  [0.34, 0.91],
  [0, Math.PI / 2],
  [0.17, 0.235],
];
let yaw = views[0][0],
  pitch = views[0][1],
  motion;
function draw() {
  const width = surface.width,
    height = surface.height;
  if (renderer) {
    board.rotation.y = yaw;
    camera.position.set(0, 32 * Math.sin(pitch), 32 * Math.cos(pitch));
    camera.lookAt(0, 0.54, 0);
    const aspect = width / height;
    const w = 16.7 * Math.abs(Math.cos(yaw)) + 5.7 * Math.abs(Math.sin(yaw));
    const h =
      (5.7 * Math.abs(Math.cos(yaw)) + 16.7 * Math.abs(Math.sin(yaw))) *
        Math.sin(pitch) +
      1.1 * Math.cos(pitch);
    const span =
      Math.max(
        w * 1.13,
        h * aspect * (width / height < 1.4 ? 1.76 : 1.55),
        12,
      ) / 2;
    Object.assign(camera, {
      left: -span,
      right: span,
      top: (span / aspect) * 0.89,
      bottom: (-span / aspect) * 1.11,
    });
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  } else {
    const c = surface.getContext("2d"),
      unit = Math.min(width / 18.6, height / 8);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, width, height);
    c.setTransform(unit, 0, 0, unit, width / 2, height * 0.46);
    const box = (x, y, w, h, r, fill) => {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    };
    box(-8.34, -2.84, 16.68, 5.68, 0.3, color(0));
    for (const k of keys) {
      box(
        k.x - k.w / 2 + 0.04,
        k.z - 0.46,
        k.w - 0.08,
        0.92,
        0.11,
        k.down ? "#ffa839" : color(k.type),
      );
      c.fillStyle = shade(k.type);
      c.textAlign = "center";
      c.font = "bold " + (k.name.length > 1 ? 0.17 : 0.25) + "px Arial";
      c.fillText(k.name, k.x, k.z + 0.07);
    }
  }
}
if (!renderer) {
  $("angles").hidden = true;
  $("angles").style.display = "none";
  $("hint").textContent = "Modo 2D · Clique nas teclas para testar";
}
function resize() {
  const w = model.clientWidth,
    h = model.clientHeight,
    dpr = Math.min(devicePixelRatio, 2);
  if (renderer) {
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
  } else {
    surface.width = w * dpr;
    surface.height = h * dpr;
  }
  draw();
}
function angleSelected(idx) {
  document
    .querySelectorAll("[data-view]")
    .forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
}
function view(idx) {
  cancelAnimationFrame(motion);
  angleSelected(idx);
  const [a, b] = views[idx],
    start = performance.now(),
    x = (yaw - a) % (2 * Math.PI),
    dx = x > Math.PI ? x - 2 * Math.PI : x < -Math.PI ? x + 2 * Math.PI : x,
    y = pitch;
  function frame(now) {
    const t = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1
      : Math.min(1, (now - start) / 360);
    yaw = a + dx * (1 - t) ** 3;
    pitch = b + (y - b) * (1 - t) ** 3;
    draw();
    if (t < 1) motion = requestAnimationFrame(frame);
  }
  frame(start);
}
document
  .querySelectorAll("[data-view]")
  .forEach((b, i) => (b.onclick = () => view(i)));
function tap(k) {
  if (!k) return;
  sound();
  k.down = true;
  if (renderer) {
    k.cap.position.y = 0.51;
    k.cap.material = keyDownMat;
  }
  draw();
  clearTimeout(k.timer);
  k.timer = setTimeout(() => {
    k.down = false;
    if (renderer) {
      k.cap.position.y = 0.625;
      k.cap.material = materials[k.type];
    }
    draw();
  }, 160);
}
let drag;
surface.onpointerdown = (e) => {
  cancelAnimationFrame(motion);
  surface.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, yaw, pitch };
  model.focus({ preventScroll: true });
};
surface.onpointermove = (e) => {
  if (!drag || !renderer) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) < 4 && !drag.moved) return;
  drag.moved = true;
  yaw = drag.yaw + dx * 0.009;
  pitch = Math.max(0.11, Math.min(Math.PI / 2, drag.pitch - dy * 0.007));
  angleSelected(-1);
  draw();
};
surface.onpointercancel = () => (drag = null);
surface.onpointerup = (e) => {
  const click = drag && !drag.moved;
  drag = null;
  if (!click) return;
  const b = surface.getBoundingClientRect(),
    x = e.clientX - b.left,
    y = e.clientY - b.top;
  if (renderer) {
    const ray = new T.Raycaster();
    ray.setFromCamera(
      { x: (x / b.width) * 2 - 1, y: 1 - (y / b.height) * 2 },
      camera,
    );
    tap(
      ray.intersectObjects(
        keys.map((k) => k.cap),
        false,
      )[0]?.object.userData.key,
    );
  } else {
    const u = Math.min(b.width / 18.6, b.height / 8);
    tap(
      keys.find(
        (k) =>
          Math.abs((x - b.width / 2) / u - k.x) < k.w / 2 &&
          Math.abs((y - b.height * 0.46) / u - k.z) < 0.48,
      ),
    );
  }
};
document.addEventListener("keydown", (e) => {
  if (
    e.repeat ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    (e.target.closest("button,a") && ["Enter", " "].includes(e.key))
  )
    return;
  if (e.target === model && renderer && e.key.startsWith("Arrow")) {
    e.preventDefault();
    cancelAnimationFrame(motion);
    yaw += (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0) * 0.16;
    pitch = Math.max(
      0.11,
      Math.min(
        Math.PI / 2,
        pitch +
          (e.key === "ArrowUp" ? 0.12 : e.key === "ArrowDown" ? -0.12 : 0),
      ),
    );
    angleSelected(-1);
    draw();
    return;
  }
  const key =
    {
      " ": "Space",
      Backspace: "Back",
      Escape: "Esc",
      CapsLock: "Caps",
      Delete: "Del",
      Control: "Ctrl",
      ArrowUp: "↑",
      ArrowLeft: "←",
      ArrowDown: "↓",
      ArrowRight: "→",
    }[e.key] || e.key;
  tap(keys.find((k) => k.name.toLowerCase() === key.toLowerCase()));
});
for (const [i, name] of [
  "Gabinete e modificadoras",
  "Teclas",
  "Destaques",
].entries()) {
  const section = document.createElement("div");
  section.className = "block";
  section.innerHTML =
    '<div class="caption"><h2>' +
    name +
    '</h2><span></span></div><div class="samples"></div>';
  colors.forEach(([title, c], j) => {
    const b = document.createElement("button");
    b.title = title;
    b.setAttribute("aria-label", name + " em " + title);
    b.style.setProperty("--tone", c);
    b.style.setProperty("--tick", [1, 2, 4].includes(j) ? "#17191e" : "white");
    b.onclick = () => {
      state[i] = j;
      update();
    };
    section.lastChild.append(b);
  });
  $("colors").append(section);
}
function update() {
  document.querySelectorAll(".samples").forEach((row, i) => {
    row.previousElementSibling.lastChild.textContent = colors[state[i]][0];
    [...row.children].forEach((b, j) =>
      b.setAttribute("aria-pressed", String(state[i] === j)),
    );
    materials[i].color.set(color(i));
  });
  [...$("switches").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", String(state[3] === i)),
  );
  $("how").textContent = [
    "Curso suave e som discreto.",
    "Resposta firme com um toque mais marcado.",
    "Clique agudo a cada acionamento.",
  ][state[3]];
  housing.color.set(color(0));
  if (renderer) drawLabels();
  draw();
}
[...$("switches").children].forEach(
  (b, i) =>
    (b.onclick = () => {
      state[3] = i;
      update();
      tap(keys.find((k) => k.name === "Space"));
    }),
);
$("reset").onclick = () => {
  state = [...defaults];
  update();
  view(0);
  report("Configuração inicial restaurada");
};
$("share").onclick = async () => {
  const link = location.href.split("#")[0] + "#" + state.join("-");
  try {
    await navigator.clipboard.writeText(link);
    report("Link da configuração copiado");
  } catch {
    prompt("Copie o link da configuração", link);
  }
};
$("download").onclick = () => {
  const w = surface.width,
    h = surface.height;
  try {
    if (renderer) {
      renderer.setPixelRatio(1);
      renderer.setSize(2400, 1450, false);
    } else {
      surface.width = 2400;
      surface.height = 1450;
    }
    draw();
    const image = document.createElement("canvas");
    image.width = 2400;
    image.height = 1450;
    const c = image.getContext("2d");
    c.fillStyle = "#e5e7eb";
    c.fillRect(0, 0, 2400, 1450);
    c.drawImage(surface, 0, 0);
    const a = document.createElement("a");
    a.href = image.toDataURL();
    a.download = "dobra-65.png";
    a.click();
  } catch {
    report("Não foi possível gerar a imagem. Tente novamente.");
  } finally {
    surface.width = w;
    surface.height = h;
    resize();
  }
};
resize();
update();
new ResizeObserver(resize).observe(model);
