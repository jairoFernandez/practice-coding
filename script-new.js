// Variables globales
let currentChallenge = null;
let currentCourse = null;
let currentStep = null;
let currentStepIndex = 0;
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
    } else if (currentCourse && currentStep) {
        // Si estamos en un curso, actualizar el step actual
        updateStepUI();
    } else if (currentCourse && !currentStep) {
        // Si estamos en el menú de cursos, actualizar el menú
        showCoursesMenu();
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
    if (!currentChallenge && !currentStep) {
        addTerminalMessage(`❌ ${t('noChallenge')}`, 'error');
        return;
    }
    
    const css = cssEditor.getContent();
    // Normalizar CSS removiendo espacios en blanco extra y saltos de línea
    const normalizedCSS = css.replace(/\s+/g, ' ').trim();
    
    if (currentChallenge) {
        const isValid = currentChallenge.validation(css);
        if (isValid) {
            addTerminalMessage(`✅ ${t('challengeCompleted')}`, 'success');
            if (!completedChallenges.includes(currentChallenge.id)) {
                completedChallenges.push(currentChallenge.id);
                localStorage.setItem('completedChallenges', JSON.stringify(completedChallenges));
                updateProgress();
            }
        } else {
            addTerminalMessage(`❌ ${t('challengeIncomplete')}`, 'error');
        }
    } else if (currentStep) {
        // Guardar código antes de validar
        saveCourseProgress();
        
        const isValid = currentStep.validation(css);
        if (isValid) {
            markStepAsCompleted(currentCourse.id, currentStep.id, currentStepIndex);
        } else {
            addTerminalMessage(`❌ El step aún no está completo. Revisa las instrucciones.`, 'error');
        }
    }
}

function showHint() {
    if (!currentChallenge && !currentStep) {
        addTerminalMessage(t('noChallenge'), 'error');
        return;
    }
    
    const challenge = currentStep || currentChallenge;
    const hint = typeof challenge.hint === 'object' ? 
        challenge.hint[currentLanguage] : 
        challenge.hint;
    
    addTerminalMessage(`💡 ${hint}`, 'hint');
}

// Funciones para manejo de cursos
function loadCourse(courseId) {
    const course = courses[courseId];
    if (!course) {
        addTerminalMessage(`❌ Curso no encontrado: ${courseId}`, 'error');
        return;
    }
    
    currentCourse = course;
    currentStepIndex = 0;
    loadStep(0);
    renderCourseNavigation();
}

function loadStep(stepIndex) {
    if (!currentCourse || stepIndex < 0 || stepIndex >= currentCourse.steps.length) {
        return;
    }
    
    currentStepIndex = stepIndex;
    currentStep = currentCourse.steps[stepIndex];
    currentChallenge = null; // Limpiar challenge individual
    
    // Actualizar UI con el step actual
    updateStepUI();
    
    // Cargar HTML y CSS del step
    const htmlContent = currentStep.html || '<div>No HTML provided</div>';
    const targetCSS = currentStep.targetCSS || '';
    
    // Actualizar preview con HTML del step usando setupPreviews
    setupPreviews({
        html: htmlContent,
        targetCSS: targetCSS
    });
    
    // Actualizar editor HTML con contenido del step
    if (htmlEditor) {
        htmlEditor.setContent(htmlContent);
    }
    
    // Cargar progreso guardado del step después de un pequeño delay
    // para asegurar que el editor esté completamente inicializado
    setTimeout(() => {
        loadCourseProgress();
    }, 100);
}

function nextStep() {
    if (currentCourse && currentStepIndex < currentCourse.steps.length - 1) {
        loadStep(currentStepIndex + 1);
    }
}

function previousStep() {
    if (currentCourse && currentStepIndex > 0) {
        loadStep(currentStepIndex - 1);
    }
}

