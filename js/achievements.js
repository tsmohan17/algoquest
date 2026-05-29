/* ============================================
   AlgoQuest — Achievements Module
   ============================================ */

const AchievementsPage = (() => {

    function getLevelTitle(level) {
        if (level >= 21) return 'Master';
        if (level >= 16) return 'Expert';
        if (level >= 11) return 'Advanced';
        if (level >= 6)  return 'Intermediate';
        return 'Beginner';
    }

    function render() {
        const state = AQ.getState();
        const currentXP = AQ.getXPForCurrentLevel();
        const nextXP = AQ.getXPForNextLevel();
        const range = nextXP - currentXP || 1;
        const xpProgress = Math.round(((state.xp - currentXP) / range) * 100);
        const totalProblems = DSA_DATA.problems.length;

        // Badges sorted: unlocked first
        const sortedBadges = [...DSA_DATA.badges].sort((a, b) => {
            const aUnlocked = state.unlockedBadges.includes(a.id) ? 0 : 1;
            const bUnlocked = state.unlockedBadges.includes(b.id) ? 0 : 1;
            return aUnlocked - bUnlocked;
        });

        const badgesHTML = sortedBadges.map(badge => {
            const unlocked = state.unlockedBadges.includes(badge.id);
            return `<div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                ${unlocked ? '<span class="achievement-unlocked-badge">✨</span>' : ''}
                <div class="achievement-icon">${badge.icon}</div>
                <div class="achievement-name">${badge.name}</div>
                <div class="achievement-desc">${badge.description}</div>
            </div>`;
        }).join('');

        const topicProgressHTML = DSA_DATA.topics.map(topic => {
            const problems = DSA_DATA.problems.filter(p => p.topic === topic.id);
            const solved = problems.filter(p => state.solvedProblems.includes(p.id)).length;
            const pct = problems.length > 0 ? Math.round((solved / problems.length) * 100) : 0;
            return `<div class="topic-progress-item">
                <span class="topic-progress-icon">${topic.icon}</span>
                <div class="topic-progress-info">
                    <span class="topic-progress-name">${topic.name}</span>
                    <span class="topic-progress-stats">${solved} / ${problems.length} solved</span>
                </div>
                <div class="topic-progress-bar-container">
                    <div class="progress-bar progress-bar-sm">
                        <div class="progress-fill" style="width:${pct}%"></div>
                    </div>
                </div>
            </div>`;
        }).join('');

        const quizHistoryHTML = state.quizHistory.length > 0
            ? `<div class="glass-card-static">
                <h3 style="margin-bottom:16px">📊 Quiz History</h3>
                <div style="overflow-x:auto">
                    <table style="width:100%;border-collapse:collapse;font-size:0.875rem">
                        <thead>
                            <tr style="border-bottom:1px solid var(--border);text-align:left">
                                <th style="padding:8px;color:var(--text-secondary)">Mode</th>
                                <th style="padding:8px;color:var(--text-secondary)">Score</th>
                                <th style="padding:8px;color:var(--text-secondary)">XP</th>
                                <th style="padding:8px;color:var(--text-secondary)">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${[...state.quizHistory].reverse().slice(0, 10).map(q => `
                                <tr style="border-bottom:1px solid var(--border)">
                                    <td style="padding:8px;text-transform:capitalize">${q.mode || 'Quiz'}</td>
                                    <td style="padding:8px;font-family:var(--font-code);color:var(--cyan)">${q.score}/${q.total}</td>
                                    <td style="padding:8px;color:var(--purple)">+${q.xpEarned || 0}</td>
                                    <td style="padding:8px;color:var(--text-muted)">${q.date ? new Date(q.date).toLocaleDateString() : '—'}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>`
            : '';

        return `
        <div class="page-header">
            <h1>🏆 <span class="text-gradient">Achievements</span></h1>
            <p>Track your progress and unlock badges</p>
        </div>

        <div class="level-display mb-lg">
            <div class="level-number">${state.level}</div>
            <h3>${getLevelTitle(state.level)}</h3>
            <p class="text-muted text-sm mt-sm">${state.xp - currentXP} / ${range} XP to Level ${state.level + 1}</p>
            <div class="progress-bar mt-md" style="max-width:300px;margin-left:auto;margin-right:auto">
                <div class="progress-fill" style="width:${xpProgress}%"></div>
            </div>
        </div>

        <div class="achievements-overview mb-lg">
            <div class="stat-card">
                <span class="stat-icon">📝</span>
                <span class="stat-value">${state.solvedProblems.length}</span>
                <span class="stat-label">Problems Solved (of ${totalProblems})</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🧠</span>
                <span class="stat-value">${state.quizHistory.length}</span>
                <span class="stat-label">Quizzes Completed</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🏅</span>
                <span class="stat-value">${state.unlockedBadges.length}/${DSA_DATA.badges.length}</span>
                <span class="stat-label">Badges Earned</span>
            </div>
            <div class="stat-card">
                <span class="stat-icon">🔥</span>
                <span class="stat-value">${state.streak}</span>
                <span class="stat-label">Day Streak</span>
            </div>
        </div>

        <div class="glass-card-static mb-lg">
            <h3 style="margin-bottom:16px">🏅 Badge Collection (${state.unlockedBadges.length}/${DSA_DATA.badges.length})</h3>
            <div class="badge-grid">${badgesHTML}</div>
        </div>

        <div class="glass-card-static mb-lg">
            <h3 style="margin-bottom:16px">📈 Topic Progress</h3>
            <div class="topic-progress-list">${topicProgressHTML}</div>
        </div>

        ${quizHistoryHTML}

        <div class="text-center mt-xl">
            <button class="btn btn-danger" id="reset-progress-btn">🗑️ Reset All Progress</button>
        </div>`;
    }

    function init() {
        document.getElementById('reset-progress-btn')?.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset ALL progress? This cannot be undone!')) {
                AQ.resetState();
            }
        });
    }

    return { render, init };
})();

AQ.registerPage('achievements', AchievementsPage);
