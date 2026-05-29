/* ============================================
   AlgoQuest — Dashboard Module
   ============================================ */

const DashboardPage = (() => {
    function getGreeting() {
        const h = new Date().getHours();
        if (h < 12) return 'Good Morning';
        if (h < 17) return 'Good Afternoon';
        return 'Good Evening';
    }

    function getRandomQuote() {
        const q = DSA_DATA.quotes;
        return q[Math.floor(Math.random() * q.length)];
    }

    function getDailyChallenge() {
        const state = AQ.getState();
        const today = new Date().toISOString().split('T')[0];
        if (state.dailyChallengeDate === today && state.dailyChallengeId) {
            return DSA_DATA.problems.find(p => p.id === state.dailyChallengeId) || null;
        }
        const unsolved = DSA_DATA.problems.filter(p => !state.solvedProblems.includes(p.id));
        if (unsolved.length === 0) return null;
        const pick = unsolved[Math.floor(Math.random() * unsolved.length)];
        state.dailyChallengeDate = today;
        state.dailyChallengeId = pick.id;
        AQ.saveState();
        return pick;
    }

    function renderHeatmap() {
        const state = AQ.getState();
        const cells = [];
        const today = new Date();
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            const count = state.heatmapData[key] || 0;
            let lvl = '';
            if (count >= 5) lvl = 'level-4';
            else if (count >= 3) lvl = 'level-3';
            else if (count >= 2) lvl = 'level-2';
            else if (count >= 1) lvl = 'level-1';
            cells.push(`<div class="heatmap-cell ${lvl}" title="${key}: ${count} activities"></div>`);
        }
        return cells.join('');
    }

    function render() {
        const state = AQ.getState();
        const quote = getRandomQuote();
        const daily = getDailyChallenge();
        const totalProblems = DSA_DATA.problems.length;
        const solved = state.solvedProblems.length;

        const diffBadge = (d) => `<span class="badge badge-${d}">${d}</span>`;

        const dailyHTML = daily
            ? `<div class="daily-challenge-label">⚡ Daily Challenge</div>
               <h3>${daily.title}</h3>
               <p class="text-muted text-sm" style="margin-bottom:12px">${daily.description.replace(/<[^>]*>/g, '').substring(0, 100)}...</p>
               <div class="flex items-center gap-md" style="margin-bottom:16px">
                   ${diffBadge(daily.difficulty)}
                   <span class="tag">${DSA_DATA.topics.find(t => t.id === daily.topic)?.name || daily.topic}</span>
                   <span class="text-xs text-muted">+${daily.xp} XP</span>
               </div>
               <button class="btn btn-primary" id="daily-start-btn">Start Challenge →</button>`
            : `<div class="daily-challenge-label">🎉 All Clear!</div>
               <h3>You've solved everything!</h3>
               <p class="text-muted text-sm">Amazing work. Try the quiz or revisit problems.</p>`;

        const recentSolved = [...state.solvedProblems].reverse().slice(0, 5);
        const recentHTML = recentSolved.length > 0
            ? recentSolved.map(id => {
                const p = DSA_DATA.problems.find(pr => pr.id === id);
                if (!p) return '';
                return `<div class="flex items-center justify-between" style="padding:8px 12px;background:var(--surface);border-radius:var(--radius-sm);margin-bottom:6px">
                    <div class="flex items-center gap-sm">
                        <span style="color:var(--green)">✓</span>
                        <span class="text-sm">${p.title}</span>
                    </div>
                    ${diffBadge(p.difficulty)}
                </div>`;
            }).join('')
            : '<p class="text-muted text-sm text-center" style="padding:24px">No problems solved yet. Start your journey! 🚀</p>';

        return `
        <div class="page-header">
            <h1>${getGreeting()}, Coder! 👋</h1>
            <p style="font-style:italic;margin-top:4px">"${quote.text}" — <span class="text-accent">${quote.author}</span></p>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <span class="stat-icon">📝</span>
                <span class="stat-value">${solved}/${totalProblems}</span>
                <span class="stat-label">Problems Solved</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🔥</span>
                <span class="stat-value">${state.streak}</span>
                <span class="stat-label">Day Streak</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">⚡</span>
                <span class="stat-value">${state.xp.toLocaleString()}</span>
                <span class="stat-label">Total XP</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🏅</span>
                <span class="stat-value">${state.level}</span>
                <span class="stat-label">Current Level</span>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="daily-challenge">${dailyHTML}</div>

            <div class="glass-card-static">
                <h3 style="margin-bottom:12px">🏃 Quick Access</h3>
                <div class="quick-grid">
                    <div class="quick-card" data-nav="roadmap">
                        <span class="quick-card-icon">🗺️</span>
                        <span class="quick-card-title">Roadmap</span>
                        <span class="quick-card-subtitle">Track topics</span>
                    </div>
                    <div class="quick-card" data-nav="visualizer">
                        <span class="quick-card-icon">🎨</span>
                        <span class="quick-card-title">Visualizer</span>
                        <span class="quick-card-subtitle">See algorithms</span>
                    </div>
                    <div class="quick-card" data-nav="arena">
                        <span class="quick-card-icon">⚔️</span>
                        <span class="quick-card-title">Arena</span>
                        <span class="quick-card-subtitle">${totalProblems} challenges</span>
                    </div>
                    <div class="quick-card" data-nav="quiz">
                        <span class="quick-card-icon">🧠</span>
                        <span class="quick-card-title">Quiz</span>
                        <span class="quick-card-subtitle">Test knowledge</span>
                    </div>
                    <div class="quick-card" data-nav="achievements">
                        <span class="quick-card-icon">🏆</span>
                        <span class="quick-card-title">Achievements</span>
                        <span class="quick-card-subtitle">${state.unlockedBadges.length} badges</span>
                    </div>
                </div>
            </div>

            <div class="glass-card-static dashboard-full">
                <h3 style="margin-bottom:12px">📅 Activity Heatmap</h3>
                <div class="heatmap-grid">${renderHeatmap()}</div>
                <div class="flex justify-between mt-sm">
                    <span class="text-xs text-muted">365 days ago</span>
                    <div class="flex items-center gap-xs">
                        <span class="text-xs text-muted">Less</span>
                        <div class="heatmap-cell" style="width:12px;height:12px;display:inline-block"></div>
                        <div class="heatmap-cell level-1" style="width:12px;height:12px;display:inline-block"></div>
                        <div class="heatmap-cell level-2" style="width:12px;height:12px;display:inline-block"></div>
                        <div class="heatmap-cell level-3" style="width:12px;height:12px;display:inline-block"></div>
                        <div class="heatmap-cell level-4" style="width:12px;height:12px;display:inline-block"></div>
                        <span class="text-xs text-muted">More</span>
                    </div>
                </div>
            </div>

            <div class="glass-card-static">
                <h3 style="margin-bottom:12px">🕐 Recent Activity</h3>
                ${recentHTML}
            </div>

            <div class="glass-card-static">
                <h3 style="margin-bottom:12px">🏅 Badges Earned</h3>
                <div class="flex flex-wrap gap-sm" style="justify-content:center">
                    ${state.unlockedBadges.length > 0
                        ? state.unlockedBadges.map(id => {
                            const b = DSA_DATA.badges.find(bg => bg.id === id);
                            return b ? `<div title="${b.name}" style="font-size:2rem;cursor:default">${b.icon}</div>` : '';
                        }).join('')
                        : '<p class="text-muted text-sm text-center" style="padding:16px">Solve problems to earn badges!</p>'
                    }
                </div>
            </div>
        </div>`;
    }

    function init() {
        document.getElementById('daily-start-btn')?.addEventListener('click', () => AQ.navigate('arena'));
        document.querySelectorAll('[data-nav]').forEach(el => {
            el.addEventListener('click', () => AQ.navigate(el.dataset.nav));
        });
    }

    return { render, init };
})();

AQ.registerPage('dashboard', DashboardPage);