function markStepAsCompleted(courseId, stepId, stepIndex) {
    let courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    
    if (!courseProgress[courseId]) {
        courseProgress[courseId] = {
            completedSteps: [],
            currentStep: 0,
            lastAccessed: Date.now(),
            stepCodes: {}
        };
    }
    
    // Asegurar que stepCodes existe
    if (!courseProgress[courseId].stepCodes) {
        courseProgress[courseId].stepCodes = {};
    }
    
    if (!courseProgress[courseId].completedSteps.includes(stepId)) {
        courseProgress[courseId].completedSteps.push(stepId);
        addTerminalMessage(`✅ Step ${stepIndex + 1} completado!`, 'success');
        
        // Actualizar progreso visual
        renderCourseNavigation();
        
        // Avanzar automáticamente al siguiente step si existe
        if (currentCourse && stepIndex < currentCourse.steps.length - 1) {
            setTimeout(() => {
                loadStep(stepIndex + 1);
            }, 1500);
        } else {
            addTerminalMessage(`🎉 ¡Curso completado! Has terminado todos los steps.`, 'success');
        }
    }
    
    localStorage.setItem('courseProgress', JSON.stringify(courseProgress));
}

function showStepCompletionModal() {
    const isLastStep = currentStepIndex === currentCourse.steps.length - 1;
    
    if (isLastStep) {
        // Completó todo el curso
        addTerminalMessage(`🎉 ¡Felicitaciones! Has completado el curso "${currentCourse.name[currentLanguage]}"`, 'success');
        setTimeout(() => {
            if (confirm('¿Quieres volver a la lista de cursos?')) {
                showCoursesMenu();
            }
        }, 2000);
    } else {
        // Completó un step, mostrar opción de continuar
        addTerminalMessage(`✅ Step completado! ${currentStepIndex + 1}/${currentCourse.steps.length}`, 'success');
        setTimeout(() => {
            if (confirm('¿Continuar al siguiente step?')) {
                nextStep();
            }
        }, 1500);
    }
}

function updateStepUI() {
    if (!currentStep || !currentCourse) return;
    
    // Actualizar título
    const appTitle = document.querySelector('.app-title');
    if (appTitle) {
        appTitle.textContent = `${currentCourse.name[currentLanguage]} - Step ${currentStepIndex + 1}`;
    }
    
    // Regenerar la navegación del curso para actualizar idioma
    renderCourseNavigation();
    
    // Actualizar instrucciones
    const instructions = typeof currentStep.instructions === 'object' ? 
        currentStep.instructions[currentLanguage] : currentStep.instructions;
    
    addTerminalMessage(`📋 ${instructions}`, 'info');
    
    // Mostrar progreso
    const progress = Math.round(((currentStepIndex + 1) / currentCourse.steps.length) * 100);
    addTerminalMessage(`📊 Progreso: ${currentStepIndex + 1}/${currentCourse.steps.length} (${progress}%)`, 'info');
}

function renderCourseNavigation() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar || !currentCourse) return;
    
    // Crear navegación de curso
    const courseNav = document.createElement('div');
    courseNav.className = 'course-navigation';
    courseNav.innerHTML = `
        <div class="course-header">
            <button onclick="showCoursesMenu()" class="btn-back">← Cursos</button>
            <h3>${currentCourse.name[currentLanguage]}</h3>
            <div class="course-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${((currentStepIndex + 1) / currentCourse.steps.length) * 100}%"></div>
                </div>
                <span>${currentStepIndex + 1}/${currentCourse.steps.length}</span>
            </div>
        </div>
        <div class="step-navigation">
            <button onclick="previousStep()" ${currentStepIndex === 0 ? 'disabled' : ''} class="btn-nav">← Anterior</button>
            <button onclick="nextStep()" ${currentStepIndex === currentCourse.steps.length - 1 ? 'disabled' : ''} class="btn-nav">Siguiente →</button>
        </div>
        <div class="steps-list">
            ${currentCourse.steps.map((step, index) => {
                const courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
                const progress = courseProgress[currentCourse.id] || { completedSteps: [] };
                const isCompleted = progress.completedSteps.includes(step.id);
                
                return `
                <div class="step-item ${index === currentStepIndex ? 'active' : ''} ${isCompleted ? 'completed' : ''}" 
                     onclick="loadStep(${index})">
                    <span class="step-number">${index + 1}</span>
                    <span class="step-name">${step.name[currentLanguage]}</span>
                    ${isCompleted ? '<span class="step-check">✓</span>' : ''}
                </div>
                `;
            }).join('')}
        </div>
    `;
    
    sidebar.innerHTML = '';
    sidebar.appendChild(courseNav);
}

