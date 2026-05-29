/* ============================================
   AlgoQuest — Core Application Engine
   ============================================ */

const AQ = (() => {
    /* ---------- Level XP Thresholds ---------- */
    const LEVEL_XP = [];
    for (let i = 0; i < 50; i++) {
        LEVEL_XP.push(Math.floor(50 * Math.pow(i, 1.6)));
    }
    LEVEL_XP[0] = 0;

    /* ---------- Default State ---------- */
    const defaultState = {
        xp: 0,
        level: 1,
        streak: 0,
        lastActiveDate: null,
        solvedProblems: [],
        quizHistory: [],
        unlockedBadges: [],
        topicProgress: {},
        heatmapData: {},
        completedLessons: [],
        settings: { soundEnabled: true },
    };

    let state = {};
    const pages = {};

    /* ---------- State Persistence ---------- */
    function loadState() {
        try {
            const saved = localStorage.getItem('algoquest_state');
            state = saved ? { ...defaultState, ...JSON.parse(saved) } : { ...defaultState };
        } catch {
            state = { ...defaultState };
        }
    }

    function saveState() {
        localStorage.setItem('algoquest_state', JSON.stringify(state));
    }

    function getState() {
        return state;
    }

    function resetState() {
        state = { ...defaultState };
        saveState();
        location.reload();
    }

    /* ---------- XP & Level System ---------- */
    function calculateLevel(xp) {
        for (let i = LEVEL_XP.length - 1; i >= 0; i--) {
            if (xp >= LEVEL_XP[i]) return i + 1;
        }
        return 1;
    }

    function getXPForNextLevel() {
        const idx = state.level;
        return idx < LEVEL_XP.length ? LEVEL_XP[idx] : LEVEL_XP[LEVEL_XP.length - 1];
    }

    function getXPForCurrentLevel() {
        return LEVEL_XP[state.level - 1] || 0;
    }

    function addXP(amount, reason) {
        state.xp += amount;
        const newLevel = calculateLevel(state.xp);
        if (newLevel > state.level) {
            state.level = newLevel;
            showToast(`🎉 Level Up! You're now Level ${newLevel}!`, 'success');
            checkBadges();
        }
        showToast(`+${amount} XP — ${reason}`, 'xp');
        saveState();
        updateSidebarXP();
        updateTopBar();
        recordActivity();
    }

    /* ---------- Streak System ---------- */
    function updateStreak() {
        const today = new Date().toISOString().split('T')[0];
        if (state.lastActiveDate === today) return;

        if (state.lastActiveDate) {
            const last = new Date(state.lastActiveDate);
            const now = new Date(today);
            const diff = Math.floor((now - last) / 86400000);
            if (diff === 1) {
                state.streak++;
            } else if (diff > 1) {
                state.streak = 1;
            }
        } else {
            state.streak = 1;
        }
        state.lastActiveDate = today;
        saveState();
        updateTopBar();
        checkBadges();
    }

    /* ---------- Activity Tracking ---------- */
    function recordActivity() {
        const today = new Date().toISOString().split('T')[0];
        state.heatmapData[today] = (state.heatmapData[today] || 0) + 1;
        saveState();
    }

    /* ---------- Problem & Badge Tracking ---------- */
    function markProblemSolved(problemId) {
        if (!state.solvedProblems.includes(problemId)) {
            state.solvedProblems.push(problemId);
            saveState();
            checkBadges();
        }
    }

    function unlockBadge(badgeId) {
        if (!state.unlockedBadges.includes(badgeId)) {
            state.unlockedBadges.push(badgeId);
            const badge = DSA_DATA.badges.find(b => b.id === badgeId);
            if (badge) showToast(`🏅 Badge Unlocked: ${badge.name}!`, 'badge');
            saveState();
        }
    }

    function checkBadges() {
        const s = state;
        if (s.solvedProblems.length >= 1) unlockBadge('first_solve');
        if (s.solvedProblems.length >= 5) unlockBadge('five_solver');
        if (s.solvedProblems.length >= 10) unlockBadge('ten_solver');
        if (s.solvedProblems.length >= 20) unlockBadge('twenty_solver');
        if (s.solvedProblems.length >= 30) unlockBadge('thirty_solver');
        if (s.streak >= 3) unlockBadge('streak_3');
        if (s.streak >= 7) unlockBadge('week_warrior');
        if (s.streak >= 30) unlockBadge('monthly_master');
        if (s.level >= 5) unlockBadge('level_5');
        if (s.level >= 10) unlockBadge('level_10');
        if (s.level >= 20) unlockBadge('level_20');
        if (s.quizHistory.length >= 1) unlockBadge('quiz_starter');
        if (s.quizHistory.filter(q => q.score === q.total).length >= 1) unlockBadge('perfect_quiz');
        // Topic mastery
        const topics = ['arrays', 'linked-lists', 'stacks-queues', 'trees', 'graphs', 'sorting', 'dp', 'searching'];
        topics.forEach(topic => {
            const topicProblems = DSA_DATA.problems.filter(p => p.topic === topic);
            if (topicProblems.length > 0 && topicProblems.every(p => s.solvedProblems.includes(p.id))) {
                unlockBadge(`master_${topic}`);
            }
        });
    }

    /* ---------- Toast Notifications ---------- */
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = { info: 'ℹ️', success: '✅', xp: '⚡', badge: '🏅', error: '❌', warning: '⚠️' };
        toast.innerHTML = `<span class="toast-icon">${icons[type] || '📌'}</span><span class="toast-message">${message}</span>`;
        container.appendChild(toast);
        requestAnimationFrame(() => {
            requestAnimationFrame(() => toast.classList.add('toast-show'));
        });
        setTimeout(() => {
            toast.classList.remove('toast-show');
            toast.classList.add('toast-hide');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    /* ---------- Page Router ---------- */
    function registerPage(name, module) {
        pages[name] = module;
    }

    function navigate(page) {
        const module = pages[page];
        if (!module) {
            navigate('dashboard');
            return;
        }

        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        const navItem = document.querySelector(`[data-page="${page}"]`);
        if (navItem) navItem.classList.add('active');

        const content = document.getElementById('app-content');
        content.classList.add('page-exit');
        setTimeout(() => {
            content.innerHTML = module.render();
            content.classList.remove('page-exit');
            content.classList.add('page-enter');
            module.init();
            setTimeout(() => content.classList.remove('page-enter'), 350);
        }, 150);

        if (window.location.hash !== `#${page}`) {
            history.replaceState(null, '', `#${page}`);
        }
    }

    /* ---------- UI Updates ---------- */
    function updateSidebarXP() {
        const currentXP = getXPForCurrentLevel();
        const nextXP = getXPForNextLevel();
        const range = nextXP - currentXP || 1;
        const progress = ((state.xp - currentXP) / range) * 100;

        const fill = document.getElementById('sidebar-xp-fill');
        const level = document.getElementById('sidebar-level');
        const text = document.getElementById('sidebar-xp-text');
        if (fill) fill.style.width = `${Math.min(progress, 100)}%`;
        if (level) level.textContent = `Lv. ${state.level}`;
        if (text) text.textContent = `${state.xp - currentXP} / ${range} XP`;
    }

    function updateTopBar() {
        const streak = document.getElementById('streak-display');
        const xpBadge = document.getElementById('top-xp-badge');
        if (streak) streak.textContent = `🔥 ${state.streak} day streak`;
        if (xpBadge) xpBadge.textContent = `⚡ ${state.xp.toLocaleString()} XP`;
    }

    /* ---------- Particle Background ---------- */
    function initParticles() {
        const canvas = document.getElementById('particles-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 60;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4,
                opacity: Math.random() * 0.4 + 0.05,
                hue: Math.random() > 0.5 ? 270 : 174,
            };
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${p.opacity})`;
                ctx.fill();
            });

            // Draw faint connections between nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(123, 47, 247, ${0.06 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }

        resize();
        particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
        window.addEventListener('resize', resize);
        animate();
    }

    /* ---------- App Initialization ---------- */
    function init() {
        loadState();
        updateStreak();
        initParticles();

        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            const app = document.getElementById('app');
            if (loadingScreen) loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                if (loadingScreen) loadingScreen.style.display = 'none';
                if (app) app.classList.remove('hidden');
                updateSidebarXP();
                updateTopBar();

                const hash = window.location.hash.slice(1) || 'dashboard';
                navigate(hash);
            }, 500);
        }, 1200);

        window.addEventListener('hashchange', () => {
            const page = window.location.hash.slice(1) || 'dashboard';
            navigate(page);
        });

        document.getElementById('menu-toggle')?.addEventListener('click', () => {
            document.getElementById('sidebar')?.classList.toggle('sidebar-open');
        });

        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                document.getElementById('sidebar')?.classList.remove('sidebar-open');
            });
        });
    }

    /* ---------- Public API ---------- */
    return {
        init, getState, saveState, resetState,
        addXP, calculateLevel, getXPForNextLevel, getXPForCurrentLevel,
        markProblemSolved, unlockBadge, checkBadges,
        updateStreak, recordActivity,
        showToast, registerPage, navigate,
        updateSidebarXP, updateTopBar,
        LEVEL_XP, pages,
    };
})();

document.addEventListener('DOMContentLoaded', AQ.init);
