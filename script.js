// Función para obtener texto traducido
function t(key) {
    return translations[currentLanguage][key] || key;
}

// Función para cambiar idioma
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('cssLanguage', lang);
    updateUI();
    if (currentChallenge) {
        loadChallenge(currentChallenge.level, currentChallenge);
    }
}

// Función para actualizar toda la UI con el idioma actual
function updateUI() {
    // Actualizar elementos estáticos (con verificación de existencia)
    const appTitle = document.querySelector('.app-title');
    if (appTitle) appTitle.textContent = t('appTitle');
    
    const sidebarHeader = document.querySelector('.sidebar-header');
    if (sidebarHeader) sidebarHeader.textContent = t('challengesExplorer');
    
    const previewHeader = document.querySelector('.preview-header');
    if (previewHeader) {
        previewHeader.innerHTML = `
            <span>${t('preview')}</span>
            <div class="preview-buttons">
                <button class="btn" onclick="validateChallenge()" aria-label="Validar código - Ctrl+S">
                    ${t('validate')} <span class="shortcut-hint">(Ctrl+S)</span>
                </button>
                <button class="btn" onclick="toggleTheory()" aria-label="Ver teoría">
                    📚 ${t('theory')}
                </button>
                <button class="btn" onclick="showHint()" aria-label="Mostrar pista - F1">
                    💡 ${t('hint')} <span class="shortcut-hint">(F1)</span>
                </button>
                <button class="btn" onclick="copySolution()" aria-label="Copiar solución">
                    📋 ${t('copySolution')}
                </button>
            </div>
        `;
    }
    
    const previewLabels = document.querySelectorAll('.preview-label');
    if (previewLabels[0]) previewLabels[0].textContent = t('yourResult');
    if (previewLabels[1]) previewLabels[1].textContent = t('target');
    
    const terminalHeader = document.querySelector('.terminal-header');
    if (terminalHeader) terminalHeader.textContent = t('terminal');
    
    // Actualizar botones
    const validateBtn = document.querySelector('button[onclick="validateChallenge()"]');
    if (validateBtn) validateBtn.innerHTML = `${t('validate')} <span class="shortcut-hint">(Ctrl+S)</span>`;
    
    const hintBtn = document.querySelector('button[onclick="showHint()"]');
    if (hintBtn) hintBtn.innerHTML = `${t('hint')} <span class="shortcut-hint">(F1)</span>`;
    
    const nextBtn = document.querySelector('button[onclick="nextChallenge()"]');
    if (nextBtn) nextBtn.textContent = t('nextChallenge');
    
    // Actualizar modal
    const modalTitle = document.querySelector('.success-modal h2');
    if (modalTitle) modalTitle.textContent = t('excellent');
    
    const modalText = document.querySelector('.success-modal p');
    if (modalText) modalText.textContent = t('completedCorrectly');
    
    // Actualizar status bar
    updateProgress();
    renderChallengesList();
}

// Variables globales
let currentChallenge = null;
let currentLanguage = localStorage.getItem('cssLanguage') || 'es';
let userStyleElement = null;
let userProgress = JSON.parse(localStorage.getItem('cssProgress')) || {};
let completedChallenges = [];
let targetStyleElement = null;
let currentTab = 'css';

// Funciones principales
function switchTab(tab) {
    currentTab = tab;
    const htmlTab = document.getElementById('htmlTab');
    const cssTab = document.getElementById('cssTab');
    const htmlEditor = document.getElementById('htmlEditor');
    const cssEditor = document.getElementById('cssEditor');
    
    if (tab === 'html') {
        htmlTab.classList.add('active');
        cssTab.classList.remove('active');
        htmlEditor.style.display = 'flex';
        cssEditor.style.display = 'none';
    } else {
        cssTab.classList.add('active');
        htmlTab.classList.remove('active');
        cssEditor.style.display = 'flex';
        htmlEditor.style.display = 'none';
    }
}

function validateChallenge() {
    if (!currentChallenge) {
        addTerminalMessage(`❌ ${t('noChallenge')}`, 'error');
        return;
    }
    
    const css = document.getElementById('codeInput').value;
    // Normalizar CSS removiendo espacios en blanco extra y saltos de línea
    const normalizedCSS = css.replace(/\s+/g, ' ').trim();
    
    if (currentChallenge.validation(normalizedCSS)) {
        addTerminalMessage(t('correct'), 'success');
        
        if (!completedChallenges.includes(currentChallenge.id)) {
            completedChallenges.push(currentChallenge.id);
            
            // Marcar como completado en userProgress también
            const challengeName = typeof currentChallenge.name === 'object' ? currentChallenge.name[currentLanguage] : currentChallenge.name;
            const challengeKey = `${currentChallenge.level}_${challengeName}`;
            if (userProgress[challengeKey]) {
                userProgress[challengeKey].completed = true;
            }
            
            // Guardar ambos sistemas de progreso
            localStorage.setItem('cssCompletedChallenges', JSON.stringify(completedChallenges));
            localStorage.setItem('cssProgress', JSON.stringify(userProgress));
            
            updateProgress();
            renderChallengesList();
        }
        
        document.getElementById('successModal').classList.add('show');
        setTimeout(() => {
            document.getElementById('successModal').classList.remove('show');
        }, 3000);
    } else {
        addTerminalMessage(t('incorrect'), 'error');
        addTerminalMessage(t('useHint'), 'hint');
    }
}

