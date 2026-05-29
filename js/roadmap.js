/* ============================================
   AlgoQuest — Roadmap Module
   ============================================ */

const RoadmapPage = (() => {

    function getTopicProgress(topicId) {
        const state = AQ.getState();
        const problems = DSA_DATA.problems.filter(p => p.topic === topicId);
        const solved = problems.filter(p => state.solvedProblems.includes(p.id)).length;
        return { solved, total: problems.length, pct: problems.length > 0 ? Math.round((solved / problems.length) * 100) : 0 };
    }

    function renderProgressRing(pct, size = 44) {
        const r = (size - 6) / 2;
        const circ = 2 * Math.PI * r;
        const offset = circ - (pct / 100) * circ;
        const color = pct === 100 ? 'var(--green)' : 'var(--cyan)';
        return `<div class="topic-node-progress" style="width:${size}px;height:${size}px">
            <svg width="${size}" height="${size}" style="transform:rotate(-90deg)">
                <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface)" stroke-width="3"/>
                <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="3"
                    stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
                    style="transition:stroke-dashoffset 0.6s ease"/>
            </svg>
            <span class="topic-node-progress-text">${pct}%</span>
        </div>`;
    }

    function renderTopicNode(topic) {
        const prog = getTopicProgress(topic.id);
        const diffClass = topic.difficulty === 'beginner' ? 'easy' : topic.difficulty === 'intermediate' ? 'medium' : 'hard';
        const subtopicsHTML = topic.subtopics.map((st, i) => {
            const done = i < prog.solved;
            return `<div class="subtopic-item">
                <span class="subtopic-check ${done ? 'done' : ''}">${done ? '✓' : ''}</span>
                <span>${st}</span>
            </div>`;
        }).join('');

        return `<div class="topic-node" data-topic="${topic.id}">
            <div class="topic-node-header">
                <span class="topic-node-icon">${topic.icon}</span>
                ${renderProgressRing(prog.pct)}
            </div>
            <h3>${topic.name}</h3>
            <p>${topic.description}</p>
            <div class="topic-node-stats">
                <span>${prog.solved} / ${prog.total} solved</span>
                <span class="badge badge-${diffClass}">${topic.difficulty}</span>
            </div>
            <div class="topic-node-detail">
                <div class="subtopic-list">${subtopicsHTML}</div>
                <div class="flex gap-sm mt-md">
                    <button class="btn btn-primary btn-sm" data-practice="${topic.id}">Practice →</button>
                    <button class="btn btn-ghost btn-sm" data-viz="${topic.id}">Visualize</button>
                </div>
            </div>
        </div>`;
    }

    function renderSection(difficulty, label) {
        const topics = DSA_DATA.topics.filter(t => t.difficulty === difficulty);
        return `<div class="roadmap-section">
            <div class="roadmap-section-header">
                <span class="roadmap-section-badge ${difficulty}">${label}</span>
                <div class="roadmap-section-line"></div>
            </div>
            <div class="roadmap-grid">
                ${topics.map(renderTopicNode).join('')}
            </div>
        </div>`;
    }

    function render() {
        const state = AQ.getState();
        const totalSolved = state.solvedProblems.length;
        const totalProblems = DSA_DATA.problems.length;
        const overallPct = Math.round((totalSolved / totalProblems) * 100);

        return `
        <div class="page-header">
            <h1>🗺️ DSA <span class="text-gradient">Roadmap</span></h1>
            <p>Your journey from beginner to master — ${overallPct}% complete (${totalSolved}/${totalProblems} problems solved)</p>
        </div>

        <div class="glass-card-static mb-lg">
            <div class="flex items-center justify-between mb-sm">
                <span class="text-sm font-bold">Overall Progress</span>
                <span class="text-sm font-code text-accent">${overallPct}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width:${overallPct}%"></div>
            </div>
        </div>

        <div class="roadmap-container">
            ${renderSection('beginner', '🌱 Beginner')}
            ${renderSection('intermediate', '⚡ Intermediate')}
            ${renderSection('advanced', '🔥 Advanced')}
        </div>`;
    }

    function init() {
        document.querySelectorAll('.topic-node').forEach(node => {
            node.addEventListener('click', (e) => {
                if (e.target.closest('button')) return;
                node.classList.toggle('expanded');
            });
        });

        document.querySelectorAll('[data-practice]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                AQ.navigate('arena');
            });
        });

        document.querySelectorAll('[data-viz]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                AQ.navigate('visualizer');
            });
        });
    }

    return { render, init };
})();

AQ.registerPage('roadmap', RoadmapPage);
