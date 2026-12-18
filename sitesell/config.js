/* =========================================
   Y8X Cheats — Configuration
   ========================================= */

const Y8X_CONFIG = {
    site: {
        name: 'Y8X Cheats',
        tagline: 'Cheats & comptes — statut en direct',
        version: '2.1.0',
        year: 2026
    },
    discord: {
        invite: 'RSXAqgnJ7E',
        url: 'https://discord.gg/RSXAqgnJ7E',
        widgetUrl: 'https://discord.com/api/invites/RSXAqgnJ7E?with_counts=true',
        defaultMembers: 1300
    },
    api: {
        base: '/api',
        cheatStatus: '/api/cheat-statuses',
        cheatsJson: '/cheat-status.json',
        auth: '/api/auth',
        maintenance: '/api/maintenance-status'
    },
    ui: {
        refreshIntervalMs: 30000,
        toastDurationMs: 3000
    },
    storage: {
        themeKey: 'y8x_theme',
        langKey: 'y8x_lang'
    }
};
