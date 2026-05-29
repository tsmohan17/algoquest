/* ============================================
   AlgoQuest — Quiz Module
   ============================================ */

const QuizPage = (() => {
    let quizState = null; // null = hub, otherwise active quiz

    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function startQuiz(mode) {
        const config = {
            quick:  { count: 10, time: 30, xpPerCorrect: 10, label: 'Quick Fire' },
            deep:   { count: 15, time: 60, xpPerCorrect: 15, label: 'Deep Dive' },
            boss:   { count: 20, time: 20, xpPerCorrect: 20, label: 'Boss Battle' },
        };
        const c = config[mode];
        const questions = shuffle(DSA_DATA.quizQuestions).slice(0, c.count);
        quizState = {
            mode, config: c, questions,
            currentIdx: 0, answers: new Array(c.count).fill(-1),
            timeLeft: c.time, timerInterval: null,
            showAnswer: false, finished: false,
        };
        refreshView();
        startTimer();
    }

    function startTimer() {
        if (quizState.timerInterval) clearInterval(quizState.timerInterval);
        quizState.timeLeft = quizState.config.time;
        quizState.timerInterval = setInterval(() => {
            quizState.timeLeft--;
            const timerEl = document.getElementById('quiz-timer-value');
            if (timerEl) {
                timerEl.textContent = `${quizState.timeLeft}s`;
                const timerContainer = timerEl.closest('.quiz-timer');
                if (timerContainer) {
                    timerContainer.classList.toggle('warning', quizState.timeLeft <= 5);
                }
            }
            if (quizState.timeLeft <= 0) {
                clearInterval(quizState.timerInterval);
                if (quizState.mode === 'deep') {
                    revealAnswer();
                } else {
                    nextQuestion();
                }
            }
        }, 1000);
    }

    function selectOption(idx) {
        if (quizState.showAnswer) return;
        quizState.answers[quizState.currentIdx] = idx;
        if (quizState.mode === 'deep') {
            clearInterval(quizState.timerInterval);
            revealAnswer();
        } else {
            refreshQuestionUI();
        }
    }

    function revealAnswer() {
        quizState.showAnswer = true;
        refreshQuestionUI();
    }

    function nextQuestion() {
        clearInterval(quizState.timerInterval);
        quizState.showAnswer = false;
        if (quizState.currentIdx < quizState.questions.length - 1) {
            quizState.currentIdx++;
            refreshView();
            startTimer();
        } else {
            finishQuiz();
        }
    }

    function finishQuiz() {
        clearInterval(quizState.timerInterval);
        quizState.finished = true;
        let score = 0;
        quizState.questions.forEach((q, i) => {
            if (quizState.answers[i] === q.correct) score++;
        });
        const xpEarned = score * quizState.config.xpPerCorrect;

        // Save to state
        const state = AQ.getState();
        state.quizHistory.push({
            mode: quizState.config.label,
            score, total: quizState.questions.length,
            xpEarned, date: new Date().toISOString(),
        });
        AQ.saveState();
        if (xpEarned > 0) AQ.addXP(xpEarned, `Quiz: ${quizState.config.label}`);
        AQ.checkBadges();

        quizState.score = score;
        quizState.xpEarned = xpEarned;
        refreshView();
    }

    function backToHub() {
        if (quizState?.timerInterval) clearInterval(quizState.timerInterval);
        quizState = null;
        refreshView();
    }

    function refreshView() {
        const container = document.getElementById('app-content');
        if (container) { container.innerHTML = render(); init(); }
    }

    function refreshQuestionUI() {
        const container = document.getElementById('quiz-question-area');
        if (container) { container.innerHTML = renderQuestion(); initQuestionListeners(); }
    }

    function renderHub() {
        const state = AQ.getState();
        const totalQuizzes = state.quizHistory.length;
        const avgScore = totalQuizzes > 0
            ? Math.round(state.quizHistory.reduce((s, q) => s + (q.score / q.total) * 100, 0) / totalQuizzes)
            : 0;

        return `
        <div class="page-header">
            <h1>🧠 Quiz <span class="text-gradient">Battle</span></h1>
            <p>Test your DSA knowledge — ${totalQuizzes} quizzes completed${totalQuizzes > 0 ? ` (avg: ${avgScore}%)` : ''}</p>
        </div>
        <div class="quiz-hub">
            <div class="quiz-mode-card" data-mode="quick">
                <div class="quiz-mode-icon">⚡</div>
                <div class="quiz-mode-title">Quick Fire</div>
                <div class="quiz-mode-desc">10 questions • 30 sec each • +10 XP/correct</div>
                <button class="btn btn-primary mt-md">Start</button>
            </div>
            <div class="quiz-mode-card" data-mode="deep">
                <div class="quiz-mode-icon">🧠</div>
                <div class="quiz-mode-title">Deep Dive</div>
                <div class="quiz-mode-desc">15 questions • 60 sec each • +15 XP/correct<br><span class="text-xs text-accent">With explanations</span></div>
                <button class="btn btn-accent mt-md">Start</button>
            </div>
            <div class="quiz-mode-card" data-mode="boss">
                <div class="quiz-mode-icon">🔥</div>
                <div class="quiz-mode-title">Boss Battle</div>
                <div class="quiz-mode-desc">20 questions • 20 sec each • +20 XP/correct<br><span class="text-xs" style="color:var(--pink)">Speed challenge!</span></div>
                <button class="btn btn-primary mt-md" style="background:var(--grad-warm)">Start</button>
            </div>
        </div>`;
    }

    function renderQuestion() {
        const q = quizState.questions[quizState.currentIdx];
        const selected = quizState.answers[quizState.currentIdx];
        const letters = ['A', 'B', 'C', 'D'];

        const codeMatch = q.question.match(/\n\n(.+)/s);
        let questionText = q.question;
        let codeBlock = '';
        if (q.question.includes('\n')) {
            const parts = q.question.split('\n\n');
            questionText = parts[0];
            if (parts.length > 1) codeBlock = parts.slice(1).join('\n\n');
        }

        const optionsHTML = q.options.map((opt, i) => {
            let cls = '';
            if (quizState.showAnswer) {
                if (i === q.correct) cls = 'correct';
                else if (i === selected && i !== q.correct) cls = 'incorrect';
            } else if (i === selected) {
                cls = 'selected';
            }
            return `<div class="quiz-option ${cls}" data-opt="${i}">
                <span class="quiz-option-letter">${letters[i]}</span>
                <span>${opt}</span>
            </div>`;
        }).join('');

        const explanationHTML = quizState.showAnswer
            ? `<div class="quiz-explanation">
                <strong>${selected === q.correct ? '✅ Correct!' : '❌ Incorrect.'}</strong> ${q.explanation}
            </div>`
            : '';

        return `
        <div class="quiz-question-card">
            <div class="quiz-question-num">Question ${quizState.currentIdx + 1} of ${quizState.questions.length} — ${q.category}</div>
            <div class="quiz-question-text">${questionText}</div>
            ${codeBlock ? `<div class="quiz-question-code">${codeBlock.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>` : ''}
            <div class="quiz-options">${optionsHTML}</div>
            ${explanationHTML}
        </div>
        <div class="quiz-nav">
            <button class="btn btn-ghost" id="quiz-back-btn">← Back to Hub</button>
            <button class="btn btn-primary" id="quiz-next-btn">
                ${quizState.currentIdx === quizState.questions.length - 1 ? '🏁 Finish' : 'Next →'}
            </button>
        </div>`;
    }

    function renderResults() {
        const { score, questions, xpEarned, config } = quizState;
        const total = questions.length;
        const pct = Math.round((score / total) * 100);
        const r = 76;
        const circ = 2 * Math.PI * r;
        const offset = circ - (pct / 100) * circ;
        const color = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--yellow)' : 'var(--red)';

        return `
        <div class="quiz-results">
            <h2>${pct >= 80 ? '🎉 Excellent!' : pct >= 50 ? '👍 Good Effort!' : '💪 Keep Practicing!'}</h2>
            <div class="quiz-score-circle">
                <svg width="180" height="180" style="transform:rotate(-90deg)">
                    <circle cx="90" cy="90" r="${r}" fill="none" stroke="var(--surface)" stroke-width="8"/>
                    <circle cx="90" cy="90" r="${r}" fill="none" stroke="${color}" stroke-width="8"
                        stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
                        style="transition:stroke-dashoffset 1s ease"/>
                </svg>
                <div class="quiz-score-value">
                    <span class="quiz-score-number">${pct}%</span>
                    <span class="quiz-score-label">${score} / ${total}</span>
                </div>
            </div>
            <div class="quiz-results-details">
                <div class="stat-card"><span class="stat-value" style="color:var(--green)">${score}</span><span class="stat-label">Correct</span></div>
                <div class="stat-card"><span class="stat-value" style="color:var(--red)">${total - score}</span><span class="stat-label">Wrong</span></div>
                <div class="stat-card"><span class="stat-value" style="color:var(--purple)">+${xpEarned}</span><span class="stat-label">XP Earned</span></div>
            </div>
            <div class="flex gap-md justify-center mt-lg">
                <button class="btn btn-primary" id="quiz-retry-btn">🔄 Try Again</button>
                <button class="btn btn-ghost" id="quiz-hub-btn">← Back to Hub</button>
            </div>
        </div>`;
    }

    function render() {
        if (!quizState) return renderHub();
        if (quizState.finished) return renderResults();

        const progress = ((quizState.currentIdx + 1) / quizState.questions.length) * 100;

        return `
        <div class="quiz-active">
            <div class="quiz-header">
                <div style="flex:1">
                    <div class="quiz-progress-text">${quizState.config.label} — Question ${quizState.currentIdx + 1}/${quizState.questions.length}</div>
                    <div class="progress-bar progress-bar-sm mt-sm"><div class="progress-fill" style="width:${progress}%"></div></div>
                </div>
                <div class="quiz-timer">
                    ⏱️ <span id="quiz-timer-value">${quizState.timeLeft}s</span>
                </div>
            </div>
            <div id="quiz-question-area">${renderQuestion()}</div>
        </div>`;
    }

    function initQuestionListeners() {
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.addEventListener('click', () => selectOption(parseInt(opt.dataset.opt)));
        });
        document.getElementById('quiz-next-btn')?.addEventListener('click', nextQuestion);
        document.getElementById('quiz-back-btn')?.addEventListener('click', backToHub);
    }

    function init() {
        // Hub mode cards
        document.querySelectorAll('[data-mode]').forEach(card => {
            card.addEventListener('click', () => startQuiz(card.dataset.mode));
        });

        // Question listeners
        initQuestionListeners();

        // Results buttons
        document.getElementById('quiz-retry-btn')?.addEventListener('click', () => {
            const mode = quizState.mode;
            quizState = null;
            startQuiz(mode);
        });
        document.getElementById('quiz-hub-btn')?.addEventListener('click', backToHub);
    }

    return { render, init };
})();

AQ.registerPage('quiz', QuizPage);