function showHint() {
    if (!currentChallenge) {
        addTerminalMessage(t('noChallenge'), 'error');
        return;
    }
    
    const hint = typeof currentChallenge.hint === 'object' ? 
        currentChallenge.hint[currentLanguage] : 
        currentChallenge.hint;
    
    addTerminalMessage(`💡 ${hint}`, 'hint');
}

// Función para mostrar/ocultar teoría
function toggleTheory() {
    const theoryPanel = document.getElementById('theoryPanel');
    const theoryContent = document.getElementById('theoryContent');
    
    if (theoryPanel.style.display === 'none' || !theoryPanel.style.display) {
        if (currentChallenge && currentChallenge.theory) {
            const theoryText = typeof currentChallenge.theory === 'object' ? 
                currentChallenge.theory[currentLanguage] : currentChallenge.theory;
            theoryContent.innerHTML = theoryText;
            theoryPanel.style.display = 'flex';
        } else {
            addTerminalMessage('❌ No hay teoría disponible para este desafío', 'error');
        }
    } else {
        theoryPanel.style.display = 'none';
    }
}

function copySolution() {
    if (!currentChallenge) {
        addTerminalMessage(t('noChallenge'), 'error');
        return;
    }
    
    const solution = currentChallenge.targetCSS;
    
    // Copiar al portapapeles
    navigator.clipboard.writeText(solution).then(() => {
        addTerminalMessage(t('solutionCopied'), 'success');
        
        // Pegar la solución en el editor
        const codeInput = document.getElementById('codeInput');
        codeInput.value = solution;
        updateSyntaxHighlighting(solution);
        updatePreview(solution);
        updateLineNumbers();
        
        // Guardar progreso
        saveProgress();
    }).catch(() => {
        // Fallback si no funciona el clipboard API
        const codeInput = document.getElementById('codeInput');
        codeInput.value = solution;
        updateSyntaxHighlighting(solution);
        updatePreview(solution);
        updateLineNumbers();
        
        addTerminalMessage(t('solutionCopied'), 'success');
        saveProgress();
    });
}

// Función para guardar progreso
function saveProgress() {
    if (!currentChallenge) return;
    
    const challengeName = typeof currentChallenge.name === 'object' ? currentChallenge.name[currentLanguage] : currentChallenge.name;
    const challengeKey = `${currentChallenge.level}_${challengeName}`;
    const codeInput = document.getElementById('codeInput');
    
    userProgress[challengeKey] = {
        code: codeInput.value,
        completed: completedChallenges.includes(currentChallenge.id),
        timestamp: Date.now()
    };
    
    localStorage.setItem('cssProgress', JSON.stringify(userProgress));
}

// Función para cargar progreso
function loadProgress() {
    if (!currentChallenge) return;
    
    const challengeName = typeof currentChallenge.name === 'object' ? currentChallenge.name[currentLanguage] : currentChallenge.name;
    const challengeKey = `${currentChallenge.level}_${challengeName}`;
    const savedProgress = userProgress[challengeKey];
    
    if (savedProgress && savedProgress.code) {
        const codeInput = document.getElementById('codeInput');
        codeInput.value = savedProgress.code;
        updateSyntaxHighlighting(savedProgress.code);
        updatePreview(savedProgress.code);
        updateLineNumbers();
        
        // Mostrar mensaje de progreso cargado
        addTerminalMessage(`📂 ${t('codeLoaded')}`, 'info');
    } else {
        // Si no hay progreso guardado, mostrar código vacío
        const codeInput = document.getElementById('codeInput');
        codeInput.value = '';
        updateSyntaxHighlighting('');
        updatePreview('');
        updateLineNumbers();
    }
}

function nextChallenge() {
    document.getElementById('successModal').classList.remove('show');
    
    const allChallenges = [
        ...challenges.principiante,
        ...challenges.intermedio,
        ...challenges.avanzado
    ];
    
    const currentIndex = allChallenges.findIndex(c => c.id === currentChallenge.id);
    if (currentIndex < allChallenges.length - 1) {
        const next = allChallenges[currentIndex + 1];
        const level = Object.entries(challenges).find(([lvl, items]) => 
            items.some(item => item.id === next.id)
        )[0];
        loadChallenge(level, next);
    } else {
        addTerminalMessage(t('congratulations'), 'success');
    }
}

