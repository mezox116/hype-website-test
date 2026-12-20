// HYPE WEB Configuration

const config = {
    discord: "",
    telegram: "",

    servers: [
        {
            name: "Hype Soccer 1",
            ip: "",
            port: ""
        },
        {
            name: "Hype private",
            ip: "",
            port: ""
        },
        {
            name: "Hype teams",
            ip: "",
            port: ""
        }
    ]
};

// Website Pages

const pages = {
    library: [
        "Plugin Library",
        "Browse HYPE plugins."
    ],

    academy: [
        "Modding Academy",
        "Learn BombSquad modding."
    ],

    showcase: [
        "Developer Showcase",
        "Discover community projects."
    ]
};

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
    alert(provider + " login requires a configured authentication backend.");
}

// Login Form - Demo

document.getElementById("login").onsubmit = e => {
    e.preventDefault();
    document.getElementById("gate").hidden = true;
    e.target.reset();
};

// Community Links

function join(type) {
    if (config[type]) {
        window.open(config[type], "_blank", "noopener,noreferrer");
    } else {
        alert("Community link not configured yet.");
    }
}

// Staff Panel

function staff() {
    alert("Staff panel requires a secure backend and staff authentication.");
}

// Server Cards

for (const s of config.servers) {
    const card = document.createElement("article");
    card.className = "server";

    const h = document.createElement("h3");
    h.textContent = s.name;
    card.append(h);

    const p = document.createElement("p");
    p.textContent = "IP: " + (s.ip || "Not set");
    card.append(p);

    const q = document.createElement("p");
    q.textContent = "Port: " + (s.port || "Not set");
    card.append(q);

    document.getElementById("servers").append(card);
}
