const links = {
    discord: 'https://discord.gg/xFta6NvXRc',
    telegram: 'https://t.me/bshype',
    youtube: 'https://www.youtube.com/@BSHype',
    instagram: 'https://www.instagram.com/bombsquad.hype/',
    support: 'https://discord.com/channels/827635448310136842/1316089552523231284/1364667496296087564'
};

const titles = {
    rules: 'Rules Hype',
    support: 'Support Hype',
    vip: 'How to get VIP',
    commands: 'Commands',
    library: 'Plugin Library',
    academy: 'Modding Academy',
    showcase: 'Developer Showcase',
    panel: 'Staff panel'
};

const commands = {
    Everyone: 'stats info help rules ip hi check char report list',
    VIP: 'icon tag tagtext tagcolor taganim tagremove gold nigga wigga run end remove msg animcodes color ball fly hug speed dance fart tpearl melt invisible',
    Admin: 'kick ban unban restart verify test getinfo pause tint warn swbots mute unmute sm gm vip ad map'
};

const $ = id => document.getElementById(id);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const link = (name, url) =>
    `<a class="btn btn-nav" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`;

const btn = (name, id) =>
    `<button class="btn btn-nav" onclick="page('${id}')">${name}</button>`;

const panel = (title, body) =>
    `<article class="panel"><h3>${title}</h3>${body}</article>`;

$('nav').innerHTML = Object.entries(titles)
    .filter(([k]) => k !== 'panel')
    .map(([k, v]) => btn(v, k)).join('');

$('social').innerHTML = [
    'discord', 'telegram', 'youtube', 'instagram'
].map(k => link(k.toUpperCase(), links[k])).join('');

const rules = `
<h3>Contracts</h3>

<p>
The duration is to be discussed between Player and Captain.
After having accepted the contract, the player can't ask
for decreasing the duration or getting his contract removed
(so think carefully before accepting).
</p>

<h3>Academies</h3>

<p>
Academies are not recognized by Hype.
Clubs can have academies for their internal purposes.
We won't give custom tags for academies.
</p>

<h3>Making a Club</h3>

<p>
Players can create new clubs if they satisfy
the following requirements:
</p>

<ul>
<li>Have found at least 10 players who are not under any contracts, who play in Hype Soccer Servers and who are in Hype's Discord Server.</li>

<li>Have passed the exam about Hype Rules and some related questions (in a Google form).</li>

<li>Hype Deep Staff have allowed them to create a club (checking behavior, age verification 15+, maturity level).</li>

<li>One month has passed after a ProAdmin/Owner has confirmed the club has satisfied all requirements.</li>
</ul>

<h3>Club must have</h3>

<ul>
<li>A good name (can't be a real-life football club name; can't be edited after confirmation).</li>

<li>An RGB color for the in-game tag, not the same as or too similar to another existing club.</li>

<li>A logo (can change only twice during the existence of the club).</li>

<li>Two captains (one owner who is captain too, and a second captain).</li>

<li>A Discord server.</li>

<li>After becoming official, the team must give a date to take the team photo to an admin (within two weeks).</li>
</ul>

<h3>Clubs Removal Policy</h3>

<ul>
<li>If the club hasn't played at least one match in one month, it will be officially removed from Hype.</li>

<li>Matches must be friendlies (verified through #🥊・matches) or tournament club games.</li>

<li>If both captains vote to remove the club, it will be officially removed only after approval of Hype Deep Staff.</li>

<li>A club could be deleted if 90% of staff members voting agree to delete it, for valid reasons.</li>
</ul>

<h3>Clubs Operations</h3>

<ul>
<li>A captain cannot kick out a player before the end of his contract.</li>

<li>If a player is making serious trouble, the captain can contact an admin, who must contact Hype Deep Staff about the situation.</li>

<li>Captain and player can agree whether to extend a contract or not.</li>

<li>A player must check and know the club carefully before joining, because he won't be able to leave before the contract expires.</li>

<li>When a player's contract expires, the server automatically removes his membership.</li>
</ul>
`;