function renderChallengesList() {
    const container = document.getElementById('challengesList');
    container.innerHTML = '';

    Object.entries(challenges).forEach(([level, items]) => {
        const levelSection = document.createElement('div');
        levelSection.className = 'level-section';

        const levelHeader = document.createElement('div');
        levelHeader.className = 'level-header expanded';
        levelHeader.innerHTML = `
            <span class="arrow"></span>
            <span class="level-icon">${level === 'principiante' ? '🟢' : level === 'intermedio' ? '🟡' : '🔴'}</span>
            <span class="level-name">${t(level)}</span>
        `;
        levelHeader.onclick = () => toggleLevel(levelHeader);

        const challengesDiv = document.createElement('div');
        challengesDiv.className = 'challenges-group show';

        items.forEach(challenge => {
            const item = document.createElement('div');
            item.className = 'challenge-item';
            if (completedChallenges.includes(challenge.id)) {
                item.classList.add('completed');
            }
            const challengeName = typeof challenge.name === 'object' ? challenge.name[currentLanguage] : challenge.name;
            item.innerHTML = `
                <span class="challenge-icon">${completedChallenges.includes(challenge.id) ? '✓' : '○'}</span>
                <span>${challengeName}</span>
            `;
            item.onclick = () => loadChallenge(level, challenge);
            challengesDiv.appendChild(item);
        });

        levelSection.appendChild(levelHeader);
        levelSection.appendChild(challengesDiv);
        container.appendChild(levelSection);
    });
}

function toggleLevel(header) {
    header.classList.toggle('expanded');
    header.nextElementSibling.classList.toggle('show');
}

function loadChallenge(level, challenge) {
    // Guardar el progreso del desafío anterior antes de cambiar
    if (currentChallenge) {
        saveProgress();
    }
    
    currentChallenge = { level, ...challenge };
    
    // Limpiar editor inicialmente
    document.getElementById('codeInput').value = '';
    document.getElementById('codeMirror').innerHTML = '';
    
    const formattedHTML = formatHTML(challenge.html);
    document.getElementById('htmlInput').value = formattedHTML;
    updateHTMLSyntaxHighlighting(formattedHTML);
    updateHTMLLineNumbers();
    
    const challengeName = typeof challenge.name === 'object' ? challenge.name[currentLanguage] : challenge.name;
    const challengeInstructions = typeof challenge.instructions === 'object' ? challenge.instructions[currentLanguage] : challenge.instructions;
    
    document.getElementById('currentLevel').textContent = `${t('level')}: ${t(level)}`;
    document.getElementById('currentChallenge').textContent = `${t('challenge')}: ${challengeName}`;
    
    document.querySelectorAll('.challenge-item').forEach(item => {
        item.classList.remove('active');
        if (item.textContent.includes(challengeName)) {
            item.classList.add('active');
        }
    });
    
    setupPreviews(challenge);
    
    document.getElementById('terminal').innerHTML = '';
    addTerminalMessage(`📋 ${t('challenge')}: ${challengeInstructions}`, 'info');
    addTerminalMessage(t('tip'), 'hint');
    
    switchTab('css');
    updateLineNumbers();
    
    // Cargar progreso guardado
    loadProgress();
}

// Esta función ha sido reemplazada por la clase EditorManager