// Función para mostrar/ocultar teoría
function toggleTheory() {
    const theoryPanel = document.getElementById('theoryPanel');
    const theoryContent = document.getElementById('theoryContent');
    
    if (theoryPanel.style.display === 'none' || !theoryPanel.style.display) {
        const challenge = currentStep || currentChallenge;
        if (challenge && challenge.theory) {
            const theoryText = typeof challenge.theory === 'object' ? 
                challenge.theory[currentLanguage] : challenge.theory;
            theoryContent.innerHTML = theoryText;
            theoryPanel.style.display = 'flex';
        } else {
            addTerminalMessage('❌ No hay teoría disponible para este desafío', 'error');
        }
    } else {
        theoryPanel.style.display = 'none';
    }
}

// Función para mostrar menú de cursos
function showCoursesMenu() {
    currentCourse = null;
    currentStep = null;
    currentChallenge = null;
    
    // Actualizar URL con query string
    updateURL('mode=courses');
    
    // Cambiar a modo CSS sin actualizar URL (para evitar conflicto)
    switchPracticeMode('css', false);
    
    // Limpiar vista previa
    clearPreviews();
    
    // Limpiar editores
    if (cssEditor) {
        cssEditor.setContent('');
    }
    if (htmlEditor) {
        htmlEditor.setContent('');
    }
    
    // Actualizar botones de modo
    updateModeButtons('courses');
    
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    
    const coursesMenu = document.createElement('div');
    coursesMenu.className = 'courses-menu';
    coursesMenu.innerHTML = `
        <div class="menu-header">
            <h2>🎓 Cursos Disponibles</h2>
            <button onclick="showChallengesMenu()" class="btn-back">← Challenges</button>
        </div>
        <div class="courses-list">
            ${Object.values(courses).map(course => {
                const courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
                const progress = courseProgress[course.id] || { completedSteps: [], currentStep: 0 };
                const completionPercentage = Math.round((progress.completedSteps.length / course.totalSteps) * 100);
                
                return `
                    <div class="course-card" onclick="loadCourse('${course.id}')">
                        <div class="course-info">
                            <h3>${course.name[currentLanguage]}</h3>
                            <p class="course-description">${course.description[currentLanguage]}</p>
                            <div class="course-meta">
                                <span class="course-level">📊 ${course.level}</span>
                                <span class="course-time">⏱️ ${course.estimatedTime}</span>
                                <span class="course-steps">📝 ${course.totalSteps} steps</span>
                            </div>
                            <div class="course-skills">
                                ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                            </div>
                        </div>
                        <div class="course-progress">
                            <div class="progress-circle">
                                <span>${completionPercentage}%</span>
                            </div>
                            <div class="progress-text">
                                ${progress.completedSteps.length}/${course.steps.length} completado
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    sidebar.innerHTML = '';
    sidebar.appendChild(coursesMenu);
    
    // Actualizar título de la app
    const appTitle = document.querySelector('.app-title');
    if (appTitle) {
        appTitle.textContent = '🎓 Cursos CSS';
    }
    
    addTerminalMessage('🎓 Mostrando cursos progresivos disponibles', 'info');
}

// Función para mostrar menú de challenges (función existente mejorada)
function showChallengesMenu() {
    currentCourse = null;
    currentStep = null;
    currentChallenge = null;
    
    // Actualizar URL con query string
    updateURL('mode=challenges');
    
    // Cambiar a modo CSS sin actualizar URL (para evitar conflicto)
    switchPracticeMode('css', false);
    
    // Limpiar vista previa
    clearPreviews();
    
    // Limpiar editores
    if (cssEditor) {
        cssEditor.setContent('');
    }
    if (htmlEditor) {
        htmlEditor.setContent('');
    }
    
    // Actualizar botones de modo
    updateModeButtons('css');
    
    // Restaurar la funcionalidad original de challenges
    const appTitle = document.querySelector('.app-title');
    if (appTitle) {
        appTitle.textContent = t('appTitle');
    }
    
    // Restaurar sidebar original con challenges
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    
    sidebar.innerHTML = `
        <div class="sidebar-header">${t('challengesExplorer')}</div>
        <div class="challenges-list" id="challengesList"></div>
    `;
    
    // Renderizar lista de challenges original
    renderChallengesList();
    addTerminalMessage('🔄 Mostrando challenges individuales', 'info');
}

