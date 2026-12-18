/* =========================================
   Y8X Cheats - Données statiques (jeux, news, FAQ)
   Les cheats eux-mêmes proviennent de cheat-status.json / API.
   ========================================= */

const Y8X_DATA = {
    games: [
        { key: 'cs2', name: 'Counter-Strike 2', icon: '&#127969;', color: '#3a86ff' },
        { key: 'gta5', name: 'GTA 5 Online', icon: '&#128663;', color: '#ff006e' },
        { key: 'fivem', name: 'FiveM', icon: '&#128187;', color: '#8338ec' },
        { key: 'combat-master', name: 'Combat Master', icon: '&#128161;', color: '#06d6a0' },
        { key: 'roblox', name: 'Roblox', icon: '&#128513;', color: '#ffbe0b' },
        { key: 'world-war-legion', name: 'World War Legion', icon: '&#128640;', color: '#ef476f' },
        { key: 'bloodstrike', name: 'Bloodstrike', icon: '&#127971;', color: '#fb5607' }
    ],

    news: [
        {
            id: 1,
            title: 'Y8X CS2 External — mise à jour v1.4.2',
            excerpt: 'Nouvel ESP optimisé, aimbot lissé et contournement Trust Mode renforcé.',
            date: '18 déc. 2026',
            type: 'update',
            cheat: 'cs2-external'
        },
        {
            id: 2,
            title: 'Amnesia Cheat GTA 5 — passage indétecté',
            excerpt: 'Le menu Amnesia est passé en statut indétecté après la dernière vague de bans.',
            date: '15 déc. 2026',
            type: 'status',
            cheat: 'amnesia'
        },
        {
            id: 3,
            title: 'Combat Master UnlockALL disponible',
            excerpt: 'Débloquez toutes les armes et skins instantanément sur Combat Master.',
            date: '10 déc. 2026',
            type: 'release',
            cheat: 'combat-master-unlock'
        },
        {
            id: 4,
            title: 'Maintenance prévue — serveur de licences',
            excerpt: 'Brève interruption des licences ce week-end pour mise à jour du backend.',
            date: '08 déc. 2026',
            type: 'maintenance',
            cheat: null
        }
    ],

    features: [
        { icon: '&#128161;', title: 'Statut temps réel', text: 'Sachez avant d\'installer si un cheat est indétecté, dépassé ou détecté.' },
        { icon: '&#128187;', title: 'Multi-jeux', text: 'CS2, GTA 5, FiveM, Combat Master, Roblox, World War Legion, Bloodstrike.' },
        { icon: '&#128274;', title: 'Support Discord', text: 'Aide à l\'installation et dépannage directement sur le serveur.' },
        { icon: '&#128175;', title: 'Mises à jour fréquentes', text: 'Les cheats sont mis à jour dès qu\'une détection est signalée.' }
    ],

    faq: [
        { q: 'Comment installer un cheat ?', a: 'Cliquez sur "Installer" sur la fiche du cheat, suivez les instructions dans la modale et rejoignez le Discord si vous bloquez.' },
        { q: 'Qu\'est-ce qu\'un cheat externe ?', a: 'Un cheat externe lit la mémoire du jeu depuis un processus séparé, sans injecter de DLL. Plus sûr, parfois moins complet.' },
        { q: 'Que signifie le statut "dépassé" ?', a: 'Le cheat fonctionne mais n\'a pas été mis à jour depuis la dernière version du jeu. Utilisez-le avec prudence.' },
        { q: 'Puis-je être banni ?', a: 'Tout cheat comporte un risque. Consultez toujours le statut avant utilisation et ne trichez pas sur un compte principal.' }
    ],

    stepsGeneric: [
        'Désactivez votre antivirus temporairement (faux positifs fréquents sur les cheats).',
        'Téléchargez le cheat depuis le lien officiel ci-dessous.',
        'Extrayez l\'archive dans un dossier dédié.',
        'Lancez le jeu, puis exécutez le cheat en tant qu\'administrateur.',
        'Ouvrez le menu avec la touche dédiée (souvent INSERT ou F5).'
    ]
};
