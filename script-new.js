// Variables globales
let currentChallenge = null;
let currentLanguage = localStorage.getItem('cssLanguage') || 'es';
let userStyleElement = null;
let userProgress = JSON.parse(localStorage.getItem('cssProgress')) || {};
let completedChallenges = [];
let targetStyleElement = null;
let currentTab = 'css';
let cssEditor = null;
let htmlEditor = null;
let currentPracticeMode = 'css'; // 'css' o 'typing'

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
    
    const css = cssEditor.getContent();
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
        cssEditor.setContent(solution);
        updatePreview(solution);
        
        // Guardar progreso
        saveProgress();
    }).catch(() => {
        // Fallback si no funciona el clipboard API
        cssEditor.setContent(solution);
        updatePreview(solution);
        
        addTerminalMessage(t('solutionCopied'), 'success');
        saveProgress();
    });
}

// Función para guardar progreso
function saveProgress() {
    if (!currentChallenge) return;
    
    const challengeName = typeof currentChallenge.name === 'object' ? currentChallenge.name[currentLanguage] : currentChallenge.name;
    const challengeKey = `${currentChallenge.level}_${challengeName}`;
    
    userProgress[challengeKey] = {
        code: cssEditor.getContent(),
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
        cssEditor.setContent(savedProgress.code);
        updatePreview(savedProgress.code);
        
        // Mostrar mensaje de progreso cargado
        addTerminalMessage(`📂 ${t('codeLoaded')}`, 'info');
    } else {
        // Si no hay progreso guardado, mostrar código vacío
        cssEditor.setContent('');
        updatePreview('');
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
    cssEditor.setContent('');
    
    const formattedHTML = EditorManager.formatHTML(challenge.html);
    htmlEditor.setContent(formattedHTML);
    
    const challengeName = typeof challenge.name === 'object' ? challenge.name[currentLanguage] : challenge.name;
    const challengeInstructions = typeof challenge.instructions === 'object' ? challenge.instructions[currentLanguage] : challenge.instructions;
    
    document.getElementById('currentLevel').textContent = `${t('level')}: ${t(level)}`;
    document.getElementById('currentChallenge').textContent = `${t('challenge')}: ${challengeName}`;
    
    document.querySelectorAll('.challenge-item').forEach(item => {
        item.classList.remove('active');
        // Usar una comparación más precisa para evitar coincidencias parciales
        const itemText = item.querySelector('span:last-child').textContent.trim();
        if (itemText === challengeName) {
            item.classList.add('active');
        }
    });
    
    setupPreviews(challenge);
    
    document.getElementById('terminal').innerHTML = '';
    addTerminalMessage(`📋 ${t('challenge')}: ${challengeInstructions}`, 'info');
    addTerminalMessage(t('tip'), 'hint');
    
    switchTab('css');
    
    // Cargar progreso guardado
    loadProgress();
}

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
    const userSelectorMatch = css.match(/^([^{]+)\s*{/);
    
    if (userSelectorMatch && userSelectorMatch[1].trim()) {
        // Si hay un selector específico, usarlo con el prefijo del userPreview
        const selector = userSelectorMatch[1].trim();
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
    // Inicializar editores
    cssEditor = new EditorManager({
        editorId: 'codeInput',
        mirrorId: 'codeMirror',
        lineNumbersId: 'lineNumbers',
        language: 'css',
        onChange: function(code) {
            updatePreview(code);
            if (currentChallenge) {
                saveProgress();
            }
        }
    });
    
    htmlEditor = new EditorManager({
        editorId: 'htmlInput',
        mirrorId: 'htmlMirror',
        lineNumbersId: 'htmlLineNumbers',
        language: 'html',
        readOnly: true
    });
    
    // Cargar idioma guardado
    const savedLanguage = localStorage.getItem('cssLanguage');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        document.getElementById('languageSelect').value = savedLanguage;
    }
    
    updateUI();
    renderChallengesList();
    
    // Configurar atajos de teclado globales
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

// Función para cambiar entre modos de práctica
function switchPracticeMode(mode) {
    currentPracticeMode = mode;
    
    // Actualizar botones del selector de modo
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    if (mode === 'css') {
        document.getElementById('cssMode').classList.add('active');
        document.getElementById('cssPracticeMode').style.display = 'flex';
        document.getElementById('typingPracticeMode').style.display = 'none';
        document.getElementById('currentMode').textContent = 'CSS3';
        
        // Reinicializar el modo CSS si es necesario
        if (typeof loadChallenges === 'function') {
            loadChallenges();
        }
    } else if (mode === 'typing') {
        document.getElementById('typingMode').classList.add('active');
        document.getElementById('cssPracticeMode').style.display = 'none';
        document.getElementById('typingPracticeMode').style.display = 'block';
        document.getElementById('currentMode').textContent = 'Digitación';
        
        // Inicializar el modo de digitación
        initTypingMode();
    }
}

// Funciones para el modo de práctica de digitación
function initTypingMode() {
    typingCourses.init();
    renderCourses();
    updateJsonTemplate();
}

function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    typingCourses.appState.courses.forEach(course => {
        const progress = typingCourses.calculateCourseProgress(course);
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <h3>${course.name}</h3>
            <p>${course.description}</p>
            <div class="course-stats">
                <span>📚 ${course.topics.length} tópicos</span>
                <span>✏️ ${getTotalExercises(course)} ejercicios</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
        `;
        card.onclick = () => selectCourse(course);
        grid.appendChild(card);
    });
}

function getTotalExercises(course) {
    return typingCourses.getTotalExercises(course);
}

function selectCourse(course) {
    typingCourses.appState.currentCourse = course;
    document.getElementById('topicsContainer').style.display = 'block';
    renderTopics(course);
}

function renderTopics(course) {
    const topicsList = document.getElementById('topicsList');
    if (!topicsList) return;
    
    topicsList.innerHTML = '';
    
    course.topics.forEach(topic => {
        const completed = typingCourses.isTopicCompleted(course.id, topic.id);
        const progress = typingCourses.getTopicProgress(course.id, topic.id);
        const topicDiv = document.createElement('div');
        topicDiv.className = `topic-item ${completed ? 'completed' : ''}`;
        topicDiv.innerHTML = `
            <div class="topic-info">
                <div class="topic-name">${topic.name}</div>
                <div class="topic-exercises">${topic.exercises.length} ejercicios - ${topic.description}</div>
            </div>
            <div class="topic-status">
                ${completed ? '<span style="color: #4CAF50;">✓ Completado</span>' : `<span>${progress}/${topic.exercises.length} completados</span>`}
            </div>
        `;
        topicDiv.onclick = () => startTopic(course, topic);
        topicsList.appendChild(topicDiv);
    });
}

function startTopic(course, topic) {
    typingCourses.appState.currentCourse = course;
    typingCourses.appState.currentTopic = topic;
    typingCourses.appState.currentExerciseIndex = 0;
    
    showPracticeSection();
    updateBreadcrumb();
    renderExerciseSelector();
    loadTypingExercise();
}

function showPracticeSection() {
    document.getElementById('coursesSection').style.display = 'none';
    document.getElementById('courseEditor').style.display = 'none';
    document.getElementById('practiceSection').style.display = 'block';
}

function showCoursesSection() {
    document.getElementById('coursesSection').style.display = 'block';
    document.getElementById('courseEditor').style.display = 'none';
    document.getElementById('practiceSection').style.display = 'none';
    document.getElementById('topicsContainer').style.display = 'none';
}

function showCourseEditor() {
    document.getElementById('coursesSection').style.display = 'none';
    document.getElementById('courseEditor').style.display = 'block';
    document.getElementById('practiceSection').style.display = 'none';
}

function hideCourseEditor() {
    showCoursesSection();
}

function updateBreadcrumb() {
    const breadcrumbCourse = document.getElementById('breadcrumbCourse');
    const breadcrumbTopic = document.getElementById('breadcrumbTopic');
    
    if (breadcrumbCourse && typingCourses.appState.currentCourse) {
        breadcrumbCourse.textContent = typingCourses.appState.currentCourse.name;
    }
    if (breadcrumbTopic && typingCourses.appState.currentTopic) {
        breadcrumbTopic.textContent = typingCourses.appState.currentTopic.name;
    }
}

function renderExerciseSelector() {
    const selector = document.getElementById('exerciseSelector');
    if (!selector || !typingCourses.appState.currentTopic) return;
    
    selector.innerHTML = '';
    
    typingCourses.appState.currentTopic.exercises.forEach((exercise, index) => {
        const btn = document.createElement('button');
        const exerciseId = `${typingCourses.appState.currentCourse.id}-${typingCourses.appState.currentTopic.id}-${index}`;
        const isCompleted = typingCourses.appState.completedExercises.has(exerciseId);
        
        btn.className = `exercise-btn ${index === typingCourses.appState.currentExerciseIndex ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
        btn.textContent = exercise.name;
        btn.onclick = () => selectExercise(index);
        selector.appendChild(btn);
    });
}

function selectExercise(index) {
    typingCourses.appState.currentExerciseIndex = index;
    renderExerciseSelector();
    loadTypingExercise();
}

function loadTypingExercise() {
    if (!typingCourses.appState.currentTopic) return;
    
    const exercise = typingCourses.appState.currentTopic.exercises[typingCourses.appState.currentExerciseIndex];
    
    document.getElementById('exerciseTitle').textContent = exercise.name;
    document.getElementById('exerciseDescription').textContent = exercise.description;
    
    // Aplicar syntax highlighting inicial
    const highlightedCode = typingCourses.applySyntaxHighlighting(exercise.code, exercise.category || 'algorithms');
    document.getElementById('codeOverlay').innerHTML = highlightedCode;
    
    // Ajustar altura del textarea según el contenido
    const codeInput = document.getElementById('codeInputTyping');
    codeInput.value = '';
    
    // Calcular líneas necesarias
    const lines = exercise.code.split('\n').length;
    const minHeight = Math.max(200, lines * 24 + 50);
    codeInput.style.minHeight = minHeight + 'px';
    codeInput.style.height = minHeight + 'px';
    
    document.getElementById('typingHintText').textContent = exercise.hint;
    
    resetTypingStats();
    hideTypingMessages();
}

function resetTypingStats() {
    document.getElementById('accuracy').textContent = '0%';
    document.getElementById('progress').textContent = '0%';
    stopTypingTimer();
    document.getElementById('timer').textContent = '0:00';
}

function hideTypingMessages() {
    document.getElementById('typingSuccessMessage').style.display = 'none';
    document.getElementById('typingHintSection').classList.remove('show');
}

function startTypingTimer() {
    if (!typingCourses.appState.startTime) {
        typingCourses.appState.startTime = Date.now();
        typingCourses.appState.timerInterval = setInterval(updateTypingTimer, 1000);
    }
}

function stopTypingTimer() {
    if (typingCourses.appState.timerInterval) {
        clearInterval(typingCourses.appState.timerInterval);
        typingCourses.appState.timerInterval = null;
        typingCourses.appState.startTime = null;
    }
}

function updateTypingTimer() {
    if (typingCourses.appState.startTime) {
        const elapsed = Math.floor((Date.now() - typingCourses.appState.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        document.getElementById('timer').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
}

function updateTypingStats() {
    if (!typingCourses.appState.currentTopic) return;
    
    const input = document.getElementById('codeInputTyping').value;
    const target = typingCourses.appState.currentTopic.exercises[typingCourses.appState.currentExerciseIndex].code;
    
    const progress = Math.round((input.length / target.length) * 100);
    document.getElementById('progress').textContent = `${Math.min(progress, 100)}%`;
    
    let correct = 0;
    for (let i = 0; i < Math.min(input.length, target.length); i++) {
        if (input[i] === target[i]) correct++;
    }
    
    const accuracy = input.length > 0 
        ? Math.round((correct / input.length) * 100) 
        : 0;
    document.getElementById('accuracy').textContent = `${accuracy}%`;
}

function checkTypingCode() {
    if (!typingCourses.appState.currentTopic) return;
    
    const input = document.getElementById('codeInputTyping').value;
    const exercise = typingCourses.appState.currentTopic.exercises[typingCourses.appState.currentExerciseIndex];
    const target = exercise.code;
    
    if (input === target) {
        // Marcar como completado
        typingCourses.markExerciseCompleted(
            typingCourses.appState.currentCourse.id,
            typingCourses.appState.currentTopic.id,
            typingCourses.appState.currentExerciseIndex
        );
        
        document.getElementById('typingSuccessMessage').style.display = 'block';
        stopTypingTimer();
        
        // Actualizar selector de ejercicios
        renderExerciseSelector();
        
        // Avanzar al siguiente ejercicio después de 2 segundos
        setTimeout(() => {
            if (typingCourses.appState.currentExerciseIndex < typingCourses.appState.currentTopic.exercises.length - 1) {
                selectExercise(typingCourses.appState.currentExerciseIndex + 1);
            } else {
                alert('¡Has completado todos los ejercicios de este tópico! 🎉');
                selectCourse(typingCourses.appState.currentCourse);
                showCoursesSection();
            }
        }, 2000);
    } else {
        // Mostrar diferencia específica
        const inputLines = input.split('\n');
        const targetLines = target.split('\n');
        
        for (let i = 0; i < Math.max(inputLines.length, targetLines.length); i++) {
            if (inputLines[i] !== targetLines[i]) {
                const targetLine = targetLines[i] || '(línea faltante)';
                const inputLine = inputLines[i] || '(línea faltante)';
                
                if (targetLine.trim() === '' && inputLine.trim() === '') {
                    alert(`Línea ${i + 1}: Esta línea necesita ${targetLine.length} espacios de indentación.`);
                } else {
                    alert(`Error en línea ${i + 1}. Revisa cuidadosamente esta línea.`);
                }
                return;
            }
        }
        
        alert('El código no coincide exactamente. Revisa espacios y caracteres especiales.');
    }
}

function showTypingHint() {
    document.getElementById('typingHintSection').classList.add('show');
}

function resetTypingExercise() {
    document.getElementById('codeInputTyping').value = '';
    resetTypingStats();
    hideTypingMessages();
}

// Funciones del editor de cursos
function updateJsonTemplate() {
    const templateElement = document.getElementById('jsonTemplate');
    if (templateElement) {
        templateElement.textContent = JSON.stringify(typingCourses.courseTemplate, null, 2);
    }
}

function copyTemplate() {
    const template = JSON.stringify(typingCourses.courseTemplate, null, 2);
    navigator.clipboard.writeText(template).then(() => {
        alert('Plantilla copiada al portapapeles! 📋');
    });
}

function downloadTemplate() {
    typingCourses.downloadTemplate();
}

function importCourse() {
    document.getElementById('courseFileInput').click();
}

function handleFileImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        if (typingCourses.importCourse(e.target.result)) {
            renderCourses();
            alert('¡Curso importado exitosamente! 🎉');
        } else {
            alert('Error al importar el curso. Verifica el formato del archivo.');
        }
    };
    reader.readAsText(file);
}

function handleCourseCreation(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const course = JSON.parse(e.target.result);
            document.getElementById('courseName').value = course.name || '';
            document.getElementById('courseDescription').value = course.description || '';
            alert('Curso cargado en el editor. Revisa y guarda los cambios.');
        } catch (error) {
            alert('Error al cargar el archivo: ' + error.message);
        }
    };
    reader.readAsText(file);
}

function saveCourse() {
    const name = document.getElementById('courseName').value;
    const description = document.getElementById('courseDescription').value;
    
    if (!name || !description) {
        alert('Por favor completa todos los campos');
        return;
    }
    
    alert('Para guardar un curso completo, usa la función de importar con un archivo JSON completo');
}

// Event listeners para el modo de digitación
document.addEventListener('DOMContentLoaded', function() {
    // Event listener para el input de digitación
    const codeInputTyping = document.getElementById('codeInputTyping');
    if (codeInputTyping) {
        codeInputTyping.addEventListener('input', (e) => {
            startTypingTimer();
            updateTypingStats();
            
            if (!typingCourses.appState.currentTopic) return;
            
            const input = e.target.value;
            const exercise = typingCourses.appState.currentTopic.exercises[typingCourses.appState.currentExerciseIndex];
            const target = exercise.code;
            
            // Comparación directa carácter por carácter
            let errorIndex = -1;
            
            for (let i = 0; i < input.length; i++) {
                if (i >= target.length || input[i] !== target[i]) {
                    errorIndex = i;
                    break;
                }
            }
            
            // Aplicar highlighting con información de estado
            const highlightedCode = typingCourses.applySyntaxHighlighting(
                target, 
                exercise.category || 'algorithms',
                input.length,
                errorIndex
            );
            
            document.getElementById('codeOverlay').innerHTML = highlightedCode;
        });

        // Manejar la tecla Tab
        codeInputTyping.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                
                const textarea = e.target;
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                
                const spaces = '    ';
                textarea.value = textarea.value.substring(0, start) + spaces + textarea.value.substring(end);
                
                textarea.selectionStart = textarea.selectionEnd = start + spaces.length;
                
                textarea.dispatchEvent(new Event('input'));
            }
        });
    }
});