// Función para renderizar la lista de challenges (necesaria para la funcionalidad original)
function renderChallengesList() {
    const challengesList = document.getElementById('challengesList');
    if (!challengesList) return;
    
    let html = '';
    
    // Agregar botón para acceder a cursos
    html += `
        <div class="course-access-section">
            <button class="btn-course-access" onclick="showCoursesMenu()">
                🎓 Ver Cursos Progresivos
            </button>
        </div>
    `;
    
    Object.keys(challenges).forEach(level => {
        html += `<div class="level-section">
            <h3 class="level-title">${level.charAt(0).toUpperCase() + level.slice(1)}</h3>
            <div class="challenges-grid">`;
        
        challenges[level].forEach(challenge => {
            const challengeName = typeof challenge.name === 'object' ? 
                challenge.name[currentLanguage] : challenge.name;
            const isCompleted = completedChallenges.includes(challenge.id);
            
            html += `
                <div class="challenge-item ${isCompleted ? 'completed' : ''}" 
                     onclick="loadChallenge('${level}', ${JSON.stringify(challenge).replace(/"/g, '&quot;')})">
                    <div class="challenge-icon">${isCompleted ? '✅' : '📝'}</div>
                    <div class="challenge-name">${challengeName}</div>
                    ${isCompleted ? '<div class="completed-badge">Completado</div>' : ''}
                </div>
            `;
        });
        
        html += `</div></div>`;
    });
    
    challengesList.innerHTML = html;
}

// Función para cargar un challenge individual
function loadChallenge(level, challenge) {
    // Guardar el progreso del desafío anterior antes de cambiar
    if (currentChallenge) {
        saveProgress();
    }
    
    currentChallenge = { level, ...challenge };
    currentCourse = null; // Limpiar curso
    currentStep = null;
    
    // Actualizar título
    const appTitle = document.querySelector('.app-title');
    if (appTitle) {
        const challengeName = typeof challenge.name === 'object' ? 
            challenge.name[currentLanguage] : challenge.name;
        appTitle.textContent = `${t('appTitle')} - ${challengeName}`;
    }
    
    // Cargar HTML del challenge usando setupPreviews
    setupPreviews(challenge);
    
    // Mostrar instrucciones
    const instructions = typeof challenge.instructions === 'object' ? 
        challenge.instructions[currentLanguage] : challenge.instructions;
    addTerminalMessage(`📋 ${instructions}`, 'info');
    
    // Cargar progreso guardado SOLO para challenges
    loadProgress();
}

// Función para actualizar el modo de botones en la barra superior
function updateModeButtons(activeMode) {
    const cssMode = document.getElementById('cssMode');
    const coursesMode = document.getElementById('coursesMode');
    const typingMode = document.getElementById('typingMode');
    
    // Remover clase active de todos
    [cssMode, coursesMode, typingMode].forEach(btn => {
        if (btn) btn.classList.remove('active');
    });
    
    // Agregar clase active al modo seleccionado
    if (activeMode === 'css' && cssMode) cssMode.classList.add('active');
    if (activeMode === 'courses' && coursesMode) coursesMode.classList.add('active');
    if (activeMode === 'typing' && typingMode) typingMode.classList.add('active');
}

function copySolution() {
    if (!currentChallenge && !currentStep) {
        addTerminalMessage(t('noChallenge'), 'error');
        return;
    }
    
    const challenge = currentStep || currentChallenge;
    const solution = challenge.targetCSS;
    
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

// Función para guardar progreso de CHALLENGES únicamente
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
    
    // Crear HTML con clases únicas para cada preview
    const originalHtml = challenge.html;
    
    // Para userPreview: agregar prefijo 'user-' a todas las clases
    const userHtml = originalHtml.replace(/class="([^"]*)"/g, (match, classes) => {
        const prefixedClasses = classes.split(' ').map(cls => `user-${cls}`).join(' ');
        return `class="${prefixedClasses}"`;
    });
    
    // Para targetPreview: agregar prefijo 'target-' a todas las clases
    const targetHtml = originalHtml.replace(/class="([^"]*)"/g, (match, classes) => {
        const prefixedClasses = classes.split(' ').map(cls => `target-${cls}`).join(' ');
        return `class="${prefixedClasses}"`;
    });
    
    userPreview.innerHTML = userHtml;
    targetPreview.innerHTML = targetHtml;
    
    // Crear estilos para el objetivo con clases prefijadas
    const cssText = challenge.targetCSS;
    targetStyleElement = document.createElement('style');
    targetStyleElement.id = 'target-styles-element';
    
    // Reemplazar selectores de clase en el CSS objetivo
    const targetCSS = cssText.replace(/\.([a-zA-Z][\w-]*)/g, '.target-$1');
    targetStyleElement.textContent = targetCSS;
    document.head.appendChild(targetStyleElement);
}

