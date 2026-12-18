/* =========================================
   Y8X Cheats — Application JS
   Compteur Discord, cheats, filtres, modales,
   thème, toasts.
   ========================================= */

const state = {
    cheats: {},
    filter: 'all',
    theme: 'default',
    members: Y8X_CONFIG.discord.defaultMembers,
    online: 0,
    lastFetch: 0
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

/* ── Langue ── */
const langState = { current: 'fr' };

function initLang() {
    const saved = localStorage.getItem(Y8X_CONFIG.storage.langKey);
    if (saved && Y8X_LANG[saved]) langState.current = saved;
    document.documentElement.setAttribute('lang', langState.current);
    applyLang();
    if (!saved) showLangModal();
}

function setLang(lang) {
    if (!Y8X_LANG[lang]) return;
    langState.current = lang;
    localStorage.setItem(Y8X_CONFIG.storage.langKey, lang);
    document.documentElement.setAttribute('lang', lang);
    applyLang();
    const modal = $('#lang-modal');
    if (modal) modal.classList.remove('open');
    const menu = $('#nav-lang-menu');
    if (menu) menu.classList.add('hidden');
}

function applyLang() {
    const dict = Y8X_LANG[langState.current];
    if (!dict) return;
    const members = state.members.toLocaleString('fr-FR');
    const year = new Date().getFullYear();
    const repl = (t) => String(t).replace('{members}', members).replace('{year}', year);

    $$('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (!dict[key]) return;
        el.textContent = repl(dict[key]);
    });

    // Navbar language pill
    const pill = $('#nav-lang-current');
    if (pill) pill.textContent = langState.current.toUpperCase();

    if (dict.pageTitle) document.title = repl(dict.pageTitle);
}

function showLangModal() {
    const modal = $('#lang-modal');
    if (modal) modal.classList.add('open');
}

/* ── Thème ── */
function initTheme() {
    const saved = localStorage.getItem(Y8X_CONFIG.storage.themeKey);
    if (saved) state.theme = saved;
    document.documentElement.setAttribute('data-theme', state.theme);
}

