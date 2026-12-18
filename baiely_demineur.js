        // Ranked System
        // Provisional balance values: validate dimensions, mine counts and timers through playtesting.
        const RANKS = [
            { name: "Bronze III", tier: 0, cols: 10, rows: 9, mines: 10, timeLimit: 100 },
            { name: "Bronze II", tier: 1, cols: 10, rows: 9, mines: 10, timeLimit: 90 },
            { name: "Bronze I", tier: 2, cols: 10, rows: 9, mines: 10, timeLimit: 80 },
            { name: "Argent III", tier: 3, cols: 12, rows: 10, mines: 15, timeLimit: 85 },
            { name: "Argent II", tier: 4, cols: 12, rows: 10, mines: 15, timeLimit: 75 },
            { name: "Argent I", tier: 5, cols: 12, rows: 10, mines: 15, timeLimit: 65 },
            { name: "Or III", tier: 6, cols: 14, rows: 11, mines: 20, timeLimit: 85 },
            { name: "Or II", tier: 7, cols: 14, rows: 11, mines: 20, timeLimit: 75 },
            { name: "Or I", tier: 8, cols: 14, rows: 11, mines: 20, timeLimit: 65 },
            { name: "Platine III", tier: 9, cols: 16, rows: 12, mines: 30, timeLimit: 100 },
            { name: "Platine II", tier: 10, cols: 16, rows: 12, mines: 30, timeLimit: 90 },
            { name: "Platine I", tier: 11, cols: 16, rows: 12, mines: 30, timeLimit: 80 },
            { name: "Diamant III", tier: 12, cols: 20, rows: 13, mines: 45, timeLimit: 120 },
            { name: "Diamant II", tier: 13, cols: 20, rows: 13, mines: 45, timeLimit: 110 },
            { name: "Diamant I", tier: 14, cols: 20, rows: 13, mines: 45, timeLimit: 100 },
            { name: "Légende III", tier: 15, cols: 24, rows: 15, mines: 70, timeLimit: 145 },
            { name: "Légende II", tier: 16, cols: 24, rows: 15, mines: 70, timeLimit: 135 },
            { name: "Légende I", tier: 17, cols: 24, rows: 15, mines: 70, timeLimit: 125 },
            { name: "Démineur III", tier: 18, cols: 30, rows: 16, mines: 99, timeLimit: 170 },
            { name: "Démineur II", tier: 19, cols: 30, rows: 16, mines: 99, timeLimit: 155 },
            { name: "Démineur I", tier: 20, cols: 30, rows: 16, mines: 99, timeLimit: 140 },
            { name: "Démineur Top", tier: 21, cols: 30, rows: 16, mines: 99, timeLimit: null, leaderboard: true }
        ];
        const TIMED_RANK_COUNT = RANKS.filter(rank => Number.isFinite(rank.timeLimit)).length;
        const RANK_BADGES = [
            { prefix: 'Bronze', icon: 'fa-shield-halved', ink: '#d99a62', glow: '217, 154, 98' },
            { prefix: 'Argent', icon: 'fa-award', ink: '#d5dde7', glow: '190, 204, 220' },
            { prefix: 'Or', icon: 'fa-crown', ink: '#f5cd61', glow: '245, 205, 97' },
            { prefix: 'Platine', icon: 'fa-sun', ink: '#71e0dc', glow: '113, 224, 220' },
            { prefix: 'Diamant', icon: 'fa-gem', ink: '#84baff', glow: '132, 186, 255' },
            { prefix: 'Légende', icon: 'fa-dragon', ink: '#c49aff', glow: '196, 154, 255' },
            { prefix: 'Démineur', icon: 'fa-bomb', ink: '#ff8a9b', glow: '255, 138, 155' },
            { prefix: 'Démineur Top', icon: 'fa-globe', ink: '#ffd166', glow: '255, 209, 102' }
        ];
        function getRankBadge(rankName) {
            return RANK_BADGES
                .filter(item => rankName.startsWith(item.prefix))
                .sort((first, second) => second.prefix.length - first.prefix.length)[0] || RANK_BADGES[0];
        }

        const THEME_PALETTE = [
            { id: 'rouge', name: 'Rouge', hue: 0, accent: '#ff6b6b', rgb: '255, 107, 107' },
            { id: 'corail', name: 'Corail', hue: 12, accent: '#ff8066', rgb: '255, 128, 102' },
            { id: 'orange', name: 'Orange', hue: 28, accent: '#ffa24c', rgb: '255, 162, 76' },
            { id: 'terre', name: 'Terre', hue: 34, accent: '#a47840', rgb: '164, 120, 64' },
            { id: 'ambre', name: 'Ambre', hue: 42, accent: '#f0b84b', rgb: '240, 184, 75' },
            { id: 'jaune', name: 'Jaune', hue: 55, accent: '#e4d44a', rgb: '228, 212, 74' },
            { id: 'olive', name: 'Olive', hue: 70, accent: '#a4b452', rgb: '164, 180, 82' },
            { id: 'vert', name: 'Vert', hue: 82, accent: '#a8cc52', rgb: '168, 204, 82' },
            { id: 'emeraude', name: 'Émeraude', hue: 140, accent: '#50c878', rgb: '80, 200, 120' },
            { id: 'foret', name: 'Forêt', hue: 145, accent: '#529875', rgb: '82, 152, 117' },
            { id: 'turquoise', name: 'Turquoise', hue: 168, accent: '#45c9b0', rgb: '69, 201, 176' },
            { id: 'cyan', name: 'Cyan', hue: 187, accent: '#48c7d9', rgb: '72, 199, 217' },
            { id: 'ocean', name: 'Océan', hue: 195, accent: '#59bdcd', rgb: '89, 189, 205' },
            { id: 'acier', name: 'Acier', hue: 202, accent: '#7b9eb3', rgb: '123, 158, 179' },
            { id: 'nuit', name: 'Nuit', hue: 213, accent: '#4a85b9', rgb: '74, 133, 185' },
            { id: 'bleu', name: 'Bleu', hue: 215, accent: '#5795f2', rgb: '87, 149, 242' },
            { id: 'indigo', name: 'Indigo', hue: 237, accent: '#7078ed', rgb: '112, 120, 237' },
            { id: 'violet', name: 'Violet', hue: 264, accent: '#a277ee', rgb: '162, 119, 238' },
            { id: 'prune', name: 'Prune', hue: 290, accent: '#9c64a9', rgb: '156, 100, 169' },
            { id: 'magenta', name: 'Magenta', hue: 305, accent: '#db69d0', rgb: '219, 105, 208' },
            { id: 'rose', name: 'Rose', hue: 338, accent: '#f075a5', rgb: '240, 117, 165' },
            { id: 'graphite', name: 'Graphite', hue: 210, accent: '#758fa6', rgb: '117, 143, 166' },
            { id: 'ardoise', name: 'Ardoise', hue: 214, accent: '#8295ac', rgb: '130, 149, 172' },
            { id: 'noir', name: 'Noir', hue: 215, accent: '#c4ccd6', rgb: '196, 204, 214', neutral: 'dark' },
            { id: 'blanc', name: 'Blanc', hue: 215, accent: '#3e4b5a', rgb: '62, 75, 90', neutral: 'light' }
        ];

        const colorHsl = (hue, saturation, lightness) => 'hsl(' + hue + ' ' + saturation + '% ' + lightness + '%)';
        const SITE_THEMES = THEME_PALETTE.map(color => ({
            ...color,
            page: color.neutral === 'dark' ? '#05070a' : color.neutral === 'light' ? '#f0f2f5' : colorHsl(color.hue, 38, 8),
            pageMid: color.neutral === 'dark' ? '#11151c' : color.neutral === 'light' ? '#dfe5eb' : colorHsl(color.hue, 40, 13),
            pageDeep: color.neutral === 'dark' ? '#020304' : color.neutral === 'light' ? '#fafbfc' : colorHsl(color.hue, 42, 5),
            ambientRgb: color.neutral === 'dark' ? '54, 66, 82' : color.neutral === 'light' ? '192, 203, 216' : color.rgb,
            light: color.neutral === 'light'
        }));
        const SURFACE_THEMES = THEME_PALETTE.map(color => ({
            ...color,
            base: color.neutral === 'dark' ? '#08090c' : color.neutral === 'light' ? '#e2e7ed' : colorHsl(color.hue, 27, 10),
            raised: color.neutral === 'dark' ? '#13151a' : color.neutral === 'light' ? '#f8fafc' : colorHsl(color.hue, 30, 16),
            soft: color.neutral === 'dark' ? '#050609' : color.neutral === 'light' ? '#d4dce5' : colorHsl(color.hue, 30, 7),
            glowRgb: color.neutral === 'light' ? '72, 88, 107' : color.rgb,
            line: color.neutral === 'dark' ? 'rgba(173, 184, 199, .16)' : color.neutral === 'light' ? 'rgba(37, 50, 66, .19)' : 'rgba(' + color.rgb + ', .16)',
            ...(color.neutral === 'light' ? { ink: '#202a36', muted: '#536171', buttonInk: '#f8fafc' } : {})
        }));
        const GRID_THEMES = THEME_PALETTE.map(color => ({
            ...color,
            board: color.neutral === 'dark' ? '#030405' : color.neutral === 'light' ? '#e9edf2' : colorHsl(color.hue, 33, 8),
            tileStart: color.neutral === 'dark' ? '#1a1c20' : color.neutral === 'light' ? '#ffffff' : colorHsl(color.hue, 30, 21),
            tileEnd: color.neutral === 'dark' ? '#090a0c' : color.neutral === 'light' ? '#dfe5eb' : colorHsl(color.hue, 32, 14),
            tileHover: color.neutral === 'dark' ? '#292c32' : color.neutral === 'light' ? '#cbd5df' : colorHsl(color.hue, 34, 27),
            revealed: color.neutral === 'dark' ? '#08090b' : color.neutral === 'light' ? '#d4dce5' : colorHsl(color.hue, 30, 9),
            edgeRgb: color.neutral === 'dark' ? '155, 165, 179' : color.neutral === 'light' ? '85, 101, 118' : color.rgb,
            ...(color.neutral === 'dark' ? { tileInk: '#f1f3f6' } : color.neutral === 'light' ? { tileInk: '#263342' } : {})
        }));

        const GRID_SKINS = [
            { id: 'none', name: 'Aucun', mask: '' },
            { id: 'crocodile', name: 'Crocodile', mask: 'url(assets/grid-skins/crocodile.svg)' },
            { id: 'scales', name: 'Écailles', mask: 'url(assets/grid-skins/scales.svg)' },
            { id: 'carbon', name: 'Carbone', mask: 'url(assets/grid-skins/carbon.svg)' },
            { id: 'hexagone', name: 'Hexagone', mask: 'url(assets/grid-skins/hexagone.svg)' },
            { id: 'bois', name: 'Bois', mask: 'url(assets/grid-skins/bois.svg)' },
            { id: 'marbre', name: 'Marbre', mask: 'url(assets/grid-skins/marbre.svg)' },
            { id: 'pierre', name: 'Pierre', mask: 'url(assets/grid-skins/pierre.svg)' },
            { id: 'lave', name: 'Lave', mask: 'url(assets/grid-skins/lave.svg)' },
            { id: 'givre', name: 'Givre', mask: 'url(assets/grid-skins/givre.svg)' },
            { id: 'circuit', name: 'Circuit', mask: 'url(assets/grid-skins/circuit.svg)' },
            { id: 'galaxie', name: 'Galaxie', mask: 'url(assets/grid-skins/galaxie.svg)' },
            { id: 'camouflage', name: 'Camouflage', mask: 'url(assets/grid-skins/camouflage.svg)' },
            { id: 'papier', name: 'Papier froissé', mask: 'url(assets/grid-skins/papier.svg)' },
            { id: 'topographie', name: 'Topographie', mask: 'url(assets/grid-skins/topographie.svg)' },
            { id: 'pixel', name: 'Pixel art', mask: 'url(assets/grid-skins/pixel.svg)' },
            { id: 'runes', name: 'Runes', mask: 'url(assets/grid-skins/runes.svg)' },
            { id: 'labyrinthe', name: 'Labyrinthe', mask: 'url(assets/grid-skins/labyrinthe.svg)' },
            { id: 'potions', name: 'Potions', mask: 'url(assets/grid-skins/potions.svg)' },
            { id: 'planetes', name: 'Planètes', mask: 'url(assets/grid-skins/planetes.svg)' },
            { id: 'glitch', name: 'Glitch', mask: 'url(assets/grid-skins/glitch.svg)' },
            { id: 'slime', name: 'Slime', mask: 'url(assets/grid-skins/slime.svg)' },
            { id: 'portail', name: 'Portail', mask: 'url(assets/grid-skins/portail.svg)' },
            { id: 'boss', name: 'Boss final', mask: 'url(assets/grid-skins/boss.svg)' },
            { id: 'xp', name: 'XP', mask: 'url(assets/grid-skins/xp.svg)' }
        ];
        const STORAGE_KEYS = {
            game: 'baiely_mines_aaa_v1',
            classicDifficulty: 'baiely_classic_difficulty_v1',
            gridZoom: 'baiely_grid_zoom_v2',
            legacyGridZoom: 'baiely_grid_zoom_v1',
            settings: 'baiely_settings_v1',
            authSession: 'baiely_auth_session_v1',
            legacyMigrationOwner: 'baiely_legacy_stats_migration_owner_v1'
        };

        const GRID_ZOOM_STEP_SIZE = 0.1;
        const MIN_GRID_ZOOM_STEP = -2;
        const DEFAULT_GRID_ZOOM_STEP = 0;
        const LEGACY_GRID_ZOOM_LEVELS = [0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 2];

        function readStorage(key) {
            try { return window.localStorage.getItem(key); } catch (error) { return null; }
        }

        function writeStorage(key, value) {
            try { window.localStorage.setItem(key, value); return true; } catch (error) { return false; }
        }

        function readStoredGameData(key) {
            try {
                const parsed = JSON.parse(readStorage(key) || 'null');
                return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
            } catch (error) {
                return null;
            }
        }

        function removeStorage(key) {
            try { window.localStorage.removeItem(key); } catch (error) {}
        }
        removeStorage('baiely_logical_mode_v1');

        function getWorldLeaderboardConfig() {
            const config = window.BAIELY_SUPABASE_CONFIG;
            if (!config || typeof config !== 'object') return null;
            const url = typeof config.url === 'string' ? config.url.trim().replace(/\/+$/, '') : '';
            const publishableKey = typeof config.publishableKey === 'string' ? config.publishableKey.trim() : '';
            return /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) && publishableKey
                ? { url, publishableKey }
                : null;
        }

        let accountSession = null;
        let accountDataLoaded = false;
        let accountSaveTimer = null;
        let accountSaveQueue = Promise.resolve();
        let accountAuthMode = 'login';

        function parseAccountSession(payload) {
            const session = payload?.session || payload;
            if (!session?.access_token || !session?.refresh_token) return null;
            return {
                access_token: session.access_token,
                refresh_token: session.refresh_token,
                expires_at: Number(session.expires_at) || Math.floor(Date.now() / 1000) + Number(session.expires_in || 3600),
                user: session.user || payload.user || null
            };
        }

        function storeAccountSession(session) {
            accountSession = session;
            if (session) writeStorage(STORAGE_KEYS.authSession, JSON.stringify(session));
            else removeStorage(STORAGE_KEYS.authSession);
        }

        async function requestSupabaseAuth(path, options = {}, token = null) {
            const config = getWorldLeaderboardConfig();
            if (!config) throw new Error('Supabase n’est pas configuré.');
            const response = await fetch(`${config.url}/auth/v1/${path}`, {
                ...options,
                headers: {
                    apikey: config.publishableKey,
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
                    ...options.headers
                }
            });
            const body = response.status === 204 ? null : await response.json().catch(() => null);
            if (!response.ok) {
                const error = new Error(body?.msg || body?.message || body?.error_description || 'La demande a échoué.');
                error.status = response.status;
                error.code = body?.code || body?.error_code || '';
                throw error;
            }
            return body;
        }

        async function ensureAccountSession() {
            if (!accountSession) throw new Error('Connecte-toi pour continuer.');
            if (accountSession.expires_at * 1000 > Date.now() + 60000) return accountSession;
            const refreshed = await requestSupabaseAuth('token?grant_type=refresh_token', {
                method: 'POST',
                body: JSON.stringify({ refresh_token: accountSession.refresh_token })
            });
            const session = parseAccountSession(refreshed);
            if (!session) throw new Error('Session expirée. Reconnecte-toi.');
            storeAccountSession(session);
            return session;
        }

        async function requestWorldLeaderboard(path, options = {}, requiresAccount = false) {
            const config = getWorldLeaderboardConfig();
            if (!config) throw new Error('Classement mondial non configuré.');
            const session = requiresAccount || accountSession ? await ensureAccountSession() : null;
            const response = await fetch(`${config.url}/rest/v1/${path}`, {
                ...options,
                headers: {
                    apikey: config.publishableKey,
                    ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            if (!response.ok) throw new Error(`Erreur du classement (${response.status}).`);
            return response.status === 204 ? null : response.json();
        }

        function setWorldLeaderboardStatus(message, state = 'idle') {
            const status = document.getElementById('leaderboardStatus');
            if (!status) return;
            status.textContent = message;
            status.dataset.state = state;
        }

        function renderWorldLeaderboard(entries) {
            const list = document.getElementById('leaderboardEntries');
            if (!list) return;
            list.replaceChildren();
            let previousTime = null;
            let previousPlace = 0;
            entries.forEach((entry, index) => {
                const row = document.createElement('li');
                const podiumClass = index < 3 ? ` world-leaderboard-row--podium-${index + 1}` : '';
                row.className = `world-leaderboard-row${podiumClass}${entry.username === gameState.username ? ' is-you' : ''}`;
                const place = document.createElement('span');
                place.className = 'world-leaderboard-place';
                const timeMs = Number(entry.time_ms);
                const currentPlace = timeMs === previousTime ? previousPlace : index + 1;
                place.textContent = String(currentPlace).padStart(2, '0');
                if (index < 3) {
                    const medal = document.createElement('i');
                    medal.className = 'fa-solid fa-medal world-leaderboard-medal';
                    medal.setAttribute('aria-hidden', 'true');
                    place.prepend(medal);
                }
                previousTime = timeMs;
                previousPlace = currentPlace;
                const username = document.createElement('strong');
                username.className = 'world-leaderboard-name';
                username.textContent = entry.username;
                const time = document.createElement('span');
                time.className = 'world-leaderboard-time';
                time.textContent = formatRankedTime(Number(entry.time_ms));
                row.append(place, username, time);
                list.append(row);
            });
            for (let index = entries.length; index < 3; index++) {
                const row = document.createElement('li');
                row.className = `world-leaderboard-row world-leaderboard-row--podium-${index + 1} is-empty`;
                const place = document.createElement('span');
                place.className = 'world-leaderboard-place';
                place.textContent = String(index + 1).padStart(2, '0');
                const medal = document.createElement('i');
                medal.className = 'fa-solid fa-medal world-leaderboard-medal';
                medal.setAttribute('aria-hidden', 'true');
                place.prepend(medal);
                const username = document.createElement('strong');
                username.className = 'world-leaderboard-name';
                username.textContent = 'Libre';
                const time = document.createElement('span');
                time.className = 'world-leaderboard-time';
                time.textContent = '—';
                row.append(place, username, time);
                list.append(row);
            }
            if (!entries.length) {
                const empty = document.createElement('li');
                empty.className = 'world-leaderboard-empty';
                empty.textContent = getWorldLeaderboardConfig()
                    ? 'Aucun temps enregistré pour le moment.'
                    : 'Classement mondial à configurer.';
                list.append(empty);
            }
        }

        async function refreshWorldLeaderboard() {
            const config = getWorldLeaderboardConfig();
            if (!config) {
                renderWorldLeaderboard([]);
                document.getElementById('leaderboardPlayerRank').textContent = 'Ton rang apparaîtra ici après une victoire en Démineur Top.';
                setWorldLeaderboardStatus('Ajoute les identifiants Supabase dans baiely_config.js pour activer le classement mondial.');
                return;
            }
            setWorldLeaderboardStatus('Chargement du classement mondial…', 'loading');
            try {
                const entries = await requestWorldLeaderboard(
                    'world_records?select=username,time_ms&order=time_ms.asc,username.asc&limit=5'
                );
                renderWorldLeaderboard(entries || []);
                const myBestMs = gameState.stats.records?.['ranked_top:30x16:99'];
                if (accountSession && Number.isSafeInteger(myBestMs)) {
                    const place = await requestWorldLeaderboard('rpc/get_world_position', {
                        method: 'POST',
                        body: '{}'
                    }, true);
                    document.getElementById('leaderboardPlayerRank').textContent = place == null
                        ? 'Ton meilleur temps sera classé après sa synchronisation.'
                        : `Ton meilleur temps : ${formatRankedTime(myBestMs)} · ${Number(place).toLocaleString('fr-FR')}${getFrenchOrdinalSuffix(Number(place))} place`;
                } else if (!accountSession) {
                    document.getElementById('leaderboardPlayerRank').textContent = 'Connecte-toi pour enregistrer ton temps sous ton pseudo.';
                } else {
                    document.getElementById('leaderboardPlayerRank').textContent = 'Joue en Démineur Top pour apparaître dans le classement.';
                }
                setWorldLeaderboardStatus('', 'ready');
            } catch (error) {
                setWorldLeaderboardStatus('Classement momentanément indisponible. Réessaie plus tard.', 'error');
            }
        }

        function getFrenchOrdinalSuffix(place) {
            return place === 1 ? 're' : 'e';
        }

        async function submitWorldRankedRecord(timeMs) {
            const config = getWorldLeaderboardConfig();
            if (!config) {
                setWorldLeaderboardStatus('Record personnel sauvegardé sur cet appareil. Le classement mondial reste à configurer.');
                return;
            }
            setWorldLeaderboardStatus('Envoi de ton temps au classement mondial…', 'loading');
            try {
                await requestWorldLeaderboard('rpc/submit_world_record', {
                    method: 'POST',
                    body: JSON.stringify({ p_time_ms: timeMs })
                }, true);
                await refreshWorldLeaderboard();
            } catch (error) {
                setWorldLeaderboardStatus('Record sauvegardé sur cet appareil, mais le classement mondial est indisponible.', 'error');
            }
        }

        const DEFAULT_KEY_BINDINGS = { reveal: ['Enter', 'Space'], flag: ['f'], restart: ['r'] };
        const DEFAULT_MOUSE_BINDINGS = { reveal: 0, flag: 2, restart: 1 };

        function normalizeControlKey(key) {
            if (key === ' ' || key === 'Spacebar' || key === 'Space') return 'Space';
            if (typeof key !== 'string' || !key) return null;
            return key.length === 1 ? key.toLowerCase() : key;
        }

        function isBindableControlKey(key) {
            return key === 'Enter' || key === 'Space' || key === 'Code:BracketLeft' ||
                (typeof key === 'string' && key.length === 1);
        }

        function controlKeyFromEvent(event) {
            const key = normalizeControlKey(event.key);
            if (isBindableControlKey(key)) return key;
            if (event.key === 'Dead' && event.code === 'BracketLeft') return 'Code:BracketLeft';
            return key;
        }

        function isAltGraphEvent(event) {
            return typeof event.getModifierState === 'function' && event.getModifierState('AltGraph');
        }

        function hasShortcutModifier(event) {
            return (event.ctrlKey || event.metaKey || event.altKey) && !isAltGraphEvent(event);
        }

        function controlKeysConflict(first, second) {
            const firstIdentity = first === 'Code:BracketLeft' ? '^' : first;
            const secondIdentity = second === 'Code:BracketLeft' ? '^' : second;
            return firstIdentity === secondIdentity;
        }

        function isControlBindingPressed(action, event) {
            const key = controlKeyFromEvent(event);
            const codeKey = event.code ? 'Code:' + event.code : null;
            return keyBindings[action].includes(key) || keyBindings[action].includes(codeKey);
        }

        function loadUserSettings() {
            let saved = {};
            try {
                const parsed = JSON.parse(readStorage(STORAGE_KEYS.settings) || '{}');
                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) saved = parsed;
            } catch (error) {}

            const savedBindings = saved.keyBindings && typeof saved.keyBindings === 'object' ? saved.keyBindings : {};
            const readBinding = (value, fallback) => {
                const values = Array.isArray(value) ? value : [value];
                const valid = values.map(normalizeControlKey).filter(isBindableControlKey);
                return valid.length ? [...new Set(valid)] : [...fallback];
            };
            const keyBindings = {
                reveal: readBinding(savedBindings.reveal, DEFAULT_KEY_BINDINGS.reveal),
                flag: readBinding(savedBindings.flag, DEFAULT_KEY_BINDINGS.flag),
                restart: readBinding(savedBindings.restart, DEFAULT_KEY_BINDINGS.restart)
            };
            const assignedKeys = Object.values(keyBindings).flat();
            const assignedIdentities = assignedKeys.map(key => key === 'Code:BracketLeft' ? '^' : key);
            if (new Set(assignedIdentities).size !== assignedIdentities.length) {
                Object.assign(keyBindings, Object.fromEntries(Object.entries(DEFAULT_KEY_BINDINGS).map(([action, keys]) => [action, [...keys]])));
            }

            const savedMouseBindings = saved.mouseBindings && typeof saved.mouseBindings === 'object' ? saved.mouseBindings : {};
            const mouseBindings = {
                reveal: savedMouseBindings.reveal,
                flag: savedMouseBindings.flag,
                restart: savedMouseBindings.restart
            };
            const mouseButtons = Object.values(mouseBindings);
            if (mouseButtons.some(button => !Number.isInteger(button) || button < 0 || button > 2) || new Set(mouseButtons).size !== mouseButtons.length) {
                Object.assign(mouseBindings, DEFAULT_MOUSE_BINDINGS);
            }

            const volume = typeof saved.volume === 'number' ? saved.volume : NaN;
            return {
                audioEnabled: typeof saved.audioEnabled === 'boolean' ? saved.audioEnabled : true,
                volume: Number.isFinite(volume) ? Math.max(0, Math.min(1, volume)) : 0.55,
                keyBindings,
                mouseBindings,
                holdRevealEnabled: saved.holdRevealEnabled === true
            };
        }

        function saveUserSettings() {
            writeStorage(STORAGE_KEYS.settings, JSON.stringify({ audioEnabled, volume: audioVolume, keyBindings, mouseBindings, holdRevealEnabled }));
            updateKeyboardHelp();
            updateMouseHelp();
        }

        function formatMouseButton(button) {
            return ({ 0: 'Clic gauche', 1: 'Clic molette', 2: 'Clic droit' })[button] || 'Bouton inconnu';
        }

        function formatControlKey(key) {
            if (key === 'Space') return 'Espace';
            if (key === 'Enter') return 'Entrée';
            if (key === 'Code:BracketLeft') return '^';
            return key.length === 1 ? key.toUpperCase() : key;
        }

        // Persistent App State
        function createDefaultGameState() {
            return {
                username: '',
                rankedTier: 0,
                hasSeenTutorial: false,
                themeId: 'bleu',
                surfaceThemeId: 'bleu',
                gridThemeId: 'bleu',
                gridSkinId: 'none',
                cursorMode: 'default',
                cursorColor: '#48c7d9',
                cursorSize: 20,
                stats: { gamesPlayed: 0, wins: 0, bestTime: null, records: {}, revealedCells: 0, totalTime: 0, timedGames: 0, modes: {} }
            };
        }
        let gameState = createDefaultGameState();

        let activeShopCategory = 'background';
        let pageReturnScreenId = null;
        let pendingScreenExit = null;
        let themeTransitionTimer = null;
        let lastCursorPointerPosition = null;
        let cursorRefreshElement = null;
        let cursorRefreshOriginalValue = '';
        let cursorRefreshOriginalPriority = '';

        let currentMode = 'classic';
        const storedGridZoomStep = Number.parseInt(readStorage(STORAGE_KEYS.gridZoom) ?? '', 10);
        const storedLegacyGridZoomLevel = Number.parseInt(readStorage(STORAGE_KEYS.legacyGridZoom) ?? '', 10);
        let gridZoomStep = Number.isSafeInteger(storedGridZoomStep) && storedGridZoomStep >= MIN_GRID_ZOOM_STEP
            ? storedGridZoomStep
            : Number.isInteger(storedLegacyGridZoomLevel) && storedLegacyGridZoomLevel >= 0 && storedLegacyGridZoomLevel < LEGACY_GRID_ZOOM_LEVELS.length
                ? Math.round((LEGACY_GRID_ZOOM_LEVELS[storedLegacyGridZoomLevel] - 1) / GRID_ZOOM_STEP_SIZE)
                : DEFAULT_GRID_ZOOM_STEP;
        const savedClassicDifficulty = readStorage(STORAGE_KEYS.classicDifficulty);
        let classicDifficulty = ['easy', 'logic', 'standard', 'expert'].includes(savedClassicDifficulty)
            ? savedClassicDifficulty
            : 'logic';
        let classicGridChosen = false;
        let threeDGridChosen = false;
        let boardCols = 12;
        let boardRows = 10;
        let mineCount = 15;
        let timeLimitSec = 240;
        let seededBoardRandomState = 1;
        let activeDailyDateKey = null;

        let board = [];
        const THREE_D_PRESETS = {
            cube4: { name: 'Petit cube', detail: '4 × 4 × 4', icon: 'fa-cube', kind: 'box', dimensions: [4, 4, 4], density: .18 },
            cube5: { name: 'Cube classique', detail: '5 × 5 × 5', icon: 'fa-cube', kind: 'box', dimensions: [5, 5, 5], density: .18 },
            cube6: { name: 'Grand cube', detail: '6 × 6 × 6', icon: 'fa-cubes-stacked', kind: 'box', dimensions: [6, 6, 6], density: .18 },
            cuboid: { name: 'Pavé', detail: '4 × 5 × 6', icon: 'fa-cube', kind: 'box', dimensions: [4, 5, 6], density: .18 },
            pyramid: { name: 'Pyramide', detail: '4 étages · base 7 × 7', icon: 'fa-mountain', kind: 'pyramid', dimensions: [7, 4, 7], density: .18 },
            bomb: { name: 'Bombe', detail: 'Sphère · mèche en cubes', icon: 'fa-bomb', kind: 'bomb', dimensions: [7, 9, 7], density: .18 },
            heart: { name: 'Cœur', detail: 'Cœur pixel · relief sculpté', icon: 'fa-heart', kind: 'heart', dimensions: [10, 8, 5], density: .18 }
        };
        let active3DPresetId = 'cube5';
        let active3DPreset = THREE_D_PRESETS[active3DPresetId];
        let THREE_D_DIMENSIONS = { x: 5, y: 5, z: 5 };
        let THREE_D_MINE_COUNT = 27;
        let board3d = [];
        let cubeRotationX = -24;
        let cubeRotationY = -34;
        let cubeDragState = null;
        let is3DRotationAnimating = false;
        let rotationUnlockTimer = null;
        let animateNextBoardRefresh = false;
        let nextBoardRefreshMotion = 'quick';
        let boardRefreshAnimationTimer = null;
        let gameOver = false;
        let gameWon = false;
        let gameStarted = false;
        let isGeneratingBoard = false;
        let boardGenerationId = 0;
        let timerInterval = null;
        let timerStartedAt = 0;
        let timeElapsed = 0;
        let timeElapsedMs = 0;
        let gameTimerPaused = false;
        let rankedTimeExpired = false;
        let flagsLeft = 0;
        let userSettings = loadUserSettings();
        let audioEnabled = userSettings.audioEnabled;
        let audioVolume = userSettings.volume;
        let keyBindings = userSettings.keyBindings;
        let mouseBindings = userSettings.mouseBindings;
        let holdRevealEnabled = userSettings.holdRevealEnabled;
        const heldRevealKeys = new Set();
        let heldRevealPointerId = null;
        let lastHoldRevealCellId = null;
        let activeKeyCapture = null;
        let activeMouseCapture = null;
        let suppressMouseCaptureFollowupButton = null;
        const heldSettingsVirtualKeys = new Map();
        const heldSettingsVirtualMouseButtons = new Map();
        let activeModalId = null;
        let previouslyFocusedElement = null;
        let rankTransitionTimers = [];
        let rankTransitionRunId = 0;

        // Particle System
        let fxCtx = null;
        let fxCanvas = null;
        let fxParticles = [];
        let fxAnimationFrame = null;
        let rovingCellId = 'cell-0-0';
        let roving3DCellId = 'cell-3d-front-0-0';
        let longPressTimer = null;
        let longPressPointerId = null;
        let longPressCellId = null;
        let longPressOrigin = null;
        let suppressedTouchCell = null;
        let suppressedTouchUntil = 0;

        function clearHeldRevealInputs() {
            heldRevealKeys.clear();
            heldRevealPointerId = null;
            lastHoldRevealCellId = null;
        }

        function getGameStorageKey() {
            const userId = accountSession?.user?.id;
            return userId ? `${STORAGE_KEYS.game}:${userId}` : STORAGE_KEYS.game;
        }

        function loadGameData(dataOverride = undefined) {
            gameState = createDefaultGameState();
            const saved = dataOverride === undefined
                ? readStorage(getGameStorageKey())
                : JSON.stringify(dataOverride || {});
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) gameState = { ...gameState, ...parsed };
                } catch (error) {}
            }
            delete gameState.inventory;
            delete gameState.unlockedThemes;
            gameState.username = typeof gameState.username === 'string' ? gameState.username.trim().slice(0, 16) : '';
            gameState.hasSeenTutorial = Boolean(gameState.hasSeenTutorial);
            const savedStats = gameState.stats && typeof gameState.stats === 'object' && !Array.isArray(gameState.stats) ? gameState.stats : {};
            const validCount = (value, fallback = 0) => Number.isSafeInteger(Number(value)) && Number(value) >= 0 ? Number(value) : fallback;
            const modeNames = ['classic', 'ranked', 'custom', '3d', 'daily'];
            const savedModes = savedStats.modes && typeof savedStats.modes === 'object' && !Array.isArray(savedStats.modes) ? savedStats.modes : {};
            gameState.stats = {
                gamesPlayed: validCount(savedStats.gamesPlayed),
                wins: validCount(savedStats.wins),
                bestTime: savedStats.bestTime == null ? null : validCount(savedStats.bestTime, null),
                revealedCells: validCount(savedStats.revealedCells),
                totalTime: validCount(savedStats.totalTime),
                timedGames: validCount(savedStats.timedGames),
                modes: Object.fromEntries(modeNames.map(mode => {
                    const savedMode = savedModes[mode] && typeof savedModes[mode] === 'object' ? savedModes[mode] : {};
                    const played = validCount(savedMode.played);
                    return [mode, { played, wins: Math.min(played, validCount(savedMode.wins)) }];
                })),
                records: {}
            };
            gameState.stats.wins = Math.min(gameState.stats.gamesPlayed, gameState.stats.wins);
            const savedRecords = savedStats.records && typeof savedStats.records === 'object' && !Array.isArray(savedStats.records)
                ? Object.entries(savedStats.records) : [];
            gameState.stats.records = Object.fromEntries(savedRecords.filter(([key, value]) =>
                typeof key === 'string' && Number.isSafeInteger(Number(value)) && Number(value) >= 0
            ).map(([key, value]) => [key, Number(value)]));
            const savedTier = Number(gameState.rankedTier);
            gameState.rankedTier = Number.isInteger(savedTier) ? Math.max(0, Math.min(RANKS.length - 1, savedTier)) : 0;
            delete gameState.placementMatchesDone;
            delete gameState.placementWins;
            delete gameState.placementCurrent;
        }

        function saveGameData() {
            writeStorage(getGameStorageKey(), JSON.stringify(gameState));
            if (accountSession && accountDataLoaded) {
                clearTimeout(accountSaveTimer);
                accountSaveTimer = setTimeout(syncAccountGameData, 450);
            }
        }

        function syncAccountGameData() {
            clearTimeout(accountSaveTimer);
            accountSaveTimer = null;
            if (!accountSession || !accountDataLoaded) return Promise.resolve();
            const userId = accountSession.user?.id;
            const snapshot = JSON.parse(JSON.stringify(gameState));
            accountSaveQueue = accountSaveQueue.catch(() => {}).then(async () => {
                if (!accountSession || accountSession.user?.id !== userId) return false;
                await requestWorldLeaderboard(`profiles?id=eq.${encodeURIComponent(userId)}`, {
                    method: 'PATCH',
                    headers: { Prefer: 'return=minimal' },
                    body: JSON.stringify({ game_data: snapshot })
                }, true);
                return true;
            }).catch(() => false);
            return accountSaveQueue;
        }

        window.addEventListener('DOMContentLoaded', () => {
            loadGameData();
            refreshWorldLeaderboard();
            updateSettingsUI();
            normalizeTheme();
            applySiteTheme(gameState.themeId);
            applySurfaceTheme(gameState.surfaceThemeId);
            applyGridTheme(gameState.gridThemeId);
            initFxCanvas();
            initSiteButtonKeyboardActivation();
            initBoardInteractions();
            init3DBoardInteractions();
            const rememberCursorPointer = event => {
                if (event.pointerType !== 'mouse') return;
                releaseForcedCursorRefresh();
                lastCursorPointerPosition = { x: event.clientX, y: event.clientY };
            };
            document.addEventListener('pointermove', rememberCursorPointer, { capture: true, passive: true });
            document.addEventListener('pointerdown', rememberCursorPointer, { capture: true, passive: true });
            const cursorSettings = document.querySelector('.appearance-cursor-settings');
            cursorSettings?.addEventListener('click', event => {
                const button = event.target instanceof Element ? event.target.closest('[data-cursor-mode], [data-cursor-color]') : null;
                if (!button) return;
                if (button.hasAttribute('data-cursor-mode')) selectCursorMode(button.dataset.cursorMode);
                else selectCursorColor(button.dataset.cursorColor);
            });
            document.getElementById('cursorCustomColor')?.addEventListener('input', event => selectCursorColor(event.target.value));
            document.getElementById('cursorSizeRange')?.addEventListener('input', event => selectCursorSize(event.target.value));
            document.getElementById('screenSettings').addEventListener('click', (event) => {
                if (!activeKeyCapture) return;
                const target = event.target instanceof Element ? event.target : null;
                if (!target?.closest('#bindRevealButton, #bindFlagButton, #bindRestartButton, #bindMouseRevealButton, #bindMouseFlagButton, #bindMouseRestartButton')) cancelKeyCapture();
            });
            document.querySelector('#screenSettings section[aria-labelledby="settingsControlsTitle"]')
                ?.addEventListener('contextmenu', (event) => event.preventDefault());

            showUsernameScreen();
            if (!getWorldLeaderboardConfig()) {
                setAccountAuthStatus('Configure d’abord Supabase avec le guide de mise en service.');
            }
            let savedSession = null;
            try { savedSession = parseAccountSession(JSON.parse(readStorage(STORAGE_KEYS.authSession) || 'null')); } catch (error) {}
            if (savedSession) {
                storeAccountSession(savedSession);
                restoreAccountSession();
            }

            const refreshBoardLayout = () => {
                if (!document.getElementById('screenGame').classList.contains('hidden')) {
                    requestAnimationFrame(() => {
                        adjustTileSize();
                        resizeFxCanvas();
                    });
                }
            };
            window.addEventListener('resize', refreshBoardLayout);
            window.addEventListener('orientationchange', refreshBoardLayout);
            if (window.visualViewport) window.visualViewport.addEventListener('resize', refreshBoardLayout);
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && timerInterval) updateGameTimer();
            });
        });

        // Haptic Feedback
        function triggerVibration(pattern) {
            if (navigator.vibrate) {
                try { navigator.vibrate(pattern); } catch(e) {}
            }
        }

        // Particle FX
        function initFxCanvas() {
            fxCanvas = document.getElementById('fxCanvas');
            if (fxCanvas) {
                fxCtx = fxCanvas.getContext('2d');
                resizeFxCanvas();
            }
        }

        function resizeFxCanvas() {
            const wrapper = document.getElementById('boardWrapper');
            if (fxCanvas && wrapper) {
                fxCanvas.width = wrapper.scrollWidth;
                fxCanvas.height = wrapper.scrollHeight;
            }
        }

        function spawnTileParticles(tileEl, color = '#00f3ff', count = 5) {
            if (!fxCanvas || !tileEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const rect = tileEl.getBoundingClientRect();
            const wrapperRect = document.getElementById('boardWrapper').getBoundingClientRect();
            const centerX = (rect.left - wrapperRect.left) + rect.width / 2;
            const centerY = (rect.top - wrapperRect.top) + rect.height / 2;

            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 2.2 + 0.4;
                fxParticles.push({
                    x: centerX,
                    y: centerY,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: Math.random() * 2.2 + 1.1,
                    color: color,
                    alpha: 1,
                    decay: Math.random() * 0.045 + 0.035
                });
            }
            if (fxAnimationFrame === null) fxAnimationFrame = requestAnimationFrame(updateFxParticles);
        }

        function updateFxParticles() {
            fxAnimationFrame = null;
            if (!fxCtx) return;
            fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

            for (let i = fxParticles.length - 1; i >= 0; i--) {
                const p = fxParticles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.alpha -= p.decay;

                if (p.alpha <= 0) {
                    fxParticles.splice(i, 1);
                    continue;
                }

                fxCtx.save();
                fxCtx.globalAlpha = p.alpha;
                fxCtx.fillStyle = p.color;
                fxCtx.shadowColor = p.color;
                fxCtx.shadowBlur = 4;
                fxCtx.beginPath();
                fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                fxCtx.fill();
                fxCtx.restore();
            }
            if (fxParticles.length) fxAnimationFrame = requestAnimationFrame(updateFxParticles);
        }

        // Audio System
        let audioCtx = null;
        function getAudioContext() {
            if (!audioCtx) {
                const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
                if (AudioCtxClass) audioCtx = new AudioCtxClass();
            }
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            return audioCtx;
        }

        function playHoverSound() {
            if (!audioEnabled || audioVolume <= 0) return;
            try {
                const ctx = getAudioContext(); if (!ctx) return;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain); gain.connect(ctx.destination);
                osc.type = 'sine';
                osc.frequency.setValueAtTime(800, ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.03);
                gain.gain.setValueAtTime(0.04 * audioVolume, ctx.currentTime);
                gain.gain.linearRampToValueAtTime(0.001 * audioVolume, ctx.currentTime + 0.03);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.03);
            } catch(e) {}
        }

        function playSound(type) {
            if (!audioEnabled || audioVolume <= 0) return;
            try {
                const ctx = getAudioContext(); if (!ctx) return;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain); gain.connect(ctx.destination);
                const now = ctx.currentTime;

                if (type === 'click') {
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(400, now);
                    osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);
                    gain.gain.setValueAtTime(0.08 * audioVolume, now);
                    gain.gain.linearRampToValueAtTime(0.005 * audioVolume, now + 0.05);
                    osc.start(now); osc.stop(now + 0.05);
                } else if (type === 'flag') {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(300, now);
                    osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);
                    gain.gain.setValueAtTime(0.08 * audioVolume, now);
                    gain.gain.linearRampToValueAtTime(0.005 * audioVolume, now + 0.08);
                    osc.start(now); osc.stop(now + 0.08);
                } else if (type === 'explode') {
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(110, now);
                    osc.frequency.exponentialRampToValueAtTime(45, now + 0.35);
                    gain.gain.setValueAtTime(0.08 * audioVolume, now);
                    gain.gain.linearRampToValueAtTime(0.001 * audioVolume, now + 0.35);
                    osc.start(now); osc.stop(now + 0.35);
                } else if (type === 'win') {
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(523, now);
                    osc.frequency.setValueAtTime(659, now + 0.08);
                    osc.frequency.setValueAtTime(783, now + 0.16);
                    gain.gain.setValueAtTime(0.12 * audioVolume, now);
                    gain.gain.linearRampToValueAtTime(0.005 * audioVolume, now + 0.3);
                    osc.start(now); osc.stop(now + 0.3);
                }
            } catch(e) {}
        }

        // Screens Navigation
        const APP_SCREEN_IDS = [
            'screenUsername', 'screenMenu', 'screenGame',
            'screenAppearance', 'screenStats', 'screenSettings'
        ];

        function finishPendingScreenExit() {
            if (!pendingScreenExit) return;
            const exit = pendingScreenExit;
            pendingScreenExit = null;
            clearTimeout(exit.timer);
            exit.element.removeEventListener('animationend', exit.onAnimationEnd);
            exit.element.classList.add('hidden');
            exit.element.classList.remove('screen-transition-exit');
            if (exit.originalStyle === null) exit.element.removeAttribute('style');
            else exit.element.setAttribute('style', exit.originalStyle);
            if (exit.originalAriaHidden === null) exit.element.removeAttribute('aria-hidden');
            else exit.element.setAttribute('aria-hidden', exit.originalAriaHidden);
            exit.element.inert = exit.originalInert;
            exit.updateScreen?.();
        }

        function transitionToScreen(targetId, updateScreen, options = {}) {
            finishPendingScreenExit();
            const currentScreen = APP_SCREEN_IDS
                .map(id => document.getElementById(id))
                .find(screen => screen && !screen.classList.contains('hidden'));
            const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            if (!currentScreen || currentScreen.id === targetId || reduceMotion) {
                updateScreen();
                return;
            }

            const rect = currentScreen.getBoundingClientRect();
            if (!rect.width || !rect.height) {
                updateScreen();
                return;
            }

            const exit = {
                element: currentScreen,
                originalStyle: currentScreen.getAttribute('style'),
                originalAriaHidden: currentScreen.getAttribute('aria-hidden'),
                originalInert: currentScreen.inert,
                updateScreen,
                timer: null,
                onAnimationEnd: null
            };
            Object.assign(currentScreen.style, {
                position: 'fixed',
                top: rect.top + 'px',
                left: rect.left + 'px',
                width: rect.width + 'px',
                height: rect.height + 'px',
                margin: '0',
                zIndex: '2',
                pointerEvents: 'none'
            });
            currentScreen.inert = true;
            currentScreen.setAttribute('aria-hidden', 'true');
            currentScreen.classList.add('screen-transition-exit');
            if (options.exitDuration) currentScreen.style.animationDuration = options.exitDuration + 'ms';
            pendingScreenExit = exit;

            exit.onAnimationEnd = event => {
                if (event.target === currentScreen && event.animationName === 'screen-exit') finishPendingScreenExit();
            };
            currentScreen.addEventListener('animationend', exit.onAnimationEnd);
            options.onExitStart?.();
            exit.timer = setTimeout(finishPendingScreenExit, Math.max(160, (options.exitDuration || 120) + 40));
        }

        function handleLogoClick() {
            if (gameState.username) returnToMenu();
        }

        function setGameHeaderCollapsed(collapsed) {
            const appHeader = document.getElementById('appHeader');
            document.body.classList.toggle('game-active', collapsed);
            appHeader.inert = collapsed;
            if (collapsed) appHeader.setAttribute('aria-hidden', 'true');
            else appHeader.removeAttribute('aria-hidden');
        }

        function showUsernameScreen() {
            cancelRankTransition();
            transitionToScreen('screenUsername', () => {
                const appHeader = document.getElementById('appHeader');
                setGameHeaderCollapsed(false);
                appHeader.classList.add('hidden');
                closeAllModals();
                document.body.classList.remove('appearance-active', 'stats-active', 'settings-active', 'page-active');
                pageReturnScreenId = null;
                document.getElementById('screenAppearance').classList.add('hidden');
                document.getElementById('screenStats').classList.add('hidden');
                document.getElementById('screenSettings').classList.add('hidden');
                document.getElementById('screenUsername').classList.remove('hidden');
                document.getElementById('screenMenu').classList.add('hidden');
                document.getElementById('screenGame').classList.add('hidden');
                document.getElementById('playerBadge').classList.add('hidden');
                document.getElementById('logoutHeaderButton').classList.add('hidden');
            });
        }

        function showMenuScreen() {
            cancelRankTransition();
            const returningFromGame = !document.getElementById('screenGame').classList.contains('hidden');
            transitionToScreen('screenMenu', () => {
                const appHeader = document.getElementById('appHeader');
                setGameHeaderCollapsed(false);
                appHeader.classList.remove('hidden');
                closeAllModals();
                document.body.classList.remove('appearance-active', 'stats-active', 'settings-active', 'page-active');
                pageReturnScreenId = null;
                document.getElementById('screenAppearance').classList.add('hidden');
                document.getElementById('screenStats').classList.add('hidden');
                document.getElementById('screenSettings').classList.add('hidden');
                document.getElementById('screenUsername').classList.add('hidden');
                document.getElementById('screenMenu').classList.remove('hidden');
                document.getElementById('screenGame').classList.add('hidden');
                document.getElementById('playerBadge').classList.remove('hidden');
                document.getElementById('logoutHeaderButton').classList.remove('hidden');
                document.getElementById('displayUsername').textContent = gameState.username;
                updateHeaderDisplay();
                document.getElementById('classicModeButton')?.focus({ preventScroll: true });
            }, returningFromGame ? {
                exitDuration: 220,
                onExitStart: () => setGameHeaderCollapsed(false)
            } : undefined);
        }

        function showGameScreen() {
            animateNextBoardRefresh = !document.getElementById('screenGame').classList.contains('hidden');
            const enteringFromMenu = !document.getElementById('screenMenu').classList.contains('hidden');
            transitionToScreen('screenGame', () => {
                const appHeader = document.getElementById('appHeader');
                appHeader.classList.remove('hidden');
                setGameHeaderCollapsed(true);
                closeAllModals();
                document.body.classList.remove('appearance-active', 'stats-active', 'settings-active', 'page-active');
                pageReturnScreenId = null;
                document.getElementById('screenAppearance').classList.add('hidden');
                document.getElementById('screenStats').classList.add('hidden');
                document.getElementById('screenSettings').classList.add('hidden');
                document.getElementById('screenUsername').classList.add('hidden');
                document.getElementById('screenMenu').classList.add('hidden');
                document.getElementById('screenGame').classList.remove('hidden');
                document.getElementById('screenGame').classList.toggle('mode-3d-active', currentMode === '3d');
                const choosingClassicGrid = currentMode === 'classic' && !classicGridChosen;
                const choosing3DGrid = currentMode === '3d' && !threeDGridChosen;
                document.getElementById('screenGame').classList.toggle('grid-selection-active', choosingClassicGrid || choosing3DGrid);
                document.getElementById('changeClassicGridButton').classList.toggle('hidden',
                    !(currentMode === 'classic' && classicGridChosen) && !(currentMode === '3d' && threeDGridChosen) && currentMode !== 'custom');
                document.getElementById('playerBadge').classList.remove('hidden');
                document.getElementById('logoutHeaderButton').classList.remove('hidden');
                updateHelpGuide();
                if (!gameState.hasSeenTutorial && !choosingClassicGrid && !choosing3DGrid) openModal('helpModal');
                requestAnimationFrame(() => {
                    adjustTileSize();
                    resizeFxCanvas();
                    if (choosingClassicGrid) {
                        document.querySelector('#classicGridChoices [data-classic-difficulty]')?.focus({ preventScroll: true });
                    } else if (choosing3DGrid) {
                        document.querySelector('#threeDGridChoices [data-3d-preset]')?.focus({ preventScroll: true });
                    } else if (currentMode === '3d' && !activeModalId) {
                        document.getElementById(roving3DCellId)?.focus({ preventScroll: true });
                    } else if (!activeModalId) {
                        document.getElementById(rovingCellId)?.focus({ preventScroll: true });
                    }
                });
            }, enteringFromMenu ? {
                exitDuration: 220,
                onExitStart: () => setGameHeaderCollapsed(true)
            } : undefined);
        }

        function closeAllModals() {
            document.querySelectorAll('[id$="Modal"]').forEach(el => {
                clearTimeout(el._modalCloseTimer);
                if (el._modalTransitionEnd) el.removeEventListener('transitionend', el._modalTransitionEnd);
                el._modalCloseTimer = null;
                el._modalTransitionEnd = null;
                el.classList.add('hidden');
                el.classList.remove('modal-visible', 'modal-closing');
                el.inert = false;
                el.removeAttribute('aria-hidden');
            });
            activeModalId = null;
            previouslyFocusedElement = null;
            activeKeyCapture = null;
            activeMouseCapture = null;
        }

        function updateHeaderDisplay() {
            const currentRank = RANKS[gameState.rankedTier];
            const currentBadge = getRankBadge(currentRank.name);
            const rankedButton = document.getElementById('rankedMatchButton');
            rankedButton.style.setProperty('--rank-ink', currentBadge.ink);
            rankedButton.style.setProperty('--rank-glow', currentBadge.glow);
            document.getElementById('helpButton')?.style.setProperty('--help-rank-ink', currentBadge.ink);
            document.getElementById('displayRank').textContent = currentRank.name;
            const desc = document.getElementById('rankedMenuDesc');
            if (currentRank.leaderboard) {
                desc.textContent = `${currentRank.name} · chrono au millième · classement mondial`;
            } else {
                const deadline = Math.floor(currentRank.timeLimit / 60) + ':' + String(currentRank.timeLimit % 60).padStart(2, '0');
                desc.textContent = `${currentRank.name} · ${deadline} pour monter`;
            }
        }

        function renderRankLadder() {
            const currentTier = gameState.rankedTier;
            const currentRank = RANKS[currentTier];
            const currentBadge = getRankBadge(currentRank.name);
            const currentRankElement = document.getElementById('rankLadderCurrentRank');
            const progressText = document.getElementById('rankLadderProgressText');
            const progressBar = document.getElementById('rankLadderProgressBar');
            const progressTrack = progressBar.parentElement;
            const rankList = document.getElementById('rankLadderList');

            currentRankElement.textContent = currentRank.name;
            currentRankElement.style.setProperty('--rank-ink', currentBadge.ink);
            progressText.textContent = `${currentTier + 1} / ${RANKS.length}`;
            progressBar.style.width = `${((currentTier + 1) / RANKS.length) * 100}%`;
            progressTrack.setAttribute('aria-valuenow', String(currentTier + 1));
            progressTrack.setAttribute('aria-valuemax', String(RANKS.length));
            progressTrack.style.setProperty('--rank-ink', currentBadge.ink);
            progressTrack.style.setProperty('--rank-glow', currentBadge.glow);
            rankList.replaceChildren();

            const formatTime = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
            RANK_BADGES.forEach(badge => {
                const familyRanks = RANKS
                    .map((rank, index) => ({ rank, index }))
                    .filter(item => getRankBadge(item.rank.name) === badge);
                if (!familyRanks.length) return;

                const family = document.createElement('section');
                family.className = 'rank-ladder-family';
                if (familyRanks.some(item => item.rank.leaderboard)) family.classList.add('rank-ladder-family--leaderboard');
                family.style.setProperty('--rank-ink', badge.ink);
                family.style.setProperty('--rank-glow', badge.glow);
                family.setAttribute('role', 'listitem');
                family.setAttribute('aria-label', `Rang ${badge.prefix}`);
                const heading = document.createElement('header');
                heading.className = 'rank-ladder-family-header';
                const icon = document.createElement('span');
                icon.className = 'rank-ladder-family-icon';
                icon.setAttribute('aria-hidden', 'true');
                const familyIcon = document.createElement('i');
                familyIcon.className = `fa-solid ${badge.icon}`;
                icon.appendChild(familyIcon);
                const familyName = document.createElement('h4');
                familyName.className = 'rank-ladder-family-name';
                familyName.textContent = badge.prefix;
                heading.append(icon, familyName);

                const tiers = document.createElement('div');
                tiers.className = 'rank-ladder-family-tiers';
                tiers.setAttribute('role', 'group');
                tiers.setAttribute('aria-label', badge.prefix === 'Démineur Top' ? 'Rang Démineur Top' : `Temps des paliers ${badge.prefix}`);
                familyRanks.forEach(({ rank, index }) => {
                    const state = index < currentTier ? 'complete'
                        : index === currentTier ? 'current'
                            : 'upcoming';
                    const stateLabels = {
                        complete: 'déjà passé',
                        current: rank.leaderboard ? 'rang actuel' : 'palier actuel',
                        upcoming: index === currentTier + 1 ? (rank.leaderboard ? 'prochain rang' : 'prochain palier') : 'à venir'
                    };
                    const division = rank.name.split(' ').pop();

                    const step = document.createElement('div');
                    step.className = `rank-ladder-step rank-ladder-step--${state}`;
                    step.dataset.state = state;
                    step.setAttribute('role', 'group');
                    const challengeLabel = rank.leaderboard
                        ? 'sans limite de temps, meilleur temps classé'
                        : `temps cible ${formatTime(rank.timeLimit)}`;
                    step.setAttribute('aria-label', `${rank.name}, ${stateLabels[state]}, grille ${rank.cols} par ${rank.rows}, ${rank.mines} mines, ${challengeLabel}`);
                    if (state === 'current') step.setAttribute('aria-current', 'step');

                    const stepHeading = document.createElement('div');
                    stepHeading.className = 'rank-ladder-step-heading';
                    const tier = document.createElement('strong');
                    tier.className = 'rank-ladder-step-tier';
                    tier.textContent = division;
                    stepHeading.appendChild(tier);
                    if (state === 'complete' || state === 'current') {
                        const marker = document.createElement('i');
                        marker.className = `fa-solid ${state === 'complete' ? 'fa-check' : 'fa-location-dot'} rank-ladder-step-marker`;
                        marker.setAttribute('aria-hidden', 'true');
                        stepHeading.appendChild(marker);
                    }

                    const targetTime = document.createElement('span');
                    targetTime.className = 'rank-ladder-step-time';
                    targetTime.title = rank.leaderboard ? 'Classement mondial' : 'Temps maximum';
                    const clockIcon = document.createElement('i');
                    clockIcon.className = `fa-solid ${rank.leaderboard ? 'fa-ranking-star' : 'fa-clock'}`;
                    clockIcon.setAttribute('aria-hidden', 'true');
                    targetTime.append(clockIcon, document.createTextNode(rank.leaderboard ? 'CLASSEMENT' : formatTime(rank.timeLimit)));
                    if (rank.leaderboard) step.classList.add('rank-ladder-step--leaderboard');
                    step.append(stepHeading, targetTime);
                    tiers.appendChild(step);
                });

                const boardInfo = document.createElement('div');
                boardInfo.className = 'rank-ladder-family-info';
                boardInfo.setAttribute('role', 'group');
                boardInfo.setAttribute('aria-label', `Grille ${familyRanks[0].rank.cols} par ${familyRanks[0].rank.rows}, ${familyRanks[0].rank.mines} mines`);
                const gridSize = document.createElement('span');
                gridSize.className = 'rank-ladder-family-grid';
                const gridIcon = document.createElement('i');
                gridIcon.className = 'fa-solid fa-table-cells-large';
                gridIcon.setAttribute('aria-hidden', 'true');
                gridSize.append(gridIcon, document.createTextNode(`${familyRanks[0].rank.cols}×${familyRanks[0].rank.rows}`));
                const mineCount = document.createElement('span');
                mineCount.className = 'rank-ladder-family-mines';
                const mineIcon = document.createElement('i');
                mineIcon.className = 'fa-solid fa-bomb';
                mineIcon.setAttribute('aria-hidden', 'true');
                mineCount.append(mineIcon, document.createTextNode(String(familyRanks[0].rank.mines)));
                boardInfo.append(gridSize, mineCount);

                family.append(heading, tiers, boardInfo);
                rankList.appendChild(family);
            });
        }

        function updateHelpGuide() {
            const dialog = document.querySelector('#helpModal [role="dialog"]');
            const isRanked = currentMode === 'ranked';
            const is3d = currentMode === '3d';
            const modeLabel = currentMode === 'ranked' ? 'MODE CLASSÉ'
                : currentMode === 'daily' ? 'DÉFI DU JOUR'
                    : currentMode === '3d' ? 'DÉMINEUR 3D'
                        : currentMode === 'custom' ? 'MODE SUR MESURE' : 'MODE CLASSIQUE';
            const title = isRanked ? 'Règles & rangs' : 'Règles du jeu';
            const guideLabel = currentMode === 'ranked' ? 'Guide du mode classé : règles et rangs'
                : currentMode === 'daily' ? 'Guide du défi du jour : règles'
                    : currentMode === '3d' ? 'Guide du démineur 3D : règles'
                        : currentMode === 'custom' ? 'Guide du mode sur mesure : règles'
                            : 'Guide du mode classique : règles';
            const helpButton = document.getElementById('helpButton');
            if (!dialog) return;

            dialog.classList.toggle('help-guide--ranked', isRanked);
            dialog.classList.toggle('help-guide--rules-only', !isRanked);
            document.getElementById('helpGuideMode').textContent = modeLabel;
            document.getElementById('helpModalTitle').textContent = title;
            document.getElementById('helpNeighborRule').innerHTML = is3d
                ? 'Chaque face a ses propres cases, même aux arêtes et aux coins. Le chiffre compte les mines des cases qui touchent cette case par un bord ou un coin, y compris sur les faces adjacentes.'
                : 'Le chiffre indique le nombre de mines parmi les 8&nbsp;cases voisines, diagonales comprises.';
            document.getElementById('rankedRule').innerHTML = gameState.rankedTier === RANKS.length - 1
                ? '<i class="fa-solid fa-ranking-star" aria-hidden="true"></i><span><strong>Démineur Top :</strong> grille 30×16, sans limite de temps. Ton temps au millième alimente le classement mondial.</span>'
                : '<i class="fa-solid fa-ranking-star" aria-hidden="true"></i><span><strong>Classé :</strong> le chrono démarre au premier clic. Gagne avant la limite affichée pour passer au rang suivant. Après la limite, tu peux finir la grille, mais le rang ne sera pas validé. Après Démineur I, Démineur Top ouvre le classement mondial.</span>';
            document.getElementById('helpSafeStartRule').innerHTML = is3d
                ? 'La case de départ et toutes ses voisines, même de l’autre côté d’une arête, sont sans mine.'
                : 'La case de départ et ses 8&nbsp;voisines sont sans mine.';
            document.getElementById('helpChordRule')?.classList.toggle('hidden', !is3d);
            updateKeyboardHelp();
            updateMouseHelp();
            if (helpButton) {
                helpButton.classList.toggle('is-ranked-guide', isRanked);
                helpButton.title = guideLabel;
                helpButton.setAttribute('aria-label', helpButton.title);
            }
        }

        function setAccountAuthStatus(message, state = 'error') {
            const status = document.getElementById('accountAuthStatus');
            status.textContent = message;
            status.dataset.state = state;
        }

        function updateAccountSubmitButton(isLoading = false) {
            const signup = accountAuthMode === 'signup';
            const submitButton = document.getElementById('accountSubmitButton');
            submitButton.innerHTML = isLoading
                ? `<i class="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i>${signup ? 'Création…' : 'Connexion…'}`
                : `${signup ? 'Créer mon compte' : 'Se connecter'} <i class="fa-solid fa-arrow-right ml-2" aria-hidden="true"></i>`;
            submitButton.setAttribute('aria-busy', String(isLoading));
        }

        function setAccountAuthMode(mode) {
            accountAuthMode = mode === 'login' ? 'login' : 'signup';
            const signup = accountAuthMode === 'signup';
            document.getElementById('accountSignupMode').classList.toggle('is-active', signup);
            document.getElementById('accountLoginMode').classList.toggle('is-active', !signup);
            document.getElementById('accountSignupMode').setAttribute('aria-pressed', String(signup));
            document.getElementById('accountLoginMode').setAttribute('aria-pressed', String(!signup));
            updateAccountSubmitButton();
            document.getElementById('accountPinInput').setAttribute('autocomplete', signup ? 'new-password' : 'current-password');
            setAccountAuthStatus('');
        }

        async function getSyntheticAccountEmail(username) {
            if (!window.crypto?.subtle) throw new Error('Utilise le site en HTTPS pour créer ton compte.');
            const config = getWorldLeaderboardConfig();
            if (!config) throw new Error('Supabase n’est pas configuré.');
            const canonical = username.trim().toLowerCase();
            const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical));
            const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
            return `u-${hash.slice(0, 40)}@${new URL(config.url).hostname}`;
        }

        function accountAuthErrorMessage(error) {
            const message = String(error?.message || '').toLowerCase();
            if (error?.status === 429) return 'Trop de tentatives. Attends quelques minutes avant de réessayer.';
            if (message.includes('username_taken') || message.includes('already registered') || message.includes('already exists') || message.includes('email_exists')) {
                return 'Ce pseudo est déjà utilisé. Choisis-en un autre ou connecte-toi.';
            }
            if (message.includes('invalid login') || message.includes('invalid_credentials') || error?.status === 400 && accountAuthMode === 'login') {
                return 'Pseudo ou PIN incorrect.';
            }
            if (message.includes('supabase n’est pas configuré') || message.includes('non configuré')) {
                return 'Le serveur de comptes doit d’abord être configuré. Consulte le guide de mise en service.';
            }
            return error?.message || 'Impossible de traiter la demande. Réessaie.';
        }

        async function fetchOwnAccountProfile() {
            const session = await ensureAccountSession();
            const userId = session.user?.id;
            if (!userId) throw new Error('Session de compte invalide.');
            const rows = await requestWorldLeaderboard(
                `profiles?select=id,username,game_data&id=eq.${encodeURIComponent(userId)}&limit=1`,
                {},
                true
            );
            if (!rows?.length) throw new Error('Profil du compte introuvable.');
            return rows[0];
        }

        async function activateAccountSession(session, { newAccount = false, username = '', legacyGameData = null } = {}) {
            storeAccountSession(session);
            const profile = await fetchOwnAccountProfile();
            const userId = profile.id;
            const accountStorageKey = `${STORAGE_KEYS.game}:${userId}`;
            const cachedData = readStoredGameData(accountStorageKey);
            const migrationOwner = readStorage(STORAGE_KEYS.legacyMigrationOwner);
            const remoteData = profile.game_data && typeof profile.game_data === 'object' && !Array.isArray(profile.game_data)
                ? profile.game_data
                : {};
            const hasRemoteData = Object.keys(remoteData).length > 0;
            const firstAccountOnDevice = !migrationOwner;
            const oldLocalData = firstAccountOnDevice
                ? (legacyGameData || readStoredGameData(STORAGE_KEYS.game))
                : null;
            const importLegacyData = firstAccountOnDevice && !hasRemoteData && oldLocalData;
            const useCachedData = !hasRemoteData && !importLegacyData && cachedData;
            const selectedData = newAccount
                ? (importLegacyData || createDefaultGameState())
                : (hasRemoteData ? remoteData : importLegacyData || cachedData || {});
            loadGameData({ ...selectedData, username: profile.username || username });
            accountDataLoaded = true;
            writeStorage(accountStorageKey, JSON.stringify(gameState));
            if (firstAccountOnDevice) {
                writeStorage(STORAGE_KEYS.legacyMigrationOwner, userId);
                removeStorage(STORAGE_KEYS.game);
            }
            normalizeTheme();
            updateSettingsUI();
            applySiteTheme(gameState.themeId);
            applySurfaceTheme(gameState.surfaceThemeId);
            applyGridTheme(gameState.gridThemeId);
            if (newAccount || importLegacyData || useCachedData) {
                saveGameData();
                await syncAccountGameData();
            }
            document.getElementById('accountPinInput').value = '';
            await refreshWorldLeaderboard();
            showMenuScreen();
        }

        async function submitAccountForm(event) {
            event.preventDefault();
            const username = document.getElementById('usernameInput').value.trim();
            const pin = document.getElementById('accountPinInput').value;
            const submitButton = document.getElementById('accountSubmitButton');
            if (!/^[A-Za-z0-9_-]{1,16}$/.test(username) || !/^\d{4}$/.test(pin)) {
                setAccountAuthStatus('Le pseudo doit contenir 1 à 16 lettres sans accent, chiffres, tirets ou _ ; le PIN contient quatre chiffres.');
                return;
            }
            submitButton.disabled = true;
            setAccountAuthStatus('');
            updateAccountSubmitButton(true);
            document.getElementById('accountSignupMode').disabled = true;
            document.getElementById('accountLoginMode').disabled = true;
            try {
                const legacyGameData = accountAuthMode === 'signup' && !readStorage(STORAGE_KEYS.legacyMigrationOwner)
                    ? JSON.parse(JSON.stringify(gameState))
                    : null;
                const email = await getSyntheticAccountEmail(username);
                const password = `Baiely!${pin}`;
                let payload;
                let isNewAccount = false;
                if (accountAuthMode === 'signup') {
                    payload = await requestSupabaseAuth('signup', {
                        method: 'POST',
                        body: JSON.stringify({ email, password, data: { username } })
                    });
                    isNewAccount = true;
                } else {
                    payload = await requestSupabaseAuth('token?grant_type=password', {
                        method: 'POST',
                        body: JSON.stringify({ email, password })
                    });
                }
                const session = parseAccountSession(payload);
                if (!session) {
                    setAccountAuthStatus('Confirmation e-mail activée : supprime ce compte en attente dans Supabase, désactive Confirm email, puis réessaie.');
                    return;
                }
                await activateAccountSession(session, { newAccount: isNewAccount, username, legacyGameData });
            } catch (error) {
                if (accountSession && !accountDataLoaded) storeAccountSession(null);
                setAccountAuthStatus(accountAuthErrorMessage(error));
            } finally {
                submitButton.disabled = false;
                document.getElementById('accountSignupMode').disabled = false;
                document.getElementById('accountLoginMode').disabled = false;
                updateAccountSubmitButton();
            }
        }

        async function restoreAccountSession() {
            try {
                await ensureAccountSession();
                await activateAccountSession(accountSession, { newAccount: false });
            } catch (error) {
                accountDataLoaded = false;
                storeAccountSession(null);
                setAccountAuthStatus('Ta session a expiré. Connecte-toi avec ton pseudo et ton PIN.');
                showUsernameScreen();
            }
        }

        document.getElementById('accountSignupMode').addEventListener('click', () => setAccountAuthMode('signup'));
        document.getElementById('accountLoginMode').addEventListener('click', () => setAccountAuthMode('login'));
        document.getElementById('usernameForm').addEventListener('submit', submitAccountForm);
        document.getElementById('accountPinInput').addEventListener('input', event => {
            const pinInput = event.currentTarget;
            const digitsOnly = pinInput.value.replace(/\D/g, '').slice(0, 4);
            if (pinInput.value !== digitsOnly) pinInput.value = digitsOnly;
        });

        async function logoutAccount() {
            await syncAccountGameData();
            if (accountSession?.access_token) {
                try { await requestSupabaseAuth('logout', { method: 'POST' }, accountSession.access_token); } catch (error) {}
            }
            accountDataLoaded = false;
            storeAccountSession(null);
            location.reload();
        }

        // Game Initializers
        function transitionGridView(outgoingElements, onComplete) {
            const gameScreen = document.getElementById('screenGame');
            if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
                onComplete();
                return;
            }

            const previousInertStates = outgoingElements.map(element => element.inert);
            outgoingElements.forEach(element => {
                element.inert = true;
                element.classList.remove('grid-view-enter');
                element.classList.add('grid-view-exit');
            });
            setTimeout(() => {
                const navigationStarted = gameScreen.classList.contains('hidden') ||
                    gameScreen.classList.contains('screen-transition-exit');
                outgoingElements.forEach((element, index) => {
                    element.inert = previousInertStates[index];
                    element.classList.remove('grid-view-exit');
                });
                if (!navigationStarted) onComplete();
            }, 120);
        }

        function showClassicGridSelection() {
            if (currentMode === 'custom') {
                openModal('customModal');
                return;
            }
            if (currentMode !== 'classic') return;
            boardGenerationId++;
            isGeneratingBoard = false;
            stopTimer();
            gameTimerPaused = false;

            const gameScreen = document.getElementById('screenGame');
            const gameHud = document.getElementById('gameHud');
            const gameRankInfo = document.getElementById('gameRankInfo');
            const gameStats = gameHud.children[1];
            const gameOnlyControls = Array.from(gameHud.querySelectorAll(':scope > div:nth-child(3) > button:not(#helpButton):not(#gameMenuButton):not(.hidden)'));
            const boardWrapper = document.getElementById('boardWrapper');
            const generationStatus = document.getElementById('logicGenerationStatus');
            const choices = document.getElementById('classicGridSelection');
            const endGamePanel = document.getElementById('endGamePanel');
            const wasPlayingOnBoard = !gameScreen.classList.contains('hidden') &&
                !gameScreen.classList.contains('grid-selection-active') &&
                !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

            const enterSelection = animate => {
                classicGridChosen = false;
                generationStatus.classList.add('hidden');
                document.getElementById('gameModeTitle').textContent = 'Mode Classique';
                gameRankInfo.textContent = 'Choisis une grille';
                document.getElementById('minesCountDisplay').textContent = '';
                document.getElementById('timerDisplay').textContent = '';
                gameHud.classList.remove('game-ended', 'game-lost', 'game-won', 'game-time-expired', 'ranked-time-expired');
                document.getElementById('gameBrandIcon').className = 'fa-solid fa-bomb';
                endGamePanel.classList.add('hidden');
                showGameScreen();

                if (animate) {
                    gameRankInfo.classList.remove('grid-view-enter');
                    choices.classList.remove('grid-view-enter');
                    void choices.offsetWidth;
                    gameRankInfo.classList.add('grid-view-enter');
                    choices.classList.add('grid-view-enter');
                }
                document.querySelector('#classicGridChoices [data-classic-difficulty]')?.focus({ preventScroll: true });
            };

            if (!wasPlayingOnBoard) {
                enterSelection(false);
                return;
            }

            transitionGridView([
                gameRankInfo,
                gameStats,
                ...gameOnlyControls,
                ...(endGamePanel.classList.contains('hidden') ? [] : [endGamePanel]),
                boardWrapper,
                generationStatus
            ], () => enterSelection(true));
        }

        function changeGridSelection() {
            if (currentMode === '3d') show3DGridSelection();
            else showClassicGridSelection();
        }

        function selectClassicDifficulty(difficulty) {
            const gameScreen = document.getElementById('screenGame');
            if (gameScreen.classList.contains('grid-selection-active') && !gameScreen.classList.contains('hidden')) {
                const gameRankInfo = document.getElementById('gameRankInfo');
                const choices = document.getElementById('classicGridSelection');
                transitionGridView([gameRankInfo, choices], () => {
                    nextBoardRefreshMotion = 'grid';
                    startGameMode('classic', difficulty);
                });
                return;
            }
            startGameMode('classic', difficulty);
        }

        function startGameMode(mode, difficulty = null) {
            currentMode = mode;
            if (mode === 'classic') {
                const presets = {
                    easy: { label: 'Facile', cols: 9, rows: 9, mines: 10 },
                    logic: { label: 'Intermédiaire', cols: 12, rows: 10, mines: 15 },
                    standard: { label: 'Standard', cols: 16, rows: 16, mines: 40 },
                    expert: { label: 'Expert', cols: 30, rows: 16, mines: 99 }
                };
                if (!presets[difficulty]) {
                    showClassicGridSelection();
                    return;
                }
                classicGridChosen = true;
                classicDifficulty = difficulty;
                writeStorage(STORAGE_KEYS.classicDifficulty, classicDifficulty);
                const preset = presets[classicDifficulty];
                boardCols = preset.cols; boardRows = preset.rows; mineCount = preset.mines; timeLimitSec = 240;
                document.getElementById('gameModeTitle').textContent = "Mode Classique";
                document.getElementById('gameRankInfo').textContent = `Difficulté ${preset.label} (${preset.cols}×${preset.rows} · ${preset.mines} mines)`;
                document.querySelectorAll('[data-classic-difficulty]').forEach(button => {
                    const selected = button.dataset.classicDifficulty === classicDifficulty;
                    button.classList.toggle('ring-2', selected);
                    button.classList.toggle('ring-cyan-400', selected);
                    button.setAttribute('aria-pressed', String(selected));
                });
            } else classicGridChosen = false;
            showGameScreen();
            initNewGame();
        }

        function show3DGridSelection() {
            currentMode = '3d';
            classicGridChosen = false;
            threeDGridChosen = false;
            boardGenerationId++;
            isGeneratingBoard = false;
            cancel3DCubeDrag();
            cancel3DRotationAnimation();
            clearHeldRevealInputs();
            stopTimer();
            gameTimerPaused = false;
            resetLogicGenerationStatus();
            document.getElementById('gameModeTitle').textContent = 'Démineur 3D';
            document.getElementById('gameRankInfo').textContent = 'Choisis une forme et une taille';
            document.getElementById('minesCountDisplay').textContent = '';
            document.getElementById('timerDisplay').textContent = '';
            document.getElementById('endGamePanel').classList.add('hidden');
            document.getElementById('gameHud').classList.remove('game-ended', 'game-lost', 'game-won', 'game-time-expired', 'ranked-time-expired');
            document.getElementById('gameBrandIcon').className = 'fa-solid fa-cube';
            document.querySelectorAll('[data-3d-preset]').forEach(button => {
                const selected = button.dataset['3dPreset'] === active3DPresetId;
                button.setAttribute('aria-pressed', String(selected));
                const preset = THREE_D_PRESETS[button.dataset['3dPreset']];
                const caseCount = build3DCellGroups(build3DCellLayout(preset)).length;
                const presetMineCount = Math.max(1, Math.round(caseCount * preset.density));
                button.querySelector('small').textContent = preset.detail;
                button.querySelector('[data-preset-stats]').textContent = `${caseCount} cases · ${presetMineCount} mines`;
                render3DPresetPreview(button, preset);
            });
            showGameScreen();
        }

        function select3DGrid(presetId) {
            if (!THREE_D_PRESETS[presetId]) return;
            const gameScreen = document.getElementById('screenGame');
            if (gameScreen.classList.contains('grid-selection-active') && !gameScreen.classList.contains('hidden')) {
                const gameRankInfo = document.getElementById('gameRankInfo');
                const choices = document.getElementById('threeDGridSelection');
                transitionGridView([gameRankInfo, choices], () => {
                    nextBoardRefreshMotion = 'grid';
                    start3DMode(presetId);
                });
                return;
            }
            start3DMode(presetId);
        }

        function start3DMode(presetId = active3DPresetId) {
            currentMode = '3d';
            classicGridChosen = false;
            threeDGridChosen = true;
            active3DPresetId = THREE_D_PRESETS[presetId] ? presetId : 'cube5';
            active3DPreset = THREE_D_PRESETS[active3DPresetId];
            rebuild3DLayout(active3DPreset);
            reset3DRotation();
            const maxDimension = Math.max(THREE_D_DIMENSIONS.x, THREE_D_DIMENSIONS.y, THREE_D_DIMENSIONS.z);
            boardCols = maxDimension;
            boardRows = maxDimension;
            mineCount = THREE_D_MINE_COUNT;
            timeLimitSec = 0;
            document.getElementById('gameModeTitle').textContent = 'Démineur 3D';
            document.getElementById('gameRankInfo').textContent = `${active3DPreset.name} · ${THREE_D_LOGICAL_CELLS.length} cases · ${THREE_D_MINE_COUNT} mines`;
            document.getElementById('gameBrandIcon').className = `fa-solid ${active3DPreset.icon}`;
            showGameScreen();
            initNewGame();
        }

        function startDailyChallenge() {
            currentMode = 'daily';
            classicGridChosen = false;
            activeDailyDateKey = getDailyDateKey();
            boardCols = 12;
            boardRows = 10;
            mineCount = 20;
            timeLimitSec = 180;
            document.getElementById('gameModeTitle').textContent = 'Défi du jour';
            document.getElementById('gameRankInfo').textContent = 'Commence sur la case centrale éclairée';
            showGameScreen();
            initNewGame();
        }

        function startRankedMatch() {
            currentMode = 'ranked';
            classicGridChosen = false;
            const rank = RANKS[gameState.rankedTier];
            boardCols = rank.cols;
            boardRows = rank.rows;
            mineCount = rank.mines;
            timeLimitSec = rank.timeLimit;
            document.getElementById('gameModeTitle').textContent = `Classé · ${rank.name}`;
            const targetTime = rank.leaderboard
                ? 'sans limite · chrono au millième'
                : `${Math.floor(rank.timeLimit / 60)}:${String(rank.timeLimit % 60).padStart(2, '0')} max`;
            const rankInfo = `${rank.cols}×${rank.rows} · ${rank.mines} mines · ${targetTime}`;
            const rankInfoElement = document.getElementById('gameRankInfo');
            rankInfoElement.dataset.matchInfo = rankInfo;
            rankInfoElement.textContent = rankInfo;
            showGameScreen();
            initNewGame();
        }

        document.getElementById('customForm').addEventListener('submit', (e) => {
            e.preventDefault();
            currentMode = 'custom';
            classicGridChosen = false;
            boardCols = parseInt(document.getElementById('customCols').value);
            boardRows = parseInt(document.getElementById('customRows').value);
            mineCount = parseInt(document.getElementById('customMines').value);
            
            const maxAllowed = Math.min(Math.floor((boardCols * boardRows) * 0.7), boardCols * boardRows - 9);
            if (mineCount > maxAllowed) mineCount = maxAllowed;
            document.getElementById('customMinesVal').textContent = String(mineCount);

            document.getElementById('gameModeTitle').textContent = "Sur Mesure 🛠️";
            document.getElementById('gameRankInfo').textContent = `${boardCols}×${boardRows} • ${mineCount} mines`;

            closeModal('customModal');
            showGameScreen();
            initNewGame();
        });

        function returnToMenu() {
            boardGenerationId++;
            isGeneratingBoard = false;
            cancel3DCubeDrag();
            cancel3DRotationAnimation();
            stopTimer();
            gameTimerPaused = false;
            closeAllModals();
            showMenuScreen();
        }

        function initNewGame() {
            clearHeldRevealInputs();
            cancel3DCubeDrag();
            const shouldAnimateBoard = animateNextBoardRefresh;
            const boardRefreshMotion = nextBoardRefreshMotion;
            animateNextBoardRefresh = false;
            nextBoardRefreshMotion = 'quick';
            boardGenerationId++;
            isGeneratingBoard = false;
            if (boardRefreshAnimationTimer !== null) clearTimeout(boardRefreshAnimationTimer);
            boardRefreshAnimationTimer = null;
            const boardWrapper = document.getElementById('boardWrapper');
            boardWrapper.classList.remove('board-refreshing', 'board-grid-enter');
            stopTimer();
            gameTimerPaused = false;
            gameOver = false;
            gameWon = false;
            gameStarted = false;
            rankedTimeExpired = false;
            timeElapsed = 0;
            timeElapsedMs = 0;
            document.getElementById('boardWrapper').classList.remove('mine-impact');
            document.getElementById('game3dArena').classList.remove('mine3d-impact', 'mine3d-secured');
            document.getElementById('gameHud').classList.remove('game-ended', 'game-lost', 'game-won', 'game-time-expired', 'ranked-time-expired');
            document.getElementById('gameBrandIcon').className = currentMode === '3d' ? `fa-solid ${active3DPreset.icon}` : 'fa-solid fa-bomb';
            document.getElementById('endGamePanel').classList.add('hidden');
            cancelRankTransition();
            document.getElementById('winCelebration').replaceChildren();
            resetLogicGenerationStatus();
            flagsLeft = mineCount;
            document.getElementById('timerDisplay').textContent = "000";
            document.getElementById('minesCountDisplay').textContent = String(flagsLeft).padStart(2, '0');

            board = [];
            for (let r = 0; r < boardRows; r++) {
                let row = [];
                for (let c = 0; c < boardCols; c++) {
                    row.push({ mine: false, revealed: false, flagged: false, count: 0 });
                }
                board.push(row);
            }
            board3d = currentMode === '3d'
                ? THREE_D_LOGICAL_CELLS.map(() => ({ mine: false, revealed: false, flagged: false, count: 0, playable: true }))
                : [];
            if (currentMode === '3d') update3DRotation();
            adjustTileSize();
            renderBoard();
            if (shouldAnimateBoard) {
                const gameHud = document.getElementById('gameHud');
                boardWrapper.classList.remove('board-refreshing', 'board-grid-enter');
                const hudElements = [
                    document.getElementById('gameRankInfo'),
                    gameHud.children[1],
                    ...Array.from(gameHud.querySelectorAll(':scope > div:nth-child(3) > button:not(#helpButton):not(#gameMenuButton):not(.hidden)'))
                ];
                hudElements.forEach(element => element.classList.remove('grid-view-enter'));
                void boardWrapper.offsetWidth;
                if (boardRefreshMotion === 'grid') {
                    boardWrapper.classList.add('board-grid-enter');
                    hudElements.forEach(element => element.classList.add('grid-view-enter'));
                } else {
                    const centerR = (boardRows - 1) / 2;
                    const centerC = (boardCols - 1) / 2;
                    for (let r = 0; r < boardRows; r++) for (let c = 0; c < boardCols; c++) {
                        const tile = document.getElementById(`cell-${r}-${c}`);
                        const wave = Math.abs(r - centerR) + Math.abs(c - centerC);
                        tile?.style.setProperty('--board-refresh-delay', `${Math.round(Math.min(wave, 22) * 6)}ms`);
                    }
                    boardWrapper.classList.add('board-refreshing');
                    boardRefreshAnimationTimer = setTimeout(() => {
                        finishBoardRefreshAnimation();
                    }, 650);
                }
            }
            if (!activeModalId) {
                if (currentMode === '3d') document.querySelector('#mine3dCube .mine3d-cell')?.focus({ preventScroll: true });
                else document.getElementById(rovingCellId)?.focus({ preventScroll: true });
            }
        }

        function finishBoardRefreshAnimation() {
            if (boardRefreshAnimationTimer !== null) clearTimeout(boardRefreshAnimationTimer);
            boardRefreshAnimationTimer = null;
            document.getElementById('boardWrapper')?.classList.remove('board-refreshing');
            document.querySelectorAll('#gameBoard .tile').forEach(tile => {
                tile.style.removeProperty('--board-refresh-delay');
            });
        }

        function getGridZoomScale(step = gridZoomStep) {
            return 1 + step * GRID_ZOOM_STEP_SIZE;
        }

        function getGridZoomTileSize(maxFitTileSize, step = gridZoomStep) {
            const fitSize = Math.max(0.1, maxFitTileSize);
            const referenceSize = Math.min(50, fitSize * 0.9); // Keep a little room for zoom-in while staying within the viewport.
            const minTileSize = Math.min(12, fitSize);
            return Math.min(fitSize, Math.max(minTileSize, referenceSize * getGridZoomScale(step)));
        }

        function getNextGridZoomStep(direction, maxFitTileSize) {
            const currentSize = getGridZoomTileSize(maxFitTileSize);
            if (direction > 0) {
                const nextStep = gridZoomStep + 1;
                return getGridZoomTileSize(maxFitTileSize, nextStep) > currentSize + 0.01 ? nextStep : null;
            }
            if (direction < 0 && gridZoomStep > MIN_GRID_ZOOM_STEP) {
                const targetSize = currentSize * (1 - GRID_ZOOM_STEP_SIZE);
                const referenceSize = Math.min(50, Math.max(0.1, maxFitTileSize) * 0.9);
                const idealStep = (targetSize / referenceSize - 1) / GRID_ZOOM_STEP_SIZE;
                const highestLowerStep = gridZoomStep - 1;
                const candidates = [...new Set([
                    Math.floor(idealStep),
                    Math.ceil(idealStep),
                    MIN_GRID_ZOOM_STEP,
                    highestLowerStep
                ].map(step => Math.max(MIN_GRID_ZOOM_STEP, Math.min(highestLowerStep, step))))];
                const nextStep = candidates
                    .filter(Number.isSafeInteger)
                    .map(step => ({ step, size: getGridZoomTileSize(maxFitTileSize, step) }))
                    .filter(candidate => candidate.size < currentSize - 0.01)
                    .sort((a, b) => Math.abs(a.size - targetSize) - Math.abs(b.size - targetSize))[0];
                return nextStep?.step ?? null;
            }
            return null;
        }

        function updateGridZoomControls(maxFitTileSize) {
            const zoomOutButton = document.getElementById('gridZoomOutButton');
            const zoomInButton = document.getElementById('gridZoomInButton');
            if (!zoomOutButton || !zoomInButton) return;

            const zoomOutStep = getNextGridZoomStep(-1, maxFitTileSize);
            const zoomInStep = getNextGridZoomStep(1, maxFitTileSize);
            zoomOutButton.disabled = zoomOutStep === null;
            zoomInButton.disabled = zoomInStep === null;
            if (zoomOutStep === null) delete zoomOutButton.dataset.nextZoomStep;
            else zoomOutButton.dataset.nextZoomStep = String(zoomOutStep);
            if (zoomInStep === null) delete zoomInButton.dataset.nextZoomStep;
            else zoomInButton.dataset.nextZoomStep = String(zoomInStep);

            const zoomPercent = Math.round(getGridZoomScale() * 100);
            zoomOutButton.title = `Réduire le zoom de la grille (${zoomPercent} %)`;
            zoomInButton.title = `Agrandir la grille (${zoomPercent} %)`;
            const announcement = document.getElementById('gridZoomAnnouncement');
            if (announcement) announcement.textContent = `Zoom de la grille : ${zoomPercent} %`;
        }

        function changeGridZoom(direction) {
            if (currentMode === '3d') return;
            const step = Math.sign(Number(direction));
            if (!step) return;
            const zoomButton = document.getElementById(step > 0 ? 'gridZoomInButton' : 'gridZoomOutButton');
            if (zoomButton?.disabled) return;
            const nextStep = Number.parseInt(zoomButton?.dataset.nextZoomStep ?? '', 10);
            if (!Number.isSafeInteger(nextStep)) return;
            if (nextStep === gridZoomStep) return;

            gridZoomStep = nextStep;
            writeStorage(STORAGE_KEYS.gridZoom, String(gridZoomStep));
            adjustTileSize();
        }

        function adjustTileSize() {
            const wrapper = document.getElementById('boardWrapper');
            const arena = document.getElementById('screenGame');
            if (!wrapper || !arena || arena.classList.contains('hidden') || arena.classList.contains('grid-selection-active')) return;

            if (currentMode === '3d') {
                const viewportWidth = window.visualViewport ? window.visualViewport.width : window.innerWidth;
                const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
                const bodyStyle = getComputedStyle(document.body);
                const main = arena.closest('main');
                const mainStyle = main ? getComputedStyle(main) : null;
                const hud = document.getElementById('gameHud');
                const hudStyle = getComputedStyle(hud);
                const arenaStyle = getComputedStyle(document.getElementById('game3dArena'));
                const rotationBar = document.querySelector('.mine3d-rotation-bar');
                const cubeDisplay = document.querySelector('.mine3d-cube-display');
                const arenaVerticalChrome = parseFloat(arenaStyle.paddingTop) + parseFloat(arenaStyle.paddingBottom) + parseFloat(arenaStyle.borderTopWidth) + parseFloat(arenaStyle.borderBottomWidth);
                const arenaHorizontalChrome = parseFloat(arenaStyle.paddingLeft) + parseFloat(arenaStyle.paddingRight) + parseFloat(arenaStyle.borderLeftWidth) + parseFloat(arenaStyle.borderRightWidth);
                const bodyVerticalPadding = parseFloat(bodyStyle.paddingTop) + parseFloat(bodyStyle.paddingBottom);
                const bodyHorizontalPadding = parseFloat(bodyStyle.paddingLeft) + parseFloat(bodyStyle.paddingRight);
                const mainVerticalPadding = mainStyle ? parseFloat(mainStyle.paddingTop) + parseFloat(mainStyle.paddingBottom) : 0;
                const hudMarginBottom = parseFloat(hudStyle.marginBottom) || 0;
                const displayGap = parseFloat(getComputedStyle(cubeDisplay).rowGap) || 0;
                const bodyGap = parseFloat(bodyStyle.rowGap) || 0;
                const availableHeight = viewportHeight - bodyVerticalPadding - bodyGap - mainVerticalPadding - hud.getBoundingClientRect().height - hudMarginBottom - arenaVerticalChrome - rotationBar.getBoundingClientRect().height - displayGap - 10;
                const availablePanelWidth = Math.max(180, Math.min(520, arena.clientWidth - arenaHorizontalChrome));
                const availableWidth = Math.min(440, availablePanelWidth, viewportWidth - bodyHorizontalPadding - arenaHorizontalChrome);
                const viewportSize = Math.max(180, Math.min(availableWidth, availableHeight));
                const gap = 3;
                const maxCubeSize = (viewportSize - 12) / 2.15;
                const maxDimension = Math.max(THREE_D_DIMENSIONS.x, THREE_D_DIMENSIONS.y, THREE_D_DIMENSIONS.z);
                const cellSize = Math.max(8, Math.min(50, (maxCubeSize - gap * (maxDimension - 1) - 2) / maxDimension));
                const pitch = cellSize + gap;
                const cubeSize = maxDimension * pitch;
                const cube = document.getElementById('mine3dCube');
                document.getElementById('mine3dViewport').style.width = `${viewportSize}px`;
                cube.style.setProperty('--mine3d-cell-size', `${cellSize}px`);
                cube.style.setProperty('--mine3d-cell-gap', `${gap}px`);
                cube.style.setProperty('--mine3d-pitch', `${pitch}px`);
                cube.style.setProperty('--mine3d-cube-size', `${cubeSize}px`);
                position3DBoardCells();
                update3DRotation();
                return;
            }

            const viewportWidth = window.visualViewport ? window.visualViewport.width : window.innerWidth;
            const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
            const header = document.getElementById('appHeader');
            const main = arena.closest('main');
            const hud = arena.firstElementChild;
            const boardElement = document.getElementById('gameBoard');
            const belowBoardElements = [document.getElementById('logicGenerationStatus')];
            const headerHeight = header ? header.getBoundingClientRect().height : 0;
            const hudHeight = hud ? hud.getBoundingClientRect().height : 0;
            const mainStyle = main ? getComputedStyle(main) : null;
            const wrapperStyle = getComputedStyle(wrapper);
            const boardStyle = getComputedStyle(boardElement);
            const bodyStyle = getComputedStyle(document.body);
            const bodyHorizontalPadding = parseFloat(bodyStyle.paddingLeft) + parseFloat(bodyStyle.paddingRight);
            const outerWidth = Math.max(100, viewportWidth - bodyHorizontalPadding - 16);
            const bodyVerticalPadding = parseFloat(bodyStyle.paddingTop) + parseFloat(bodyStyle.paddingBottom);
            const bodyGap = parseFloat(bodyStyle.rowGap) || 0;
            const mainVerticalPadding = mainStyle ? parseFloat(mainStyle.paddingTop) + parseFloat(mainStyle.paddingBottom) : 0;
            const hudBottomMargin = parseFloat(getComputedStyle(hud).marginBottom) || 0;
            const belowBoardHeight = belowBoardElements.reduce((total, element) => {
                if (!element || !element.getClientRects().length) return total;
                const style = getComputedStyle(element);
                return total + element.getBoundingClientRect().height + (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
            }, 0);
            const outerHeight = Math.max(100, viewportHeight - bodyVerticalPadding - bodyGap - headerHeight - mainVerticalPadding - hudHeight - hudBottomMargin - belowBoardHeight - 8);
            const wrapperHorizontalChrome = parseFloat(wrapperStyle.paddingLeft) + parseFloat(wrapperStyle.paddingRight) + parseFloat(wrapperStyle.borderLeftWidth) + parseFloat(wrapperStyle.borderRightWidth);
            const wrapperVerticalChrome = parseFloat(wrapperStyle.paddingTop) + parseFloat(wrapperStyle.paddingBottom) + parseFloat(wrapperStyle.borderTopWidth) + parseFloat(wrapperStyle.borderBottomWidth);
            const boardHorizontalChrome = parseFloat(boardStyle.paddingLeft) + parseFloat(boardStyle.paddingRight) + parseFloat(boardStyle.borderLeftWidth) + parseFloat(boardStyle.borderRightWidth);
            const boardVerticalChrome = parseFloat(boardStyle.paddingTop) + parseFloat(boardStyle.paddingBottom) + parseFloat(boardStyle.borderTopWidth) + parseFloat(boardStyle.borderBottomWidth);
            const gapX = parseFloat(boardStyle.columnGap) || 0;
            const gapY = parseFloat(boardStyle.rowGap) || 0;
            const tileWidth = (outerWidth - wrapperHorizontalChrome - boardHorizontalChrome - gapX * (boardCols - 1)) / boardCols;
            const tileHeight = (outerHeight - wrapperVerticalChrome - boardVerticalChrome - gapY * (boardRows - 1)) / boardRows;
            const maxFitTileSize = Math.max(0.1, Math.min(tileWidth, tileHeight));
            const calculatedSize = getGridZoomTileSize(maxFitTileSize);

            wrapper.style.width = 'max-content';
            wrapper.style.maxWidth = outerWidth + 'px';
            wrapper.style.maxHeight = outerHeight + 'px';
            wrapper.style.overflow = 'hidden';
            boardElement.style.gridTemplateColumns = `repeat(${boardCols}, var(--tile-size))`;
            document.documentElement.style.setProperty('--tile-size', calculatedSize + 'px');
            updateGridZoomControls(maxFitTileSize);
            requestAnimationFrame(resizeFxCanvas);
        }

        function nextSeededBoardRandom() {
            seededBoardRandomState = (seededBoardRandomState + 0x6D2B79F5) >>> 0;
            let value = seededBoardRandomState;
            value = Math.imul(value ^ (value >>> 15), value | 1);
            value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
            return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
        }

        function getDailyDateKey() {
            const parts = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit'
            }).formatToParts(new Date());
            const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
            return `${values.year}-${values.month}-${values.day}`;
        }

        function updateCustomMineLimit() {
            const cols = Number(document.getElementById('customCols').value);
            const rows = Number(document.getElementById('customRows').value);
            const mines = document.getElementById('customMines');
            const maximum = Math.min(Math.floor(cols * rows * 0.7), cols * rows - 9);
            mines.max = String(maximum);
            if (Number(mines.value) > maximum) mines.value = String(maximum);
            document.getElementById('customMinesVal').textContent = mines.value;
        }

        function seedBoardFromKey(seedKey) {
            let seed = 2166136261;
            for (let i = 0; i < seedKey.length; i++) seed = Math.imul(seed ^ seedKey.charCodeAt(i), 16777619);
            seededBoardRandomState = seed >>> 0 || 1;
        }

        function seedDailyBoard() {
            const dateKey = activeDailyDateKey || getDailyDateKey();
            seedBoardFromKey(dateKey);
        }

        function isBoardLogicallySolvable(firstR, firstC) {
            const inferredMines = new Set();
            const revealed = new Set();
            const cellId = (r, c) => r * boardCols + c;
            const reveal = (r, c) => {
                const stack = [[r, c]];
                while (stack.length) {
                    const [row, col] = stack.pop();
                    const id = cellId(row, col);
                    if (revealed.has(id) || inferredMines.has(id) || board[row][col].mine) continue;
                    revealed.add(id);
                    if (board[row][col].count === 0) {
                        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                            const nr = row + dr, nc = col + dc;
                            if (nr >= 0 && nr < boardRows && nc >= 0 && nc < boardCols) stack.push([nr, nc]);
                        }
                    }
                }
            };
            reveal(firstR, firstC);
            const safeTarget = boardCols * boardRows - mineCount;
            while (revealed.size < safeTarget) {
                const constraints = [];
                const unknownCells = [];
                for (const id of revealed) {
                    const r = Math.floor(id / boardCols), c = id % boardCols;
                    let remaining = board[r][c].count;
                    const hidden = new Set();
                    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                        const nr = r + dr, nc = c + dc;
                        if (nr < 0 || nr >= boardRows || nc < 0 || nc >= boardCols) continue;
                        const neighborId = cellId(nr, nc);
                        if (inferredMines.has(neighborId)) remaining--;
                        else if (!revealed.has(neighborId)) hidden.add(neighborId);
                    }
                    if (hidden.size) constraints.push({ cells: hidden, remaining });
                }
                const safe = new Set(), mines = new Set();
                for (let id = 0; id < boardCols * boardRows; id++) {
                    if (!revealed.has(id) && !inferredMines.has(id)) unknownCells.push(id);
                }
                const remainingGlobalMines = mineCount - inferredMines.size;
                if (remainingGlobalMines === 0) for (const id of unknownCells) safe.add(id);
                if (remainingGlobalMines === unknownCells.length) for (const id of unknownCells) mines.add(id);
                for (const constraint of constraints) {
                    if (constraint.remaining === 0) for (const id of constraint.cells) safe.add(id);
                    if (constraint.remaining === constraint.cells.size) for (const id of constraint.cells) mines.add(id);
                }
                for (let i = 0; i < constraints.length; i++) for (let j = 0; j < constraints.length; j++) {
                    if (i === j) continue;
                    const a = constraints[i], b = constraints[j];
                    if (a.cells.size >= b.cells.size) continue;
                    let subset = true;
                    for (const id of a.cells) if (!b.cells.has(id)) { subset = false; break; }
                    if (!subset) continue;
                    const difference = new Set([...b.cells].filter(id => !a.cells.has(id)));
                    const count = b.remaining - a.remaining;
                    if (count === 0) for (const id of difference) safe.add(id);
                    if (count === difference.size) for (const id of difference) mines.add(id);
                }
                let progressed = false;
                for (const id of mines) if (!inferredMines.has(id)) { inferredMines.add(id); progressed = true; }
                for (const id of safe) if (!revealed.has(id) && !inferredMines.has(id)) {
                    if (board[Math.floor(id / boardCols)][id % boardCols].mine) return false;
                    reveal(Math.floor(id / boardCols), id % boardCols);
                    progressed = true;
                }
                if (!progressed) return false;
            }
            return true;
        }

        const MAX_LOGIC_GENERATION_ATTEMPTS = 500;

        function updateLogicGenerationStatus(message, failed = false) {
            const status = document.getElementById('logicGenerationStatus');
            if (!status) return;
            const icon = status.querySelector('i');
            const label = status.querySelector('span');
            if (label) label.textContent = message;
            if (icon) icon.className = failed ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-spinner fa-spin';
            status.style.color = failed ? '#fbbf24' : '';
            status.classList.remove('hidden');
        }

        function resetLogicGenerationStatus() {
            const status = document.getElementById('logicGenerationStatus');
            if (!status) return;
            status.classList.add('hidden');
            status.style.color = '';
            const icon = status.querySelector('i');
            if (icon) icon.className = 'fa-solid fa-spinner fa-spin';
        }

        async function placeMines(firstR, firstC, generationId) {
            const random = currentMode === 'daily' ? nextSeededBoardRandom : Math.random;
            const boardCenter = { r: Math.floor(boardRows / 2), c: Math.floor(boardCols / 2) };
            if (currentMode === 'daily') seedDailyBoard();
            const fixedCenterStart = currentMode === 'daily';
            const safeR = fixedCenterStart ? boardCenter.r : firstR;
            const safeC = fixedCenterStart ? boardCenter.c : firstC;
            let attempt = 0;
            while (generationId === boardGenerationId && attempt < MAX_LOGIC_GENERATION_ATTEMPTS) {
                attempt++;
                for (const row of board) for (const cell of row) { cell.mine = false; cell.count = 0; }
                const candidates = [];
                for (let r = 0; r < boardRows; r++) for (let c = 0; c < boardCols; c++) {
                    if (Math.abs(r - safeR) <= 1 && Math.abs(c - safeC) <= 1) continue;
                    candidates.push({ r, c });
                }
                for (let i = candidates.length - 1; i > 0; i--) {
                    const j = Math.floor(random() * (i + 1));
                    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
                }
                for (let i = 0; i < mineCount && i < candidates.length; i++) {
                    const { r, c } = candidates[i];
                    board[r][c].mine = true;
                }
                for (let r = 0; r < boardRows; r++) for (let c = 0; c < boardCols; c++) {
                    if (board[r][c].mine) continue;
                    let minesNear = 0;
                    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                        const nr = r + dr, nc = c + dc;
                        if (nr >= 0 && nr < boardRows && nc >= 0 && nc < boardCols && board[nr][nc].mine) minesNear++;
                    }
                    board[r][c].count = minesNear;
                }
                const solverStartR = fixedCenterStart ? safeR : firstR;
                const solverStartC = fixedCenterStart ? safeC : firstC;
                if (isBoardLogicallySolvable(solverStartR, solverStartC)) return true;
                if (attempt % 5 === 0) {
                    updateLogicGenerationStatus(`Recherche d’une grille résoluble sans deviner… (${attempt} essais)`);
                }
                await new Promise(resolve => setTimeout(resolve, 0));
            }
            return false;
        }
        function updateGameTimer() {
            if (!timerInterval || gameOver) return;
            const elapsedMs = Math.max(0, Math.floor(performance.now() - timerStartedAt));
            const hasDailyTimeLimit = currentMode === 'daily';
            const hasRankedTimeLimit = currentMode === 'ranked' && Number.isFinite(timeLimitSec);
            timeElapsedMs = hasDailyTimeLimit ? Math.min(elapsedMs, timeLimitSec * 1000) : elapsedMs;
            const elapsed = Math.floor(timeElapsedMs / 1000);
            const displayElapsed = hasDailyTimeLimit ? Math.min(elapsed, timeLimitSec) : elapsed;
            if (displayElapsed !== timeElapsed) {
                timeElapsed = displayElapsed;
            }
            const timerDisplay = document.getElementById('timerDisplay');
            const preciseRankedTimer = currentMode === 'ranked' && RANKS[gameState.rankedTier]?.leaderboard;
            timerDisplay.textContent = preciseRankedTimer
                ? formatRankedTime(timeElapsedMs)
                : String(timeElapsed).padStart(3, '0');
            timerDisplay.setAttribute('aria-label', rankedTimeExpired
                ? `Temps dépassé, ${timeElapsed} secondes écoulées`
                : preciseRankedTimer ? 'Temps écoulé, précision à la milliseconde' : 'Temps écoulé en secondes');
            if (hasRankedTimeLimit && elapsedMs >= timeLimitSec * 1000 && !rankedTimeExpired) {
                rankedTimeExpired = true;
                document.getElementById('gameHud').classList.add('ranked-time-expired');
            }
            if (hasDailyTimeLimit && elapsedMs >= timeLimitSec * 1000) {
                stopTimer();
                revealAllMines();
                endGame(false, "Temps Écoulé !");
            }
        }

        function formatRankedTime(milliseconds) {
            const safeMilliseconds = Math.max(0, Math.floor(milliseconds));
            const minutes = Math.floor(safeMilliseconds / 60000);
            const seconds = Math.floor(safeMilliseconds / 1000) % 60;
            const remainder = safeMilliseconds % 1000;
            return `${minutes}:${String(seconds).padStart(2, '0')}.${String(remainder).padStart(3, '0')}`;
        }

        function startTimer() {
            if (timerInterval || gameOver) return;
            gameStarted = true;
            timerStartedAt = performance.now() - timeElapsedMs;
            const intervalMs = currentMode === 'ranked' && RANKS[gameState.rankedTier]?.leaderboard ? 25 : 250;
            timerInterval = setInterval(updateGameTimer, intervalMs);
            updateGameTimer();
        }

        function pauseGameTimer() {
            if (!timerInterval || gameOver) return false;
            updateGameTimer();
            if (!timerInterval || gameOver) return false;
            stopTimer();
            gameTimerPaused = true;
            return true;
        }

        function resumeGameTimer() {
            if (!gameTimerPaused || document.getElementById('screenGame').classList.contains('hidden')) return;
            gameTimerPaused = false;
            if (!gameOver) startTimer();
        }

        function stopTimer() {
            if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
        }

        function renderBoard() {
            if (currentMode === '3d') {
                render3DBoard();
                return;
            }
            const gb = document.getElementById('gameBoard');
            gb.style.gridTemplateColumns = `repeat(${boardCols}, var(--tile-size))`;
            const boardSize = `${boardRows}x${boardCols}`;
            if (gb.dataset.boardSize !== boardSize) {
                gb.replaceChildren();
                rovingCellId = 'cell-0-0';
                const fragment = document.createDocumentFragment();
                for (let r = 0; r < boardRows; r++) {
                    for (let c = 0; c < boardCols; c++) {
                        const cellEl = document.createElement('button');
                        cellEl.type = 'button';
                        cellEl.id = `cell-${r}-${c}`;
                        cellEl.dataset.row = String(r);
                        cellEl.dataset.col = String(c);
                        setGridSkinOffset(cellEl, r, c);
                        cellEl.className = 'tile tile-hidden';
                        cellEl.tabIndex = cellEl.id === rovingCellId ? 0 : -1;
                        fragment.appendChild(cellEl);
                    }
                }
                gb.appendChild(fragment);
                gb.dataset.boardSize = boardSize;
            }

            for (let r = 0; r < boardRows; r++) {
                for (let c = 0; c < boardCols; c++) {
                    const cellData = board[r][c];
                    const cellEl = document.getElementById(`cell-${r}-${c}`);
                    const classes = ['tile', cellData.revealed ? 'tile-revealed' : 'tile-hidden'];
                    if (currentMode === 'daily' && !gameStarted && !cellData.revealed &&
                        r === Math.floor(boardRows / 2) && c === Math.floor(boardCols / 2)) {
                        classes.push('daily-safe-start');
                    }
                    if (cellData.justRevealed) {
                        classes.push('tile-pop');
                        cellEl.style.animationDelay = Math.min(cellData.revealWave || 0, 3) * 12 + 'ms';
                        cellData.justRevealed = false;
                    }
                    if (cellData.justFlagged) {
                        classes.push('flag-pop');
                        cellData.justFlagged = false;
                    }
                    if (cellData.revealed && cellData.mine) classes.push(gameWon ? 'mine-won' : 'bg-rose-500/20');
                    const className = classes.join(' ');
                    if (cellEl.className !== className) cellEl.className = className;
                    const tabIndex = cellEl.id === rovingCellId ? 0 : -1;
                    if (cellEl.tabIndex !== tabIndex) cellEl.tabIndex = tabIndex;
                    const accessibleState = cellData.flagged ? 'drapeau posé' :
                        cellData.revealed ? (cellData.mine ? 'mine' : cellData.count ? 'chiffre ' + cellData.count : 'vide') : 'cachée';
                    const accessibleLabel = 'Ligne ' + (r + 1) + ', colonne ' + (c + 1) + ', ' + accessibleState;
                    if (cellEl.getAttribute('aria-label') !== accessibleLabel) cellEl.setAttribute('aria-label', accessibleLabel);

                    let content = '';
                    if (cellData.revealed) {
                        if (cellData.mine) {
                            content = 'mine';
                        } else if (cellData.count > 0) {
                            content = String(cellData.count);
                        }
                    } else if (cellData.flagged) {
                        content = 'flag';
                    }
                    if (cellEl.dataset.content !== content) {
                        if (content === 'mine') cellEl.innerHTML = '<i class="fa-solid fa-bomb text-rose-500" aria-hidden="true"></i>';
                        else if (content === 'flag') cellEl.innerHTML = '<i class="fa-solid fa-flag text-amber-400" aria-hidden="true"></i>';
                        else cellEl.textContent = content;
                        cellEl.dataset.content = content;
                    }
                    const numberColor = cellData.revealed && !cellData.mine && cellData.count > 0 ? getNumberColor(cellData.count) : '';
                    if (cellEl.style.color !== numberColor) cellEl.style.color = numberColor;
                }
            }
        }

        const THREE_D_FACES = [
            { id: 'front', label: 'face avant', normal: [0, 0, 1], rotation: '' },
            { id: 'back', label: 'face arrière', normal: [0, 0, -1], rotation: 'rotateY(180deg)' },
            { id: 'right', label: 'face droite', normal: [1, 0, 0], rotation: 'rotateY(90deg)' },
            { id: 'left', label: 'face gauche', normal: [-1, 0, 0], rotation: 'rotateY(-90deg)' },
            { id: 'top', label: 'face supérieure', normal: [0, 1, 0], rotation: 'rotateX(90deg)' },
            { id: 'bottom', label: 'face inférieure', normal: [0, -1, 0], rotation: 'rotateX(-90deg)' }
        ];
        const THREE_D_FACE_BY_ID = new Map(THREE_D_FACES.map(face => [face.id, face]));
        let THREE_D_CELL_LAYOUT = [];
        let THREE_D_LOGICAL_CELLS = [];
        let THREE_D_CELL_NEIGHBORS = new Map();
        let THREE_D_CELL_BY_KEY = new Map();
        let THREE_D_PRIMARY_CELL_BY_KEY = new Map();
        // Case centers up to √2 apart include diagonal contacts across the folded surface.
        const THREE_D_NEIGHBOR_DISTANCE_SQUARED = 2.000001;

        function create3DPresetVoxels(preset) {
            const [sizeX, sizeY, sizeZ] = preset.dimensions;
            const voxels = [];
            if (preset.kind === 'box') {
                for (let x = 0; x < sizeX; x++) for (let y = 0; y < sizeY; y++) for (let z = 0; z < sizeZ; z++) voxels.push([x, y, z]);
            } else if (preset.kind === 'pyramid') {
                for (let y = 0; y < sizeY; y++) {
                    const width = sizeX - y * 2;
                    const start = Math.floor((sizeX - width) / 2);
                    for (let x = start; x < start + width; x++) for (let z = start; z < start + width; z++) voxels.push([x, y, z]);
                }
            } else if (preset.kind === 'bomb') {
                const center = 3;
                for (let x = 0; x < 7; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 7; z++) {
                    if ((x - center) ** 2 + (y - center) ** 2 + (z - center) ** 2 <= 10) voxels.push([x, y, z]);
                }
                voxels.push([3, 7, 3], [3, 8, 3]);
            } else if (preset.kind === 'heart') {
                const rows = ['..##..##..', '.########.', '##########', '##########', '.########.', '..######..', '...####...', '....##....'];
                for (let row = 0; row < rows.length; row++) for (let x = 0; x < rows[row].length; x++) {
                    if (rows[row][x] !== '#') continue;
                    const y = sizeY - 1 - row;
                    const horizontal = Math.abs(x - (rows[row].length - 1) / 2) / ((rows[row].length - 1) / 2);
                    const vertical = Math.abs(row - (rows.length - 1) / 2) / ((rows.length - 1) / 2);
                    const radius = Math.min(1, Math.hypot(horizontal, vertical) / Math.SQRT2);
                    const depth = 2 + Math.round((1 - radius) * (sizeZ - 2));
                    const startZ = Math.floor((sizeZ - depth) / 2);
                    for (let z = startZ; z < startZ + depth; z++) voxels.push([x, y, z]);
                }
            }
            return voxels;
        }

        function build3DCellLayout(preset) {
            const [sizeX, sizeY, sizeZ] = preset.dimensions;
            const voxels = create3DPresetVoxels(preset);
            const occupied = new Set(voxels.map(([x, y, z]) => `${x},${y},${z}`));
            const layout = [];
            const hasVoxel = (x, y, z) => occupied.has(`${x},${y},${z}`);
            for (const [x, y, z] of voxels) {
                const faceCoords = {
                    front: [sizeY - 1 - y, x], back: [sizeY - 1 - y, sizeX - 1 - x],
                    right: [sizeY - 1 - y, sizeZ - 1 - z], left: [sizeY - 1 - y, z],
                    top: [sizeZ - 1 - z, x], bottom: [z, x]
                };
                const center = [x - (sizeX - 1) / 2, y - (sizeY - 1) / 2, z - (sizeZ - 1) / 2];
                for (const faceInfo of THREE_D_FACES) {
                    const [dx, dy, dz] = faceInfo.normal;
                    if (hasVoxel(x + dx, y + dy, z + dz)) continue;
                    const [row, col] = faceCoords[faceInfo.id];
                    const position = [center[0] + dx * .5, center[1] + dy * .5, center[2] + dz * .5];
                    layout.push({ faceId: faceInfo.id, faceLabel: faceInfo.label, row, col, voxel: [x, y, z], position, rotation: faceInfo.rotation });
                }
            }
            const faceOrder = new Map(THREE_D_FACES.map((face, index) => [face.id, index]));
            layout.sort((a, b) => faceOrder.get(a.faceId) - faceOrder.get(b.faceId) || a.row - b.row || a.col - b.col);
            return layout.map((cell, index) => ({
                ...cell,
                index,
                slotKey: `${cell.faceId}:${cell.row}:${cell.col}:${cell.voxel.join(',')}`,
                key: `${cell.faceId}:${cell.row}:${cell.col}:${cell.voxel.join(',')}`
            }));
        }

        function build3DCellGroups(layout) {
            // Each exposed face belongs to its source voxel. This shares the visible faces
            // of an edge or corner voxel without merging whole stair-stepped surface seams.
            const groupsByVoxel = new Map();
            const groups = [];
            layout.forEach(cell => {
                const key = `voxel:${cell.voxel.join(',')}`;
                let group = groupsByVoxel.get(key);
                if (!group) {
                    group = { key, index: groups.length, members: [], faceLabels: [] };
                    groupsByVoxel.set(key, group);
                    groups.push(group);
                }
                group.members.push(cell);
                if (!group.faceLabels.includes(cell.faceLabel)) group.faceLabels.push(cell.faceLabel);
            });
            groups.forEach(group => group.members.forEach(cell => {
                cell.key = group.key;
                cell.logicalIndex = group.index;
                cell.sharedFaceLabels = group.faceLabels;
            }));
            return groups;
        }

        function render3DPresetPreview(button, preset) {
            const preview = button.querySelector('[data-preset-preview]');
            if (!preview) return;
            const voxels = create3DPresetVoxels(preset);
            const occupied = new Set(voxels.map(([x, y, z]) => `${x},${y},${z}`));
            const hasVoxel = (x, y, z) => occupied.has(`${x},${y},${z}`);
            const faces = [];
            for (const [x, y, z] of voxels) {
                const surfaces = [
                    { exposed: !hasVoxel(x, y + 1, z), color: '#c4a4ff', depth: x + y + z + 1,
                        corners: [[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]] },
                    { exposed: !hasVoxel(x + 1, y, z), color: '#69419c', depth: x + y + z + 1,
                        corners: [[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]] },
                    { exposed: !hasVoxel(x, y, z + 1), color: '#9364d2', depth: x + y + z + 1,
                        corners: [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]] }
                ];
                surfaces.forEach(surface => { if (surface.exposed) faces.push(surface); });
            }
            const project = preset.kind === 'heart'
                ? ([x, y, z]) => [(x + z * .15) * 7.2, (-y - z * .15) * 7.2]
                : ([x, y, z]) => [(x - z) * 7.2, (-y + (x + z) / 2) * 7.2];
            faces.forEach(face => { face.points = face.corners.map(project); });
            faces.sort((a, b) => a.depth - b.depth);
            const allPoints = faces.flatMap(face => face.points);
            const minX = Math.min(...allPoints.map(point => point[0]));
            const maxX = Math.max(...allPoints.map(point => point[0]));
            const minY = Math.min(...allPoints.map(point => point[1]));
            const maxY = Math.max(...allPoints.map(point => point[1]));
            const offsetX = 90 - (minX + maxX) / 2;
            const offsetY = 60 - (minY + maxY) / 2;
            const polygons = faces.map(face => {
                const points = face.points.map(([x, y]) => `${(x + offsetX).toFixed(2)},${(y + offsetY).toFixed(2)}`).join(' ');
                return `<polygon points="${points}" fill="${face.color}" fill-opacity=".92" stroke="#e9ddff" stroke-opacity=".38" stroke-width=".8" stroke-linejoin="round"/>`;
            }).join('');
            const shadowY = Math.min(121, maxY + offsetY + 3);
            const shadowRadius = Math.max(14, (maxX - minX) * .28);
            preview.innerHTML = `<svg viewBox="0 0 180 124" preserveAspectRatio="xMidYMid meet"><ellipse cx="90" cy="${shadowY.toFixed(2)}" rx="${shadowRadius.toFixed(2)}" ry="4" fill="rgba(139,92,246,.2)"/><g>${polygons}</g></svg>`;
        }

        function rebuild3DLayout(preset) {
            const [x, y, z] = preset.dimensions;
            THREE_D_DIMENSIONS = { x, y, z };
            THREE_D_CELL_LAYOUT = build3DCellLayout(preset);
            THREE_D_LOGICAL_CELLS = build3DCellGroups(THREE_D_CELL_LAYOUT);
            THREE_D_CELL_BY_KEY = new Map(THREE_D_LOGICAL_CELLS.map(cell => [cell.key, cell]));
            THREE_D_CELL_NEIGHBORS = new Map(THREE_D_LOGICAL_CELLS.map(cell => [cell.key, new Set()]));
            for (const cell of THREE_D_CELL_LAYOUT) {
                const [cx, cy, cz] = cell.position;
                for (const candidate of THREE_D_CELL_LAYOUT) {
                    if (candidate.key === cell.key) continue;
                    const [x2, y2, z2] = candidate.position;
                    const distanceSquared = (cx - x2) ** 2 + (cy - y2) ** 2 + (cz - z2) ** 2;
                    if (distanceSquared <= THREE_D_NEIGHBOR_DISTANCE_SQUARED) {
                        THREE_D_CELL_NEIGHBORS.get(cell.key).add(candidate.key);
                    }
                }
            }
            THREE_D_CELL_NEIGHBORS = new Map([...THREE_D_CELL_NEIGHBORS].map(([key, neighborKeys]) => [
                key, [...neighborKeys].map(neighborKey => THREE_D_CELL_BY_KEY.get(neighborKey))
            ]));
            THREE_D_PRIMARY_CELL_BY_KEY = new Map();
            THREE_D_MINE_COUNT = Math.max(1, Math.round(THREE_D_LOGICAL_CELLS.length * preset.density));
        }

        function get3DCell(cellKey) {
            const logicalCell = THREE_D_CELL_BY_KEY.get(cellKey);
            return logicalCell ? board3d[logicalCell.index] || null : null;
        }

        function is3DBoardLogicallySolvable(startCellKey) {
            const inferredMines = new Set();
            const revealed = new Set();
            const reveal = initialId => {
                const stack = [initialId];
                while (stack.length) {
                    const id = stack.pop();
                    if (revealed.has(id) || inferredMines.has(id)) continue;
                    const position = THREE_D_CELL_BY_KEY.get(id);
                    const cell = position && get3DCell(id);
                    if (!cell || !cell.playable || cell.mine) continue;
                    revealed.add(id);
                    if (cell.count === 0) {
                        for (const neighbor of THREE_D_CELL_NEIGHBORS.get(id) || []) {
                            stack.push(neighbor.key);
                        }
                    }
                }
            };
            reveal(startCellKey);

            const safeCellCount = THREE_D_LOGICAL_CELLS.length - THREE_D_MINE_COUNT;
            while (revealed.size < safeCellCount) {
                const constraints = [];
                const unknownCells = [];
                for (const id of revealed) {
                    const position = THREE_D_CELL_BY_KEY.get(id);
                    const cell = position && get3DCell(id);
                    if (!cell) return false;
                    let remaining = cell.count;
                    const hidden = new Set();
                    for (const neighbor of THREE_D_CELL_NEIGHBORS.get(id) || []) {
                        const neighborId = neighbor.key;
                        if (inferredMines.has(neighborId)) remaining--;
                        else if (!revealed.has(neighborId)) hidden.add(neighborId);
                    }
                    if (remaining < 0 || remaining > hidden.size) return false;
                    if (hidden.size) constraints.push({ cells: hidden, remaining });
                    else if (remaining !== 0) return false;
                }

                for (const position of THREE_D_LOGICAL_CELLS) {
                    const id = position.key;
                    if (!revealed.has(id) && !inferredMines.has(id)) unknownCells.push(id);
                }
                const remainingGlobalMines = THREE_D_MINE_COUNT - inferredMines.size;
                if (remainingGlobalMines < 0 || remainingGlobalMines > unknownCells.length) return false;

                const safe = new Set();
                const mines = new Set();
                if (remainingGlobalMines === 0) for (const id of unknownCells) safe.add(id);
                if (remainingGlobalMines === unknownCells.length) for (const id of unknownCells) mines.add(id);
                for (const constraint of constraints) {
                    if (constraint.remaining === 0) for (const id of constraint.cells) safe.add(id);
                    if (constraint.remaining === constraint.cells.size) for (const id of constraint.cells) mines.add(id);
                }

                for (let i = 0; i < constraints.length; i++) for (let j = 0; j < constraints.length; j++) {
                    if (i === j) continue;
                    const a = constraints[i], b = constraints[j];
                    if (a.cells.size >= b.cells.size) continue;
                    let subset = true;
                    for (const id of a.cells) if (!b.cells.has(id)) { subset = false; break; }
                    if (!subset) continue;
                    const difference = new Set([...b.cells].filter(id => !a.cells.has(id)));
                    const count = b.remaining - a.remaining;
                    if (count < 0 || count > difference.size) return false;
                    if (count === 0) for (const id of difference) safe.add(id);
                    if (count === difference.size) for (const id of difference) mines.add(id);
                }

                let progressed = false;
                for (const id of mines) {
                    if (revealed.has(id)) return false;
                    const position = THREE_D_CELL_BY_KEY.get(id);
                    const cell = position && get3DCell(id);
                    if (!cell?.mine) return false;
                    if (!inferredMines.has(id)) { inferredMines.add(id); progressed = true; }
                }
                for (const id of safe) {
                    if (inferredMines.has(id)) return false;
                    if (revealed.has(id)) continue;
                    const position = THREE_D_CELL_BY_KEY.get(id);
                    const cell = position && get3DCell(id);
                    if (!cell || cell.mine) return false;
                    reveal(id);
                    if (revealed.has(id)) progressed = true;
                }
                if (!progressed) return false;
            }
            return true;
        }

        function get3DViewDirection() {
            const x = cubeRotationX * Math.PI / 180;
            const y = cubeRotationY * Math.PI / 180;
            const sinX = Math.sin(x), cosX = Math.cos(x), sinY = Math.sin(y), cosY = Math.cos(y);
            return [-sinY * cosX, sinX, cosY * cosX];
        }

        function get3DCellFaceScore(position, viewDirection) {
            const face = THREE_D_FACE_BY_ID.get(position.faceId);
            if (!face) return -1;
            const normal = [face.normal[0], -face.normal[1], face.normal[2]];
            return normal[0] * viewDirection[0] + normal[1] * viewDirection[1] + normal[2] * viewDirection[2];
        }

        function is3DCellFacingCamera(position, viewDirection) {
            return get3DCellFaceScore(position, viewDirection) > .02;
        }

        function update3DCellHighlights() {
            const cube = document.getElementById('mine3dCube');
            if (!cube) return;
            const selectedCell = document.getElementById(roving3DCellId);
            const selectedKey = selectedCell?.dataset.cellKey || '';
            const neighborKeys = new Set((THREE_D_CELL_NEIGHBORS.get(selectedKey) || []).map(cell => cell.key));
            cube.querySelectorAll('.mine3d-cell').forEach(cell => {
                const visible = !cell.inert;
                const isSelected = visible && selectedKey && cell.dataset.cellKey === selectedKey;
                const isNeighbor = visible && !isSelected && neighborKeys.has(cell.dataset.cellKey);
                cell.classList.toggle('mine3d-is-selected', Boolean(isSelected));
                cell.classList.toggle('mine3d-is-neighbor', Boolean(isNeighbor));
            });
        }

        function update3DRotation(deferFaceState = false) {
            const cube = document.getElementById('mine3dCube');
            if (!cube) return;
            cube.style.transform = `translate(-50%, -50%) rotateX(${cubeRotationX}deg) rotateY(${cubeRotationY}deg)`;
            if (deferFaceState) {
                is3DRotationAnimating = true;
                cube.style.pointerEvents = 'none';
                cube.querySelectorAll('.mine3d-cell').forEach(cell => { cell.tabIndex = -1; });
                if (rotationUnlockTimer !== null) clearTimeout(rotationUnlockTimer);
                rotationUnlockTimer = setTimeout(finish3DRotation, 600);
                return;
            }
            if (is3DRotationAnimating) return;
            const focusedCell = document.activeElement instanceof Element ? document.activeElement.closest('.mine3d-cell') : null;
            const viewDirection = get3DViewDirection();
            let firstVisibleCell = null;
            const cells = [...cube.querySelectorAll('.mine3d-cell')];
            cells.forEach(cell => {
                const position = THREE_D_CELL_LAYOUT[Number(cell.dataset.layoutIndex)];
                const isVisible = !!position && is3DCellFacingCamera(position, viewDirection);
                cell.inert = !isVisible;
                cell.setAttribute('aria-hidden', String(!isVisible));
            });
            const actuallyVisible = new Set();
            const gameScreen = document.getElementById('screenGame');
            const canCheckPointerVisibility = !activeModalId &&
                !document.querySelector('[id$="Modal"].modal-closing') &&
                !gameScreen.classList.contains('hidden');
            cells.forEach(cell => {
                if (cell.inert) return;
                if (!canCheckPointerVisibility) { actuallyVisible.add(cell); return; }
                const probe = cell.querySelector('.mine3d-cell-probe');
                if (!probe) return;
                const rect = probe.getBoundingClientRect();
                const hitCell = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)?.closest('.mine3d-cell');
                if (hitCell === cell) actuallyVisible.add(cell);
            });
            const primaryCells = new Map();
            for (const cell of actuallyVisible) {
                const position = THREE_D_CELL_LAYOUT[Number(cell.dataset.layoutIndex)];
                const current = primaryCells.get(position.key);
                if (!current || get3DCellFaceScore(position, viewDirection) > get3DCellFaceScore(
                    THREE_D_CELL_LAYOUT[Number(current.dataset.layoutIndex)], viewDirection
                )) primaryCells.set(position.key, cell);
            }
            THREE_D_PRIMARY_CELL_BY_KEY = primaryCells;
            cells.forEach(cell => {
                if (!actuallyVisible.has(cell)) {
                    cell.inert = true;
                    cell.setAttribute('aria-hidden', 'true');
                    return;
                }
                const isPrimary = primaryCells.get(cell.dataset.cellKey) === cell;
                cell.setAttribute('aria-hidden', String(!isPrimary));
                if (isPrimary && !firstVisibleCell) firstVisibleCell = cell;
            });
            const rovingCell = document.getElementById(roving3DCellId);
            if (!rovingCell || rovingCell.inert || primaryCells.get(rovingCell.dataset.cellKey) !== rovingCell) {
                roving3DCellId = firstVisibleCell?.id || '';
            }
            cube.querySelectorAll('.mine3d-cell').forEach(cell => {
                cell.tabIndex = cell.id === roving3DCellId ? 0 : -1;
            });
            if (focusedCell && (focusedCell.inert || primaryCells.get(focusedCell.dataset.cellKey) !== focusedCell)) {
                document.getElementById(roving3DCellId)?.focus({ preventScroll: true });
            }
            update3DCellHighlights();
        }

        function finish3DRotation() {
            if (rotationUnlockTimer !== null) clearTimeout(rotationUnlockTimer);
            rotationUnlockTimer = null;
            if (!is3DRotationAnimating) return;
            is3DRotationAnimating = false;
            const cube = document.getElementById('mine3dCube');
            if (cube) cube.style.pointerEvents = '';
            update3DRotation();
        }

        function cancel3DRotationAnimation() {
            if (rotationUnlockTimer !== null) clearTimeout(rotationUnlockTimer);
            rotationUnlockTimer = null;
            is3DRotationAnimating = false;
            const cube = document.getElementById('mine3dCube');
            if (cube) cube.style.pointerEvents = '';
        }

        function cancel3DCubeDrag() {
            if (cubeDragState?.longPressTimer) clearTimeout(cubeDragState.longPressTimer);
            cubeDragState = null;
            document.getElementById('mine3dViewport')?.classList.remove('is-dragging');
            document.getElementById('mine3dCube')?.classList.remove('is-dragging');
        }

        function get3DDefaultRotation() {
            return active3DPresetId === 'heart' ? { x: -5, y: -12 } : { x: -24, y: -34 };
        }

        function reset3DRotation() {
            const defaultRotation = get3DDefaultRotation();
            cubeRotationX = defaultRotation.x;
            cubeRotationY = defaultRotation.y;
            cancel3DRotationAnimation();
            const cube = document.getElementById('mine3dCube');
            if (!cube) return;
            const previousTransition = cube.style.transition;
            cube.style.transition = 'none';
            update3DRotation();
            void cube.offsetWidth;
            cube.style.transition = previousTransition;
        }

        function rotate3DCube(direction) {
            if (direction === 'left') cubeRotationY -= 90;
            else if (direction === 'right') cubeRotationY += 90;
            else if (direction === 'up') cubeRotationX -= 90;
            else if (direction === 'down') cubeRotationX += 90;
            update3DRotation(true);
        }

        function snap3DRotation() {
            const snappedX = Math.round(cubeRotationX / 90) * 90;
            const snappedY = Math.round(cubeRotationY / 90) * 90;
            if (snappedX === cubeRotationX && snappedY === cubeRotationY) return;
            cubeRotationX = snappedX;
            cubeRotationY = snappedY;
            update3DRotation(true);
        }

        function render3DBoard() {
            const cube = document.getElementById('mine3dCube');
            if (!cube) return;
            if (cube.dataset.preset !== active3DPresetId) {
                cube.replaceChildren();
                const fragment = document.createDocumentFragment();
                for (const position of THREE_D_CELL_LAYOUT) {
                    const cell = document.createElement('button');
                    cell.type = 'button';
                    cell.className = 'tile tile-hidden mine3d-cell';
                    cell.id = `cell-3d-${position.index}`;
                    cell.dataset.cellKey = position.key;
                    cell.dataset.layoutIndex = String(position.index);
                    cell.dataset.face = position.faceId;
                    cell.dataset.row = String(position.row);
                    cell.dataset.col = String(position.col);
                    cell.tabIndex = -1;
                    const content = document.createElement('span');
                    content.className = 'mine3d-cell-content';
                    content.setAttribute('aria-hidden', 'true');
                    const probe = document.createElement('span');
                    probe.className = 'mine3d-cell-probe';
                    probe.setAttribute('aria-hidden', 'true');
                    cell.append(content, probe);
                    fragment.appendChild(cell);
                }
                cube.appendChild(fragment);
                cube.dataset.preset = active3DPresetId;
                roving3DCellId = '';
                cube.setAttribute('aria-label', `${active3DPreset.name}, ${THREE_D_LOGICAL_CELLS.length} cases`);
            }

            position3DBoardCells();
            for (const position of THREE_D_CELL_LAYOUT) {
                const { faceId, faceLabel, row, col } = position;
                const data = get3DCell(position.key);
                const cell = document.getElementById(`cell-3d-${position.index}`);
                if (!cell) continue;
                const classes = ['tile', 'mine3d-cell', data.revealed ? 'tile-revealed' : 'tile-hidden'];
                if (data.justRevealed) classes.push('tile-pop');
                if (data.justFlagged) classes.push('flag-pop');
                if (data.revealed && data.mine) classes.push(gameWon ? 'mine-won' : 'bg-rose-500/20');
                cell.className = classes.join(' ');
                const sharedFaces = position.sharedFaceLabels?.length > 1
                    ? `case partagée sur ${position.sharedFaceLabels.join(', ')}`
                    : `${faceLabel}, case ${col + 1}, ${row + 1}`;
                cell.setAttribute('aria-label', `${sharedFaces}, ${data.flagged ? 'drapeau posé' : data.revealed ? (data.mine ? 'mine' : data.count ? `${data.count} mines voisines` : 'case vide') : 'cachée'}`);
                const content = data.revealed ? (data.mine ? 'mine' : data.count ? String(data.count) : '') : data.flagged ? 'flag' : '';
                if (cell.dataset.content !== content) {
                    const contentElement = cell.querySelector('.mine3d-cell-content');
                    if (content === 'mine') contentElement.innerHTML = '<i class="fa-solid fa-bomb text-rose-500" aria-hidden="true"></i>';
                    else if (content === 'flag') contentElement.innerHTML = '<i class="fa-solid fa-flag text-amber-400" aria-hidden="true"></i>';
                    else contentElement.textContent = content;
                    cell.dataset.content = content;
                }
                cell.style.color = data.revealed && !data.mine && data.count ? getNumberColor(data.count) : '';
                data.justRevealed = false;
                data.justFlagged = false;
            }
            update3DRotation();
        }

        function position3DBoardCells() {
            const cube = document.getElementById('mine3dCube');
            if (!cube) return;
            const pitch = parseFloat(cube.style.getPropertyValue('--mine3d-pitch')) || 47;
            for (const position of THREE_D_CELL_LAYOUT) {
                const cell = document.getElementById(`cell-3d-${position.index}`);
                if (!cell) continue;
                const [x, y, z] = position.position;
                cell.style.transform = `translate3d(${x * pitch}px, ${-y * pitch}px, ${z * pitch}px) translate(-50%, -50%) ${position.rotation}`;
            }
        }

        async function seed3DBoard(safeCellKey, generationId) {
            const safeCells = new Set([safeCellKey, ...(THREE_D_CELL_NEIGHBORS.get(safeCellKey) || []).map(cell => cell.key)]);
            let attempt = 0;
            while (generationId === boardGenerationId && attempt < MAX_LOGIC_GENERATION_ATTEMPTS) {
                for (const position of THREE_D_LOGICAL_CELLS) {
                    const cell = get3DCell(position.key);
                    cell.mine = false;
                    cell.count = 0;
                }
                const candidates = THREE_D_LOGICAL_CELLS.filter(cell => !safeCells.has(cell.key));
                for (let i = candidates.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
                }
                for (const position of candidates.slice(0, THREE_D_MINE_COUNT)) get3DCell(position.key).mine = true;
                for (const position of THREE_D_LOGICAL_CELLS) {
                    const cell = get3DCell(position.key);
                    cell.count = (THREE_D_CELL_NEIGHBORS.get(position.key) || [])
                        .filter(neighbor => get3DCell(neighbor.key)?.mine).length;
                }
                if (is3DBoardLogicallySolvable(safeCellKey)) return true;

                attempt++;
                if (attempt % 5 === 0) {
                    updateLogicGenerationStatus(`Recherche d’une grille 3D résoluble sans deviner… (${attempt} essais)`);
                }
                await new Promise(resolve => setTimeout(resolve, 0));
            }
            return false;
        }

        function handle3DChording(cellKey) {
            if (gameOver || isGeneratingBoard) return;
            const cell = get3DCell(cellKey);
            if (!cell?.playable || !cell.revealed || cell.count === 0) return;
            const neighbors = THREE_D_CELL_NEIGHBORS.get(cellKey) || [];
            const flagged = neighbors.filter(neighbor => get3DCell(neighbor.key)?.flagged).length;
            if (flagged !== cell.count) return;

            const candidates = neighbors
                .map(neighbor => ({ neighbor, cell: get3DCell(neighbor.key) }))
                .filter(({ cell: adjacent }) => adjacent?.playable && !adjacent.revealed && !adjacent.flagged);
            const mineHit = candidates.find(({ cell: adjacent }) => adjacent.mine);
            if (mineHit) {
                triggerVibration([100, 50, 100]);
                playSound('explode');
                revealAllMines();
                endGame(false, 'Explosion !');
                return;
            }

            for (const { neighbor } of candidates) reveal3DCellArea(neighbor.key);
            playSound('click');
            renderBoard();
            checkWinCondition();
        }

        async function handle3DCellClick(cellKey) {
            if (gameOver || isGeneratingBoard) return;
            let cell = get3DCell(cellKey);
            if (!cell?.playable) return;
            if (cell.revealed) {
                handle3DChording(cellKey);
                return;
            }
            if (cell.flagged) return;
            if (!gameStarted) {
                const generationId = boardGenerationId;
                isGeneratingBoard = true;
                updateLogicGenerationStatus('Recherche d’une grille 3D résoluble sans deviner…');
                const generated = await seed3DBoard(cellKey, generationId);
                if (generationId !== boardGenerationId) return;
                isGeneratingBoard = false;
                if (!generated) {
                    updateLogicGenerationStatus(`Aucune grille 3D résoluble trouvée après ${MAX_LOGIC_GENERATION_ATTEMPTS} essais. Réessaie ou choisis une autre forme.`, true);
                    return;
                }
                resetLogicGenerationStatus();
                cell = get3DCell(cellKey);
                startTimer();
            }
            if (cell.mine) {
                triggerVibration([100, 50, 100]);
                playSound('explode');
                revealAllMines();
                endGame(false, 'Explosion !');
                return;
            }
            triggerVibration(20);
            playSound('click');
            reveal3DCellArea(cellKey);
            renderBoard();
            checkWinCondition();
        }

        function toggle3DFlag(cellKey) {
            if (gameOver || isGeneratingBoard) return;
            const cell = get3DCell(cellKey);
            if (!cell?.playable || cell.revealed || (!cell.flagged && flagsLeft <= 0)) return;
            cell.flagged = !cell.flagged;
            cell.justFlagged = cell.flagged;
            flagsLeft += cell.flagged ? -1 : 1;
            document.getElementById('minesCountDisplay').textContent = String(flagsLeft).padStart(2, '0');
            playSound('flag');
            triggerVibration(30);
            renderBoard();
        }

        function reveal3DCellArea(startCellKey) {
            const start = get3DCell(startCellKey);
            if (!start?.playable || start.revealed || start.flagged) return;
            const queue = [];
            const enqueue = (cellKey, wave) => {
                const cell = get3DCell(cellKey);
                if (!cell?.playable || cell.revealed || cell.flagged) return;
                cell.revealed = true;
                cell.justRevealed = true;
                cell.revealWave = wave;
                queue.push({ cellKey, wave });
            };
            enqueue(startCellKey, 0);
            for (let index = 0; index < queue.length; index++) {
                const { cellKey, wave } = queue[index];
                const cell = get3DCell(cellKey);
                if (!cell || cell.count || cell.mine) continue;
                for (const neighbor of THREE_D_CELL_NEIGHBORS.get(cellKey) || []) {
                    enqueue(neighbor.key, wave + 1);
                }
            }
        }

        function init3DBoardInteractions() {
            const viewport = document.getElementById('mine3dViewport');
            const cube = document.getElementById('mine3dCube');
            viewport.addEventListener('contextmenu', event => event.preventDefault());
            const handledMouseButtons = new Set();
            const handledMouseButtonTimers = new Map();
            let suppressedTouchCellId = null;
            let suppressedTouchUntil = 0;
            const findCell = event => {
                const target = event.target instanceof Element ? event.target.closest('.mine3d-cell') : null;
                return target && cube.contains(target) ? target : null;
            };
            cube.addEventListener('transitionend', event => {
                if (event.target === cube && event.propertyName === 'transform') finish3DRotation();
            });
            const setRovingCell = (cell, focus = false) => {
                if (!cell) return;
                const primaryCell = THREE_D_PRIMARY_CELL_BY_KEY.get(cell.dataset.cellKey) || cell;
                const focusedAlias = document.activeElement === cell && primaryCell !== cell;
                cell = primaryCell;
                if (roving3DCellId !== cell.id || cell.tabIndex !== 0) {
                    roving3DCellId = cell.id;
                    cube.querySelectorAll('.mine3d-cell').forEach(item => {
                        item.tabIndex = item === cell ? 0 : -1;
                    });
                    update3DCellHighlights();
                }
                if ((focus || focusedAlias) && document.activeElement !== cell) cell.focus({ preventScroll: true });
            };
            const selectHoveredCell = event => {
                if ((event.pointerType !== 'mouse' && event.pointerType !== 'pen') ||
                    cubeDragState || is3DRotationAnimating || activeModalId) return;
                const cell = findCell(event);
                if (cell && (cell.id !== roving3DCellId || document.activeElement !== cell)) setRovingCell(cell, true);
            };
            viewport.addEventListener('pointerover', selectHoveredCell);
            viewport.addEventListener('pointermove', selectHoveredCell);
            const markMouseButtonHandled = button => {
                const timer = handledMouseButtonTimers.get(button);
                if (timer !== undefined) clearTimeout(timer);
                handledMouseButtons.add(button);
                handledMouseButtonTimers.set(button, setTimeout(() => {
                    handledMouseButtons.delete(button);
                    handledMouseButtonTimers.delete(button);
                }, 500));
            };
            const actionForMouseButton = button => Object.keys(mouseBindings).find(name => mouseBindings[name] === button);
            const perform = (action, cell) => {
                if (!cell) return;
                const cellKey = cell.dataset.cellKey;
                if (action === 'restart') restartGame();
                else if (action === 'flag') toggle3DFlag(cellKey);
                else if (action === 'reveal') handle3DCellClick(cellKey);
            };
            viewport.addEventListener('pointerdown', event => {
                if (is3DRotationAnimating) return;
                const cell = findCell(event);
                if (event.pointerType !== 'touch' && event.button !== 0) {
                    if (!cell) return;
                    event.preventDefault();
                    markMouseButtonHandled(event.button);
                    perform(actionForMouseButton(event.button) || (event.button === 2 ? 'flag' : null), cell);
                    return;
                }
                if (cubeDragState) return;
                cubeDragState = {
                    pointerId: event.pointerId,
                    pointerType: event.pointerType,
                    button: event.button,
                    cell,
                    startX: event.clientX,
                    startY: event.clientY,
                    rotationX: cubeRotationX,
                    rotationY: cubeRotationY,
                    moved: false,
                    longPressHandled: false,
                    longPressTimer: null
                };
                if (event.pointerType === 'touch' && cell) {
                    const pointerId = event.pointerId;
                    cubeDragState.longPressTimer = setTimeout(() => {
                        if (!cubeDragState || cubeDragState.pointerId !== pointerId || cubeDragState.moved) return;
                        cubeDragState.longPressHandled = true;
                        suppressedTouchCellId = cell.id;
                        suppressedTouchUntil = performance.now() + 1000;
                        perform('flag', cell);
                    }, 480);
                }
                viewport.classList.add('is-dragging');
                cube.classList.add('is-dragging');
            });
            document.addEventListener('pointermove', event => {
                if (!cubeDragState || event.pointerId !== cubeDragState.pointerId) return;
                const dx = event.clientX - cubeDragState.startX, dy = event.clientY - cubeDragState.startY;
                const distance = Math.hypot(dx, dy);
                if (distance > 8) cubeDragState.moved = true;
                if (distance > 8 && cubeDragState.longPressTimer) {
                    clearTimeout(cubeDragState.longPressTimer);
                    cubeDragState.longPressTimer = null;
                }
                if (!cubeDragState.moved) return;
                cubeRotationY = cubeDragState.rotationY + dx * .62;
                cubeRotationX = cubeDragState.rotationX - dy * .62;
                update3DRotation();
            });
            const finishDrag = event => {
                if (!cubeDragState || event.pointerId !== cubeDragState.pointerId) return;
                const state = cubeDragState;
                if (state.longPressTimer) clearTimeout(state.longPressTimer);
                if (event.type === 'pointerup' && state.pointerType === 'touch' && !state.moved && !state.longPressHandled) {
                    perform('reveal', state.cell);
                } else if (event.type === 'pointerup' && state.pointerType !== 'touch' && !state.moved) {
                    perform(actionForMouseButton(state.button) || 'reveal', state.cell);
                }
                if (state.pointerType !== 'touch') markMouseButtonHandled(state.button);
                else if (event.type === 'pointerup' || state.longPressHandled) markMouseButtonHandled(0);
                cubeDragState = null;
                viewport.classList.remove('is-dragging');
                cube.classList.remove('is-dragging');
                if (state.moved) snap3DRotation();
            };
            document.addEventListener('pointerup', finishDrag);
            document.addEventListener('pointercancel', finishDrag);
            cube.addEventListener('click', event => {
                const cell = findCell(event);
                if (!cell) return;
                if (event.detail > 0 && handledMouseButtons.has(event.button)) {
                    event.preventDefault();
                    return;
                }
                if (event.detail === 0) perform(actionForMouseButton(event.button) || 'reveal', cell);
            });
            cube.addEventListener('focusin', event => {
                const cell = findCell(event);
                if (cell) setRovingCell(cell);
            });
            cube.addEventListener('contextmenu', event => {
                event.preventDefault();
                const cell = findCell(event);
                if (!cell || handledMouseButtons.has(2) ||
                    (suppressedTouchCellId === cell.id && performance.now() < suppressedTouchUntil)) return;
                markMouseButtonHandled(2);
                perform(actionForMouseButton(2) || 'flag', cell);
            });
            cube.addEventListener('auxclick', event => {
                const cell = findCell(event);
                if (!cell) return;
                event.preventDefault();
                if (handledMouseButtons.has(event.button)) return;
                markMouseButtonHandled(event.button);
                const action = actionForMouseButton(event.button);
                if (action) perform(action, cell);
            });
            document.addEventListener('keydown', event => {
                if (event.defaultPrevented || currentMode !== '3d' || activeModalId || is3DRotationAnimating ||
                    document.getElementById('screenGame').classList.contains('hidden')) return;
                const target = event.target instanceof Element ? event.target : null;
                const arena = document.getElementById('game3dArena');
                if (!target || !arena?.contains(target) || target.closest('input, textarea, select, [contenteditable="true"]')) return;
                const focusedCell = findCell(event);
                const cell = focusedCell || document.getElementById(roving3DCellId);
                const action = hasShortcutModifier(event) ? null : Object.keys(keyBindings).find(name => isControlBindingPressed(name, event)) || null;
                if (action) {
                    // Enter and Space keep their native activation on the cube controls.
                    if (!focusedCell && (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar')) return;
                    if (!cell) return;
                    event.preventDefault();
                    event.stopPropagation();
                    if (event.repeat) return;
                    if (action === 'restart') restartGame();
                    else perform(action, cell);
                    return;
                }
                if (!focusedCell) return;
                const rotation = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[event.key];
                if (rotation && event.shiftKey) {
                    event.preventDefault();
                    event.stopPropagation();
                    rotate3DCube(rotation);
                    return;
                }
                const direction = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key];
                if (direction) {
                    event.preventDefault();
                    event.stopPropagation();
                    const currentRect = cell.getBoundingClientRect();
                    const currentCenter = [currentRect.left + currentRect.width / 2, currentRect.top + currentRect.height / 2];
                    const nextCell = [...THREE_D_PRIMARY_CELL_BY_KEY.values()]
                        .filter(candidate => !candidate.inert)
                        .filter(candidate => candidate !== cell)
                        .map(candidate => {
                            const rect = candidate.getBoundingClientRect();
                            const dx = rect.left + rect.width / 2 - currentCenter[0];
                            const dy = rect.top + rect.height / 2 - currentCenter[1];
                            const along = dx * direction[0] + dy * direction[1];
                            const across = Math.abs(dx * direction[1] - dy * direction[0]);
                            return { candidate, score: along > 1 ? along + across * 1.5 : Infinity };
                        })
                        .filter(candidate => Number.isFinite(candidate.score))
                        .sort((a, b) => a.score - b.score)[0]?.candidate;
                    if (nextCell) setRovingCell(nextCell, true);
                }
            });
            document.querySelectorAll('[data-cube-rotate]').forEach(button => button.addEventListener('click', () => rotate3DCube(button.dataset.cubeRotate)));
            document.getElementById('mine3dRotationReset').addEventListener('click', () => {
                const defaultRotation = get3DDefaultRotation();
                if (cubeRotationX === defaultRotation.x && cubeRotationY === defaultRotation.y) return;
                cubeRotationX = defaultRotation.x;
                cubeRotationY = defaultRotation.y;
                update3DRotation(true);
            });
        }

        function initSiteButtonKeyboardActivation() {
            let hoveredButton = null;
            const getSiteButton = target => {
                const button = target instanceof Element ? target.closest('button:not(:disabled)') : null;
                if (!button || button.closest('#gameBoard, #mine3dCube')) return null;
                return button;
            };
            const isUsableButton = button => Boolean(button && button.isConnected && !button.disabled &&
                !button.closest('[inert]') && button.getClientRects().length);

            document.addEventListener('pointerover', event => {
                if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
                    hoveredButton = null;
                    return;
                }
                hoveredButton = getSiteButton(event.target);
            });
            document.addEventListener('pointerout', event => {
                if ((event.pointerType === 'mouse' || event.pointerType === 'pen') && !event.relatedTarget) {
                    hoveredButton = null;
                }
            });
            document.addEventListener('keydown', event => {
                if (event.defaultPrevented || activeKeyCapture || activeMouseCapture || hasShortcutModifier(event) ||
                    !isControlBindingPressed('reveal', event)) return;
                const target = event.target instanceof Element ? event.target : null;
                if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;

                const button = isUsableButton(hoveredButton) ? hoveredButton : getSiteButton(target);
                if (!isUsableButton(button)) return;

                event.preventDefault();
                event.stopImmediatePropagation();
                if (event.repeat) return;
                animateSettingsVirtualKey(event);
                button.click();
            }, true);
        }

        function initBoardInteractions() {
            const gb = document.getElementById('gameBoard');
            const handledMouseButtons = new Set();
            const handledMouseButtonTimers = new Map();
            const clearHandledMouseButton = button => {
                const timer = handledMouseButtonTimers.get(button);
                if (timer !== undefined) clearTimeout(timer);
                handledMouseButtonTimers.delete(button);
                handledMouseButtons.delete(button);
            };
            const markMouseButtonHandled = button => {
                clearHandledMouseButton(button);
                handledMouseButtons.add(button);
                handledMouseButtonTimers.set(button, setTimeout(() => {
                    handledMouseButtons.delete(button);
                    handledMouseButtonTimers.delete(button);
                }, 500));
            };
            const findCell = (event) => {
                const target = event.target instanceof Element ? event.target.closest('.tile') : null;
                return target && gb.contains(target) ? target : null;
            };
            const coordinates = (cell) => [Number(cell.dataset.row), Number(cell.dataset.col)];
            const revealHeldCell = (event) => {
                if (!holdRevealEnabled || !gameStarted || gameOver || isGeneratingBoard || activeModalId ||
                    document.getElementById('screenGame').classList.contains('hidden') ||
                    (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') ||
                    (heldRevealPointerId === null && heldRevealKeys.size === 0)) return;
                const cell = findCell(event);
                if (!cell || cell.id === lastHoldRevealCellId) return;
                const [r, c] = coordinates(cell);
                const data = board[r]?.[c];
                if (!data || data.revealed || data.flagged) return;
                lastHoldRevealCellId = cell.id;
                handleCellClick(r, c);
            };
            const performMouseAction = (button, event) => {
                const action = Object.keys(mouseBindings).find(name => mouseBindings[name] === button);
                if (!action) return;
                const cell = findCell(event);
                if (!cell) return;
                if (action === 'restart') {
                    restartGame();
                    return;
                }
                const [r, c] = coordinates(cell);
                if (action === 'reveal') handleCellClick(r, c);
                else if (action === 'flag') handleCellRightClick(r, c);
            };
            const setRovingCell = (cell, focus = false) => {
                if (!cell) return;
                const previous = document.getElementById(rovingCellId);
                if (previous && previous !== cell) previous.tabIndex = -1;
                rovingCellId = cell.id;
                cell.tabIndex = 0;
                if (focus && document.activeElement !== cell) cell.focus({ preventScroll: true });
            };
            const clearLongPress = () => {
                if (longPressTimer) clearTimeout(longPressTimer);
                longPressTimer = null;
                longPressPointerId = null;
                longPressCellId = null;
                longPressOrigin = null;
            };

            gb.addEventListener('pointerover', (event) => {
                if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
                const cell = findCell(event);
                if (cell) setRovingCell(cell, true);
                revealHeldCell(event);
            });

            gb.addEventListener('pointermove', revealHeldCell);

            gb.addEventListener('focusin', (event) => {
                const cell = findCell(event);
                if (cell) setRovingCell(cell);
            });

            gb.addEventListener('pointerdown', (event) => {
                if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
                clearHandledMouseButton(event.button);
                const cell = findCell(event);
                if (!cell) return;
                const action = Object.keys(mouseBindings).find(name => mouseBindings[name] === event.button);
                if (!action) return;

                const [r, c] = coordinates(cell);
                const data = board[r]?.[c];
                if (action === 'reveal' && holdRevealEnabled && gameStarted && !gameOver &&
                    !isGeneratingBoard && data && !data.revealed && !data.flagged) {
                    heldRevealPointerId = event.pointerId;
                    lastHoldRevealCellId = cell.id;
                }

                // Traiter l'action dès que le bouton est pressé, pendant que la case
                // est encore la cible. Le click/auxclick/contextmenu de relâchement
                // sera ignoré pour éviter de jouer l'action deux fois.
                markMouseButtonHandled(event.button);
                performMouseAction(event.button, event);
            });

            gb.addEventListener('click', (event) => {
                if (event.button !== 0) return;
                const isTouchClick = event.pointerType === 'touch' || event.sourceCapabilities?.firesTouchEvents;
                if (event.detail > 0 && !isTouchClick && handledMouseButtons.has(event.button)) {
                    event.preventDefault();
                    return;
                }
                const cell = findCell(event);
                if (!cell) return;
                if (suppressedTouchCell === cell.id && performance.now() < suppressedTouchUntil) {
                    event.preventDefault();
                    suppressedTouchCell = null;
                    return;
                }
                if (isTouchClick) {
                    const [r, c] = coordinates(cell);
                    handleCellClick(r, c);
                    return;
                }
                // Garder l'activation synthétique (technologies d'assistance) qui
                // n'est précédée d'aucun pointerdown physique.
                if (event.detail === 0) performMouseAction(event.button, event);
            });

            gb.addEventListener('mousedown', (event) => {
                if (event.button !== 1 || !findCell(event)) return;
                event.preventDefault();
            });

            gb.addEventListener('auxclick', (event) => {
                if (!findCell(event)) return;
                event.preventDefault();
                if (handledMouseButtons.has(event.button)) return;
                if (event.button === 1 && event.detail === 0) performMouseAction(event.button, event);
            });

            gb.addEventListener('contextmenu', (event) => {
                // Le menu du navigateur ne doit pas apparaître dans les espaces entre les cases.
                event.preventDefault();
                const cell = findCell(event);
                if (!cell) return;
                if (suppressedTouchCell === cell.id && performance.now() < suppressedTouchUntil) return;
                if (!handledMouseButtons.has(2)) performMouseAction(2, event);
            });

            gb.addEventListener('keydown', (event) => {
                if (document.querySelector('[id$="Modal"].modal-closing')) {
                    event.preventDefault();
                    return;
                }
                const cell = findCell(event);
                if (!cell) return;
                const [r, c] = coordinates(cell);
                const action = hasShortcutModifier(event) ? null :
                    Object.keys(keyBindings).find(name => isControlBindingPressed(name, event)) || null;
                if (action) {
                    event.preventDefault();
                    if (!event.repeat && action === 'reveal') handleCellClick(r, c);
                    else if (!event.repeat && action === 'flag') handleCellRightClick(r, c);
                    else if (!event.repeat && action === 'restart') restartGame();
                    return;
                }
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    return;
                }
                const moves = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
                if (!moves[event.key]) return;
                event.preventDefault();
                const [dr, dc] = moves[event.key];
                const next = document.getElementById(`cell-${Math.max(0, Math.min(boardRows - 1, r + dr))}-${Math.max(0, Math.min(boardCols - 1, c + dc))}`);
                if (next) setRovingCell(next, true);
            });

            document.addEventListener('pointerup', (event) => {
                if (event.pointerId !== heldRevealPointerId) return;
                heldRevealPointerId = null;
                lastHoldRevealCellId = null;
            });
            document.addEventListener('pointercancel', (event) => {
                if (event.pointerId !== heldRevealPointerId) return;
                heldRevealPointerId = null;
                lastHoldRevealCellId = null;
            });
            document.addEventListener('keydown', (event) => {
                if (!holdRevealEnabled || !gameStarted || gameOver || isGeneratingBoard || activeModalId ||
                    document.getElementById('screenGame').classList.contains('hidden') ||
                    hasShortcutModifier(event) || !isControlBindingPressed('reveal', event)) return;
                const target = event.target instanceof Element ? event.target : null;
                if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
                heldRevealKeys.add(event.code || controlKeyFromEvent(event));
            });
            document.addEventListener('keyup', (event) => {
                heldRevealKeys.delete(event.code || controlKeyFromEvent(event));
            });
            window.addEventListener('blur', clearHeldRevealInputs);

            gb.addEventListener('pointerdown', (event) => {
                if (event.pointerType !== 'touch' || event.button !== 0) return;
                const cell = findCell(event);
                if (!cell) return;
                clearLongPress();
                longPressPointerId = event.pointerId;
                longPressCellId = cell.id;
                longPressOrigin = { x: event.clientX, y: event.clientY };
                longPressTimer = setTimeout(() => {
                    const target = document.getElementById(longPressCellId);
                    if (!target) return;
                    const [r, c] = coordinates(target);
                    suppressedTouchCell = target.id;
                    suppressedTouchUntil = performance.now() + 1000;
                    handleCellRightClick(r, c);
                    triggerVibration(40);
                    longPressTimer = null;
                }, 420);
            }, { passive: true });

            document.addEventListener('pointerup', (event) => {
                if (event.pointerId === longPressPointerId) clearLongPress();
            });
            document.addEventListener('pointercancel', (event) => {
                if (event.pointerId === longPressPointerId) clearLongPress();
            });
            document.addEventListener('pointermove', (event) => {
                if (event.pointerId !== longPressPointerId || !longPressOrigin) return;
                if (Math.hypot(event.clientX - longPressOrigin.x, event.clientY - longPressOrigin.y) > 12) clearLongPress();
            }, { passive: true });
        }

        function getNumberColor(num) {
            const colors = { 1: '#397eae', 2: '#438467', 3: '#c45454', 4: '#8066a5', 5: '#ba7445', 6: '#378e90', 7: '#ae668e', 8: '#637487' };
            return colors[num] || (num > 8 ? `hsl(${(num * 31) % 360} 72% 73%)` : '#fff');
        }

        async function handleCellClick(r, c) {
            if (gameOver || isGeneratingBoard) return;
            if (currentMode === 'daily' && !gameStarted &&
                (r !== Math.floor(boardRows / 2) || c !== Math.floor(boardCols / 2))) {
                document.getElementById('gameRankInfo').textContent = 'Commence sur la case centrale éclairée';
                return;
            }
            finishBoardRefreshAnimation();
            const cell = board[r][c];
            const isFirstReveal = !gameStarted;

            if (cell.revealed) {
                handleChording(r, c);
                return;
            }

            if (cell.flagged) return;

            if (!gameStarted) {
                if (currentMode === 'ranked') {
                    const rankInfo = document.getElementById('gameRankInfo').dataset.matchInfo;
                    if (rankInfo) document.getElementById('gameRankInfo').textContent = rankInfo;
                }
                isGeneratingBoard = true;
                const generationId = ++boardGenerationId;
                updateLogicGenerationStatus('Recherche d’une grille résoluble sans deviner…');
                const generated = await placeMines(r, c, generationId);
                if (generationId !== boardGenerationId) return;
                isGeneratingBoard = false;
                if (!generated) {
                    updateLogicGenerationStatus(`Aucune grille résoluble trouvée après ${MAX_LOGIC_GENERATION_ATTEMPTS} essais. Réessaie ou choisis une grille moins dense.`, true);
                    return;
                }
                resetLogicGenerationStatus();
                startTimer();
            }

            const cellEl = document.getElementById(`cell-${r}-${c}`);
            if (cell.mine) {
                triggerVibration([100, 50, 100]);
                playSound('explode');
                if (cellEl) spawnTileParticles(cellEl, '#f43f5e', 12);

                revealAllMines();
                endGame(false, "Explosion !");
                return;
            }

            triggerVibration(20);
            playSound('click');
            if (cellEl) {
                const color = cell.count > 0 ? getNumberColor(cell.count) : '#00f3ff';
                spawnTileParticles(cellEl, color, cell.count > 0 ? 3 : 4);
            }

            revealCellArea(r, c, !isFirstReveal);
            renderBoard();
            checkWinCondition();
        }

        function handleChording(r, c) {
            const cell = board[r][c];
            if (!cell.revealed || cell.count === 0) return;

            let flaggedAround = 0;
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    let nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < boardRows && nc >= 0 && nc < boardCols) {
                        if (board[nr][nc].flagged) flaggedAround++;
                    }
                }
            }

            if (flaggedAround === cell.count) {
                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        let nr = r + dr, nc = c + dc;
                        if (nr >= 0 && nr < boardRows && nc >= 0 && nc < boardCols) {
                            const adj = board[nr][nc];
                            if (!adj.revealed && !adj.flagged) {
                                if (adj.mine) {
                                    playSound('explode');
                                    revealAllMines();
                                    endGame(false, "Explosion !");
                                    return;
                                }
                                revealCellArea(nr, nc);
                            }
                        }
                    }
                }
                playSound('click');
                renderBoard();
                checkWinCondition();
            }
        }

        function handleCellRightClick(r, c) {
            if (gameOver) return;
            const cell = board[r][c];
            if (cell.revealed) return;

            if (!cell.flagged && flagsLeft <= 0) return;
            finishBoardRefreshAnimation();
            cell.flagged = !cell.flagged;
            cell.justFlagged = cell.flagged;
            flagsLeft += cell.flagged ? -1 : 1;
            document.getElementById('minesCountDisplay').textContent = String(flagsLeft).padStart(2, '0');
            playSound('flag');
            triggerVibration(30);

            const cellEl = document.getElementById(`cell-${r}-${c}`);
            if (cellEl && cell.flagged) spawnTileParticles(cellEl, '#facc15', 4);
            renderBoard();
        }

        function revealCellArea(startR, startC, animate = true) {
            const start = board[startR]?.[startC];
            if (!start || start.revealed || start.flagged) return;

            const queue = [];
            const enqueue = (r, c, wave) => {
                const cell = board[r][c];
                if (cell.revealed || cell.flagged) return;
                cell.revealed = true;
                cell.justRevealed = animate;
                cell.revealWave = wave;
                queue.push({ r, c });
            };
            enqueue(startR, startC, 0);

            for (let index = 0; index < queue.length; index++) {
                const { r, c } = queue[index];
                const cell = board[r][c];
                if (cell.count !== 0 || cell.mine) continue;

                for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                        const nextR = r + dr;
                        const nextC = c + dc;
                        if (nextR < 0 || nextR >= boardRows || nextC < 0 || nextC >= boardCols) continue;
                        enqueue(nextR, nextC, (cell.revealWave || 0) + 1);
                    }
                }
            }
        }

        function revealAllMines() {
            if (currentMode === '3d') {
                for (const cell of board3d) {
                    if (cell.mine) cell.revealed = true;
                }
                renderBoard();
                return;
            }
            for (let r = 0; r < boardRows; r++) {
                for (let c = 0; c < boardCols; c++) {
                    if (board[r][c].mine) board[r][c].revealed = true;
                }
            }
            renderBoard();
        }

        function playMineImpact() {
            const wrapper = document.getElementById('boardWrapper');
            if (!wrapper || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            wrapper.classList.remove('mine-impact');
            void wrapper.offsetWidth;
            wrapper.classList.add('mine-impact');
            wrapper.onanimationend = (event) => {
                if (event.target === wrapper && event.animationName === 'mine-impact') {
                    wrapper.classList.remove('mine-impact');
                    wrapper.onanimationend = null;
                }
            };
        }

        function checkWinCondition() {
            if (currentMode === '3d') {
                const won = board3d.every(cell => !cell.playable || cell.mine || cell.revealed);
                if (won) {
                    playSound('win');
                    endGame(true, `${active3DPreset.name} sécurisé !`);
                }
                return;
            }
            let won = true;
            for (let r = 0; r < boardRows; r++) {
                for (let c = 0; c < boardCols; c++) {
                    if (!board[r][c].mine && !board[r][c].revealed) { won = false; break; }
                }
                if (!won) break;
            }
            if (won) {
                playSound('win');
                endGame(true, "Secteur Sécurisé !");
            }
        }

        function endGame(won, titleMsg) {
            if (timerInterval && !gameOver) updateGameTimer();
            if (gameOver) return;
            const isTopRankedMatch = currentMode === 'ranked' && RANKS[gameState.rankedTier]?.leaderboard === true;
            clearHeldRevealInputs();
            gameOver = true;
            gameWon = won;
            stopTimer();
            gameTimerPaused = false;
            if (won) revealAllMines();

            gameState.stats.gamesPlayed++;
            gameState.stats.totalTime += timeElapsed;
            gameState.stats.timedGames++;
            gameState.stats.revealedCells += currentMode === '3d'
                ? board3d.filter(cell => cell.playable && cell.revealed && !cell.mine).length
                : board.reduce((total, row) => total + row.filter(cell => cell.revealed && !cell.mine).length, 0);
            const modeStats = gameState.stats.modes[currentMode] || (gameState.stats.modes[currentMode] = { played: 0, wins: 0 });
            modeStats.played++;
            if (won) {
                gameState.stats.wins++;
                modeStats.wins++;
                if (gameState.stats.bestTime == null || timeElapsed < gameState.stats.bestTime) {
                    gameState.stats.bestTime = timeElapsed;
                }
                const recordGrid = currentMode === '3d'
                    ? active3DPresetId
                    : `${boardCols}x${boardRows}`;
                const recordKey = isTopRankedMatch
                    ? `ranked_top:${boardCols}x${boardRows}:${mineCount}`
                    : currentMode === 'daily'
                    ? `daily:${activeDailyDateKey || getDailyDateKey()}:${boardCols}x${boardRows}:${mineCount}`
                    : currentMode + ':' + recordGrid + ':' + mineCount;
                const recordTime = isTopRankedMatch ? timeElapsedMs : timeElapsed;
                const oldRecord = gameState.stats.records[recordKey];
                if (oldRecord == null || recordTime < oldRecord) gameState.stats.records[recordKey] = recordTime;
            }

            let rankChange = null;
            const activeRank = RANKS[gameState.rankedTier];
            const metRankTime = activeRank.leaderboard || timeElapsedMs < activeRank.timeLimit * 1000;
            if (currentMode === 'ranked' && won && metRankTime && gameState.rankedTier < RANKS.length - 1) {
                const previousRank = RANKS[gameState.rankedTier];
                gameState.rankedTier++;
                const nextRank = RANKS[gameState.rankedTier];
                rankChange = {
                    previous: previousRank.name,
                    next: nextRank.name,
                    tier: gameState.rankedTier
                };
            }

            saveGameData();
            if (won && isTopRankedMatch) submitWorldRankedRecord(timeElapsedMs);
            updateHeaderDisplay();
            showEndGameBanner(won, titleMsg, rankChange);
        }

        function showEndGameBanner(won, titleMsg, rankChange = null) {
            const gameHud = document.getElementById('gameHud');
            const endGamePanel = document.getElementById('endGamePanel');
            closeAllModals();
            if (currentMode === '3d') {
                const arena = document.getElementById('game3dArena');
                if (won) arena.classList.add('mine3d-secured');
                else {
                    arena.classList.remove('mine3d-impact');
                    void arena.offsetWidth;
                    arena.classList.add('mine3d-impact');
                    setTimeout(() => arena.classList.remove('mine3d-impact'), 520);
                }
            } else if (!won) playMineImpact();

            const completedAfterRankedTimeout = won && currentMode === 'ranked' && rankedTimeExpired;
            gameHud.classList.remove('game-lost', 'game-won', 'game-time-expired');
            gameHud.classList.add('game-ended', completedAfterRankedTimeout ? 'game-time-expired' : won ? 'game-won' : 'game-lost');
            document.getElementById('endGameResultTitle').textContent = completedAfterRankedTimeout
                ? 'Grille terminée · temps dépassé'
                : won && rankChange ? 'Promotion de rang' : titleMsg || (won ? 'Victoire !' : 'Partie terminée');
            const hasPreciseRankTime = currentMode === 'ranked' && (
                RANKS[gameState.rankedTier]?.leaderboard || rankChange?.tier === RANKS.length - 1
            );
            document.getElementById('endGameResultTime').textContent = hasPreciseRankTime
                ? formatRankedTime(timeElapsedMs)
                : `${timeElapsed} s`;
            document.getElementById('gameBrandIcon').className = `fa-solid ${completedAfterRankedTimeout ? 'fa-clock' : won ? 'fa-trophy' : 'fa-bomb'}`;
            endGamePanel.classList.remove('hidden');
            if (won && rankChange) startRankTransition(rankChange);
            else if (won && !completedAfterRankedTimeout) celebrateWin();
        }

        function cancelRankTransition() {
            rankTransitionRunId++;
            rankTransitionTimers.forEach(clearTimeout);
            rankTransitionTimers = [];
            const transition = document.getElementById('rankTransition');
            const wasVisible = transition && !transition.classList.contains('hidden');
            if (transition) {
                transition.classList.add('hidden');
                transition.classList.remove('is-active', 'is-leaving', 'is-arriving', 'is-exiting', 'is-ready');
            }
            document.getElementById('rankTransitionContinue')?.removeAttribute('disabled');
            document.getElementById('rankTransitionMenu')?.removeAttribute('disabled');
            document.body.classList.remove('rank-transition-active');
            if (wasVisible) updateHeaderDisplay();
        }

        function closeRankTransition(afterClose) {
            const transition = document.getElementById('rankTransition');
            if (!transition || transition.classList.contains('hidden') || transition.classList.contains('is-exiting')) return;

            rankTransitionTimers.forEach(clearTimeout);
            rankTransitionTimers = [];
            transition.classList.add('is-exiting');
            document.getElementById('rankTransitionContinue').disabled = true;
            document.getElementById('rankTransitionMenu').disabled = true;
            const runId = rankTransitionRunId;
            const timer = setTimeout(() => {
                rankTransitionTimers = rankTransitionTimers.filter(item => item !== timer);
                if (runId !== rankTransitionRunId) return;

                transition.classList.add('hidden');
                transition.classList.remove('is-active', 'is-leaving', 'is-arriving', 'is-exiting', 'is-ready');
                document.body.classList.remove('rank-transition-active');
                rankTransitionRunId++;
                rankTransitionTimers.forEach(clearTimeout);
                rankTransitionTimers = [];
                updateHeaderDisplay();
                afterClose();
            }, window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 80 : 260);
            rankTransitionTimers.push(timer);
        }

        function continueAfterRankUp() {
            closeRankTransition(startRankedMatch);
        }

        function returnToMenuFromRankUp() {
            closeRankTransition(returnToMenu);
        }

        function startRankTransition(rankChange) {
            cancelRankTransition();
            const transition = document.getElementById('rankTransition');
            const currentEmblem = document.getElementById('rankTransitionCurrent');
            const nextEmblem = document.getElementById('rankTransitionNext');
            const nextRank = RANKS[rankChange.tier];
            const previousRank = RANKS[rankChange.tier - 1];
            const runId = rankTransitionRunId;
            const formatTime = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

            document.getElementById('rankTransitionCurrentName').textContent = rankChange.previous;
            document.getElementById('rankTransitionCurrentTier').textContent = previousRank.leaderboard
                ? 'RANG ULTIME'
                : `PALIER ${rankChange.tier} / ${TIMED_RANK_COUNT}`;
            document.getElementById('rankTransitionNextName').textContent = rankChange.next;
            document.getElementById('rankTransitionNextTier').textContent = nextRank.leaderboard
                ? 'RANG ULTIME · CLASSEMENT MONDIAL'
                : `PALIER ${rankChange.tier + 1} / ${TIMED_RANK_COUNT}`;
            document.getElementById('rankTransitionCurrentDivision').textContent = rankChange.previous.split(' ').pop();
            document.getElementById('rankTransitionNextDivision').textContent = rankChange.next.split(' ').pop();
            document.getElementById('rankTransitionTime').textContent = nextRank.leaderboard
                ? formatRankedTime(timeElapsedMs)
                : `${timeElapsed} s`;
            const remainingMs = previousRank.timeLimit * 1000 - timeElapsedMs;
            document.getElementById('rankTransitionMargin').textContent = nextRank.leaderboard
                ? `+${formatRankedTime(remainingMs)}`
                : `+${previousRank.timeLimit - timeElapsed} s`;
            document.getElementById('rankTransitionNextChallenge').textContent = nextRank.leaderboard
                ? 'Nouveau défi · grille 30 × 16 · temps illimité · vise la première place mondiale.'
                : `Prochain défi · ${nextRank.cols} × ${nextRank.rows} · ${nextRank.mines} mines · ${formatTime(nextRank.timeLimit)} max`;
            document.getElementById('rankTransitionContinue').disabled = false;
            document.getElementById('rankTransitionMenu').disabled = false;
            const setRankBadge = (emblem, rankName) => {
                const badge = getRankBadge(rankName);
                emblem.style.setProperty('--rank-glow', badge.glow);
                emblem.style.setProperty('--rank-ink', badge.ink);
                const icon = emblem.querySelector('.rank-transition-logo i');
                icon.className = `fa-solid ${badge.icon}`;
                return badge;
            };
            const currentBadge = setRankBadge(currentEmblem, rankChange.previous);
            const nextBadge = setRankBadge(nextEmblem, rankChange.next);
            transition.style.setProperty('--rank-transition-accent', `rgb(${currentBadge.glow})`);
            transition.classList.remove('is-active', 'is-leaving', 'is-arriving', 'is-exiting', 'is-ready');
            currentEmblem.classList.remove('is-leaving');
            nextEmblem.classList.remove('is-arriving');
            document.body.classList.add('rank-transition-active');
            transition.classList.remove('hidden');
            transition.focus({ preventScroll: true });
            requestAnimationFrame(() => {
                if (runId === rankTransitionRunId) transition.classList.add('is-active');
            });

            const schedule = (delay, callback) => {
                const timer = setTimeout(() => {
                    rankTransitionTimers = rankTransitionTimers.filter(item => item !== timer);
                    if (runId === rankTransitionRunId) callback();
                }, delay);
                rankTransitionTimers.push(timer);
            };
            const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            schedule(prefersReducedMotion ? 40 : 420, () => {
                currentEmblem.classList.add('is-leaving');
                transition.style.setProperty('--rank-transition-accent', `rgb(${nextBadge.glow})`);
                transition.classList.add('is-arriving');
                nextEmblem.classList.add('is-arriving');
            });
            schedule(prefersReducedMotion ? 380 : 1480, () => {
                transition.classList.add('is-ready');
                document.getElementById('rankTransitionContinue').focus({ preventScroll: true });
            });
        }

        function celebrateWin() {
            const container = document.getElementById('winCelebration');
            if (!container || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

            const colors = ['#4ade80', '#86efac', '#a3e635', '#facc15', '#34d399', '#f0fdf4'];
            const pieces = Array.from({ length: 26 }, () => {
                const piece = document.createElement('span');
                piece.className = 'win-confetti-piece';
                piece.style.setProperty('--confetti-left', `${Math.random() * 100}%`);
                piece.style.setProperty('--confetti-color', colors[Math.floor(Math.random() * colors.length)]);
                piece.style.setProperty('--confetti-drift', `${Math.round(Math.random() * 180 - 90)}px`);
                piece.style.setProperty('--confetti-spin', `${Math.round(360 + Math.random() * 720)}deg`);
                piece.style.setProperty('--confetti-duration', `${(1.6 + Math.random() * .7).toFixed(2)}s`);
                piece.style.setProperty('--confetti-delay', `${(Math.random() * .16).toFixed(2)}s`);
                piece.addEventListener('animationend', () => piece.remove(), { once: true });
                return piece;
            });
            container.replaceChildren(...pieces);
        }

        function restartGame() {
            closeAllModals();
            if (currentMode === 'classic') startGameMode('classic', classicDifficulty);
            else if (currentMode === 'ranked') startRankedMatch();
            else if (currentMode === '3d') start3DMode(active3DPresetId);
            else { showGameScreen(); initNewGame(); }
        }

        function normalizeTheme() {
            const legacyThemeByColor = {
                blue: 'bleu', cyan: 'cyan', sage: 'vert', green: 'vert',
                yellow: 'jaune', orange: 'orange', red: 'rouge',
                pink: 'rose', purple: 'violet', black: 'noir', white: 'blanc'
            };
            const legacyThemeIds = {
                site: { 'red-orange': 'corail', 'yellow-orange': 'ambre', 'yellow-green': 'vert', 'blue-green': 'turquoise', 'blue-violet': 'indigo', 'red-violet': 'magenta', black: 'noir', white: 'blanc' },
                surface: { graphite: 'graphite', 'night-blue': 'nuit', forest: 'foret', plum: 'prune', earth: 'terre', slate: 'ardoise', obsidian: 'noir', snow: 'blanc' },
                grid: { steel: 'acier', ocean: 'ocean', violet: 'violet', forest: 'foret', amber: 'ambre', rose: 'rose', black: 'noir', white: 'blanc' }
            };
            const legacyColor = (gameState.cosmetics && (gameState.cosmetics.grid || gameState.cosmetics.background)) || gameState.currentTheme;
            gameState.themeId = legacyThemeIds.site[gameState.themeId] || gameState.themeId;
            gameState.surfaceThemeId = legacyThemeIds.surface[gameState.surfaceThemeId] || gameState.surfaceThemeId;
            gameState.gridThemeId = legacyThemeIds.grid[gameState.gridThemeId] || gameState.gridThemeId;
            if (gameState.themeId === 'turquoise' && gameState.surfaceThemeId === 'noir' && gameState.gridThemeId === 'turquoise') {
                gameState.themeId = 'bleu';
                gameState.surfaceThemeId = 'bleu';
                gameState.gridThemeId = 'bleu';
            }
            if (!SITE_THEMES.some(theme => theme.id === gameState.themeId)) gameState.themeId = legacyThemeByColor[legacyColor] || 'bleu';
            if (!SURFACE_THEMES.some(theme => theme.id === gameState.surfaceThemeId)) gameState.surfaceThemeId = 'bleu';
            if (!GRID_THEMES.some(theme => theme.id === gameState.gridThemeId)) gameState.gridThemeId = 'bleu';
            if (!GRID_SKINS.some(skin => skin.id === gameState.gridSkinId)) gameState.gridSkinId = 'none';
            if (!['default', 'arrow', 'crosshair', 'dot', 'bomb', 'star', 'diamond'].includes(gameState.cursorMode)) gameState.cursorMode = 'default';
            if (typeof gameState.cursorColor !== 'string' || !/^#[0-9a-f]{6}$/i.test(gameState.cursorColor)) gameState.cursorColor = '#48c7d9';
            const cursorSize = Number(gameState.cursorSize);
            gameState.cursorSize = Number.isFinite(cursorSize) && cursorSize > 0 ? Math.max(12, Math.min(40, Math.round(cursorSize / 2) * 2)) : 20;
            delete gameState.coins;
            delete gameState.cosmetics;
            delete gameState.unlockedCosmetics;
            delete gameState.currentTheme;
            applyCursorSettings();
            saveGameData();
        }

        function createCursorImage(mode, color, size) {
            const arrowPath = 'M5 2 L5 24 L11 18 L15 29 L20 27 L16 16 L25 15 Z';
            const starPath = 'M16 2L19.7 10.9L29.3 11.6L22 18L24.2 27.3L16 22.2L7.8 27.3L10 18L2.7 11.6L12.3 10.9Z';
            const artworkByMode = {
                arrow: `<path d="${arrowPath}" fill="${color}" stroke="#111820" stroke-width="2.4" stroke-linejoin="round"/>`,
                dot: `<circle cx="16" cy="16" r="6" fill="${color}" stroke="#111820" stroke-width="3"/>`,
                crosshair: `<g fill="none" stroke-linecap="round"><path d="M16 2v9m0 10v9M2 16h9m10 0h9" stroke="#111820" stroke-width="3.5"/><path d="M16 2v9m0 10v9M2 16h9m10 0h9" stroke="${color}" stroke-width="1.5"/><circle cx="16" cy="16" r="3" stroke="#111820" stroke-width="3.5"/><circle cx="16" cy="16" r="3" stroke="${color}" stroke-width="1.5"/><circle cx="16" cy="16" r="1" fill="${color}" stroke="none"/></g>`,
                bomb: `<g stroke-linecap="round" stroke-linejoin="round"><path d="M17 10c0-4 3-6 7-6" fill="none" stroke="#111820" stroke-width="3"/><path d="M23 5l4-3" fill="none" stroke="${color}" stroke-width="2.5"/><circle cx="15" cy="19" r="9" fill="${color}" stroke="#111820" stroke-width="3"/></g>`,
                star: `<path d="${starPath}" fill="${color}" stroke="#111820" stroke-width="2.2" stroke-linejoin="round"/>`,
                diamond: `<path d="M16 2L29 12L16 30L3 12Z" fill="${color}" stroke="#111820" stroke-width="2.2" stroke-linejoin="round"/><path d="M3 12h26M10 12l6 18m6-18l-6 18" fill="none" stroke="#111820" stroke-width="1.2" stroke-linejoin="round"/>`
            };
            const artwork = artworkByMode[mode] || artworkByMode.arrow;
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">${artwork}</svg>`;
            return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        }
        function releaseForcedCursorRefresh() {
            if (!cursorRefreshElement) return;
            if (cursorRefreshOriginalValue) {
                cursorRefreshElement.style.setProperty('cursor', cursorRefreshOriginalValue, cursorRefreshOriginalPriority);
            } else {
                cursorRefreshElement.style.removeProperty('cursor');
            }
            cursorRefreshElement = null;
            cursorRefreshOriginalValue = '';
            cursorRefreshOriginalPriority = '';
        }

        function forceCursorRefresh() {
            if (!lastCursorPointerPosition) return;
            const target = document.elementFromPoint(lastCursorPointerPosition.x, lastCursorPointerPosition.y);
            if (!target?.style) return;
            releaseForcedCursorRefresh();
            const cursorValue = getComputedStyle(target).cursor;
            if (!cursorValue || cursorValue === 'auto') return;
            cursorRefreshOriginalValue = target.style.getPropertyValue('cursor');
            cursorRefreshOriginalPriority = target.style.getPropertyPriority('cursor');
            target.style.setProperty('cursor', cursorValue, 'important');
            cursorRefreshElement = target;
        }

        function applyCursorSettings() {
            const root = document.documentElement;
            if (gameState.cursorMode === 'default') {
                delete root.dataset.appCursor;
                root.style.removeProperty('--app-custom-cursor');
            } else {
                const isArrow = gameState.cursorMode === 'arrow';
                const image = createCursorImage(gameState.cursorMode, gameState.cursorColor, gameState.cursorSize);
                const hotspot = isArrow
                    ? `${Math.max(1, Math.round(gameState.cursorSize * 5 / 32))} ${Math.max(1, Math.round(gameState.cursorSize * 2 / 32))}`
                    : `${Math.floor(gameState.cursorSize / 2)} ${Math.floor(gameState.cursorSize / 2)}`;
                const fallback = gameState.cursorMode === 'crosshair' ? 'crosshair' : 'default';
                root.dataset.appCursor = gameState.cursorMode;
                root.style.setProperty('--app-custom-cursor', `url("${image}") ${hotspot}, ${fallback}`);
            }
            renderCursorSettings();
            forceCursorRefresh();
        }

        function renderCursorSettings() {
            document.querySelectorAll('[data-cursor-mode]').forEach(button => {
                const selected = button.dataset.cursorMode === gameState.cursorMode;
                button.setAttribute('aria-pressed', String(selected));
                button.classList.toggle('is-selected', selected);
            });
            const colorButtons = [...document.querySelectorAll('[data-cursor-color]')];
            const colorIsPreset = colorButtons.some(button => button.dataset.cursorColor.toLowerCase() === gameState.cursorColor.toLowerCase());
            colorButtons.forEach(button => {
                const selected = button.dataset.cursorColor.toLowerCase() === gameState.cursorColor.toLowerCase();
                button.setAttribute('aria-pressed', String(selected));
                button.classList.toggle('is-selected', selected);
            });
            const colorsDisabled = gameState.cursorMode === 'default';
            colorButtons.forEach(button => { button.disabled = colorsDisabled; });
            const colorGroup = document.getElementById('cursorColorGroup');
            if (colorGroup) {
                colorGroup.classList.toggle('is-disabled', colorsDisabled);
                colorGroup.setAttribute('aria-disabled', String(colorsDisabled));
            }
            const colorInput = document.getElementById('cursorCustomColor');
            if (colorInput) {
                colorInput.disabled = colorsDisabled;
                if (colorInput.value.toLowerCase() !== gameState.cursorColor.toLowerCase()) colorInput.value = gameState.cursorColor;
            }
            const customColorCard = document.getElementById('cursorCustomColorCard');
            if (customColorCard) {
                customColorCard.classList.toggle('is-selected', !colorIsPreset);
                const colorNumber = Number.parseInt(gameState.cursorColor.slice(1), 16);
                customColorCard.style.setProperty('--swatch-rgb', (colorNumber >> 16) + ', ' + ((colorNumber >> 8) & 255) + ', ' + (colorNumber & 255));
            }
            const customSwatch = document.getElementById('cursorCustomSwatch');
            customSwatch?.style.setProperty('--cursor-swatch', gameState.cursorColor);
            document.getElementById('cursorCustomColorIcon')?.style.setProperty('color', gameState.cursorColor, 'important');
            const sizeSlider = document.getElementById('cursorSizeRange');
            const sizeOutput = document.getElementById('cursorSizeValue');
            if (sizeSlider) {
                sizeSlider.value = String(gameState.cursorSize);
                sizeSlider.disabled = gameState.cursorMode === 'default';
                sizeSlider.setAttribute('aria-valuetext', String(gameState.cursorSize) + ' pixels');
            }
            if (sizeOutput) sizeOutput.textContent = String(gameState.cursorSize) + ' px';
        }
        function selectCursorMode(mode) {
            if (!['default', 'arrow', 'crosshair', 'dot', 'bomb', 'star', 'diamond'].includes(mode)) return;
            gameState.cursorMode = mode;
            applyCursorSettings();
            saveGameData();
            playSound('click');
        }

        function selectCursorColor(color) {
            if (typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color)) return;
            gameState.cursorColor = color.toLowerCase();
            applyCursorSettings();
            saveGameData();
        }

        function selectCursorSize(sizeValue) {
            const size = Number(sizeValue);
            if (!Number.isFinite(size)) return;
            gameState.cursorSize = Math.max(12, Math.min(40, Math.round(size / 2) * 2));
            applyCursorSettings();
            saveGameData();
        }
        function applySiteTheme(themeId) {
            const theme = SITE_THEMES.find(item => item.id === themeId) || SITE_THEMES.find(item => item.id === 'bleu');
            const root = document.documentElement;
            root.style.setProperty('--theme-accent', theme.accent);
            root.style.setProperty('--theme-accent-rgb', theme.rgb);
            root.style.setProperty('--theme-accent-soft', 'rgba(' + theme.rgb + ', .13)');
            root.style.setProperty('--theme-accent-glow', 'rgba(' + theme.rgb + ', .22)');
            root.style.setProperty('--theme-ambient-rgb', theme.ambientRgb);
            root.style.setProperty('--page-bg', theme.page);
            root.style.setProperty('--page-bg-mid', theme.pageMid);
            root.style.setProperty('--page-bg-deep', theme.pageDeep);
            root.style.setProperty('--ink', theme.light ? '#202a36' : '#eff4f7');
            root.style.setProperty('--muted', theme.light ? '#596675' : '#91a1ae');
            document.body.dataset.theme = theme.id;
        }

        function applySurfaceTheme(themeId) {
            const theme = SURFACE_THEMES.find(item => item.id === themeId) || SURFACE_THEMES.find(item => item.id === 'bleu');
            const root = document.documentElement;
            root.style.setProperty('--surface', theme.base);
            root.style.setProperty('--surface-raised', theme.raised);
            root.style.setProperty('--surface-soft', theme.soft);
            root.style.setProperty('--surface-glow-rgb', theme.glowRgb);
            root.style.setProperty('--surface-ink', theme.ink || '#eff4f7');
            root.style.setProperty('--surface-muted', theme.muted || '#a0adba');
            root.style.setProperty('--surface-button-ink', theme.buttonInk || '#07120f');
            root.style.setProperty('--line', theme.line);
            document.body.dataset.surfaceTheme = theme.id;
        }

        function applyGridTheme(themeId) {
            const theme = GRID_THEMES.find(item => item.id === themeId) || GRID_THEMES.find(item => item.id === 'bleu');
            const root = document.documentElement;
            root.style.setProperty('--board-bg', theme.board);
            root.style.setProperty('--grid-tile-start', theme.tileStart);
            root.style.setProperty('--grid-tile-end', theme.tileEnd);
            root.style.setProperty('--grid-tile-hover', theme.tileHover);
            root.style.setProperty('--grid-revealed-bg', theme.revealed);
            root.style.setProperty('--grid-accent-rgb', theme.edgeRgb);
            root.style.setProperty('--grid-tile-ink', theme.tileInk || '#eff4f7');
            root.style.setProperty('--board-border', 'rgba(' + theme.edgeRgb + ', .38)');
            root.style.setProperty('--tile-outline', 'rgba(' + theme.edgeRgb + ', .2)');
            document.body.dataset.gridTheme = theme.id;
            applyGridSkin(gameState.gridSkinId);
        }

        function setGridSkinOffset(element, row, col) {
            const seed = (Math.imul(row + 1, 73856093) ^ Math.imul(col + 1, 19349663)) >>> 0;
            const offsetX = seed % 145;
            const offsetY = (Math.imul(seed ^ (seed >>> 13), 1274126177) >>> 0) % 145;
            element.style.setProperty('--grid-skin-offset-x', `-${offsetX}px`);
            element.style.setProperty('--grid-skin-offset-y', `-${offsetY}px`);
        }

        function applyGridSkin(skinId) {
            const skin = GRID_SKINS.find(item => item.id === skinId) || GRID_SKINS[0];
            const root = document.documentElement;
            if (skin.mask) root.style.setProperty('--grid-skin-mask', skin.mask);
            else root.style.removeProperty('--grid-skin-mask');
            document.body.dataset.gridSkin = skin.id;
            document.querySelectorAll('.preview-tile').forEach((tile, index) => {
                setGridSkinOffset(tile, Math.floor(index / 5), index % 5);
            });
        }
        function renderShop() {
            const list = document.getElementById('shopThemeList');
            if (!list) return;
            const categories = {
                background: {
                    items: SITE_THEMES, stateKey: 'themeId', label: 'Fond',
                    swatch: theme => '--swatch:' + theme.accent + ';--swatch-rgb:' + theme.rgb + ';--swatch-page:' + theme.pageMid
                },
                blocks: {
                    items: SURFACE_THEMES, stateKey: 'surfaceThemeId', label: 'Blocs',
                    swatch: theme => '--swatch:' + theme.raised + ';--swatch-rgb:' + theme.glowRgb + ';--swatch-page:' + theme.base
                },
                grid: {
                    items: GRID_THEMES, stateKey: 'gridThemeId', label: 'Grille',
                    swatch: theme => '--swatch:' + theme.tileStart + ';--swatch-rgb:' + theme.edgeRgb + ';--swatch-page:' + theme.board,
                },
                skin: {
                    items: GRID_SKINS, stateKey: 'gridSkinId', label: 'Thème', type: 'skin',
                    swatch: skin => '--swatch:var(--grid-tile-start);--swatch-rgb:var(--grid-accent-rgb);--swatch-page:var(--grid-tile-end)' + (skin.mask ? ';--skin-preview-mask:' + skin.mask : '')
                }
            };
            const category = categories[activeShopCategory] || categories.background;
            document.querySelectorAll('[data-theme-category]').forEach(button => {
                const active = button.dataset.themeCategory === activeShopCategory;
                button.setAttribute('aria-pressed', String(active));
                button.classList.toggle('is-active', active);
                button.onclick = () => {
                    activeShopCategory = button.dataset.themeCategory;
                    renderShop();
                };
            });
            list.setAttribute('aria-label', (category.type === 'skin' ? 'Choix de thème : ' : 'Choix de couleur : ') + category.label);
            list.innerHTML = category.items.map(theme => {
                const selected = gameState[category.stateKey] === theme.id;
                return '<button type="button" class="theme-option' + (selected ? ' is-selected' : '') + '" data-theme-id="' + theme.id + '" aria-pressed="' + selected + '">' +
                    '<span class="theme-option-swatch' + (category.type === 'skin' ? ' theme-option-swatch--skin' + (theme.mask ? '' : ' theme-option-swatch--skin-empty') : '') + '" style="' + category.swatch(theme) + '"></span>' +
                    '<span class="theme-option-copy"><strong>' + theme.name + '</strong></span>' +
                    '<span class="theme-option-check" aria-hidden="true"><i class="fa-solid fa-check"></i></span></button>';
            }).join('');
            list.querySelectorAll('[data-theme-id]').forEach(button => {
                button.addEventListener('click', () => selectShopTheme(activeShopCategory, button.dataset.themeId));
            });
        }

        function selectShopTheme(category, themeId) {
            const categorySettings = {
                background: { items: SITE_THEMES, stateKey: 'themeId', apply: applySiteTheme },
                blocks: { items: SURFACE_THEMES, stateKey: 'surfaceThemeId', apply: applySurfaceTheme },
                grid: { items: GRID_THEMES, stateKey: 'gridThemeId', apply: applyGridTheme },
                skin: { items: GRID_SKINS, stateKey: 'gridSkinId', apply: applyGridSkin }
            }[category];
            if (!categorySettings || !categorySettings.items.some(theme => theme.id === themeId)) return;
            gameState[categorySettings.stateKey] = themeId;
            beginThemeTransition();
            categorySettings.apply(themeId);
            finishThemeTransition();
            saveGameData();
            renderShop();
            document.querySelector('#shopThemeList [data-theme-id="' + themeId + '"]')?.focus({ preventScroll: true });
            playSound('click');
        }

        function beginThemeTransition() {
            const root = document.documentElement;
            const backgroundLayer = document.getElementById('themeBackgroundTransition');
            const previousBackground = getComputedStyle(document.body).background;
            const previousTheme = getComputedStyle(root);

            clearTimeout(themeTransitionTimer);
            themeTransitionTimer = null;
            root.classList.add('theme-transitioning');
            if (backgroundLayer) {
                backgroundLayer.classList.remove('is-fading');
                backgroundLayer.style.background = previousBackground;
                backgroundLayer.replaceChildren();
                const ambientScene = document.querySelector('.ambient-scene');
                if (ambientScene) {
                    const previousAmbient = ambientScene.cloneNode(true);
                    ['--theme-accent-rgb', '--theme-ambient-rgb'].forEach(property => {
                        previousAmbient.style.setProperty(property, previousTheme.getPropertyValue(property).trim());
                    });
                    backgroundLayer.appendChild(previousAmbient);
                }
                backgroundLayer.classList.remove('hidden');
                void backgroundLayer.offsetWidth;
            }
            void root.offsetWidth;
        }

        function finishThemeTransition() {
            const root = document.documentElement;
            const backgroundLayer = document.getElementById('themeBackgroundTransition');
            backgroundLayer?.classList.add('is-fading');
            themeTransitionTimer = setTimeout(() => {
                root.classList.remove('theme-transitioning');
                if (backgroundLayer) {
                    backgroundLayer.classList.add('hidden');
                    backgroundLayer.classList.remove('is-fading');
                    backgroundLayer.style.removeProperty('background');
                    backgroundLayer.replaceChildren();
                }
                themeTransitionTimer = null;
            }, 190);
        }

        function openAppPage(pageId, activeClass, renderPage) {
            finishPendingScreenExit();
            const page = document.getElementById(pageId);
            if (!page) return;
            if (!page.classList.contains('hidden')) {
                renderPage();
                return;
            }

            const pageIds = ['screenAppearance', 'screenStats', 'screenSettings'];
            const pageControls = {
                screenAppearance: { button: 'appearanceBackButton' },
                screenStats: { button: 'statsBackButton' },
                screenSettings: { button: 'settingsBackButton' }
            }[pageId];
            if (!pageControls) return;
            const pageWasOpen = pageIds.some(id => !document.getElementById(id).classList.contains('hidden'));
            if (!pageWasOpen) {
                const currentScreen = ['screenGame', 'screenMenu', 'screenUsername']
                    .map(id => document.getElementById(id))
                    .find(screen => screen && !screen.classList.contains('hidden'));
                pageReturnScreenId = currentScreen ? currentScreen.id : (gameState.username ? 'screenMenu' : 'screenUsername');
            }
            if (pageReturnScreenId === 'screenGame') pauseGameTimer();
            transitionToScreen(pageId, () => {
                closeAllModals();
                ['screenUsername', 'screenMenu', 'screenGame', ...pageIds].forEach(id => {
                    document.getElementById(id).classList.add('hidden');
                });
                document.body.classList.add('page-active');
                ['appearance-active', 'stats-active', 'settings-active'].forEach(className => {
                    document.body.classList.toggle(className, activeClass === className);
                });
                page.classList.remove('hidden');
                document.querySelector('#' + pageControls.button + ' span').textContent = pageReturnScreenId === 'screenGame' ? 'Retour au jeu' : 'Retour au menu';
                renderPage();
                document.getElementById(pageControls.button).focus({ preventScroll: true });
            });
        }

        function closeAppPage(pageId) {
            const screenId = pageReturnScreenId || (gameState.username ? 'screenMenu' : 'screenUsername');
            transitionToScreen(screenId, () => {
                document.body.classList.remove('appearance-active', 'stats-active', 'settings-active', 'page-active');
                ['screenAppearance', 'screenStats', 'screenSettings'].forEach(id => document.getElementById(id).classList.add('hidden'));
                document.getElementById(screenId).classList.remove('hidden');
                pageReturnScreenId = null;
                if (screenId === 'screenGame') {
                    resumeGameTimer();
                    requestAnimationFrame(() => {
                        adjustTileSize();
                        resizeFxCanvas();
                        document.getElementById(rovingCellId)?.focus({ preventScroll: true });
                    });
                } else {
                    const triggerByPage = { screenAppearance: 'openShop', screenStats: 'openStatsPage', screenSettings: 'openSettingsPage' };
                    const trigger = triggerByPage[pageId];
                    document.querySelector('#appHeader button[onclick="' + trigger + '()"]')?.focus({ preventScroll: true });
                }
            });
        }

        function openShop() {
            cancelRankTransition();
            openAppPage('screenAppearance', 'appearance-active', renderShop);
        }

        function closeAppearanceSettings() {
            closeAppPage('screenAppearance');
        }

        function openStatsPage() {
            openAppPage('screenStats', 'stats-active', renderStatsPage);
        }

        function closeStatsPage() {
            closeAppPage('screenStats');
        }

        function openSettingsPage() {
            cancelRankTransition();
            activeKeyCapture = null;
            activeMouseCapture = null;
            openAppPage('screenSettings', 'settings-active', updateSettingsUI);
        }

        function closeSettingsPage() {
            activeKeyCapture = null;
            activeMouseCapture = null;
            closeAppPage('screenSettings');
        }

        function renderStatsPage() {
            const stats = gameState.stats;
            const modeNames = { classic: 'Classique', ranked: 'Classée', custom: 'Sur mesure', '3d': 'Démineur 3D', daily: 'Défi du jour' };
            const describeRecordKey = key => {
                const parts = key.split(':');
                const isDaily = parts[0] === 'daily' && parts.length === 4;
                const isTopRanked = parts[0] === 'ranked_top' && parts.length === 3;
                const mode = isTopRanked ? 'ranked' : isDaily ? 'daily' : parts[0];
                if (!modeNames[mode]) return null;
                const date = isDaily ? parts[1] : '';
                const grid = isDaily ? parts[2] : (parts[1] || 'Grille inconnue');
                const mines = isDaily ? parts[3] : (parts[2] || '?');
                const gridLabel = mode === '3d'
                    ? (THREE_D_PRESETS[grid]?.name || grid)
                    : grid.replace(/x/g, '×');
                const label = isTopRanked
                    ? 'Classée · Démineur Top · record personnel'
                    : `${modeNames[mode]}${date ? ` · ${date}` : ''} · ${gridLabel} · ${mines} mines`;
                return { mode, date, grid, mines, gridLabel, label, milliseconds: isTopRanked };
            };
            const gamesPlayed = stats.gamesPlayed;
            const wins = Math.min(gamesPlayed, stats.wins);
            const losses = Math.max(0, gamesPlayed - wins);
            const winRate = gamesPlayed ? Math.round((wins / gamesPlayed) * 100) : 0;
            const chart = document.getElementById('statsOutcomeChart');
            const winsArc = chart.querySelector('.stats-donut-wins');
            chart.dataset.hasGames = String(gamesPlayed > 0);
            winsArc.style.display = wins > 0 ? '' : 'none';
            winsArc.style.strokeDasharray = wins === gamesPlayed && gamesPlayed > 0
                ? 'none'
                : `${gamesPlayed ? (wins / gamesPlayed) * 100 : 0} ${gamesPlayed ? 100 - (wins / gamesPlayed) * 100 : 100}`;
            chart.setAttribute('aria-label', `${gamesPlayed} parties terminées : ${wins} victoires, ${losses} défaites, ${winRate} % de victoires`);
            document.getElementById('statsWinPercentage').textContent = `${winRate}%`;
            document.getElementById('statsGamesLegend').textContent = gamesPlayed.toLocaleString('fr-FR');
            document.getElementById('statsWinLegend').textContent = wins.toLocaleString('fr-FR');
            document.getElementById('statsLossLegend').textContent = losses.toLocaleString('fr-FR');

            const bestTime = stats.bestTime != null ? `${stats.bestTime} s` : '--';
            document.getElementById('statsBestTimeDetail').textContent = bestTime;
            const bestRecord = Object.entries(stats.records || {})
                .filter(([key, seconds]) => !key.startsWith('ranked_top:') && seconds === stats.bestTime)
                .map(([key]) => describeRecordKey(key))
                .find(Boolean);
            document.getElementById('statsBestTimeContext').textContent = bestRecord?.label ||
                (stats.bestTime != null ? 'Toutes grilles confondues' : '');
            const averageTime = stats.timedGames ? `${Math.round(stats.totalTime / stats.timedGames)} s` : '--';
            document.getElementById('statsAverageTime').textContent = averageTime;

            document.getElementById('statsCellsRevealed').textContent = stats.revealedCells.toLocaleString('fr-FR');

            const modeList = document.getElementById('statsModeBreakdown');
            modeList.replaceChildren();
            const modeEntries = Object.entries(modeNames).map(([mode, label]) => ({
                mode,
                label,
                played: stats.modes[mode]?.played || 0,
                wins: stats.modes[mode]?.wins || 0
            }));
            const hasModeStats = modeEntries.some(entry => entry.played > 0);
            modeEntries.forEach(entry => {
                if (!entry.played) return;
                const rate = Math.round((entry.wins / entry.played) * 100);
                const row = document.createElement('div');
                row.className = 'stats-mode-row';
                const copy = document.createElement('div');
                copy.className = 'stats-mode-copy';
                const label = document.createElement('strong');
                label.textContent = entry.label;
                const detail = document.createElement('span');
                detail.textContent = `${entry.wins} victoire${entry.wins === 1 ? '' : 's'} sur ${entry.played}`;
                copy.append(label, detail);
                const meter = document.createElement('div');
                meter.className = 'stats-mode-meter';
                meter.setAttribute('role', 'img');
                meter.setAttribute('aria-label', `${entry.label} : ${rate} % de victoires`);
                const fill = document.createElement('span');
                fill.style.width = `${rate}%`;
                meter.append(fill);
                const percent = document.createElement('strong');
                percent.className = 'stats-mode-rate';
                percent.textContent = `${rate}%`;
                row.append(copy, meter, percent);
                modeList.append(row);
            });
            if (!hasModeStats) {
                const empty = document.createElement('p');
                empty.className = 'stats-empty';
                empty.textContent = 'Tes résultats par mode apparaîtront ici après tes prochaines parties.';
                modeList.append(empty);
            }

            const recordsByMode = Object.fromEntries(Object.keys(modeNames).map(mode => [mode, []]));
            for (const [key, recordTime] of Object.entries(stats.records || {})) {
                const descriptor = describeRecordKey(key);
                if (!descriptor || !recordsByMode[descriptor.mode]) continue;
                recordsByMode[descriptor.mode].push({ ...descriptor, seconds: recordTime });
            }
            for (const [mode, records] of Object.entries(recordsByMode)) {
                records.sort((a, b) => {
                    if (mode === 'daily') return b.date.localeCompare(a.date);
                    const area = grid => {
                        const [cols, rows] = grid.split('x').map(Number);
                        return Number.isFinite(cols) && Number.isFinite(rows) ? cols * rows : Number.MAX_SAFE_INTEGER;
                    };
                    return area(a.grid) - area(b.grid) || Number(a.mines) - Number(b.mines);
                });
            }
            const records = [];
            for (let index = 0; records.length < 6; index++) {
                let addedRecord = false;
                for (const mode of Object.keys(modeNames)) {
                    if (recordsByMode[mode][index]) {
                        records.push(recordsByMode[mode][index]);
                        addedRecord = true;
                        if (records.length === 6) break;
                    }
                }
                if (!addedRecord) break;
            }
            const recordsList = document.getElementById('statsRecords');
            recordsList.replaceChildren();
            if (records.length) {
                records.forEach(record => {
                    const row = document.createElement('div');
                    row.className = 'stats-record-row';
                    const label = document.createElement('span');
                    label.textContent = record.label;
                    const time = document.createElement('strong');
                    time.textContent = record.milliseconds
                        ? formatRankedTime(record.seconds)
                        : `${record.seconds} s`;
                    row.append(label, time);
                    recordsList.append(row);
                });
            } else {
                recordsList.textContent = 'Aucune victoire enregistrée.';
            }

            const rank = RANKS[gameState.rankedTier];
            const next = RANKS[gameState.rankedTier + 1];
            document.getElementById('statsCurrentRank').textContent = rank.name;
            document.getElementById('statsRankBar').style.width = `${((gameState.rankedTier + 1) / RANKS.length) * 100}%`;
            document.getElementById('statsRankNext').textContent = next
                ? next.leaderboard
                    ? 'Prochain rang : Démineur Top · grille 30×16 sans limite, chrono au millième et classement mondial.'
                    : `Prochain palier : ${next.name} · ${next.cols}×${next.rows} · ${next.mines} mines · ${next.timeLimit} s max.`
                : 'Rang Démineur Top : améliore ton chrono au millième et vise la première place mondiale.';
        }

        function openModal(id) {
            const modal = document.getElementById(id);
            if (!modal) return;
            if (id === 'helpModal') {
                updateHelpGuide();
                renderRankLadder();
            }
            const returnFocusTarget = activeModalId && activeModalId !== id ? previouslyFocusedElement : null;
            if (activeModalId && activeModalId !== id) closeAllModals();
            document.querySelectorAll('[id$="Modal"].modal-closing').forEach(finishModalClose);
            pauseGameTimer();
            if (id === 'customModal') updateCustomMineLimit();
            previouslyFocusedElement = returnFocusTarget || document.activeElement;
            activeModalId = id;
            modal.inert = false;
            modal.removeAttribute('aria-hidden');
            modal.classList.remove('modal-closing', 'modal-visible');
            modal.classList.remove('hidden');
            requestAnimationFrame(() => {
                if (activeModalId === id && !modal.classList.contains('hidden')) modal.classList.add('modal-visible');
            });
            const dialog = modal.querySelector('[role="dialog"]');
            (dialog?.querySelector('button, input, [tabindex="0"]') || dialog)?.focus();
        }

        function finishModalClose(modal) {
            clearTimeout(modal._modalCloseTimer);
            if (modal._modalTransitionEnd) modal.removeEventListener('transitionend', modal._modalTransitionEnd);
            modal._modalCloseTimer = null;
            modal._modalTransitionEnd = null;
            modal.classList.add('hidden');
            modal.classList.remove('modal-visible', 'modal-closing');
            modal.inert = false;
            modal.removeAttribute('aria-hidden');
        }

        function closeModal(id) {
            const modal = document.getElementById(id);
            if (!modal || modal.classList.contains('hidden') || modal.classList.contains('modal-closing')) return;
            if (id === 'helpModal' && !gameState.hasSeenTutorial) {
                gameState.hasSeenTutorial = true;
                saveGameData();
            }
            if (activeModalId === id) {
                activeModalId = null;
                const focusTarget = previouslyFocusedElement;
                previouslyFocusedElement = null;
                modal.inert = true;
                modal.setAttribute('aria-hidden', 'true');
                if (focusTarget && focusTarget.isConnected && focusTarget.getClientRects().length) {
                    focusTarget.focus();
                } else if (!document.getElementById('screenGame').classList.contains('hidden')) {
                    document.getElementById(rovingCellId)?.focus({ preventScroll: true });
                } else if (!document.getElementById('screenMenu').classList.contains('hidden')) {
                    document.getElementById('classicModeButton')?.focus({ preventScroll: true });
                }
            }
            modal.classList.remove('modal-visible');
            modal.classList.add('modal-closing');
            const finish = event => {
                if (event && (event.target !== modal || event.propertyName !== 'opacity')) return;
                finishModalClose(modal);
                if (!activeModalId) {
                    resumeGameTimer();
                    const gameScreen = document.getElementById('screenGame');
                    if (currentMode === '3d' && !gameScreen.classList.contains('hidden')) {
                        requestAnimationFrame(() => update3DRotation());
                    }
                }
            };
            modal._modalTransitionEnd = finish;
            modal.addEventListener('transitionend', finish);
            modal._modalCloseTimer = setTimeout(() => finish(), 220);
        }

        function updateKeyboardHelp() {
            const help = document.getElementById('keyboardHelpText');
            if (!help || !keyBindings) return;
            const copy = help.querySelector('.help-guide-rule-copy');
            if (!copy) return;
            copy.textContent = currentMode === '3d'
                ? `Survol : choisir une case ou un bouton · flèches : déplacer · Maj + flèches : pivoter · ${keyBindings.reveal.map(formatControlKey).join('/')} : ouvrir / activer · ${keyBindings.flag.map(formatControlKey).join('/')} : drapeau`
                : `Flèches : bouger · ${keyBindings.reveal.map(formatControlKey).join('/')} : ouvrir une case ou activer un bouton survolé · ${keyBindings.flag.map(formatControlKey).join('/')} : drapeau`;
        }

        function updateMouseHelp() {
            const help = document.getElementById('mouseHelpText');
            if (!help || !mouseBindings) return;
            const copy = help.querySelector('.help-guide-rule-copy');
            if (!copy) return;
            copy.textContent = currentMode === '3d'
                ? `${formatMouseButton(mouseBindings.reveal)} : ouvrir · ${formatMouseButton(mouseBindings.flag)} : drapeau · glisser : pivoter · appui long : drapeau sur mobile`
                : `${formatMouseButton(mouseBindings.reveal)} : ouvrir · ${formatMouseButton(mouseBindings.flag)} : drapeau`;
        }

        function updateSettingsUI() {
            const soundToggle = document.getElementById('audioSettingToggle');
            if (soundToggle) {
                soundToggle.setAttribute('aria-pressed', String(audioEnabled));
                soundToggle.setAttribute('aria-label', audioEnabled ? 'Désactiver les effets sonores' : 'Activer les effets sonores');
                document.getElementById('audioSettingState').textContent = audioEnabled ? 'Activé' : 'Désactivé';
                document.getElementById('audioSettingIcon').className = `fa-solid ${audioEnabled ? 'fa-volume-high' : 'fa-volume-xmark'}`;
            }
            const volumeSlider = document.getElementById('audioVolume');
            if (volumeSlider) {
                volumeSlider.value = String(Math.round((audioEnabled ? audioVolume : 0) * 100));
                volumeSlider.disabled = !audioEnabled;
            }
            const volumeValue = document.getElementById('audioVolumeValue');
            if (volumeValue) volumeValue.textContent = `${Math.round((audioEnabled ? audioVolume : 0) * 100)}%`;

            const holdRevealToggle = document.getElementById('holdRevealToggle');
            if (holdRevealToggle) {
                holdRevealToggle.setAttribute('aria-pressed', String(holdRevealEnabled));
                holdRevealToggle.setAttribute('aria-label', holdRevealEnabled
                    ? 'Révélation en maintenant la commande'
                    : 'Révélation par appui simple');
                document.getElementById('holdRevealToggleState').textContent = holdRevealEnabled ? 'Maintenir' : 'Appuyer';
                document.getElementById('holdRevealToggleIcon').className = 'fa-solid ' + (holdRevealEnabled ? 'fa-toggle-on' : 'fa-toggle-off');
            }

            const bindingButtons = {
                reveal: 'bindRevealButton',
                flag: 'bindFlagButton',
                restart: 'bindRestartButton'
            };
            const actionLabels = {
                reveal: 'révéler une case',
                flag: 'poser ou retirer un drapeau',
                restart: 'recommencer la grille'
            };
            for (const action of Object.keys(bindingButtons)) {
                const button = document.getElementById(bindingButtons[action]);
                if (!button) continue;
                const capturing = activeKeyCapture === action;
                const actionLabel = actionLabels[action];
                const bindingLabel = keyBindings[action].map(formatControlKey).join(' / ');
                button.textContent = capturing ? 'Appuie…' : bindingLabel;
                button.classList.toggle('is-listening', capturing);
                button.setAttribute('aria-label', capturing ? `Appuie sur la nouvelle touche pour ${actionLabel}` : `Touche pour ${actionLabel} : ${bindingLabel}`);
            }
            const mouseBindingButtons = {
                reveal: 'bindMouseRevealButton',
                flag: 'bindMouseFlagButton',
                restart: 'bindMouseRestartButton'
            };
            for (const action of Object.keys(mouseBindingButtons)) {
                const button = document.getElementById(mouseBindingButtons[action]);
                if (!button) continue;
                const capturing = activeMouseCapture === action;
                const actionLabel = actionLabels[action];
                const bindingLabel = formatMouseButton(mouseBindings[action]);
                button.textContent = capturing ? 'Clique…' : bindingLabel;
                button.classList.toggle('is-listening', capturing);
                button.closest('.settings-key-row')?.classList.toggle('is-mouse-listening', capturing);
                button.setAttribute('aria-label', capturing ? `Clique maintenant sur gauche, droit ou molette pour ${actionLabel}` : `Bouton souris pour ${actionLabel} : ${bindingLabel}`);
            }
            updateKeyboardHelp();
            updateMouseHelp();
            renderSettingsKeyboard();
            renderSettingsMouse();
        }

        function renderSettingsMouse() {
            const mouseVisual = document.getElementById('settingsVirtualMouse');
            if (!mouseVisual || !mouseBindings) return;
            const roleClasses = ['is-reveal', 'is-flag', 'is-restart'];
            mouseVisual.querySelectorAll('[data-mouse-button]').forEach(button => button.classList.remove(...roleClasses));
            for (const action of Object.keys(mouseBindings)) {
                const button = mouseVisual.querySelector('[data-mouse-button="' + mouseBindings[action] + '"]');
                if (button) button.classList.add('is-' + action);
            }
            mouseVisual.setAttribute('aria-label', `Souris : ${formatMouseButton(mouseBindings.reveal)} pour révéler une case, ${formatMouseButton(mouseBindings.flag)} pour poser un drapeau, ${formatMouseButton(mouseBindings.restart)} pour recommencer la grille.`);
        }

        function renderSettingsKeyboard() {
            const keyboard = document.getElementById('settingsVirtualKeyboard');
            if (!keyboard || !keyBindings) return;
            const keycaps = [...keyboard.querySelectorAll('.settings-keyboard-row .settings-virtual-key')];
            const actionLabels = {
                reveal: 'révéler',
                flag: 'poser un drapeau',
                restart: 'recommencer'
            };
            const actionColors = {
                reveal: 'rgba(74, 189, 169, .42)',
                flag: 'rgba(242, 173, 79, .44)',
                restart: 'rgba(74, 222, 128, .42)'
            };
            const getKeyValues = keycap => [
                keycap.dataset.controlKey,
                keycap.dataset.shiftedKey,
                keycap.dataset.altgrKey,
                keycap.dataset.controlCode ? 'Code:' + keycap.dataset.controlCode : null
            ].filter(Boolean).map(normalizeControlKey);
            keycaps.forEach(keycap => {
                keycap.classList.remove('is-reveal', 'is-flag', 'is-restart', 'is-multi');
                keycap.style.removeProperty('background');
                keycap.removeAttribute('title');
                const enterPath = keycap.querySelector('.settings-enter-key-shape path');
                if (enterPath) enterPath.style.removeProperty('fill');
                const enterGradient = keycap.querySelector('.settings-enter-key-shape linearGradient');
                if (enterGradient) enterGradient.replaceChildren();
            });

            keycaps.forEach(keycap => {
                const values = getKeyValues(keycap);
                const roles = Object.keys(actionLabels).filter(action =>
                    keyBindings[action].some(key => values.includes(key))
                );
                if (roles.length === 1) {
                    keycap.classList.add('is-' + roles[0]);
                    keycap.title = actionLabels[roles[0]];
                } else if (roles.length > 1) {
                    keycap.classList.add('is-multi');
                    const enterPath = keycap.querySelector('.settings-enter-key-shape path');
                    const enterGradient = keycap.querySelector('.settings-enter-key-shape linearGradient');
                    if (enterPath && enterGradient && window.matchMedia('(min-width: 721px)').matches) {
                        const svgNamespace = 'http://www.w3.org/2000/svg';
                        roles.forEach((action, index) => {
                            const start = Math.round(index / roles.length * 100);
                            const end = Math.round((index + 1) / roles.length * 100);
                            [start, end].forEach(offset => {
                                const stop = document.createElementNS(svgNamespace, 'stop');
                                stop.setAttribute('offset', offset + '%');
                                stop.style.stopColor = actionColors[action];
                                enterGradient.append(stop);
                            });
                        });
                        enterPath.style.fill = 'url(#settingsEnterMultiGradient)';
                    } else {
                        const colorStops = roles.map((action, index) => {
                            const start = Math.round(index / roles.length * 100);
                            const end = Math.round((index + 1) / roles.length * 100);
                            return actionColors[action] + ' ' + start + '% ' + end + '%';
                        });
                        keycap.style.background = 'linear-gradient(135deg, ' + colorStops.join(', ') + ')';
                    }
                    keycap.title = roles.map(action => actionLabels[action]).join(' · ');
                }
            });
            keyboard.setAttribute('aria-label',
                'Clavier AZERTY avec les touches Tab, Verr Maj, Entrée, Ctrl, Alt, AltGr, Maj et Effacer. ' +
                keyBindings.reveal.map(formatControlKey).join(' et ') + ' pour révéler, ' +
                keyBindings.flag.map(formatControlKey).join(' et ') + ' pour poser un drapeau, ' +
                keyBindings.restart.map(formatControlKey).join(' et ') + ' pour recommencer.'
            );
        }

        function animateSettingsVirtualKey(event) {
            const keyboard = document.getElementById('settingsVirtualKeyboard');
            if (!keyboard || document.getElementById('screenSettings').classList.contains('hidden')) return;
            const pressId = event.code || ('key:' + (controlKeyFromEvent(event) || event.key));
            const existingKeycap = heldSettingsVirtualKeys.get(pressId);
            if (existingKeycap?.isConnected) {
                existingKeycap.classList.add('is-held');
                return;
            }
            if (existingKeycap) heldSettingsVirtualKeys.delete(pressId);
            const key = controlKeyFromEvent(event);
            const keycaps = [...keyboard.querySelectorAll('.settings-virtual-key')];
            const keycap = (event.code && keycaps.find(item => item.dataset.controlCode === event.code)) ||
                keycaps.find(item => [
                    item.dataset.controlKey,
                    item.dataset.shiftedKey,
                    item.dataset.altgrKey,
                    item.dataset.controlCode ? 'Code:' + item.dataset.controlCode : null
                ].filter(Boolean).map(normalizeControlKey).includes(key));
            if (!keycap) return;
            heldSettingsVirtualKeys.set(pressId, keycap);
            keycap.classList.add('is-held');
            clearTimeout(keycap._pressAnimationTimer);
            keycap.classList.remove('is-pressed');
            void keycap.offsetWidth;
            keycap.classList.add('is-pressed');
            keycap._pressAnimationTimer = setTimeout(() => {
                keycap.classList.remove('is-pressed');
            }, 420);
        }

        function virtualKeyPressId(event) {
            return event.code || ('key:' + (controlKeyFromEvent(event) || event.key));
        }

        function releaseSettingsVirtualKey(event) {
            const pressId = virtualKeyPressId(event);
            const keycap = heldSettingsVirtualKeys.get(pressId);
            if (!keycap) return;
            heldSettingsVirtualKeys.delete(pressId);
            clearTimeout(keycap._pressAnimationTimer);
            keycap.classList.remove('is-held', 'is-pressed');
        }

        function clearHeldSettingsVirtualKeys() {
            for (const [pressId, keycap] of heldSettingsVirtualKeys) {
                clearTimeout(keycap._pressAnimationTimer);
                keycap.classList.remove('is-held', 'is-pressed');
                heldSettingsVirtualKeys.delete(pressId);
            }
        }

        function animateSettingsVirtualMouseButton(event) {
            const mouseVisual = document.getElementById('settingsVirtualMouse');
            if (!mouseVisual || document.getElementById('screenSettings').classList.contains('hidden')) return;
            const button = mouseVisual.querySelector('[data-mouse-button="' + event.button + '"]');
            if (!button) return;
            const buttonId = String(event.button);
            const existingButton = heldSettingsVirtualMouseButtons.get(buttonId);
            if (existingButton?.isConnected) {
                existingButton.classList.add('is-held');
                return;
            }
            heldSettingsVirtualMouseButtons.set(buttonId, button);
            button.classList.add('is-held');
            clearTimeout(button._clickAnimationTimer);
            button.classList.remove('is-clicked');
            void button.offsetWidth;
            button.classList.add('is-clicked');
            button._clickAnimationTimer = setTimeout(() => button.classList.remove('is-clicked'), 340);
        }

        function releaseSettingsVirtualMouseButton(event) {
            const buttonId = String(event.button);
            const button = heldSettingsVirtualMouseButtons.get(buttonId);
            if (!button) return;
            heldSettingsVirtualMouseButtons.delete(buttonId);
            clearTimeout(button._clickAnimationTimer);
            button.classList.remove('is-held', 'is-clicked');
        }

        function clearHeldSettingsVirtualMouseButtons() {
            for (const [buttonId, button] of heldSettingsVirtualMouseButtons) {
                clearTimeout(button._clickAnimationTimer);
                button.classList.remove('is-held', 'is-clicked');
                heldSettingsVirtualMouseButtons.delete(buttonId);
            }
        }

        function toggleHoldReveal() {
            holdRevealEnabled = !holdRevealEnabled;
            if (!holdRevealEnabled) clearHeldRevealInputs();
            saveUserSettings();
            updateSettingsUI();
        }

        function toggleAudio() {
            audioEnabled = !audioEnabled;
            document.getElementById('audioPreviewStatus').textContent = '';
            saveUserSettings();
            updateSettingsUI();
        }

        function previewAudio() {
            const status = document.getElementById('audioPreviewStatus');
            if (!audioEnabled) {
                status.textContent = 'Active les effets sonores pour écouter.';
                return;
            }
            if (audioVolume <= 0) {
                status.textContent = 'Le volume est à 0 %.';
                return;
            }
            if (!(window.AudioContext || window.webkitAudioContext)) {
                status.textContent = 'Le son n’est pas disponible dans ce navigateur.';
                return;
            }
            playSound('win');
            status.textContent = 'Aperçu sonore au volume actuel.';
        }

        function setAudioVolume(value) {
            if (!audioEnabled) return;
            const numericValue = Number(value);
            if (!Number.isFinite(numericValue)) return;
            audioVolume = Math.max(0, Math.min(1, numericValue / 100));
            document.getElementById('audioPreviewStatus').textContent = '';
            saveUserSettings();
            updateSettingsUI();
        }

        function startKeyCapture(action) {
            if (!Object.prototype.hasOwnProperty.call(keyBindings, action)) return;
            activeMouseCapture = null;
            document.getElementById('settingsMouseStatus').textContent = '';
            activeKeyCapture = action;
            updateSettingsUI();
            const actionLabel = {
                reveal: 'révéler une case',
                flag: 'poser ou retirer un drapeau',
                restart: 'recommencer la grille'
            }[action];
            document.getElementById('settingsKeyStatus').textContent = `Appuie sur une touche pour ${actionLabel}. Échap annule.`;
            const buttonId = { reveal: 'bindRevealButton', flag: 'bindFlagButton', restart: 'bindRestartButton' }[action];
            document.getElementById(buttonId).focus({ preventScroll: true });
        }

        function cancelKeyCapture(message = 'Saisie de touche annulée.') {
            activeKeyCapture = null;
            updateSettingsUI();
            document.getElementById('settingsKeyStatus').textContent = message;
        }

        function startMouseCapture(action) {
            if (!Object.prototype.hasOwnProperty.call(mouseBindings, action)) return;
            activeKeyCapture = null;
            document.getElementById('settingsKeyStatus').textContent = '';
            activeMouseCapture = action;
            updateSettingsUI();
            const actionLabel = {
                reveal: 'révéler une case',
                flag: 'poser ou retirer un drapeau',
                restart: 'recommencer la grille'
            }[action];
            document.getElementById('settingsMouseStatus').textContent = `Clique maintenant sur gauche, droit ou molette pour ${actionLabel}. Si le bouton sert déjà, les actions s’échangent. Échap annule.`;
            const buttonId = { reveal: 'bindMouseRevealButton', flag: 'bindMouseFlagButton', restart: 'bindMouseRestartButton' }[action];
            document.getElementById(buttonId).focus({ preventScroll: true });
        }

        function cancelMouseCapture(message = 'Saisie de bouton annulée.') {
            activeMouseCapture = null;
            updateSettingsUI();
            document.getElementById('settingsMouseStatus').textContent = message;
        }

        function captureMouseButton(event) {
            if (!activeMouseCapture) return false;
            event.preventDefault();
            event.stopPropagation();
            animateSettingsVirtualMouseButton(event);
            suppressMouseCaptureFollowupButton = event.button;
            if (event.button !== 0 && event.button !== 1 && event.button !== 2) {
                document.getElementById('settingsMouseStatus').textContent = 'Ce bouton n’est pas pris en charge. Utilise gauche, droit ou molette.';
                return true;
            }

            const action = activeMouseCapture;
            const previousButton = mouseBindings[action];
            const conflict = Object.entries(mouseBindings).find(([assignedAction, button]) => assignedAction !== action && button === event.button);
            mouseBindings[action] = event.button;
            if (conflict) mouseBindings[conflict[0]] = previousButton;
            activeMouseCapture = null;
            saveUserSettings();
            updateSettingsUI();
            const actionLabels = { reveal: 'révéler une case', flag: 'poser ou retirer un drapeau', restart: 'recommencer la grille' };
            const reassignedMessage = conflict ? ` ${formatMouseButton(previousButton)} attribué pour ${actionLabels[conflict[0]]}.` : '';
            document.getElementById('settingsMouseStatus').textContent = `${formatMouseButton(event.button)} attribué pour ${actionLabels[action]}.${reassignedMessage}`;
            return true;
        }

        function captureControlKey(event) {
            if (!activeKeyCapture) return false;
            if (event.key === 'Shift' || event.key === 'AltGraph') return false;
            if (event.key === 'Tab') {
                cancelKeyCapture();
                return false;
            }
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                cancelKeyCapture();
                return true;
            }
            if (hasShortcutModifier(event)) return false;
            if (event.repeat) {
                event.preventDefault();
                event.stopPropagation();
                return true;
            }

            const key = controlKeyFromEvent(event);
            if (!isBindableControlKey(key)) {
                event.preventDefault();
                event.stopPropagation();
                document.getElementById('settingsKeyStatus').textContent = 'Cette touche est réservée. Choisis une touche simple, Entrée ou Espace.';
                return true;
            }

            const conflict = Object.entries(keyBindings).some(([action, keys]) =>
                action !== activeKeyCapture && keys.some(assignedKey => controlKeysConflict(assignedKey, key))
            );
            if (conflict) {
                event.preventDefault();
                event.stopPropagation();
                document.getElementById('settingsKeyStatus').textContent = `${formatControlKey(key)} est déjà attribuée à une autre action.`;
                return true;
            }

            const action = activeKeyCapture;
            keyBindings[action] = [key];
            activeKeyCapture = null;
            saveUserSettings();
            updateSettingsUI();
            const actionLabel = {
                reveal: 'révéler une case',
                flag: 'poser ou retirer un drapeau',
                restart: 'recommencer la grille'
            }[action];
            document.getElementById('settingsKeyStatus').textContent = `${formatControlKey(key)} attribuée pour ${actionLabel}.`;
            event.preventDefault();
            event.stopPropagation();
            return true;
        }

        function resetUserSettings() {
            activeKeyCapture = null;
            activeMouseCapture = null;
            audioEnabled = true;
            audioVolume = 0.55;
            document.getElementById('audioPreviewStatus').textContent = '';
            document.getElementById('settingsMouseStatus').textContent = '';
            keyBindings = {
                reveal: [...DEFAULT_KEY_BINDINGS.reveal],
                flag: [...DEFAULT_KEY_BINDINGS.flag],
                restart: [...DEFAULT_KEY_BINDINGS.restart]
            };
            mouseBindings = { ...DEFAULT_MOUSE_BINDINGS };
            holdRevealEnabled = false;
            clearHeldRevealInputs();
            saveUserSettings();
            updateSettingsUI();
            document.getElementById('settingsKeyStatus').textContent = 'Paramètres rétablis par défaut.';
        }

        document.addEventListener('keydown', (event) => {
            if (document.querySelector('[id$="Modal"].modal-closing')) {
                event.preventDefault();
                return;
            }
            if (activeMouseCapture && event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                cancelMouseCapture();
                animateSettingsVirtualKey(event);
                return;
            }
            const keyWasCaptured = captureControlKey(event);
            animateSettingsVirtualKey(event);
            if (keyWasCaptured) return;
            const rankTransition = document.getElementById('rankTransition');
            if (rankTransition && !rankTransition.classList.contains('hidden')) {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    returnToMenuFromRankUp();
                    return;
                }
                if (event.key === 'Tab') {
                    const focusable = [...rankTransition.querySelectorAll('button:not([disabled])')]
                        .filter(element => element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
                    if (!focusable.length) {
                        event.preventDefault();
                        rankTransition.focus({ preventScroll: true });
                        return;
                    }
                    const first = focusable[0], last = focusable[focusable.length - 1];
                    if (event.shiftKey && (document.activeElement === first || !rankTransition.contains(document.activeElement))) {
                        event.preventDefault();
                        last.focus();
                    } else if (!event.shiftKey && (document.activeElement === last || !rankTransition.contains(document.activeElement))) {
                        event.preventDefault();
                        first.focus();
                    }
                    return;
                }
                if (event.key !== 'Enter' && event.key !== ' ') event.preventDefault();
                return;
            }
            const settingsScreen = document.getElementById('screenSettings');
            if (settingsScreen && !settingsScreen.classList.contains('hidden') && event.key !== 'Escape') {
                event.preventDefault();
                return;
            }
            const gameScreen = document.getElementById('screenGame');
            const target = event.target instanceof Element ? event.target : null;
            if (!event.defaultPrevented && !activeModalId && !gameScreen.classList.contains('hidden') &&
                !hasShortcutModifier(event) && isControlBindingPressed('restart', event) &&
                !target?.closest('input, textarea, select, [contenteditable="true"]')) {
                event.preventDefault();
                if (!event.repeat) restartGame();
                return;
            }
            if (!activeModalId) {
                if (event.key === 'Escape' && !document.getElementById('screenAppearance').classList.contains('hidden')) {
                    closeAppearanceSettings();
                } else if (event.key === 'Escape' && !document.getElementById('screenStats').classList.contains('hidden')) {
                    closeStatsPage();
                } else if (event.key === 'Escape' && !document.getElementById('screenSettings').classList.contains('hidden')) {
                    closeSettingsPage();
                }
                return;
            }
            const modal = document.getElementById(activeModalId);
            if (!modal || modal.classList.contains('hidden')) return;
            if (event.key === 'Escape') {
                closeModal(activeModalId);
                return;
            }
            if (event.key !== 'Tab') return;
            const focusable = [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
                .filter(element => element.getClientRects().length);
            if (!focusable.length) { event.preventDefault(); return; }
            const first = focusable[0], last = focusable[focusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
                event.preventDefault(); last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
                event.preventDefault(); first.focus();
            }
        });
        document.addEventListener('keyup', releaseSettingsVirtualKey);
        document.addEventListener('mousedown', (event) => {
            if (activeMouseCapture) {
                captureMouseButton(event);
                return;
            }
            if (suppressMouseCaptureFollowupButton !== null) suppressMouseCaptureFollowupButton = null;
            animateSettingsVirtualMouseButton(event);
        }, true);
        const suppressCapturedMouseFollowup = (event) => {
            if (suppressMouseCaptureFollowupButton !== event.button) return;
            suppressMouseCaptureFollowupButton = null;
            event.preventDefault();
            event.stopImmediatePropagation();
        };
        document.addEventListener('click', suppressCapturedMouseFollowup, true);
        document.addEventListener('auxclick', suppressCapturedMouseFollowup, true);
        document.addEventListener('contextmenu', suppressCapturedMouseFollowup, true);
        document.addEventListener('mouseup', releaseSettingsVirtualMouseButton);
        window.addEventListener('blur', clearHeldSettingsVirtualKeys);
        window.addEventListener('blur', () => {
            clearHeldSettingsVirtualMouseButtons();
            suppressMouseCaptureFollowupButton = null;
            if (activeMouseCapture) cancelMouseCapture();
        });

