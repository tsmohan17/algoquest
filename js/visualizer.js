/* ============================================
   AlgoQuest — Algorithm Visualizer Module
   ============================================ */

const VisualizerPage = (() => {
    let array = [];
    let isRunning = false;
    let isPaused = false;
    let cancelFlag = false;
    let speed = 50;
    let activeTab = 'sorting';
    let stackData = [];
    let queueData = [];

    function generateArray(size = 30) {
        array = Array.from({ length: size }, () => Math.floor(Math.random() * 95) + 5);
    }

    function delay() {
        const ms = Math.max(5, 200 - speed * 2);
        return new Promise(resolve => {
            const check = () => {
                if (cancelFlag) { resolve(); return; }
                if (!isPaused) { setTimeout(resolve, ms); }
                else { setTimeout(check, 50); }
            };
            check();
        });
    }

    function renderBars() {
        const container = document.getElementById('viz-bars');
        if (!container) return;
        const maxVal = Math.max(...array, 1);
        container.innerHTML = array.map((v, i) =>
            `<div class="viz-bar" data-idx="${i}" style="height:${(v / maxVal) * 280}px"></div>`
        ).join('');
    }

    function setBarsClass(indices, cls) {
        const bars = document.querySelectorAll('.viz-bar');
        indices.forEach(i => { if (bars[i]) bars[i].className = 'viz-bar ' + cls; });
    }

    function resetBarsClass() {
        document.querySelectorAll('.viz-bar').forEach(b => b.className = 'viz-bar');
    }

    function updateInfo(comparisons, swaps, algoName) {
        const el = document.getElementById('viz-info-content');
        if (el) el.innerHTML = `
            <div class="viz-info-item"><span class="viz-info-label">Algorithm</span><span class="viz-info-value">${algoName}</span></div>
            <div class="viz-info-item"><span class="viz-info-label">Comparisons</span><span class="viz-info-value">${comparisons}</span></div>
            <div class="viz-info-item"><span class="viz-info-label">Swaps</span><span class="viz-info-value">${swaps}</span></div>
            <div class="viz-info-item"><span class="viz-info-label">Array Size</span><span class="viz-info-value">${array.length}</span></div>`;
    }

    // Sorting Algorithms
    async function bubbleSort() {
        let comps = 0, swaps = 0;
        const n = array.length;
        for (let i = 0; i < n - 1 && !cancelFlag; i++) {
            for (let j = 0; j < n - i - 1 && !cancelFlag; j++) {
                resetBarsClass();
                setBarsClass([j, j + 1], 'comparing');
                comps++;
                updateInfo(comps, swaps, 'Bubble Sort');
                await delay();
                if (array[j] > array[j + 1]) {
                    setBarsClass([j, j + 1], 'swapping');
                    [array[j], array[j + 1]] = [array[j + 1], array[j]];
                    swaps++;
                    updateInfo(comps, swaps, 'Bubble Sort');
                    renderBars();
                    setBarsClass([j, j + 1], 'swapping');
                    await delay();
                }
            }
            setBarsClass([n - 1 - i], 'sorted');
        }
        if (!cancelFlag) { document.querySelectorAll('.viz-bar').forEach(b => b.classList.add('sorted')); }
    }

    async function selectionSort() {
        let comps = 0, swaps = 0;
        const n = array.length;
        for (let i = 0; i < n - 1 && !cancelFlag; i++) {
            let minIdx = i;
            for (let j = i + 1; j < n && !cancelFlag; j++) {
                resetBarsClass();
                for (let k = 0; k < i; k++) setBarsClass([k], 'sorted');
                setBarsClass([minIdx], 'pivot');
                setBarsClass([j], 'comparing');
                comps++;
                updateInfo(comps, swaps, 'Selection Sort');
                await delay();
                if (array[j] < array[minIdx]) minIdx = j;
            }
            if (minIdx !== i) {
                setBarsClass([i, minIdx], 'swapping');
                [array[i], array[minIdx]] = [array[minIdx], array[i]];
                swaps++;
                renderBars();
                await delay();
            }
            updateInfo(comps, swaps, 'Selection Sort');
        }
        if (!cancelFlag) { document.querySelectorAll('.viz-bar').forEach(b => b.classList.add('sorted')); }
    }

    async function insertionSort() {
        let comps = 0, swaps = 0;
        const n = array.length;
        for (let i = 1; i < n && !cancelFlag; i++) {
            let key = array[i], j = i - 1;
            resetBarsClass();
            setBarsClass([i], 'pivot');
            await delay();
            while (j >= 0 && array[j] > key && !cancelFlag) {
                comps++;
                setBarsClass([j], 'comparing');
                array[j + 1] = array[j];
                swaps++;
                renderBars();
                setBarsClass([j], 'swapping');
                updateInfo(comps, swaps, 'Insertion Sort');
                await delay();
                j--;
            }
            comps++;
            array[j + 1] = key;
            renderBars();
            updateInfo(comps, swaps, 'Insertion Sort');
        }
        if (!cancelFlag) { document.querySelectorAll('.viz-bar').forEach(b => b.classList.add('sorted')); }
    }

    async function mergeSort() {
        let comps = 0, swaps = 0;
        async function merge(l, m, r) {
            const left = array.slice(l, m + 1);
            const right = array.slice(m + 1, r + 1);
            let i = 0, j = 0, k = l;
            while (i < left.length && j < right.length && !cancelFlag) {
                comps++;
                resetBarsClass();
                setBarsClass([k], 'comparing');
                if (left[i] <= right[j]) { array[k] = left[i]; i++; }
                else { array[k] = right[j]; j++; }
                swaps++;
                renderBars();
                setBarsClass([k], 'swapping');
                updateInfo(comps, swaps, 'Merge Sort');
                await delay();
                k++;
            }
            while (i < left.length && !cancelFlag) { array[k] = left[i]; i++; k++; renderBars(); await delay(); }
            while (j < right.length && !cancelFlag) { array[k] = right[j]; j++; k++; renderBars(); await delay(); }
        }
        async function sort(l, r) {
            if (l < r && !cancelFlag) {
                const m = Math.floor((l + r) / 2);
                await sort(l, m);
                await sort(m + 1, r);
                await merge(l, m, r);
            }
        }
        await sort(0, array.length - 1);
        if (!cancelFlag) { document.querySelectorAll('.viz-bar').forEach(b => b.classList.add('sorted')); }
    }

    async function quickSort() {
        let comps = 0, swaps = 0;
        async function partition(low, high) {
            const pivot = array[high];
            setBarsClass([high], 'pivot');
            let i = low - 1;
            for (let j = low; j < high && !cancelFlag; j++) {
                comps++;
                resetBarsClass();
                setBarsClass([high], 'pivot');
                setBarsClass([j], 'comparing');
                updateInfo(comps, swaps, 'Quick Sort');
                await delay();
                if (array[j] < pivot) {
                    i++;
                    [array[i], array[j]] = [array[j], array[i]];
                    swaps++;
                    renderBars();
                    setBarsClass([i, j], 'swapping');
                    await delay();
                }
            }
            [array[i + 1], array[high]] = [array[high], array[i + 1]];
            swaps++;
            renderBars();
            updateInfo(comps, swaps, 'Quick Sort');
            return i + 1;
        }
        async function sort(low, high) {
            if (low < high && !cancelFlag) {
                const pi = await partition(low, high);
                await sort(low, pi - 1);
                await sort(pi + 1, high);
            }
        }
        await sort(0, array.length - 1);
        if (!cancelFlag) { document.querySelectorAll('.viz-bar').forEach(b => b.classList.add('sorted')); }
    }

    // Searching
    async function linearSearch(target) {
        for (let i = 0; i < array.length && !cancelFlag; i++) {
            resetBarsClass();
            setBarsClass([i], 'searching');
            await delay();
            if (array[i] === target) {
                setBarsClass([i], 'found');
                AQ.showToast(`Found ${target} at index ${i}!`, 'success');
                return;
            }
        }
        if (!cancelFlag) AQ.showToast(`${target} not found in the array`, 'error');
    }

    async function binarySearch(target) {
        const sorted = [...array].sort((a, b) => a - b);
        array = sorted;
        renderBars();
        await delay();
        let left = 0, right = array.length - 1;
        while (left <= right && !cancelFlag) {
            const mid = Math.floor((left + right) / 2);
            resetBarsClass();
            setBarsClass([mid], 'searching');
            for (let i = 0; i < left; i++) setBarsClass([i], 'sorted');
            for (let i = right + 1; i < array.length; i++) setBarsClass([i], 'sorted');
            await delay();
            if (array[mid] === target) {
                setBarsClass([mid], 'found');
                AQ.showToast(`Found ${target} at index ${mid}!`, 'success');
                return;
            } else if (array[mid] < target) { left = mid + 1; }
            else { right = mid - 1; }
        }
        if (!cancelFlag) AQ.showToast(`${target} not found`, 'error');
    }

    async function startSort(algo) {
        if (isRunning) { cancelFlag = true; await new Promise(r => setTimeout(r, 100)); }
        cancelFlag = false; isRunning = true; isPaused = false;
        updateBtnStates();
        resetBarsClass();
        const fns = { bubble: bubbleSort, selection: selectionSort, insertion: insertionSort, merge: mergeSort, quick: quickSort };
        if (fns[algo]) await fns[algo]();
        isRunning = false;
        updateBtnStates();
    }

    function updateBtnStates() {
        const startBtn = document.getElementById('viz-start');
        const pauseBtn = document.getElementById('viz-pause');
        if (startBtn) startBtn.disabled = isRunning;
        if (pauseBtn) { pauseBtn.disabled = !isRunning; pauseBtn.textContent = isPaused ? '▶ Resume' : '⏸ Pause'; }
    }

    function renderSortingComplexity(algo) {
        const info = DSA_DATA.algorithms.sorting[algo];
        if (!info) return '';
        return `<div class="complexity-card">
            <div class="complexity-item"><span class="complexity-label">Best</span><span class="complexity-value">${info.best}</span></div>
            <div class="complexity-item"><span class="complexity-label">Average</span><span class="complexity-value">${info.avg}</span></div>
            <div class="complexity-item"><span class="complexity-label">Worst</span><span class="complexity-value">${info.worst}</span></div>
            <div class="complexity-item"><span class="complexity-label">Space</span><span class="complexity-value">${info.space}</span></div>
            <div class="complexity-item"><span class="complexity-label">Stable</span><span class="complexity-value">${info.stable ? 'Yes' : 'No'}</span></div>
        </div>`;
    }

    function renderSortingTab() {
        return `
        <div class="viz-controls">
            <div class="viz-control-group">
                <span class="viz-control-label">Algorithm</span>
                <select class="viz-select" id="sort-algo">
                    <option value="bubble">Bubble Sort</option>
                    <option value="selection">Selection Sort</option>
                    <option value="insertion">Insertion Sort</option>
                    <option value="merge">Merge Sort</option>
                    <option value="quick">Quick Sort</option>
                </select>
            </div>
            <div class="viz-control-group">
                <span class="viz-control-label">Size</span>
                <input type="range" class="viz-slider" id="arr-size" min="10" max="80" value="30">
                <span class="text-xs font-code" id="arr-size-val">30</span>
            </div>
            <div class="viz-control-group">
                <span class="viz-control-label">Speed</span>
                <input type="range" class="viz-slider" id="viz-speed" min="1" max="100" value="50">
            </div>
            <button class="btn btn-secondary btn-sm" id="viz-new">🔀 New Array</button>
            <button class="btn btn-primary btn-sm" id="viz-start">▶ Start</button>
            <button class="btn btn-ghost btn-sm" id="viz-pause" disabled>⏸ Pause</button>
        </div>
        <div class="viz-canvas-area">
            <div class="viz-bars" id="viz-bars"></div>
        </div>
        <div class="viz-info" id="viz-info-content">
            <div class="viz-info-item"><span class="viz-info-label">Algorithm</span><span class="viz-info-value">—</span></div>
            <div class="viz-info-item"><span class="viz-info-label">Comparisons</span><span class="viz-info-value">0</span></div>
            <div class="viz-info-item"><span class="viz-info-label">Swaps</span><span class="viz-info-value">0</span></div>
            <div class="viz-info-item"><span class="viz-info-label">Array Size</span><span class="viz-info-value">${array.length}</span></div>
        </div>
        <div id="complexity-display">${renderSortingComplexity('bubble')}</div>`;
    }

    function renderSearchingTab() {
        return `
        <div class="viz-controls">
            <div class="viz-control-group">
                <span class="viz-control-label">Algorithm</span>
                <select class="viz-select" id="search-algo">
                    <option value="linear">Linear Search</option>
                    <option value="binary">Binary Search</option>
                </select>
            </div>
            <div class="viz-control-group">
                <span class="viz-control-label">Target</span>
                <input type="number" style="width:80px;padding:4px 8px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-family:var(--font-code)" id="search-target" value="${array.length > 0 ? array[Math.floor(Math.random() * array.length)] : 50}">
            </div>
            <div class="viz-control-group">
                <span class="viz-control-label">Speed</span>
                <input type="range" class="viz-slider" id="viz-speed-search" min="1" max="100" value="50">
            </div>
            <button class="btn btn-secondary btn-sm" id="search-new">🔀 New Array</button>
            <button class="btn btn-primary btn-sm" id="search-start">🔍 Search</button>
        </div>
        <div class="viz-canvas-area">
            <div class="viz-bars" id="viz-bars"></div>
        </div>`;
    }

    function renderStackQueueTab() {
        const stackHTML = stackData.map((v, i) =>
            `<div class="stack-element">${v}</div>`
        ).join('');
        const queueHTML = queueData.map(v =>
            `<div class="stack-element" style="min-width:60px">${v}</div>`
        ).join('');

        return `
        <div class="viz-controls">
            <div class="viz-control-group">
                <span class="viz-control-label">Value</span>
                <input type="number" style="width:80px;padding:4px 8px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-family:var(--font-code)" id="sq-value" value="${Math.floor(Math.random() * 99) + 1}">
            </div>
            <button class="btn btn-primary btn-sm" id="stack-push">Push (Stack)</button>
            <button class="btn btn-secondary btn-sm" id="stack-pop">Pop (Stack)</button>
            <button class="btn btn-accent btn-sm" id="queue-enqueue">Enqueue</button>
            <button class="btn btn-ghost btn-sm" id="queue-dequeue">Dequeue</button>
            <button class="btn btn-danger btn-sm" id="sq-clear">Clear All</button>
        </div>
        <div class="viz-canvas-area">
            <div class="viz-stack-container">
                <div style="text-align:center">
                    <h4 style="margin-bottom:12px;color:var(--cyan)">Stack (LIFO)</h4>
                    <div style="border:2px dashed var(--border);border-radius:12px;padding:16px;min-height:200px;min-width:140px;display:flex;flex-direction:column-reverse;align-items:center;gap:4px" id="stack-visual">
                        ${stackHTML || '<span class="text-muted text-sm">Empty</span>'}
                    </div>
                    <span class="text-xs text-muted mt-sm" style="display:block">Size: ${stackData.length}</span>
                </div>
                <div style="text-align:center">
                    <h4 style="margin-bottom:12px;color:var(--purple)">Queue (FIFO)</h4>
                    <div style="border:2px dashed var(--border);border-radius:12px;padding:16px;min-height:200px;min-width:200px;display:flex;flex-direction:row;align-items:center;gap:4px;flex-wrap:wrap;justify-content:center" id="queue-visual">
                        ${queueHTML || '<span class="text-muted text-sm">Empty</span>'}
                    </div>
                    <span class="text-xs text-muted mt-sm" style="display:block">Size: ${queueData.length}</span>
                </div>
            </div>
        </div>`;
    }

    function render() {
        if (array.length === 0) generateArray(30);

        return `
        <div class="page-header">
            <h1>🎨 Algorithm <span class="text-gradient">Visualizer</span></h1>
            <p>Watch algorithms come alive with real-time animations</p>
        </div>
        <div class="viz-layout">
            <div class="viz-tabs">
                <button class="viz-tab ${activeTab === 'sorting' ? 'active' : ''}" data-viz-tab="sorting">📊 Sorting</button>
                <button class="viz-tab ${activeTab === 'searching' ? 'active' : ''}" data-viz-tab="searching">🔍 Searching</button>
                <button class="viz-tab ${activeTab === 'stackqueue' ? 'active' : ''}" data-viz-tab="stackqueue">📚 Stack & Queue</button>
            </div>
            <div id="viz-tab-content">
                ${activeTab === 'sorting' ? renderSortingTab() : activeTab === 'searching' ? renderSearchingTab() : renderStackQueueTab()}
            </div>
        </div>`;
    }

    function init() {
        // Tab switching
        document.querySelectorAll('[data-viz-tab]').forEach(tab => {
            tab.addEventListener('click', () => {
                if (isRunning) { cancelFlag = true; isRunning = false; }
                activeTab = tab.dataset.vizTab;
                const content = document.getElementById('viz-tab-content');
                if (activeTab === 'sorting') content.innerHTML = renderSortingTab();
                else if (activeTab === 'searching') content.innerHTML = renderSearchingTab();
                else content.innerHTML = renderStackQueueTab();
                document.querySelectorAll('.viz-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                initTabListeners();
                if (activeTab !== 'stackqueue') renderBars();
            });
        });
        initTabListeners();
        if (activeTab !== 'stackqueue') renderBars();
    }

    function initTabListeners() {
        if (activeTab === 'sorting') {
            document.getElementById('viz-start')?.addEventListener('click', () => {
                const algo = document.getElementById('sort-algo')?.value || 'bubble';
                startSort(algo);
            });
            document.getElementById('viz-pause')?.addEventListener('click', () => {
                isPaused = !isPaused;
                updateBtnStates();
            });
            document.getElementById('viz-new')?.addEventListener('click', () => {
                if (isRunning) { cancelFlag = true; isRunning = false; }
                const size = parseInt(document.getElementById('arr-size')?.value) || 30;
                generateArray(size);
                renderBars();
                resetBarsClass();
            });
            document.getElementById('arr-size')?.addEventListener('input', (e) => {
                document.getElementById('arr-size-val').textContent = e.target.value;
                if (!isRunning) { generateArray(parseInt(e.target.value)); renderBars(); }
            });
            document.getElementById('viz-speed')?.addEventListener('input', (e) => { speed = parseInt(e.target.value); });
            document.getElementById('sort-algo')?.addEventListener('change', (e) => {
                document.getElementById('complexity-display').innerHTML = renderSortingComplexity(e.target.value);
            });
        } else if (activeTab === 'searching') {
            document.getElementById('search-start')?.addEventListener('click', async () => {
                if (isRunning) { cancelFlag = true; await new Promise(r => setTimeout(r, 100)); }
                cancelFlag = false; isRunning = true;
                const algo = document.getElementById('search-algo')?.value;
                const target = parseInt(document.getElementById('search-target')?.value) || 50;
                speed = parseInt(document.getElementById('viz-speed-search')?.value) || 50;
                if (algo === 'binary') await binarySearch(target);
                else await linearSearch(target);
                isRunning = false;
            });
            document.getElementById('search-new')?.addEventListener('click', () => {
                generateArray(30);
                renderBars();
            });
            document.getElementById('viz-speed-search')?.addEventListener('input', (e) => { speed = parseInt(e.target.value); });
        } else {
            document.getElementById('stack-push')?.addEventListener('click', () => {
                const val = parseInt(document.getElementById('sq-value')?.value);
                if (!isNaN(val)) { stackData.push(val); refreshStackQueue(); }
            });
            document.getElementById('stack-pop')?.addEventListener('click', () => {
                if (stackData.length > 0) { const v = stackData.pop(); AQ.showToast(`Popped: ${v}`, 'info'); refreshStackQueue(); }
                else AQ.showToast('Stack is empty!', 'warning');
            });
            document.getElementById('queue-enqueue')?.addEventListener('click', () => {
                const val = parseInt(document.getElementById('sq-value')?.value);
                if (!isNaN(val)) { queueData.push(val); refreshStackQueue(); }
            });
            document.getElementById('queue-dequeue')?.addEventListener('click', () => {
                if (queueData.length > 0) { const v = queueData.shift(); AQ.showToast(`Dequeued: ${v}`, 'info'); refreshStackQueue(); }
                else AQ.showToast('Queue is empty!', 'warning');
            });
            document.getElementById('sq-clear')?.addEventListener('click', () => {
                stackData = []; queueData = []; refreshStackQueue();
            });
        }
    }

    function refreshStackQueue() {
        const content = document.getElementById('viz-tab-content');
        if (content) { content.innerHTML = renderStackQueueTab(); initTabListeners(); }
    }

    return { render, init };
})();

AQ.registerPage('visualizer', VisualizerPage);
