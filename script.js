// HYPE WEB Configuration
// ضع روابطك هنا: رابط ديسكورد وتليجرام + IP و Port كل سيرفر

const config = {
    discord: "",   // مثال: "https://discord.gg/xxxxxx"
    telegram: "",  // مثال: "https://t.me/xxxxxx"

    servers: [
        { name: "Hype Soccer 1", ip: "51.195.46.24", port: "1313" },
        { name: "Hype private",  ip: "51.195.46.24", port: "6677" },
        { name: "Hype teams",    ip: "51.195.46.24", port: "2019" }
    ]
};

// Website Pages

const pages = {
    library:  ["Rules",    "will be add."],
    academy:  ["Clubs",   "will be add."],
    showcase: ["Developer Showcase","Discover community projects."]
};

// Toast

let toastTimer;
function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2600);
}

// Navigation

function page(id) {
    document.getElementById("home").hidden = id !== "home";
    document.getElementById("sub").hidden = id === "home";

    if (pages[id]) {
        document.getElementById("subtitle").textContent = pages[id][0];
        document.getElementById("content").textContent = pages[id][1];
    }
    window.scrollTo(0, 0);
}

// Social Login - Demo

function social(provider) {
    toast(provider + " login requires a configured authentication backend.");
}

// Login Form - Demo

document.getElementById("login").onsubmit = e => {
    e.preventDefault();
    document.getElementById("gate").hidden = true;
    e.target.reset();
};

// Community Links (only https links are opened)

function join(type) {
    const url = config[type];
    if (url && /^https:\/\//i.test(url)) {
        window.open(url, "_blank", "noopener,noreferrer");
    } else {
        toast("Community link not configured yet.");
    }
}

// Staff Panel

function staff() {
    toast("Staff panel requires a secure backend and staff authentication.");
}

// Server Cards

function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
}

function row(label, value) {
    const r = el("div", "row");
    r.append(el("span", "", label), el("b", "", value || "Not set"));
    return r;
}

for (const s of config.servers) {
    const configured = Boolean(s.ip && s.port);
    const card = el("article", "server");

    const head = el("div", "server-head");
    head.append(
        el("h3", "", s.name),
        el("span", "badge " + (configured ? "on" : "off"), configured ? "Ready" : "Not set")
    );

    const info = el("div", "info");
    info.append(row("IP", s.ip), row("Port", s.port));

    const copy = el("button", "btn btn-copy", "Copy IP:Port");
    copy.disabled = !configured;
    copy.onclick = async () => {
        try {
            await navigator.clipboard.writeText(s.ip + ":" + s.port);
            toast("Copied " + s.ip + ":" + s.port);
        } catch {
            toast("Copy failed — copy it manually.");
        }
    };

    card.append(head, info, copy);
    document.getElementById("servers").append(card);
}
