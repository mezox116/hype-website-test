// HYPE WEB — Frontend

const $ = id => document.getElementById(id);

const defaults = {
  servers: [
    {
      name: "HYPE Soccer",
      address: ""
    }
  ],

  library: [
    {
      title: "Plugin starter",
      description: "Create a Python plugin for BombSquad. Share your work with the HYPE team."
    }
  ],

  academy: [
    {
      title: "Python basics",
      description: "Start with variables, functions and classes before making game mods."
    }
  ],

  showcase: [
    {
      title: "Developer projects",
      description: "Submit your project to the HYPE staff on Discord."
    }
  ],

  commands: [
    {
      title: "Reports",
      description: "/report player-id reason — use /list to find a player ID."
    }
  ]
};

const links = {
  discord: "https://discord.com/channels/827635448310136842",
  ticket: "https://discord.com/channels/827635448310136842/1316089552523231284",
  telegram: "",
  youtube: "",
  instagram: ""
};

function read(k, f) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    return f;
  }
}

function save(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

let data = read("hype-content", defaults);
let staffMode = false;
let pendingChat = false;

function toast(s) {
  $("toast").textContent = s;
  $("toast").hidden = false;

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    $("toast").hidden = true;
  }, 3500);
}

function page(name) {
  document.querySelectorAll(".page").forEach(e => {
    e.hidden = e.id !== "p-" + name;
  });

  window.scrollTo(0, 0);
}

function join(k) {
  if (links[k]) {
    window.open(links[k], "_blank", "noopener");
  } else {
    toast("No linked done");
  }
}

function social(provider) {
  toast(provider + " login requires a configured backend. Use guest mode for now.");
}

function guest() {
  $("gate").hidden = true;
  $("userChip").textContent = "Guest";
  $("userChip").hidden = false;
}

function el(tag, text, cls) {
  const e = document.createElement(tag);

  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;

  return e;
}

function render() {
  const root = $("servers");
  root.replaceChildren();

  for (const s of data.servers || []) {
    const c = el("article", undefined, "server");
    const h = el("div", undefined, "server-head");

    h.append(
      el("h3", s.name),
      el("span", "No linked done", "badge off")
    );

    c.append(h);

    for (const k of ["Players", "Map"]) {
      const r = el("div", undefined, "row");

      r.append(
        el("span", k),
        el("b", "—")
      );

      c.append(r);
    }

    const b = el("button", "Copy address", "btn btn-copy");
    b.disabled = !s.address;

    b.onclick = () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(s.address)
          .then(() => toast("Copied"))
          .catch(() => toast(s.address));
      } else {
        toast(s.address);
      }
    };

    c.append(b);
    root.append(c);
  }

  for (const key of ["library", "academy", "showcase"]) {
    const r = $(key + "List");
    r.replaceChildren();

    for (const item of data[key] || []) {
      const c = el("article", undefined, "rule-card");

      c.append(
        el("h3", item.title),
        el("p", item.description)
      );

      if (/^https?:\/\//i.test(item.url || "")) {
        const a = el("a", "Open resource");
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        c.append(a);
      }

      r.append(c);
    }
  }

  const r = $("cmdGroups");
  r.replaceChildren();

  for (const item of data.commands || []) {
    const c = el("article", undefined, "cmd-group");

    c.append(
      el("h3", item.title),
      el("p", item.description)
    );

    r.append(c);
  }
}

function staff() {
  $("panel").hidden = false;
  $("panelLogin").hidden = staffMode;
  $("panelEditor").hidden = !staffMode;

  if (staffMode) editRows();
}

function closePanel() {
  $("panel").hidden = true;
  pendingChat = false;
}

$("panelLogin").onsubmit = e => {
  e.preventDefault();

  if ($("panelPass").value !== "Hype2019") {
    toast("Incorrect password");
    return;
  }

  $("panelPass").value = "";
  staffMode = true;
  staff();

  if (pendingChat) {
    pendingChat = false;
    closePanel();
    openChat();
  }
};

function editRows() {
  const r = $("panelRows");
  r.replaceChildren();

  const t = el("textarea");
  t.id = "editorJson";
  t.rows = 16;
  t.value = JSON.stringify(data, null, 2);

  r.append(
    el("p", "Local demo editor: edit the JSON below."),
    t
  );
}

function panelSave() {
  try {
    const d = JSON.parse($("editorJson").value);

    for (const k of [
      "servers",
      "library",
      "academy",
      "showcase",
      "commands"
    ]) {
      if (!Array.isArray(d[k])) {
        throw Error("Invalid " + k);
      }
    }

    if (!save("hype-content", d)) {
      throw Error("Storage unavailable");
    }

    data = d;
    render();
    toast("Saved locally");

  } catch (e) {
    toast(e.message);
  }
}

function panelExport() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText($("editorJson").value)
      .then(() => toast("Copied"))
      .catch(() => toast("Copy manually"));
  }
}

function panelReset() {
  data = defaults;
  save("hype-content", data);
  render();
  editRows();
  toast("Reset locally");
}

function makeHash() {
  toast("Demo only");
}

function openChat() {
  if (!staffMode) {
    pendingChat = true;
    staff();
    return;
  }

  page("chat");
  loadChat();
}

function loadChat() {
  const r = $("messages");
  r.replaceChildren();

  for (const m of read("hype-chat", [])) {
    r.append(el("div", m, "message"));
  }
}

$("chatForm").onsubmit = e => {
  e.preventDefault();

  if (!staffMode) return;

  const t = $("chatText").value.trim();
  if (!t) return;

  const msgs = read("hype-chat", []);
  msgs.push(t);

  save("hype-chat", msgs.slice(-100));

  $("chatText").value = "";
  loadChat();
};

render();

// Snow animation

const canvas = $("snow");
const ctx = canvas.getContext("2d");

let flakes = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  flakes = Array.from({ length: 70 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: 1 + Math.random() * 2,
    v: .4 + Math.random() * 1.2
  }));
}

addEventListener("resize", resize);
resize();

function snow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(230,245,255,.75)";

  for (const f of flakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();

    f.y += f.v;
    f.x += .25;

    if (f.y > canvas.height) {
      f.y = 0;
      f.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(snow);
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  snow();
}
