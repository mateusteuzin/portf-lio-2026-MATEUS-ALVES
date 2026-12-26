import { formats, palettes, print as paint } from "./gravuras.js";
const $ = (id) => document.getElementById(id);
const defaults = {
  title: "Maré Alta",
  line: "Lia Maré + Os Corais",
  date: "18 JUL • 19H",
  place: "Praia de Almofala, Itarema",
  palette: 0,
  art: 0,
  format: 0,
  texture: true,
};
let state = { ...defaults },
  types = ["Maré", "Flora", "Órbita"];
const fields = ["title", "line", "date", "place", "format", "texture"];
try {
  const prev = JSON.parse(localStorage.getItem("lambe-v1"));
  if (prev) {
    for (const id of fields.slice(0, 4))
      if (typeof prev[id] === "string")
        state[id] = prev[id].slice(0, $(id).maxLength);
    for (const [key, list] of Object.entries({
      format: formats,
      palette: palettes,
      art: types,
    }))
      if (Number.isInteger(prev[key]) && list[prev[key]])
        state[key] = prev[key];
    if (typeof prev.texture === "boolean") state.texture = prev.texture;
  }
} catch {
  /* O editor também funciona sem armazenamento. */
}
const history = [],
  future = [];
let group = "",
  frame,
  timeout;
function inform(t) {
  $("status").textContent = t;
  clearTimeout(timeout);
  timeout = setTimeout(() => ($("status").textContent = ""), 2500);
}
function redraw() {
  const [w, h] = formats[state.format];
  $("poster").style.setProperty("--ratio", w / h);
  $("poster").setAttribute(
    "aria-label",
    "Cartaz " + state.title + " com a gravura " + types[state.art],
  );
  $("size").textContent = w + " × " + h + " px";
  paint($("poster"), state);
  const mini = $("peek").firstElementChild;
  mini.width = Math.round((180 * w) / h);
  mini.height = 180;
  mini.getContext("2d").drawImage($("poster"), 0, 0, mini.width, mini.height);
  [...$("templates").children].forEach((b, i) => {
    paint(b.firstChild, { ...state, art: i, format: 0 }, true);
    b.setAttribute("aria-pressed", String(i === state.art));
  });
  [...$("palettes").children].forEach((b, i) =>
    b.setAttribute("aria-pressed", String(i === state.palette)),
  );
  $("undo").disabled = !history.length;
  $("redo").disabled = !future.length;
  try {
    localStorage.setItem("lambe-v1", JSON.stringify(state));
  } catch {
    /* Armazenamento opcional. */
  }
}
function change(patch, id = "") {
  if (Object.keys(patch).every((k) => state[k] === patch[k])) return;
  if (!id || group !== id) {
    history.push(state);
    if (history.length > 60) history.shift();
  }
  group = id;
  future.length = 0;
  state = { ...state, ...patch };
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(redraw);
}
function sync() {
  for (const id of fields)
    if (id === "texture") $(id).checked = state[id];
    else $(id).value = state[id];
  redraw();
}
function step(from, to) {
  if (!from.length) return;
  group = "";
  to.push(state);
  state = from.pop();
  sync();
}
$("undo").onclick = () => step(history, future);
$("redo").onclick = () => step(future, history);
document.addEventListener("keydown", (e) => {
  if (
    (e.ctrlKey || e.metaKey) &&
    e.key.toLowerCase() === "z" &&
    !e.target.closest("input")
  ) {
    e.preventDefault();
    if (e.shiftKey) step(future, history);
    else step(history, future);
  }
});
for (const id of fields) {
  const el = $(id);
  el.oninput = () => {
    if (id === "texture") change({ texture: el.checked });
    else if (id === "format") change({ format: Number(el.value) });
    else change({ [id]: el.value }, id);
  };
  el.onblur = () => (group = "");
}
types.forEach((name, i) => {
  const b = document.createElement("button");
  b.append(document.createElement("canvas"), name);
  b.onclick = () => change({ art: i });
  $("templates").append(b);
});
palettes.forEach(([name, ...colors], i) => {
  const b = document.createElement("button");
  b.title = name;
  b.setAttribute("aria-label", name);
  for (const color of colors) {
    const swatch = document.createElement("i");
    swatch.style.background = color;
    b.append(swatch);
  }
  b.onclick = () => change({ palette: i });
  $("palettes").append(b);
});
$("shuffle").onclick = () =>
  change({
    art: (state.art + 1 + Math.floor(Math.random() * 2)) % 3,
    palette: (state.palette + 1 + Math.floor(Math.random() * 4)) % 5,
  });
$("peek").onclick = () => window.scrollTo(0, 0);
new IntersectionObserver(
  ([entry]) => {
    document
      .querySelector("header")
      .classList.toggle(
        "compact",
        !entry.isIntersecting && entry.boundingClientRect.bottom < 80,
      );
  },
  { rootMargin: "-70px 0px 0px 0px" },
).observe($("poster"));
const fonts = Promise.all(
  ["Anton", "Archivo"].map((font) => document.fonts.load("100px " + font)),
);
$("export").onclick = async () => {
  const b = $("export");
  b.disabled = true;
  try {
    await fonts;
    redraw();
    const file = await new Promise((resolve) =>
      $("poster").toBlob(resolve, "image/png"),
    );
    if (!file) throw Error();
    const a = document.createElement("a");
    a.download =
      (state.title
        .trim()
        .replace(/[^\p{L}\d]+/gu, "-")
        .toLowerCase() || "cartaz") + ".png";
    a.href = URL.createObjectURL(file);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  } catch {
    inform("Erro ao exportar. Recarregue e tente de novo.");
  } finally {
    b.disabled = false;
  }
};
sync();
fonts.then(redraw, () =>
  inform("Falha ao carregar as fontes. Recarregue a página."),
);
