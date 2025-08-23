// Sistema de cursos para práctica de digitación de código
const typingCourses = {
    // Cursos predefinidos
    defaultCourses: [
        {
            id: 'js-fundamentals',
            name: 'Fundamentos de JavaScript',
            description: 'Aprende los conceptos básicos de JavaScript',
            topics: [
                {
                    id: 'arrays-sorting',
                    name: 'Arrays y Ordenamiento',
                    description: 'Algoritmos de ordenamiento de arrays',
                    exercises: [
                        {
                            name: 'Bubble Sort',
                            description: 'Implementa el algoritmo de ordenamiento burbuja',
                            code: `function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}`,
                            hint: 'Bubble sort compara elementos adyacentes y los intercambia si están desordenados',
                            category: 'algorithms'
                        },
                        {
                            name: 'Selection Sort',
                            description: 'Implementa el algoritmo de ordenamiento por selección',
                            code: `function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
    return arr;
}`,
                            hint: 'Selection sort encuentra el mínimo elemento y lo coloca al principio',
                            category: 'algorithms'
                        }
                    ]
                },
                {
                    id: 'searching',
                    name: 'Algoritmos de Búsqueda',
                    description: 'Técnicas de búsqueda en estructuras de datos',
                    exercises: [
                        {
                            name: 'Binary Search',
                            description: 'Búsqueda binaria en array ordenado',
                            code: `function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
                            hint: 'La búsqueda binaria divide el espacio de búsqueda por la mitad',
                            category: 'algorithms'
                        }
                    ]
                }
            ]
        },
        {
            id: 'devops-basics',
            name: 'DevOps Essentials',
            description: 'Kubernetes, Docker y herramientas de CI/CD',
            topics: [
                {
                    id: 'kubernetes-basics',
                    name: 'Kubernetes Básico',
                    description: 'Comandos esenciales de kubectl',
                    exercises: [
                        {
                            name: 'Gestión de Pods',
                            description: 'Comandos básicos para trabajar con pods',
                            code: `# Listar todos los pods
kubectl get pods --all-namespaces

# Describir un pod específico
kubectl describe pod <pod-name> -n <namespace>

# Ejecutar comando en un pod
kubectl exec -it <pod-name> -n <namespace> -- /bin/bash

# Ver logs de un pod
kubectl logs -f <pod-name> -n <namespace>`,
                            hint: 'Recuerda especificar el namespace con -n',
                            category: 'kubernetes'
                        }
                    ]
                },
                {
                    id: 'docker-basics',
                    name: 'Docker Fundamentals',
                    description: 'Comandos y conceptos básicos de Docker',
                    exercises: [
                        {
                            name: 'Dockerfile Básico',
                            description: 'Estructura de un Dockerfile para Node.js',
                            code: `FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

EXPOSE 3000

USER node

CMD ["node", "server.js"]`,
                            hint: 'El orden de las instrucciones importa para el cache',
                            category: 'docker'
                        }
                    ]
                }
            ]
        }
    ],

    // Template para nuevos cursos
    courseTemplate: {
        id: "mi-curso-id",
        name: "Nombre del Curso",
        description: "Descripción del curso",
        topics: [
            {
                id: "topic-1",
                name: "Primer Tópico",
                description: "Descripción del tópico",
                exercises: [
                    {
                        name: "Ejercicio 1",
                        description: "Descripción del ejercicio",
                        code: "// Tu código aquí\nfunction ejemplo() {\n    return 'Hola Mundo';\n}",
                        hint: "Pista para ayudar al estudiante",
                        category: "algorithms"
                    }
                ]
            }
        ]
    },

    // Estado global de la aplicación de digitación
    appState: {
        mode: 'courses',
        courses: [],
        currentCourse: null,
        currentTopic: null,
        currentExerciseIndex: 0,
        completedExercises: new Set(),
        startTime: null,
        timerInterval: null
    },

    // Funciones principales
    init() {
        this.loadCourses();
        this.loadCompletedExercises();
    },

    loadCourses() {
        const savedCourses = localStorage.getItem('customCourses');
        if (savedCourses) {
            this.appState.courses = [...this.defaultCourses, ...JSON.parse(savedCourses)];
        } else {
            this.appState.courses = this.defaultCourses;
        }
    },

    loadCompletedExercises() {
        const savedCompleted = localStorage.getItem('completedExercises');
        if (savedCompleted) {
            this.appState.completedExercises = new Set(JSON.parse(savedCompleted));
        }
    },

    saveCourses() {
        const customCourses = this.appState.courses.filter(c => 
            !this.defaultCourses.find(dc => dc.id === c.id)
        );
        localStorage.setItem('customCourses', JSON.stringify(customCourses));
    },

    saveCompletedExercises() {
        localStorage.setItem('completedExercises', JSON.stringify([...this.appState.completedExercises]));
    },

    // Funciones de syntax highlighting
    applySyntaxHighlighting(code, category, inputLength = 0, errorIndex = -1) {
        const tokens = this.tokenizeCode(code, category);
        let html = '';
        let charIndex = 0;
        
        tokens.forEach(token => {
            const chars = token.value.split('');
            chars.forEach(char => {
                let className = token.type;
                
                if (errorIndex >= 0 && charIndex === errorIndex) {
                    className += ' typed-error';
                } else if (errorIndex >= 0 && charIndex > errorIndex) {
                    className += ' not-typed';
                } else if (charIndex < inputLength) {
                    className += ' typed-correct';
                } else {
                    className += ' not-typed';
                }
                
                html += `<span class="${className}">${this.escapeHtml(char)}</span>`;
                charIndex++;
            });
        });
        
        return html;
    },

    tokenizeCode(code, category) {
        const tokens = [];
        let remaining = code;
        const patterns = this.getPatterns(category);
        
        while (remaining.length > 0) {
            let matched = false;
            
            for (const pattern of patterns) {
                const regex = new RegExp('^' + pattern.regex);
                const match = remaining.match(regex);
                
                if (match) {
                    tokens.push({
                        type: pattern.type,
                        value: match[0]
                    });
                    remaining = remaining.substring(match[0].length);
                    matched = true;
                    break;
                }
            }
            
            if (!matched) {
                tokens.push({
                    type: 'default',
                    value: remaining[0]
                });
                remaining = remaining.substring(1);
            }
        }
        
        return tokens;
    },

    getPatterns(category) {
        const basePatterns = [
            { regex: '\\s+', type: 'default' },
            { regex: '\\d+\\.?\\d*', type: 'number' },
        ];
        
        if (category === 'algorithms' || category === 'javascript') {
            return [
                { regex: '\\b(function|const|let|var|if|else|for|while|return|break|continue|new|this)\\b', type: 'keyword' },
                { regex: '\\/\\/.*', type: 'comment' },
                { regex: '["\'][^"\']*["\']', type: 'string' },
                { regex: '\\b[a-zA-Z_]\\w*(?=\\s*\\()', type: 'function' },
                { regex: '[{}\\[\\]()]', type: 'bracket' },
                ...basePatterns,
                { regex: '[=+\\-*/<>!&|]+', type: 'operator' },
                { regex: '.', type: 'default' }
            ];
        } else if (category === 'kubernetes' || category === 'docker' || category === 'git') {
            return [
                { regex: '\\b(kubectl|docker|git|npm|node)\\b', type: 'command' },
                { regex: '--?[\\w-]+', type: 'flag' },
                { regex: '#.*', type: 'comment' },
                { regex: '["\'][^"\']*["\']', type: 'string' },
                ...basePatterns,
                { regex: '.', type: 'default' }
            ];
        }
        
        return [...basePatterns, { regex: '.', type: 'default' }];
    },

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    },

    // Funciones de progreso
    calculateCourseProgress(course) {
        let totalExercises = this.getTotalExercises(course);
        let completedCount = 0;
        
        course.topics.forEach(topic => {
            topic.exercises.forEach((exercise, index) => {
                const exerciseId = `${course.id}-${topic.id}-${index}`;
                if (this.appState.completedExercises.has(exerciseId)) {
                    completedCount++;
                }
            });
        });
        
        return totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;
    },

    getTotalExercises(course) {
        return course.topics.reduce((total, topic) => total + topic.exercises.length, 0);
    },

    getTopicProgress(courseId, topicId) {
        const topic = this.appState.courses
            .find(c => c.id === courseId)
            ?.topics.find(t => t.id === topicId);
        
        if (!topic) return 0;
        
        let completed = 0;
        topic.exercises.forEach((exercise, index) => {
            const exerciseId = `${courseId}-${topicId}-${index}`;
            if (this.appState.completedExercises.has(exerciseId)) {
                completed++;
            }
        });
        
        return completed;
    },

    isTopicCompleted(courseId, topicId) {
        const topic = this.appState.courses
            .find(c => c.id === courseId)
            ?.topics.find(t => t.id === topicId);
        
        if (!topic) return false;
        
        return topic.exercises.every((exercise, index) => {
            const exerciseId = `${courseId}-${topicId}-${index}`;
            return this.appState.completedExercises.has(exerciseId);
        });
    },

    // Funciones de ejercicios
    markExerciseCompleted(courseId, topicId, exerciseIndex) {
        const exerciseId = `${courseId}-${topicId}-${exerciseIndex}`;
        this.appState.completedExercises.add(exerciseId);
        this.saveCompletedExercises();
    },

    // Funciones de importación/exportación
    importCourse(courseData) {
        try {
            const course = JSON.parse(courseData);
            
            if (!course.id || !course.name || !course.topics) {
                throw new Error('Formato de curso inválido');
            }
            
            // Verificar si el curso ya existe
            const existingIndex = this.appState.courses.findIndex(c => c.id === course.id);
            if (existingIndex >= 0) {
                this.appState.courses[existingIndex] = course;
            } else {
                this.appState.courses.push(course);
            }
            
            this.saveCourses();
            return true;
        } catch (error) {
            console.error('Error al importar curso:', error);
            return false;
        }
    },

    exportCourse(courseId) {
        const course = this.appState.courses.find(c => c.id === courseId);
        if (course) {
            return JSON.stringify(course, null, 2);
        }
        return null;
    },

    downloadTemplate() {
        const template = JSON.stringify(this.courseTemplate, null, 2);
        const blob = new Blob([template], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'course-template.json';
        a.click();
        URL.revokeObjectURL(url);
    }
};
