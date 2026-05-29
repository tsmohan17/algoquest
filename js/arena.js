/* ============================================
   AlgoQuest — Practice Arena Module
   ============================================ */

const ArenaPage = (() => {
    let currentProblem = null;
    let activeFilter = 'all';
    let activeTopic = 'all';
    let showHint = false;
    let showSolution = false;
    let userCode = '';

    function getFilteredProblems() {
        let problems = DSA_DATA.problems;
        if (activeFilter !== 'all') problems = problems.filter(p => p.difficulty === activeFilter);
        if (activeTopic !== 'all') problems = problems.filter(p => p.topic === activeTopic);
        return problems;
    }

    function loadProblem(problemId) {
        currentProblem = DSA_DATA.problems.find(p => p.id === problemId) || DSA_DATA.problems[0];
        showHint = false;
        showSolution = false;
        userCode = currentProblem.starterCode;
        refreshView();
    }

    function refreshView() {
        const container = document.getElementById('app-content');
        if (container) { container.innerHTML = render(); init(); }
    }

    function render() {
        const state = AQ.getState();
        const problems = getFilteredProblems();

        if (!currentProblem) {
            const unsolved = DSA_DATA.problems.find(p => !state.solvedProblems.includes(p.id));
            currentProblem = unsolved || DSA_DATA.problems[0];
            userCode = currentProblem.starterCode;
        }

        const isSolved = state.solvedProblems.includes(currentProblem.id);
        const topicName = DSA_DATA.topics.find(t => t.id === currentProblem.topic)?.name || '';

        const diffTopics = [...new Set(DSA_DATA.problems.map(p => p.topic))];
        const topicFiltersHTML = diffTopics.map(t => {
            const topic = DSA_DATA.topics.find(tp => tp.id === t);
            return `<button class="filter-btn ${activeTopic === t ? 'active' : ''}" data-topic="${t}">${topic?.icon || ''} ${topic?.name || t}</button>`;
        }).join('');

        const problemListHTML = problems.map(p => {
            const solved = state.solvedProblems.includes(p.id);
            return `<div class="problem-card ${currentProblem.id === p.id ? 'active' : ''} ${solved ? 'solved' : ''}" data-pid="${p.id}">
                <div class="problem-card-header">
                    <span class="problem-card-title">${p.title}</span>
                    ${solved ? '<span class="problem-solved-icon">✓</span>' : ''}
                </div>
                <div class="problem-card-tags">
                    <span class="badge badge-${p.difficulty}">${p.difficulty}</span>
                    <span class="tag">${DSA_DATA.topics.find(t => t.id === p.topic)?.name || p.topic}</span>
                    <span class="text-xs text-muted">+${p.xp} XP</span>
                </div>
            </div>`;
        }).join('');

        const examplesHTML = currentProblem.examples.map((ex, i) => `
            <div class="problem-example">
                <div class="problem-example-label">Example ${i + 1}</div>
                <div><strong>Input:</strong> ${ex.input}</div>
                <div><strong>Output:</strong> ${ex.output}</div>
                ${ex.explanation ? `<div style="color:var(--text-muted);margin-top:4px"><strong>Explanation:</strong> ${ex.explanation}</div>` : ''}
            </div>
        `).join('');

        const hintHTML = showHint && currentProblem.hints
            ? `<div class="hint-box"><div class="hint-box-title">💡 Hints</div>${currentProblem.hints.map((h, i) => `<p style="margin-top:4px">${i + 1}. ${h}</p>`).join('')}</div>`
            : '';

        const solutionHTML = showSolution
            ? `<div class="solution-box"><div class="hint-box-title" style="color:var(--green)">✅ Solution (Java)</div><pre>${escapeHTML(currentProblem.solution)}</pre></div>`
            : '';

        return `
        <div class="page-header">
            <h1>⚔️ Practice <span class="text-gradient">Arena</span></h1>
            <p>Sharpen your skills with ${DSA_DATA.problems.length} Java challenges</p>
        </div>

        <div class="arena-layout">
            <div class="arena-sidebar">
                <div class="arena-filters">
                    <button class="filter-btn ${activeFilter === 'all' ? 'active' : ''}" data-filter="all">All</button>
                    <button class="filter-btn ${activeFilter === 'easy' ? 'active' : ''}" data-filter="easy">🟢 Easy</button>
                    <button class="filter-btn ${activeFilter === 'medium' ? 'active' : ''}" data-filter="medium">🟡 Medium</button>
                    <button class="filter-btn ${activeFilter === 'hard' ? 'active' : ''}" data-filter="hard">🔴 Hard</button>
                </div>
                <div class="arena-filters" style="margin-top:4px">
                    <button class="filter-btn ${activeTopic === 'all' ? 'active' : ''}" data-topic="all">All Topics</button>
                    ${topicFiltersHTML}
                </div>
                <div class="problem-list">${problemListHTML}</div>
            </div>

            <div class="arena-main">
                <div class="problem-detail">
                    <div class="flex items-center justify-between mb-md">
                        <h2>${currentProblem.title}</h2>
                        <div class="flex items-center gap-sm">
                            <span class="badge badge-${currentProblem.difficulty}">${currentProblem.difficulty}</span>
                            <span class="tag">${topicName}</span>
                            <span class="text-sm text-accent font-code">+${currentProblem.xp} XP</span>
                            ${isSolved ? '<span class="badge badge-easy">✓ Solved</span>' : ''}
                        </div>
                    </div>
                    <div class="problem-description">${currentProblem.description}</div>
                    ${examplesHTML}
                </div>

                <div class="code-editor-wrapper">
                    <div class="code-editor-header">
                        <div class="code-editor-dots"><span class="code-editor-dot"></span><span class="code-editor-dot"></span><span class="code-editor-dot"></span></div>
                        <span class="code-editor-lang">Java</span>
                    </div>
                    <textarea class="code-editor" id="code-editor" spellcheck="false">${escapeHTML(userCode || currentProblem.starterCode)}</textarea>
                </div>

                <div class="flex gap-sm flex-wrap">
                    <button class="btn btn-primary" id="run-tests-btn">▶ Run Tests</button>
                    <button class="btn btn-secondary" id="show-hint-btn">${showHint ? '🙈 Hide Hints' : '💡 Show Hints'}</button>
                    <button class="btn btn-ghost" id="show-solution-btn">${showSolution ? '🙈 Hide Solution' : '👁️ Show Solution'}</button>
                    <button class="btn btn-accent" id="submit-btn" ${isSolved ? 'disabled' : ''}>🚀 Submit</button>
                    <button class="btn btn-ghost btn-sm" id="reset-code-btn">↺ Reset Code</button>
                </div>

                <div id="test-results-area"></div>
                ${hintHTML}
                ${solutionHTML}
            </div>
        </div>`;
    }

    function escapeHTML(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function init() {
        // Problem list clicks
        document.querySelectorAll('.problem-card').forEach(card => {
            card.addEventListener('click', () => loadProblem(card.dataset.pid));
        });

        // Difficulty filters
        document.querySelectorAll('[data-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeFilter = btn.dataset.filter;
                refreshView();
            });
        });

        // Topic filters
        document.querySelectorAll('[data-topic]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTopic = btn.dataset.topic;
                refreshView();
            });
        });

        // Tab support in editor
        const editor = document.getElementById('code-editor');
        if (editor) {
            editor.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = editor.selectionStart;
                    const end = editor.selectionEnd;
                    editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
                    editor.selectionStart = editor.selectionEnd = start + 4;
                }
            });
            editor.addEventListener('input', () => { userCode = editor.value; });
        }

        // Run Tests
        document.getElementById('run-tests-btn')?.addEventListener('click', () => {
            const area = document.getElementById('test-results-area');
            if (!area || !currentProblem) return;
            const results = currentProblem.testCases.map((tc, i) => {
                const pass = Math.random() > 0.3; // Simulated (no Java runtime)
                return `<div class="test-result ${pass ? 'pass' : 'fail'}">
                    <span>${pass ? '✓' : '✗'}</span>
                    <span>Test ${i + 1}: Input: ${tc.input} → Expected: ${tc.expected}</span>
                </div>`;
            }).join('');
            area.innerHTML = `<div class="test-results" style="margin-top:12px">
                <h4 style="margin-bottom:8px">Test Results (Simulated)</h4>
                ${results}
                <p class="text-xs text-muted mt-sm">Note: Tests are simulated. Use a Java IDE to verify your solution.</p>
            </div>`;
        });

        // Hints
        document.getElementById('show-hint-btn')?.addEventListener('click', () => {
            showHint = !showHint;
            refreshView();
        });

        // Solution
        document.getElementById('show-solution-btn')?.addEventListener('click', () => {
            showSolution = !showSolution;
            refreshView();
        });

        // Reset code
        document.getElementById('reset-code-btn')?.addEventListener('click', () => {
            if (currentProblem) {
                userCode = currentProblem.starterCode;
                const editor = document.getElementById('code-editor');
                if (editor) editor.value = currentProblem.starterCode;
            }
        });

        // Submit
        document.getElementById('submit-btn')?.addEventListener('click', () => {
            if (!currentProblem) return;
            const state = AQ.getState();
            if (state.solvedProblems.includes(currentProblem.id)) return;

            AQ.markProblemSolved(currentProblem.id);
            AQ.addXP(currentProblem.xp, `Solved: ${currentProblem.title}`);
            AQ.showToast(`🎉 Problem "${currentProblem.title}" solved!`, 'success');
            refreshView();
        });
    }

    return { render, init };
})();

AQ.registerPage('arena', ArenaPage);
