/**
 * EditorManager - Clase para gestionar un editor de código con resaltado de sintaxis
 * Esta clase encapsula la funcionalidad de un editor de código simple con resaltado
 * de sintaxis, numeración de líneas y eventos de teclado.
 */
class EditorManager {
    /**
     * Constructor del EditorManager
     * @param {Object} options - Opciones de configuración
     * @param {string} options.editorId - ID del elemento textarea para entrada de código
     * @param {string} options.mirrorId - ID del elemento div para mostrar el código con resaltado
     * @param {string} options.lineNumbersId - ID del elemento para mostrar números de línea
     * @param {string} options.language - Lenguaje de programación ('css', 'html', etc.)
     * @param {boolean} options.readOnly - Si el editor es de solo lectura
     * @param {Function} options.onChange - Callback cuando cambia el contenido
     */
    constructor(options) {
        this.options = {
            editorId: null,
            mirrorId: null,
            lineNumbersId: null,
            language: 'css',
            readOnly: false,
            onChange: null,
            ...options
        };

        // Elementos DOM
        this.codeInput = document.getElementById(this.options.editorId);
        this.codeMirror = document.getElementById(this.options.mirrorId);
        this.lineNumbers = document.getElementById(this.options.lineNumbersId);

        if (!this.codeInput || !this.codeMirror || !this.lineNumbers) {
            console.error('EditorManager: No se encontraron todos los elementos necesarios');
            return;
        }

        // Configurar editor
        if (this.options.readOnly) {
            this.codeInput.setAttribute('readonly', 'readonly');
        }

        // Inicializar eventos
        this._setupEvents();
    }