function updatePreview(css) {
    if (!currentChallenge && !currentStep) return;
    
    if (userStyleElement) {
        userStyleElement.remove();
    }
    
    userStyleElement = document.createElement('style');
    userStyleElement.id = 'user-styles-element';
    
    // Extraer el selector del CSS
    const userSelectorMatch = css.match(/^([^{]+)\s*{/);
    
    // Reemplazar selectores de clase con prefijo 'user-'
    const userCSS = css.replace(/\.([a-zA-Z][\w-]*)/g, '.user-$1');
    userStyleElement.textContent = userCSS;
    document.head.appendChild(userStyleElement);
}

// Funciones para manejo de URL y query strings
function updateURL(queryString) {
    const url = new URL(window.location);
    const params = new URLSearchParams(queryString);
    
    // Limpiar parámetros existentes y agregar nuevos
    url.search = '';
    params.forEach((value, key) => {
        url.searchParams.set(key, value);
    });
    
    // Actualizar URL sin recargar la página
    window.history.pushState({}, '', url);
}

function getURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    return {
        mode: urlParams.get('mode') || 'challenges'
    };
}

function initializeFromURL() {
    const params = getURLParams();
    
    switch (params.mode) {
        case 'courses':
            showCoursesMenu();
            break;
        case 'typing':
            switchPracticeMode('typing');
            break;
        case 'challenges':
        default:
            showChallengesMenu();
            break;
    }
}

// Funciones para persistencia de CURSOS únicamente
function saveCourseProgress() {
    if (!currentCourse || !currentStep) {
        console.log('Cannot save: no course or step');
        return;
    }
    
    if (!cssEditor) {
        console.log('Cannot save: no cssEditor');
        return;
    }
    
    // Guardar progreso del curso incluyendo código de cada step
    let courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    if (!courseProgress[currentCourse.id]) {
        courseProgress[currentCourse.id] = {
            completedSteps: [],
            currentStep: 0,
            lastAccessed: Date.now(),
            stepCodes: {}
        };
    }
    
    // Guardar código del step actual
    const currentCode = cssEditor.getContent();
    courseProgress[currentCourse.id].stepCodes[currentStepIndex] = {
        code: currentCode,
        timestamp: Date.now(),
        stepId: currentStep.id
    };
    
    courseProgress[currentCourse.id].currentStep = currentStepIndex;
    courseProgress[currentCourse.id].lastAccessed = Date.now();
    
    console.log(`SAVING: course=${currentCourse.id}, step=${currentStepIndex}, code="${currentCode}"`);
    localStorage.setItem('courseProgress', JSON.stringify(courseProgress));
    
    // Verificar que se guardó correctamente
    const saved = JSON.parse(localStorage.getItem('courseProgress'));
    console.log('SAVED DATA:', saved[currentCourse.id]);
}

function loadCourseProgress() {
    if (!currentCourse || !currentStep) {
        console.log('No course or step available for loading progress');
        return;
    }
    
    // Cargar desde courseProgress en lugar de claves separadas
    const courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    const courseData = courseProgress[currentCourse.id];
    
    console.log(`Loading progress for course: ${currentCourse.id}, step: ${currentStepIndex}`, courseData);
    
    if (courseData && courseData.stepCodes && courseData.stepCodes[currentStepIndex]) {
        const stepData = courseData.stepCodes[currentStepIndex];
        if (cssEditor && stepData.code) {
            console.log('Setting editor content:', stepData.code);
            cssEditor.setContent(stepData.code);
            updatePreview(stepData.code);
            addTerminalMessage(`📂 Código cargado: Step ${currentStepIndex + 1}`, 'info');
        }
    } else {
        // Si no hay progreso guardado, limpiar editor
        console.log('No saved progress found, clearing editor');
        if (cssEditor) {
            cssEditor.setContent('');
        }
        addTerminalMessage(`📝 Step ${currentStepIndex + 1}: Nuevo código`, 'info');
    }
}

function markStepAsCompleted(courseId, stepId, stepIndex) {
    let courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    
    if (!courseProgress[courseId]) {
        courseProgress[courseId] = {
            completedSteps: [],
            currentStep: 0,
            lastAccessed: Date.now()
        };
    }
    
    // Agregar step a completados si no está ya
    if (!courseProgress[courseId].completedSteps.includes(stepId)) {
        courseProgress[courseId].completedSteps.push(stepId);
    }
    
    courseProgress[courseId].lastAccessed = Date.now();
    localStorage.setItem('courseProgress', JSON.stringify(courseProgress));
    
    // Actualizar UI visual
    renderCourseNavigation();
    addTerminalMessage(`✅ Step ${stepIndex + 1} completado!`, 'success');
}

function clearPreviews() {
    // Limpiar contenido de los previews
    const userPreview = document.getElementById('userPreview');
    const targetPreview = document.getElementById('targetPreview');
    
    if (userPreview) {
        userPreview.innerHTML = '';
    }
    if (targetPreview) {
        targetPreview.innerHTML = '';
    }
    
    // Remover elementos de estilo
    if (userStyleElement) {
        userStyleElement.remove();
        userStyleElement = null;
    }
    if (targetStyleElement) {
        targetStyleElement.remove();
        targetStyleElement = null;
    }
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
            console.log('Editor onChange triggered, code:', code);
            console.log('currentChallenge:', currentChallenge);
            console.log('currentStep:', currentStep);
            console.log('currentCourse:', currentCourse);
            
            updatePreview(code);
            if (currentChallenge) {
                console.log('Saving challenge progress');
                saveProgress();
            } else if (currentStep && currentCourse) {
                console.log('Saving course progress');
                saveCourseProgress();
            } else {
                console.log('No saving - conditions not met');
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
    
    // Cargar progreso guardado
    const savedProgress = localStorage.getItem('cssProgress');
    if (savedProgress) {
        userProgress = JSON.parse(savedProgress);
    }
    
    // Cargar challenges completados
    const savedCompleted = localStorage.getItem('completedChallenges');
    if (savedCompleted) {
        completedChallenges = JSON.parse(savedCompleted);
    }
    
    // Actualizar UI inicial
    updateUI();
    
    // Inicializar desde URL o mostrar challenges por defecto
    initializeFromURL();
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Función para cambiar entre modos de práctica
function switchPracticeMode(mode, updateUrl = true) {
    currentPracticeMode = mode;
    
    // Actualizar URL con query string solo si se especifica
    if (updateUrl) {
        updateURL(`mode=${mode}`);
    }
    
    // Actualizar botones del selector de modo
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    if (mode === 'css') {
        document.getElementById('cssMode').classList.add('active');
        
        // Mostrar interfaz CSS y ocultar typing
        const cssPracticeMode = document.getElementById('cssPracticeMode');
        const typingPracticeMode = document.getElementById('typingPracticeMode');
        
        if (cssPracticeMode) cssPracticeMode.style.display = 'flex';
        if (typingPracticeMode) typingPracticeMode.style.display = 'none';
        
        document.getElementById('currentMode').textContent = 'CSS3';
        
        // No llamar showChallengesMenu aquí para evitar recursión
    } else if (mode === 'typing') {
        document.getElementById('typingMode').classList.add('active');
        
        // Mostrar interfaz typing y ocultar CSS
        const cssPracticeMode = document.getElementById('cssPracticeMode');
        const typingPracticeMode = document.getElementById('typingPracticeMode');
        
        if (cssPracticeMode) cssPracticeMode.style.display = 'none';
        if (typingPracticeMode) typingPracticeMode.style.display = 'block';
        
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