function toggleTheme() {
    state.theme = state.theme === 'default' ? 'darkred' : 'default';
    localStorage.setItem(Y8X_CONFIG.storage.themeKey, state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
}

/* ── Compteur Discord ── */
async function fetchDiscordCount() {
    const memberEl = $('#member-count');
    const onlineEl = $('#online-count');

    try {
        const res = await fetch(Y8X_CONFIG.discord.widgetUrl, { cache: 'no-store' });
        if (!res.ok) throw new Error('discord');
        const data = await res.json();
        const guild = data.guild || {};
        state.members = guild.approximate_member_count || Y8X_CONFIG.discord.defaultMembers;
        state.online = guild.approximate_presence_count || 0;
    } catch (e) {
        state.members = Y8X_CONFIG.discord.defaultMembers;
        state.online = 0;
    }

    const fmt = n => n.toLocaleString('fr-FR');
    if (memberEl) memberEl.textContent = fmt(state.members);
    if (onlineEl) onlineEl.textContent = state.online ? fmt(state.online) : '--';
    const navM = $('#nav-member-count');
    const navO = $('#nav-online-count');
    if (navM) navM.textContent = fmt(state.members);
    if (navO) navO.textContent = state.online ? fmt(state.online) : '--';
    const h = $('#hero-members');
    if (h) h.textContent = fmt(state.members);
    const s = $('#stat-members');
    if (s) s.textContent = (state.members + '+').toLocaleString('fr-FR');
}

/* ── Cheats ── */
async function fetchCheats() {
    let data = {};
    try {
        const res = await fetch(Y8X_CONFIG.api.cheatStatus, { cache: 'no-store' });
        if (res.ok) data = await res.json();
    } catch (e) {}
    if (Object.keys(data).length === 0) {
        try {
            const res = await fetch(Y8X_CONFIG.api.cheatsJson, { cache: 'no-store' });
            if (res.ok) data = await res.json();
        } catch (e) {
            console.error('cheats load error:', e);
        }
    }
    state.cheats = data;
    state.lastFetch = Date.now();
    return data;
}

function statusClass(s) {
    const v = String(s || '').toLowerCase();
    if (v === 'undetected') return 'undetected';
    if (v === 'outdated') return 'outdated';
    if (v === 'detected') return 'detected';
    return 'outdated';
}

function statusLabel(s) {
    const v = String(s || '').toLowerCase();
    const m = { undetected: 'Indétecté', outdated: 'Dépassé', detected: 'Détecté' };
    return m[v] || 'Inconnu';
}

function escapeHtml(t) {
    if (!t) return '';
    const d = document.createElement('div');
    d.textContent = String(t);
    return d.innerHTML;
}

function renderCheats(filter = state.filter) {
    const grid = $('#cheats-grid');
    const loading = $('#cheats-loading');
    const empty = $('#cheats-empty');
    if (!grid) return;

    state.filter = filter;
    if (loading) loading.classList.add('hidden');

    let items = Object.entries(state.cheats || {});
    if (filter !== 'all') {
        items = items.filter(([, c]) => String(c.status || '').toLowerCase() === filter);
    }

    grid.innerHTML = '';
    if (items.length === 0) {
        if (empty) empty.classList.remove('hidden');
        return;
    }
    if (empty) empty.classList.add('hidden');

    items.forEach(([id, c]) => {
        const cls = statusClass(c.status);
        const feats = (c.features || []).map(f => `<li>${escapeHtml(f)}</li>`).join('');
        const hasLink = c.link && c.link !== '#';

        const card = document.createElement('article');
        card.className = 'cheat-card';
        card.dataset.id = id;
        card.innerHTML = `
            <div class="cheat-image-wrap">
                <img src="${escapeHtml(c.image || '')}" alt="${escapeHtml(c.title || '')}" class="cheat-image" loading="lazy">
                <span class="cheat-tag ${cls}">${statusLabel(c.status)}</span>
            </div>
            <div class="cheat-body">
                <div class="cheat-header">
                    <div class="cheat-title">${escapeHtml(c.title || 'Cheat')}</div>
                    <div class="cheat-game">${escapeHtml(c.game || '')}</div>
                </div>
                <div class="cheat-type">${escapeHtml(c.type || '')}</div>
                <ul class="cheat-features">${feats}</ul>
                <div class="cheat-footer">
                    ${hasLink
                        ? `<a href="${escapeHtml(c.link)}" target="_blank" class="btn btn-primary">Installer</a>`
                        : `<button class="btn btn-outline modal-trigger" data-modal="${id}">Voir</button>`}
                    ${c.hasModal ? `<button class="btn btn-outline modal-trigger" data-modal="${id}">Détails</button>` : ''}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    $$('.modal-trigger').forEach(btn => {
        const clone = btn.cloneNode(true);
        btn.replaceWith(clone);
    });
    $$('.modal-trigger').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.getAttribute('data-modal')));
    });
}

function setupFilters() {
    $$('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            $$('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCheats(btn.getAttribute('data-filter'));
        });
    });
}

/* ── Modales ── */
function createModal(id, c) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.id = 'modal-' + id;

    let body = '';
    if (c.code) {
        body = `
            <div class="code-block">${escapeHtml(c.code)}</div>
            <div class="code-actions">
                <button class="btn-copy" data-code="${escapeHtml(c.code)}">Copier</button>
                <button class="btn-link" onclick="window.open('${escapeHtml(Y8X_CONFIG.discord.url)}','_blank')">Support</button>
            </div>
        `;
    } else {
        body = `<p>Cheat <strong>${escapeHtml(c.title)}</strong> pour <strong>${escapeHtml(c.game)}</strong>.<br>Statut : <span class="${statusClass(c.status)}">${statusLabel(c.status)}</span>.</p>`;
        if (c.link && c.link !== '#') {
            body += `<p>Lien : <a href="${escapeHtml(c.link)}" target="_blank" class="btn-link">${escapeHtml(c.link)}</a></p>`;
        } else {
            body += `<p>Pas de lien direct. Demandez l'accès sur le Discord.</p>`;
        }
    }

    overlay.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>${escapeHtml(c.title || 'Détails')}</h3>
                <button class="modal-close" data-close="modal-${id}">&times;</button>
            </div>
            <div class="modal-body">
                <div class="meta-row">
                    <div class="meta-item"><div class="label">Jeu</div><div class="value">${escapeHtml(c.game || '-')}</div></div>
                    <div class="meta-item"><div class="label">Type</div><div class="value">${escapeHtml(c.type || '-')}</div></div>
                    <div class="meta-item"><div class="label">Statut</div><div class="value ${statusClass(c.status)}">${statusLabel(c.status)}</div></div>
                </div>
                ${body}
                ${c.link && c.link !== '#'
                    ? `<div class="actions-row"><a href="${escapeHtml(c.link)}" target="_blank" class="btn btn-primary">Installer le cheat</a></div>`
                    : ''}
            </div>
        </div>
    `;

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.getAttribute('data-close')) closeModal(overlay.id);
    });

    const copyBtn = overlay.querySelector('.btn-copy');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(copyBtn.getAttribute('data-code')).then(() => {
                const old = copyBtn.textContent;
                copyBtn.textContent = 'Copié !';
                setTimeout(() => copyBtn.textContent = old, 1200);
                showToast('Script copié', 'success');
            });
        });
    }

    return overlay;
}

function openModal(id) {
    const ov = $('#modal-' + id);
    if (ov) ov.classList.add('open');
}

function closeModal(id) {
    const ov = $('#' + id);
    if (ov) ov.classList.remove('open');
}

function loadModals() {
    Object.entries(state.cheats || {}).forEach(([id, c]) => {
        if (c.hasModal) {
            document.body.appendChild(createModal(id, c));
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') $$('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    });
}

/* ── Toasts ── */
function showToast(msg, type = 'info') {
    let container = $('#toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = msg;
    container.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
        t.classList.remove('show');
        setTimeout(() => t.remove(), 300);
    }, Y8X_CONFIG.ui.toastDurationMs);
}

/* ── Navigation active ── */
function setActiveNav() {
    const path = location.pathname.split('/').pop() || 'index.html';
    $$('.nav-menu a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === path) a.classList.add('active');
        else a.classList.remove('active');
    });
}

/* ── Initialisation ── */
document.addEventListener('DOMContentLoaded', async () => {
    initTheme();
    initLang();
    setActiveNav();
    await fetchDiscordCount();
    applyLang();
    setInterval(fetchDiscordCount, Y8X_CONFIG.ui.refreshIntervalMs);

    const themeBtn = $('#theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const mobile = $('.mobile-toggle');
    const menu = $('.nav-menu');
    if (mobile && menu) {
        mobile.addEventListener('click', () => menu.classList.toggle('open'));
    }

    const cheatsEl = $('#cheats-grid');
    if (cheatsEl) {
        await fetchCheats();
        renderCheats('all');
        setupFilters();
        loadModals();
    }
});

window.openModal = openModal;
window.closeModal = closeModal;
window.showToast = showToast;