function page(id) {
    $('home').hidden = id !== 'home';
    $('sub').hidden = id === 'home';

    window.scrollTo(0, 0);

    if (id === 'home') return;

    let body = '';

    if (id === 'rules') {
        body = panel('Community rules', rules);
    }

    if (id === 'support') {
        body = panel(
            'Need help?',
            `<p>Contact Hype staff through the support channel.</p>
            ${link('Open ticket', links.support)}`
        );
    }

    if (id === 'vip') {
        body =
            panel('1. Buy / Donate', `
                <p>PayPal</p>
                <p>$5 = 1 year · $1 = 1 month</p>
            `) +

            panel('2. Create high-quality content', `
                <p>Make a YouTube video featuring Hype servers.
                Within one month of upload:</p>

                <ul>
                    <li>Good quality, music, design and an impressive topic.</li>
                    <li>100 views minimum.</li>
                    <li>20 likes minimum.</li>
                    <li>10 comments minimum.</li>
                    <li>20 subscribers minimum.</li>
                </ul>

                <p>Contact staff on Discord or Telegram for review.</p>
            `) +

            panel('3. Boost Discord', `
                <p>1 boost = 1 month.</p>
            `) +

            panel('4. Leaderboard (RANK)', `
                <p>Reach the top three in a Hype server leaderboard.</p>

                <p>Receive RANK if you do not already have a higher role.</p>

                <p>RANK has fewer features than VIP and a purple medal icon.</p>

                <p>Server stats reset on the first of each month.</p>

                <p>Final leaderboard link not configured.</p>
            `);
    }

    if (id === 'commands') {
        body = Object.entries(commands).map(([k, v]) =>
            panel(
                k,
                v.split(' ').map(x => `<code>/${x}</code>`).join(' · ')
            )
        ).join('');
    }

    if (['library', 'academy', 'showcase'].includes(id)) {
        body = panel(
            titles[id],
            '<p>Community content will be added here.</p>'
        );
    }

    if (id === 'panel') {
        body = panel('Staff access', `
            <form id="staffLogin">
                <input id="staffPass" type="password"
                placeholder="Panel password" required
                autocomplete="current-password">

                <button class="btn btn-primary">
                    Unlock panel
                </button>
            </form>

            <p id="status"></p>

            <div id="editor" hidden>
                <label>
                    Server IP
                    <input id="ip" required>
                </label>

                <label>
                    Port
                    <input id="port" type="number"
                    min="1" max="65535">
                </label>

                <button class="btn btn-primary"
                onclick="save()">Save</button>

                <button class="btn btn-nav"
                onclick="logout()">Lock panel</button>
            </div>
        `);
    }

    $('sub').innerHTML =
        btn('← Home', 'home') +
        `<h2>${titles[id] || ''}</h2>` + body;

    if (id === 'panel') {
        $('staffLogin').onsubmit = async e => {
            e.preventDefault();

            try {
                await api('/api/panel/login', {
                    password: $('staffPass').value
                });

                $('staffPass').value = '';
                await openEditor();

            } catch (err) {
                $('status').textContent = err.message;
            }
        };

        openEditor().catch(() => {});
    }
}

async function api(url, data) {
    const r = await fetch(
        url,
        data === undefined ? {} : {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        }
    );

    if (!r.ok) {
        throw Error('Request failed or access denied.');
    }

    return r.json();
}

async function openEditor() {
    const d = await api('/api/panel');

    $('staffLogin').hidden = true;
    $('editor').hidden = false;

    $('ip').value = d.ip || '';
    $('port').value = d.port || '';

    $('status').textContent = 'Panel unlocked.';
}

async function save() {
    try {
        await api('/api/panel', {
            ip: $('ip').value.trim(),
            port: Number($('port').value)
        });

        $('status').textContent = 'Saved.';
        renderServer();

    } catch (e) {
        $('status').textContent = e.message;
    }
}

async function logout() {
    await api('/api/panel/logout', {});
    page('panel');
}

async function renderServer() {
    try {
        const d = await api('/api/server');

        $('servers').innerHTML = d.ip ? `
            <article class="server">
                <h3>Hype Server</h3>
                <p>${esc(d.ip)} : ${esc(d.port)}</p>
            </article>
        ` : '<p class="muted">No server configured.</p>';

    } catch {
        $('servers').textContent = 'Server data unavailable.';
    }
}

api('/api/me').then(d => {
    $('identity').textContent =
        d.name ? 'Signed in: ' + d.name : '';
}).catch(() => {});

renderServer();