    /**
     * Configura los eventos del editor
     * @private
     */
    _setupEvents() {
        // Evento de entrada para actualizar el resaltado y los números de línea
        this.codeInput.addEventListener('input', () => {
            const code = this.codeInput.value;
            this.updateSyntaxHighlighting(code);
            this.updateLineNumbers();
            
            // Llamar al callback onChange si existe
            if (typeof this.options.onChange === 'function') {
                this.options.onChange(code);
            }
        });

        // Sincronizar scroll entre el textarea y el div de resaltado
        this.codeInput.addEventListener('scroll', (e) => {
            this.codeMirror.scrollTop = e.target.scrollTop;
            this.codeMirror.scrollLeft = e.target.scrollLeft;
        });

        // Manejar la tecla Tab para indentación
        this.codeInput.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = e.target.selectionStart;
                const end = e.target.selectionEnd;
                const value = e.target.value;
                
                if (e.shiftKey) {
                    // Quitar indentación (Shift+Tab)
                    const beforeStart = value.lastIndexOf('\n', start - 1) + 1;
                    const line = value.substring(beforeStart, start);
                    if (line.startsWith('  ')) {
                        e.target.value = value.substring(0, beforeStart) + line.substring(2) + value.substring(start);
                        e.target.selectionStart = e.target.selectionEnd = start - 2;
                    }
                } else {
                    // Añadir indentación (Tab)
                    e.target.value = value.substring(0, start) + '  ' + value.substring(end);
                    e.target.selectionStart = e.target.selectionEnd = start + 2;
                }
                
                this.updateSyntaxHighlighting(e.target.value);
                this.updateLineNumbers();
                
                // Llamar al callback onChange si existe
                if (typeof this.options.onChange === 'function') {
                    this.options.onChange(e.target.value);
                }
            }
        });
    }

    /**
     * Actualiza el resaltado de sintaxis
     * @param {string} code - Código a resaltar
     */
    updateSyntaxHighlighting(code) {
        if (this.options.language === 'css') {
            this._updateCssSyntaxHighlighting(code);
        } else if (this.options.language === 'html') {
            this._updateHtmlSyntaxHighlighting(code);
        } else {
            // Para otros lenguajes o texto plano
            this.codeMirror.textContent = code;
        }
    }

    /**
     * Actualiza el resaltado de sintaxis para CSS
     * @param {string} code - Código CSS a resaltar
     * @private
     */
    _updateCssSyntaxHighlighting(code) {
        // Solo aplicar highlighting a líneas CSS completas (que terminan en ; o })
        let highlighted = code
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        
        // Dividir en líneas para procesar individualmente
        const lines = highlighted.split('\n');
        const processedLines = lines.map(line => {
            // Solo procesar líneas que están "completas"
            if (line.trim().endsWith(';') || line.trim().endsWith('}') || line.includes('/*')) {
                return line
                    // Comentarios
                    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="token-comment">$1</span>')
                    // @rules
                    .replace(/(@[\w-]+)/g, '<span class="token-important">$1</span>')
                    // Propiedades (solo en líneas completas)
                    .replace(/^(\s*)([a-z-]+)(\s*:\s*)([^;]+)(;)$/g, '$1<span class="token-property">$2</span>$3<span class="token-value">$4</span>$5')
                    // Números con unidades
                    .replace(/(\d+(?:\.\d+)?)(px|em|rem|%|vh|vw|fr|deg|s|ms|ex|ch|vmin|vmax)/g, '<span class="token-number">$1$2</span>')
                    // Colores hexadecimales
                    .replace(/(#[0-9a-fA-F]{3,8})/g, '<span class="token-value">$1</span>')
                    // !important
                    .replace(/!important/g, '<span class="token-important">!important</span>');
            }
            
            // Para selectores, solo si la línea contiene { y hay más contenido después
            if (line.includes('{') && !line.includes(':')) {
                return line.replace(/^(\s*)([^{]+)(\s*{.*)$/g, '$1<span class="token-selector">$2</span>$3');
            }
            
            return line; // Devolver sin cambios si no está completa
        });

        this.codeMirror.innerHTML = processedLines.join('\n');
    }

    /**
     * Actualiza el resaltado de sintaxis para HTML
     * @param {string} code - Código HTML a resaltar
     * @private
     */
    _updateHtmlSyntaxHighlighting(code) {
        const highlighted = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/&lt;(\w+)([^&]*)&gt;/g, (match, tag, attrs) => {
                let result = '<span class="token-bracket">&lt;</span>';
                result += '<span class="token-tag">' + tag + '</span>';
                
                if (attrs) {
                    attrs = attrs.replace(/(\s+)([\w-]+)=("([^"]*)"|'([^']*)')/g, 
                        '$1<span class="token-attr">$2</span>=<span class="token-attr-value">$3</span>');
                    result += attrs;
                }
                
                result += '<span class="token-bracket">&gt;</span>';
                return result;
            })
            .replace(/&lt;\/(\w+)&gt;/g, '<span class="token-bracket">&lt;/</span><span class="token-tag">$1</span><span class="token-bracket">&gt;</span>');

        this.codeMirror.innerHTML = highlighted;
    }

    /**
     * Actualiza los números de línea
     */
    updateLineNumbers() {
        const lines = this.codeInput.value.split('\n').length;
        const minLines = this.options.language === 'html' ? 10 : 20;
        
        this.lineNumbers.innerHTML = '';
        for (let i = 1; i <= Math.max(lines, minLines); i++) {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'line-number';
            lineDiv.textContent = i;
            this.lineNumbers.appendChild(lineDiv);
        }
    }

    /**
     * Establece el contenido del editor
     * @param {string} code - Código a establecer
     */
    setContent(code) {
        this.codeInput.value = code;
        this.updateSyntaxHighlighting(code);
        this.updateLineNumbers();
    }

    /**
     * Obtiene el contenido actual del editor
     * @returns {string} - Contenido del editor
     */
    getContent() {
        return this.codeInput.value;
    }

    /**
     * Formatea el código HTML
     * @param {string} html - Código HTML a formatear
     * @returns {string} - Código HTML formateado
     */
    static formatHTML(html) {
        let result = '';
        let indent = 0;
        
        const tokens = html.match(/(<\/?[^>]+>|[^<]+)/g) || [];
        
        for (let i = 0; i < tokens.length; i++) {
            const token = tokens[i].trim();
            if (!token) continue;
            
            if (token.startsWith('</')) {
                indent = Math.max(0, indent - 1);
                result += '  '.repeat(indent) + token + '\n';
            } else if (token.startsWith('<')) {
                const isSelfClosing = token.endsWith('/>') || 
                                     token.includes('<br') || 
                                     token.includes('<hr') || 
                                     token.includes('<img') || 
                                     token.includes('<input');
                
                result += '  '.repeat(indent) + token;
                
                const nextToken = tokens[i + 1]?.trim();
                if (nextToken && !nextToken.startsWith('<')) {
                    result += '\n' + '  '.repeat(indent + 1) + nextToken;
                    i++;
                    
                    const closeToken = tokens[i + 1]?.trim();
                    if (closeToken && closeToken.startsWith('</')) {
                        result += '\n' + '  '.repeat(indent) + closeToken;
                        i++;
                    }
                } else {
                    result += '\n';
                    if (!isSelfClosing && !token.startsWith('</')) {
                        indent++;
                    }
                }
            } else {
                result += '  '.repeat(indent) + token + '\n';
            }
        }
        
        return result.trim();
    }
}