function setupPreviews(challenge) {
    const userPreview = document.getElementById('userPreview');
    const targetPreview = document.getElementById('targetPreview');
    
    if (userStyleElement) {
        userStyleElement.remove();
        userStyleElement = null;
    }
    if (targetStyleElement) {
        targetStyleElement.remove();
        targetStyleElement = null;
    }
    
    userPreview.innerHTML = challenge.html;
    targetPreview.innerHTML = challenge.html;
    
    // Extraer el selector del CSS del desafío
    const cssText = challenge.targetCSS;
    const selectorMatch = cssText.match(/^([^{]+)\s*{/);
    
    targetStyleElement = document.createElement('style');
    if (selectorMatch && selectorMatch[1].trim()) {
        // Si hay un selector específico en el CSS, usarlo con el prefijo del targetPreview
        const selector = selectorMatch[1].trim();
        const cssContent = cssText.substring(cssText.indexOf('{'));
        targetStyleElement.textContent = `#targetPreview ${selector} ${cssContent}`;
    } else {
        // Si no hay selector, aplicar al elemento dentro del preview
        targetStyleElement.textContent = `#targetPreview > * { ${cssText} }`;
    }
    document.head.appendChild(targetStyleElement);
}

function updatePreview(css) {
    if (!currentChallenge) return;
    
    if (userStyleElement) {
        userStyleElement.remove();
    }
    
    userStyleElement = document.createElement('style');
    // Extraer el selector del CSS
    const selectorMatch = css.match(/^([^{]+)\s*{/);
    
    if (selectorMatch && selectorMatch[1].trim()) {
        // Si hay un selector específico, usarlo con el prefijo del userPreview
        const selector = selectorMatch[1].trim();
        const cssContent = css.substring(css.indexOf('{'));
        userStyleElement.textContent = `#userPreview ${selector} ${cssContent}`;
    } else {
        // Si no hay selector, aplicarlo al elemento dentro del preview
        const cssContent = css.includes('{') ? css.substring(css.indexOf('{') + 1) : css;
        const cleanCss = cssContent.endsWith('}') ? cssContent.substring(0, cssContent.length - 1) : cssContent;
        userStyleElement.textContent = `#userPreview > * { ${cleanCss} }`;
    }
    document.head.appendChild(userStyleElement);
}

// Esta función ha sido reemplazada por la clase EditorManager

function updateProgress() {
    const total = Object.values(challenges).flat().length;
    const completed = completedChallenges.length;
    document.getElementById('progress').textContent = `${t('progress')}: ${completed}/${total}`;
}

function addTerminalMessage(message, type = 'info') {
    const terminal = document.getElementById('terminal');
    const line = document.createElement('div');
    line.className = `terminal-line ${type}`;
    line.textContent = `> ${message}`;
    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;
}

// Inicialización
function init() {
    // Cargar idioma guardado
    const savedLanguage = localStorage.getItem('cssLanguage');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        document.getElementById('languageSelect').value = savedLanguage;
    }
    
    updateUI();
    renderChallengesList();
    updateLineNumbers();
    
    const codeInput = document.getElementById('codeInput');
    const codeMirror = document.getElementById('codeMirror');
    const htmlInputEl = document.getElementById('htmlInput');
    const htmlMirrorEl = document.getElementById('htmlMirror');
    
    codeInput.addEventListener('input', function() {
        const code = this.value;
        updateSyntaxHighlighting(code);
        updatePreview(code);
        updateLineNumbers();
        
        // Guardar progreso automáticamente
        if (currentChallenge) {
            saveProgress();
        }
    });

    codeInput.addEventListener('scroll', (e) => {
        codeMirror.scrollTop = e.target.scrollTop;
        codeMirror.scrollLeft = e.target.scrollLeft;
    });

    htmlInputEl.addEventListener('scroll', (e) => {
        htmlMirrorEl.scrollTop = e.target.scrollTop;
        htmlMirrorEl.scrollLeft = e.target.scrollLeft;
    });

    codeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.target.selectionStart;
            const end = e.target.selectionEnd;
            const value = e.target.value;
            
            if (e.shiftKey) {
                const beforeStart = value.lastIndexOf('\n', start - 1) + 1;
                const line = value.substring(beforeStart, start);
                if (line.startsWith('  ')) {
                    e.target.value = value.substring(0, beforeStart) + line.substring(2) + value.substring(start);
                    e.target.selectionStart = e.target.selectionEnd = start - 2;
                }
            } else {
                e.target.value = value.substring(0, start) + '  ' + value.substring(end);
                e.target.selectionStart = e.target.selectionEnd = start + 2;
            }
            
            updateSyntaxHighlighting(e.target.value);
            updatePreview(e.target.value);
            updateLineNumbers();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            validateChallenge();
        }
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            validateChallenge();
        }
        if (e.metaKey && e.key === '1') {
            e.preventDefault();
            switchTab('html');
        }
        if (e.metaKey && e.key === '2') {
            e.preventDefault();
            switchTab('css');
        }
        if (e.key === 'F1') {
            e.preventDefault();
            showHint();
        }
    });

    // Cargar desafíos completados
    const savedCompleted = localStorage.getItem('cssCompletedChallenges');
    if (savedCompleted) {
        completedChallenges = JSON.parse(savedCompleted);
    }
    
    // Cargar progreso de código
    const savedProgress = localStorage.getItem('cssProgress');
    if (savedProgress) {
        userProgress = JSON.parse(savedProgress);
    }
    
    updateProgress();
    renderChallengesList();

    addTerminalMessage(t('welcome'), 'info');
    addTerminalMessage(t('keyboardShortcuts'), 'hint');
    addTerminalMessage(`  ${t('validateShortcut')}`, 'hint');
    addTerminalMessage(`  ${t('tabShortcut')}`, 'hint');
    addTerminalMessage(`  ${t('indentShortcut')}`, 'hint');
    addTerminalMessage(`  ${t('hintShortcut')}`, 'hint');
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
