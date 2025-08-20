const challenges = {
  principiante: [
      {
          id: 'colors-1',
          name: {
              es: '1. Color de texto',
              en: '1. Text Color'
          },
          html: '<div class="text">Hello World</div>',
          targetCSS: '.text { color: red; }',
          instructions: {
              es: 'Cambia el color del texto a rojo',
              en: 'Change the text color to red'
          },
          theory: {
              es: `<h3>🎨 Propiedad Color</h3>
              <p>La propiedad <code>color</code> define el color del texto de un elemento.</p>
              <h4>Sintaxis:</h4>
              <pre>selector { color: valor; }</pre>
              <h4>Valores posibles:</h4>
              <ul>
                  <li><strong>Nombres:</strong> red, blue, green, black, white</li>
                  <li><strong>Hexadecimal:</strong> #FF0000, #00FF00, #0000FF</li>
                  <li><strong>RGB:</strong> rgb(255, 0, 0), rgb(0, 255, 0)</li>
                  <li><strong>HSL:</strong> hsl(0, 100%, 50%)</li>
              </ul>
              <h4>Ejemplo:</h4>
              <pre>.texto { color: red; }
.titulo { color: #FF6B6B; }
.parrafo { color: rgb(255, 107, 107); }</pre>`,
              en: `<h3>🎨 Color Property</h3>
              <p>The <code>color</code> property defines the text color of an element.</p>
              <h4>Syntax:</h4>
              <pre>selector { color: value; }</pre>
              <h4>Possible values:</h4>
              <ul>
                  <li><strong>Names:</strong> red, blue, green, black, white</li>
                  <li><strong>Hexadecimal:</strong> #FF0000, #00FF00, #0000FF</li>
                  <li><strong>RGB:</strong> rgb(255, 0, 0), rgb(0, 255, 0)</li>
                  <li><strong>HSL:</strong> hsl(0, 100%, 50%)</li>
              </ul>
              <h4>Example:</h4>
              <pre>.text { color: red; }
.title { color: #FF6B6B; }
.paragraph { color: rgb(255, 107, 107); }</pre>`
          },
          hint: {
              es: 'Usa la propiedad color con el valor red',
              en: 'Use the color property with the value red'
          },
          validation: (css) => css.includes('color') && css.includes('red')
      },
      {
          id: 'colors-2',
          name: {
              es: '2. Color de fondo',
              en: '2. Background Color'
          },
          html: '<div class="box">Contenido</div>',
          targetCSS: '.box { background-color: blue; }',
          instructions: {
              es: 'Cambia el color de fondo a azul',
              en: 'Change the background color to blue'
          },
          theory: {
              es: `<h3>🎨 Propiedad Background-Color</h3>
              <p>La propiedad <code>background-color</code> establece el color de fondo de un elemento.</p>
              <h4>Sintaxis:</h4>
              <pre>selector { background-color: valor; }</pre>
              <h4>Valores posibles:</h4>
              <ul>
                  <li><strong>Nombres:</strong> blue, red, green, yellow, transparent</li>
                  <li><strong>Hexadecimal:</strong> #0000FF, #FF0000, #00FF00</li>
                  <li><strong>RGB:</strong> rgb(0, 0, 255), rgb(255, 0, 0)</li>
                  <li><strong>RGBA:</strong> rgba(0, 0, 255, 0.5) - con transparencia</li>
              </ul>
              <h4>Ejemplo:</h4>
              <pre>.caja { background-color: blue; }
.contenedor { background-color: #3498db; }
.elemento { background-color: rgba(52, 152, 219, 0.8); }</pre>`,
              en: `<h3>🎨 Background-Color Property</h3>
              <p>The <code>background-color</code> property sets the background color of an element.</p>
              <h4>Syntax:</h4>
              <pre>selector { background-color: value; }</pre>
              <h4>Possible values:</h4>
              <ul>
                  <li><strong>Names:</strong> blue, red, green, yellow, transparent</li>
                  <li><strong>Hexadecimal:</strong> #0000FF, #FF0000, #00FF00</li>
                  <li><strong>RGB:</strong> rgb(0, 0, 255), rgb(255, 0, 0)</li>
                  <li><strong>RGBA:</strong> rgba(0, 0, 255, 0.5) - with transparency</li>
              </ul>
              <h4>Example:</h4>
              <pre>.box { background-color: blue; }
.container { background-color: #3498db; }
.element { background-color: rgba(52, 152, 219, 0.8); }</pre>`
          },
          hint: {
              es: 'Usa la propiedad background-color con el valor blue',
              en: 'Use the background-color property with the value blue'
          },
          validation: (css) => css.includes('background-color') && css.includes('blue')
      },
      {
          id: 'sizes-1',
          name: {
              es: '3. Tamaños básicos',
              en: '3. Basic Sizes'
          },
          html: '<div class="square"></div>',
          targetCSS: '.square { width: 100px; height: 100px; background-color: green; }',
          instructions: {
              es: 'Crea un cuadrado verde de 100px x 100px',
              en: 'Create a green square of 100px x 100px'
          },
          theory: {
            es: `<h3>📏 Propiedades Width y Height</h3>
            <p>Las propiedades <code>width</code> y <code>height</code> controlan el ancho y alto de un elemento.</p>
            <h4>Sintaxis:</h4>
            <pre>selector { 
  width: valor; 
  height: valor; 
}</pre>
            <h4>Unidades de medida:</h4>
            <ul>
                <li><strong>Píxeles (px):</strong> Unidad absoluta - 100px, 200px</li>
                <li><strong>Porcentaje (%):</strong> Relativo al contenedor - 50%, 100%</li>
                <li><strong>Em (em):</strong> Relativo al tamaño de fuente - 2em</li>
                <li><strong>Rem (rem):</strong> Relativo al tamaño de fuente del elemento raíz - 2rem</li>
                <li><strong>Viewport:</strong> vw (ancho), vh (alto) - 50vw, 25vh</li>
            </ul>
            <h4>Ejemplo:</h4>
            <pre>.cuadrado { 
  width: 100px; 
  height: 100px; 
  background-color: green; 
}
.rectangulo { 
  width: 200px; 
  height: 100px; 
  background-color: blue; 
}</pre>`,
            en: `<h3>📏 Width and Height Properties</h3>
            <p>The <code>width</code> and <code>height</code> properties control the width and height of an element.</p>
            <h4>Syntax:</h4>
            <pre>selector { 
  width: value; 
  height: value; 
}</pre>
            <h4>Units of measurement:</h4>
            <ul>
                <li><strong>Pixels (px):</strong> Absolute unit - 100px, 200px</li>
                <li><strong>Percentage (%):</strong> Relative to container - 50%, 100%</li>
                <li><strong>Em (em):</strong> Relative to font size - 2em</li>
                <li><strong>Rem (rem):</strong> Relative to root element font size - 2rem</li>
                <li><strong>Viewport:</strong> vw (width), vh (height) - 50vw, 25vh</li>
            </ul>
            <h4>Example:</h4>
            <pre>.square { 
  width: 100px; 
  height: 100px; 
  background-color: green; 
}
.rectangle { 
  width: 200px; 
  height: 100px; 
  background-color: blue; 
}</pre>`
          },
          hint: {
              es: 'Usa width, height y background-color',
              en: 'Use width, height and background-color'
          },
          validation: (css) => css.includes('width') && css.includes('height') && css.includes('100px')
      },
      {
          id: 'margin-1',
          name: {
              es: '4. Márgenes',
              en: '4. Margins'
          },
          html: '<div class="spaced">Content</div>',
          targetCSS: '.spaced { margin: 20px; padding: 15px; background-color: lightblue; }',
          instructions: {
              es: 'Agrega margen de 20px y padding de 15px con fondo azul claro',
              en: 'Add 20px margin and 15px padding with light blue background'
          },
          theory: {
              es: `<h3>📏 Propiedades Margin y Padding</h3>
              <p>Las propiedades <code>margin</code> y <code>padding</code> controlan el espacio alrededor y dentro de un elemento.</p>
              <h4>Diferencias:</h4>
              <ul>
                  <li><strong>Margin:</strong> Espacio <em>exterior</em> alrededor del elemento</li>
                  <li><strong>Padding:</strong> Espacio <em>interior</em> entre el borde y el contenido</li>
              </ul>
              <h4>Sintaxis abreviada (shorthand):</h4>
              <pre>selector { 
  margin: valor;  /* Aplica a los 4 lados */
  padding: valor; /* Aplica a los 4 lados */
}</pre>
              <h4>Sintaxis específica:</h4>
              <pre>selector {
  margin-top: 10px;
  margin-right: 15px;
  margin-bottom: 10px;
  margin-left: 15px;
  
  padding-top: 5px;
  padding-right: 10px;
  padding-bottom: 5px;
  padding-left: 10px;
}</pre>
              <h4>Sintaxis con 2-4 valores:</h4>
              <pre>/* margin/padding: top right bottom left */
selector { margin: 10px 15px 10px 15px; }

/* margin/padding: top/bottom left/right */
selector { margin: 10px 15px; }

/* margin/padding: top right/left bottom */
selector { margin: 10px 15px 20px; }</pre>
              <h4>Valores negativos:</h4>
              <p>Los márgenes pueden ser negativos para superponer elementos, pero los paddings siempre son positivos.</p>
              <pre>selector { margin-top: -20px; }</pre>`,
              en: `<h3>📏 Margin and Padding Properties</h3>
              <p>The <code>margin</code> and <code>padding</code> properties control the space around and within an element.</p>
              <h4>Differences:</h4>
              <ul>
                  <li><strong>Margin:</strong> <em>Outer</em> space around the element</li>
                  <li><strong>Padding:</strong> <em>Inner</em> space between the border and content</li>
              </ul>
              <h4>Shorthand syntax:</h4>
              <pre>selector { 
  margin: value;  /* Applies to all 4 sides */
  padding: value; /* Applies to all 4 sides */
}</pre>
              <h4>Specific syntax:</h4>
              <pre>selector {
  margin-top: 10px;
  margin-right: 15px;
  margin-bottom: 10px;
  margin-left: 15px;
  
  padding-top: 5px;
  padding-right: 10px;
  padding-bottom: 5px;
  padding-left: 10px;
}</pre>
              <h4>Syntax with 2-4 values:</h4>
              <pre>/* margin/padding: top right bottom left */
selector { margin: 10px 15px 10px 15px; }

/* margin/padding: top/bottom left/right */
selector { margin: 10px 15px; }

/* margin/padding: top right/left bottom */
selector { margin: 10px 15px 20px; }</pre>
              <h4>Negative values:</h4>
              <p>Margins can be negative to overlap elements, but paddings are always positive.</p>
              <pre>selector { margin-top: -20px; }</pre>`
          },
          hint: {
              es: 'Usa margin: 20px; padding: 15px; background-color: lightblue;',
              en: 'Use margin: 20px; padding: 15px; background-color: lightblue;'
          },
          validation: (css) => css.includes('margin') && css.includes('padding')
      },
      {
          id: 'border-1',
          name: {
              es: '5. Bordes',
              en: '5. Borders'
          },
          html: '<div class="bordered">With border</div>',
          targetCSS: '.bordered { border: 2px solid black; padding: 10px; }',
          instructions: {
              es: 'Agrega un borde sólido negro de 2px y padding de 10px',
              en: 'Add a 2px solid black border and 10px padding'
          },
          theory: {
              es: `<h3>🖊️ Propiedad Border</h3>
              <p>La propiedad <code>border</code> permite agregar y estilizar bordes alrededor de elementos.</p>
              <h4>Sintaxis completa:</h4>
              <pre>selector { border: ancho estilo color; }</pre>
              
              <h4>Propiedades individuales:</h4>
              <pre>selector {
  border-width: 2px;
  border-style: solid;
  border-color: black;
}</pre>
              
              <h4>Estilos de borde:</h4>
              <ul>
                  <li><strong>solid:</strong> Línea sólida</li>
                  <li><strong>dotted:</strong> Línea de puntos</li>
                  <li><strong>dashed:</strong> Línea discontinua</li>
                  <li><strong>double:</strong> Línea doble</li>
                  <li><strong>groove:</strong> Borde con efecto 3D hundido</li>
                  <li><strong>ridge:</strong> Borde con efecto 3D elevado</li>
                  <li><strong>inset:</strong> Efecto de hundimiento</li>
                  <li><strong>outset:</strong> Efecto de elevación</li>
                  <li><strong>none:</strong> Sin borde</li>
                  <li><strong>hidden:</strong> Borde oculto</li>
              </ul>
              
              <h4>Bordes específicos:</h4>
              <pre>selector {
  border-top: 1px solid red;
  border-right: 2px dashed blue;
  border-bottom: 3px dotted green;
  border-left: 4px double orange;
}</pre>
              
              <h4>Border-radius (esquinas redondeadas):</h4>
              <pre>selector {
  border: 2px solid black;
  border-radius: 10px; /* Todas las esquinas */
}

/* O individualmente */
selector {
  border-top-left-radius: 5px;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 15px;
  border-bottom-left-radius: 20px;
}</pre>`,
              en: `<h3>🖊️ Border Property</h3>
              <p>The <code>border</code> property allows you to add and style borders around elements.</p>
              <h4>Complete syntax:</h4>
              <pre>selector { border: width style color; }</pre>
              
              <h4>Individual properties:</h4>
              <pre>selector {
  border-width: 2px;
  border-style: solid;
  border-color: black;
}</pre>
              
              <h4>Border styles:</h4>
              <ul>
                  <li><strong>solid:</strong> Solid line</li>
                  <li><strong>dotted:</strong> Dotted line</li>
                  <li><strong>dashed:</strong> Dashed line</li>
                  <li><strong>double:</strong> Double line</li>
                  <li><strong>groove:</strong> 3D grooved effect</li>
                  <li><strong>ridge:</strong> 3D ridged effect</li>
                  <li><strong>inset:</strong> 3D inset effect</li>
                  <li><strong>outset:</strong> 3D outset effect</li>
                  <li><strong>none:</strong> No border</li>
                  <li><strong>hidden:</strong> Hidden border</li>
              </ul>
              
              <h4>Specific borders:</h4>
              <pre>selector {
  border-top: 1px solid red;
  border-right: 2px dashed blue;
  border-bottom: 3px dotted green;
  border-left: 4px double orange;
}</pre>
              
              <h4>Border-radius (rounded corners):</h4>
              <pre>selector {
  border: 2px solid black;
  border-radius: 10px; /* All corners */
}

/* Or individually */
selector {
  border-top-left-radius: 5px;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 15px;
  border-bottom-left-radius: 20px;
}</pre>`
          },
          hint: {
              es: 'Usa border: 2px solid black; y padding: 10px;',
              en: 'Use border: 2px solid black; and padding: 10px;'
          },
          validation: (css) => css.includes('border') && css.includes('solid')
      },
      {
          id: 'text-1',
          name: {
              es: '1. Tamaño de fuente',
              en: '1. Font Size'
          },
          html: '<p class="texto">Este es un párrafo</p>',
          targetCSS: '.texto { font-size: 24px; }',
          instructions: {
              es: 'Cambia el tamaño de fuente a 24px',
              en: 'Change the font size to 24px'
          },
          theory: {
              es: `<h3>📏 Propiedad Font-Size</h3>
              <p>La propiedad <code>font-size</code> controla el tamaño del texto.</p>
              <h4>Sintaxis:</h4>
              <pre>selector { font-size: valor; }</pre>
              <h4>Unidades de medida:</h4>
              <ul>
                  <li><strong>Píxeles (px):</strong> Unidad absoluta - 16px, 24px</li>
                  <li><strong>Em (em):</strong> Relativo al elemento padre - 1.5em</li>
                  <li><strong>Rem (rem):</strong> Relativo al elemento raíz - 1.2rem</li>
                  <li><strong>Porcentaje (%):</strong> Relativo al padre - 120%</li>
              </ul>
              <h4>Ejemplo:</h4>
              <pre>.titulo { font-size: 32px; }
.subtitulo { font-size: 1.5em; }
.texto { font-size: 16px; }</pre>`,
              en: `<h3>📏 Font-Size Property</h3>
              <p>The <code>font-size</code> property controls the size of text.</p>
              <h4>Syntax:</h4>
              <pre>selector { font-size: value; }</pre>
              <h4>Units of measurement:</h4>
              <ul>
                  <li><strong>Pixels (px):</strong> Absolute unit - 16px, 24px</li>
                  <li><strong>Em (em):</strong> Relative to parent element - 1.5em</li>
                  <li><strong>Rem (rem):</strong> Relative to root element - 1.2rem</li>
                  <li><strong>Percentage (%):</strong> Relative to parent - 120%</li>
              </ul>
              <h4>Example:</h4>
              <pre>.title { font-size: 32px; }
.subtitle { font-size: 1.5em; }
.text { font-size: 16px; }</pre>`
          },
          hint: {
              es: 'Usa la propiedad font-size con el valor 24px',
              en: 'Use the font-size property with the value 24px'
          },
          validation: (css) => css.includes('font-size') && css.includes('24px')
      },
  ],
  intermedio: [
      {
          id: 'flex-1',
          name: {
              es: '1. Flexbox básico',
              en: '1. Basic Flexbox'
          },
          html: '<div class="container"><div class="item">1</div><div class="item">2</div><div class="item">3</div></div>',
          targetCSS: '.container { display: flex; gap: 10px; } .item { background: #4ec9b0; padding: 20px; }',
          instructions: {
              es: 'Crea un contenedor flex con gap de 10px',
              en: 'Create a flex container with 10px gap'
          },
          theory: {
              es: `<h3>📐 Flexbox</h3>
              <p>Flexbox es un modelo de diseño unidimensional que permite distribuir el espacio entre elementos de manera eficiente.</p>
              
              <h4>Contenedor Flex:</h4>
              <pre>selector {
  display: flex;
  /* o */
  display: inline-flex;
}</pre>
              
              <h4>Propiedades principales del contenedor:</h4>
              <ul>
                  <li><strong>flex-direction:</strong> Define la dirección principal
                      <ul>
                          <li>row (predeterminado): horizontal</li>
                          <li>column: vertical</li>
                          <li>row-reverse, column-reverse: invertidos</li>
                      </ul>
                  </li>
                  <li><strong>flex-wrap:</strong> Controla si los elementos se envuelven
                      <ul>
                          <li>nowrap (predeterminado): una sola línea</li>
                          <li>wrap: múltiples líneas</li>
                      </ul>
                  </li>
                  <li><strong>justify-content:</strong> Alineación en el eje principal
                      <ul>
                          <li>flex-start, flex-end, center</li>
                          <li>space-between, space-around, space-evenly</li>
                      </ul>
                  </li>
                  <li><strong>gap:</strong> Espacio entre elementos flex</li>
              </ul>
              
              <h4>Ejemplo básico:</h4>
              <pre>.container {
  display: flex;
  gap: 10px;
}

.item {
  background: #4ec9b0;
  padding: 20px;
}</pre>`,
              en: `<h3>📐 Flexbox</h3>
              <p>Flexbox is a one-dimensional layout model that allows efficient space distribution between items.</p>
              
              <h4>Flex Container:</h4>
              <pre>selector {
  display: flex;
  /* or */
  display: inline-flex;
}</pre>
              
              <h4>Main container properties:</h4>
              <ul>
                  <li><strong>flex-direction:</strong> Defines the main axis
                      <ul>
                          <li>row (default): horizontal</li>
                          <li>column: vertical</li>
                          <li>row-reverse, column-reverse: reversed</li>
                      </ul>
                  </li>
                  <li><strong>flex-wrap:</strong> Controls if items wrap
                      <ul>
                          <li>nowrap (default): single line</li>
                          <li>wrap: multiple lines</li>
                      </ul>
                  </li>
                  <li><strong>justify-content:</strong> Alignment along main axis
                      <ul>
                          <li>flex-start, flex-end, center</li>
                          <li>space-between, space-around, space-evenly</li>
                      </ul>
                  </li>
                  <li><strong>gap:</strong> Space between flex items</li>
              </ul>
              
              <h4>Basic example:</h4>
              <pre>.container {
  display: flex;
  gap: 10px;
}

.item {
  background: #4ec9b0;
  padding: 20px;
}</pre>`
          },
          hint: {
              es: 'Usa display: flex; y gap: 10px;',
              en: 'Use display: flex; and gap: 10px;'
          },
          validation: (css) => css.includes('display') && css.includes('flex')
      },
      {
          id: 'flex-2',
          name: {
              es: '2. Flex centrado',
              en: '2. Centered Flex'
          },
          html: '<div class="center-container"><div class="center-item">Centrado</div></div>',
          targetCSS: '.center-container { display: flex; justify-content: center; align-items: center; height: 200px; background: #f0f0f0; } .center-item { background: #007acc; color: white; padding: 20px; }',
          instructions: {
              es: 'Centra el elemento horizontal y verticalmente usando flexbox',
              en: 'Center the element horizontally and vertically using flexbox'
          },
          theory: {
              es: `<h3>🎯 Centrado con Flexbox</h3>
              <p>Flexbox facilita el centrado perfecto de elementos, tanto horizontal como verticalmente.</p>
              
              <h4>Propiedades clave para centrado:</h4>
              <ul>
                  <li><strong>justify-content:</strong> Alineación en el eje principal (horizontal en row)</li>
                  <li><strong>align-items:</strong> Alineación en el eje cruzado (vertical en row)</li>
              </ul>
              
              <h4>Valores de alineación:</h4>
              <ul>
                  <li><strong>center:</strong> Centra los elementos</li>
                  <li><strong>flex-start:</strong> Alinea al inicio</li>
                  <li><strong>flex-end:</strong> Alinea al final</li>
                  <li><strong>stretch:</strong> Estira para llenar el contenedor (predeterminado para align-items)</li>
                  <li><strong>baseline:</strong> Alinea según la línea base del texto</li>
              </ul>
              
              <h4>Ejemplo de centrado perfecto:</h4>
              <pre>.center-container {
  display: flex;
  justify-content: center; /* Centrado horizontal */
  align-items: center;     /* Centrado vertical */
  height: 200px;           /* Altura para demostrar el centrado vertical */
  background: #f0f0f0;
}

.center-item {
  background: #007acc;
  color: white;
  padding: 20px;
}</pre>`,
              en: `<h3>🎯 Centering with Flexbox</h3>
              <p>Flexbox makes it easy to perfectly center elements, both horizontally and vertically.</p>
              
              <h4>Key properties for centering:</h4>
              <ul>
                  <li><strong>justify-content:</strong> Alignment along the main axis (horizontal in row)</li>
                  <li><strong>align-items:</strong> Alignment along the cross axis (vertical in row)</li>
              </ul>
              
              <h4>Alignment values:</h4>
              <ul>
                  <li><strong>center:</strong> Centers the elements</li>
                  <li><strong>flex-start:</strong> Aligns to the start</li>
                  <li><strong>flex-end:</strong> Aligns to the end</li>
                  <li><strong>stretch:</strong> Stretches to fill the container (default for align-items)</li>
                  <li><strong>baseline:</strong> Aligns according to text baseline</li>
              </ul>
              
              <h4>Perfect centering example:</h4>
              <pre>.center-container {
  display: flex;
  justify-content: center; /* Horizontal centering */
  align-items: center;     /* Vertical centering */
  height: 200px;           /* Height to demonstrate vertical centering */
  background: #f0f0f0;
}

.center-item {
  background: #007acc;
  color: white;
  padding: 20px;
}</pre>`
          },
          hint: {
              es: 'Usa justify-content: center; y align-items: center;',
              en: 'Use justify-content: center; and align-items: center;'
          },
          validation: (css) => css.includes('justify-content') && css.includes('align-items')
      },
      {
          id: 'grid-1',
          name: {
              es: '3. Grid básico',
              en: '3. Basic Grid'
          },
          html: '<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>',
          targetCSS: '.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; } .grid div { background: #569cd6; padding: 20px; text-align: center; color: white; }',
          instructions: {
              es: 'Crea una grilla de 2 columnas con gap de 15px',
              en: 'Create a 2-column grid with 15px gap'
          },
          theory: {
              es: `<h3>🗺️ CSS Grid Layout</h3>
              <p>CSS Grid es un sistema de diseño bidimensional que permite crear layouts complejos con filas y columnas.</p>
              
              <h4>Contenedor Grid:</h4>
              <pre>selector {
  display: grid;
}</pre>
              
              <h4>Propiedades principales:</h4>
              <ul>
                  <li><strong>grid-template-columns:</strong> Define las columnas y sus tamaños
                      <pre>grid-template-columns: 100px 200px 100px; /* 3 columnas con anchos específicos */
grid-template-columns: 1fr 2fr 1fr;     /* 3 columnas con fracciones */
grid-template-columns: repeat(3, 1fr);  /* 3 columnas iguales */</pre>
                  </li>
                  <li><strong>grid-template-rows:</strong> Define las filas y sus tamaños
                      <pre>grid-template-rows: 100px auto 100px; /* 3 filas */</pre>
                  </li>
                  <li><strong>gap:</strong> Espacio entre filas y columnas
                      <pre>gap: 15px;                /* Igual para filas y columnas */
column-gap: 10px;         /* Solo entre columnas */
row-gap: 20px;            /* Solo entre filas */</pre>
                  </li>
                  <li><strong>fr:</strong> Unidad fraccional que distribuye el espacio disponible</li>
              </ul>
              
              <h4>Ejemplo básico:</h4>
              <pre>.grid {
  display: grid;
  grid-template-columns: 1fr 1fr; /* 2 columnas iguales */
  gap: 15px;
}

.grid div {
  background: #569cd6;
  padding: 20px;
  text-align: center;
  color: white;
}</pre>`,
              en: `<h3>🗺️ CSS Grid Layout</h3>
              <p>CSS Grid is a two-dimensional layout system that allows creating complex layouts with rows and columns.</p>
              
              <h4>Grid Container:</h4>
              <pre>selector {
  display: grid;
}</pre>
              
              <h4>Main properties:</h4>
              <ul>
                  <li><strong>grid-template-columns:</strong> Defines columns and their sizes
                      <pre>grid-template-columns: 100px 200px 100px; /* 3 columns with specific widths */
grid-template-columns: 1fr 2fr 1fr;     /* 3 columns with fractions */
grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */</pre>
                  </li>
                  <li><strong>grid-template-rows:</strong> Defines rows and their sizes
                      <pre>grid-template-rows: 100px auto 100px; /* 3 rows */</pre>
                  </li>
                  <li><strong>gap:</strong> Space between rows and columns
                      <pre>gap: 15px;                /* Equal for rows and columns */
column-gap: 10px;         /* Only between columns */
row-gap: 20px;            /* Only between rows */</pre>
                  </li>
                  <li><strong>fr:</strong> Fractional unit that distributes available space</li>
              </ul>
              
              <h4>Basic example:</h4>
              <pre>.grid {
  display: grid;
  grid-template-columns: 1fr 1fr; /* 2 equal columns */
  gap: 15px;
}

.grid div {
  background: #569cd6;
  padding: 20px;
  text-align: center;
  color: white;
}</pre>`
          },
          hint: {
              es: 'Usa display: grid; y grid-template-columns: 1fr 1fr;',
              en: 'Use display: grid; and grid-template-columns: 1fr 1fr;'
          },
          validation: (css) => css.includes('display') && css.includes('grid')
      },
      {
          id: 'position-1',
          name: {
              es: '4. Posicionamiento',
              en: '4. Positioning'
          },
          html: '<div class="relative"><div class="absolute">Absoluto</div></div>',
          targetCSS: '.relative { position: relative; width: 200px; height: 200px; background: #ddd; } .absolute { position: absolute; top: 20px; right: 20px; background: #ff6b6b; color: white; padding: 10px; }',
          instructions: {
              es: 'Posiciona el elemento hijo de forma absoluta en la esquina superior derecha',
              en: 'Position the child element absolutely in the top right corner'
          },
          theory: {
              es: `<h3>📍 Posicionamiento CSS</h3>
              <p>La propiedad <code>position</code> determina cómo se posiciona un elemento en la página.</p>
              
              <h4>Valores de position:</h4>
              <ul>
                  <li><strong>static:</strong> Posicionamiento normal (predeterminado)</li>
                  <li><strong>relative:</strong> Posicionado relativo a su posición normal</li>
                  <li><strong>absolute:</strong> Posicionado relativo al ancestro posicionado más cercano</li>
                  <li><strong>fixed:</strong> Posicionado relativo a la ventana del navegador</li>
                  <li><strong>sticky:</strong> Posicionado basado en el desplazamiento del usuario</li>
              </ul>
              
              <h4>Propiedades de posicionamiento:</h4>
              <p>Estas propiedades funcionan con elementos que tienen <code>position</code> diferente a <code>static</code>:</p>
              <ul>
                  <li><strong>top:</strong> Distancia desde el borde superior</li>
                  <li><strong>right:</strong> Distancia desde el borde derecho</li>
                  <li><strong>bottom:</strong> Distancia desde el borde inferior</li>
                  <li><strong>left:</strong> Distancia desde el borde izquierdo</li>
                  <li><strong>z-index:</strong> Controla el orden de apilamiento</li>
              </ul>
              
              <h4>Posicionamiento absoluto:</h4>
              <p>Un elemento con <code>position: absolute</code> se posiciona relativo a su ancestro posicionado más cercano (no static). Si no existe tal ancestro, se posiciona relativo al documento.</p>
              <pre>.padre {
  position: relative; /* Crea un contexto de posicionamiento */
  width: 200px;
  height: 200px;
}

.hijo {
  position: absolute;
  top: 20px;
  right: 20px;
  /* El hijo se posiciona 20px desde arriba y 20px desde la derecha del padre */
}</pre>`,
              en: `<h3>📍 CSS Positioning</h3>
              <p>The <code>position</code> property determines how an element is positioned on the page.</p>
              
              <h4>Position values:</h4>
              <ul>
                  <li><strong>static:</strong> Normal positioning (default)</li>
                  <li><strong>relative:</strong> Positioned relative to its normal position</li>
                  <li><strong>absolute:</strong> Positioned relative to the nearest positioned ancestor</li>
                  <li><strong>fixed:</strong> Positioned relative to the browser window</li>
                  <li><strong>sticky:</strong> Positioned based on the user's scroll position</li>
              </ul>
              
              <h4>Positioning properties:</h4>
              <p>These properties work with elements that have <code>position</code> other than <code>static</code>:</p>
              <ul>
                  <li><strong>top:</strong> Distance from the top edge</li>
                  <li><strong>right:</strong> Distance from the right edge</li>
                  <li><strong>bottom:</strong> Distance from the bottom edge</li>
                  <li><strong>left:</strong> Distance from the left edge</li>
                  <li><strong>z-index:</strong> Controls the stacking order</li>
              </ul>
              
              <h4>Absolute positioning:</h4>
              <p>An element with <code>position: absolute</code> is positioned relative to its nearest positioned ancestor (not static). If no such ancestor exists, it positions relative to the document.</p>
              <pre>.parent {
  position: relative; /* Creates a positioning context */
  width: 200px;
  height: 200px;
}

.child {
  position: absolute;
  top: 20px;
  right: 20px;
  /* The child is positioned 20px from the top and 20px from the right of the parent */
}</pre>`
          },
          hint: {
              es: 'Usa position: relative; en el padre y position: absolute; en el hijo',
              en: 'Use position: relative; on the parent and position: absolute; on the child'
          },
          validation: (css) => css.includes('position') && css.includes('absolute')
      },
      {
          id: 'responsive-1',
          name: {
              es: '5. Media queries',
              en: '5. Media queries'
          },
          html: '<div class="responsive">Responsive</div>',
          targetCSS: '.responsive { background: red; padding: 20px; } @media (max-width: 600px) { .responsive { background: blue; } }',
          instructions: {
              es: 'Cambia el fondo a azul en pantallas menores a 600px',
              en: 'Change the background to blue on screens smaller than 600px'
          },
          theory: {
              es: `<h3>📱 Media Queries</h3>
              <p>Las media queries permiten aplicar estilos CSS según características del dispositivo, como el ancho de la pantalla.</p>
              
              <h4>Sintaxis básica:</h4>
              <pre>@media condición { 
  /* Reglas CSS que se aplican cuando la condición es verdadera */
}</pre>
              
              <h4>Condiciones comunes:</h4>
              <ul>
                  <li><strong>max-width:</strong> Se aplica cuando el ancho es menor o igual al valor</li>
                  <li><strong>min-width:</strong> Se aplica cuando el ancho es mayor o igual al valor</li>
                  <li><strong>orientation:</strong> Orientación del dispositivo (portrait/landscape)</li>
                  <li><strong>screen:</strong> Para pantallas</li>
                  <li><strong>print:</strong> Para impresión</li>
              </ul>
              
              <h4>Puntos de quiebre comunes:</h4>
              <pre>/* Móvil */
@media (max-width: 600px) { ... }

/* Tablet */
@media (min-width: 601px) and (max-width: 900px) { ... }

/* Desktop */
@media (min-width: 901px) { ... }</pre>
              
              <h4>Operadores lógicos:</h4>
              <ul>
                  <li><strong>and:</strong> Ambas condiciones deben ser verdaderas</li>
                  <li><strong>not:</strong> Niega una condición</li>
                  <li><strong>,</strong> (coma): Funciona como OR, cualquier condición puede ser verdadera</li>
              </ul>
              
              <h4>Ejemplo:</h4>
              <pre>/* Estilo base */
.responsive {
  background: red;
  padding: 20px;
}

/* Cambios para pantallas pequeñas */
@media (max-width: 600px) {
  .responsive {
    background: blue;
  }
}</pre>`,
              en: `<h3>📱 Media Queries</h3>
              <p>Media queries allow you to apply CSS styles based on device characteristics, such as screen width.</p>
              
              <h4>Basic syntax:</h4>
              <pre>@media condition { 
  /* CSS rules that apply when the condition is true */
}</pre>
              
              <h4>Common conditions:</h4>
              <ul>
                  <li><strong>max-width:</strong> Applies when width is less than or equal to the value</li>
                  <li><strong>min-width:</strong> Applies when width is greater than or equal to the value</li>
                  <li><strong>orientation:</strong> Device orientation (portrait/landscape)</li>
                  <li><strong>screen:</strong> For screens</li>
                  <li><strong>print:</strong> For printing</li>
              </ul>
              
              <h4>Common breakpoints:</h4>
              <pre>/* Mobile */
@media (max-width: 600px) { ... }

/* Tablet */
@media (min-width: 601px) and (max-width: 900px) { ... }

/* Desktop */
@media (min-width: 901px) { ... }</pre>
              
              <h4>Logical operators:</h4>
              <ul>
                  <li><strong>and:</strong> Both conditions must be true</li>
                  <li><strong>not:</strong> Negates a condition</li>
                  <li><strong>,</strong> (comma): Works as OR, any condition can be true</li>
              </ul>
              
              <h4>Example:</h4>
              <pre>/* Base style */
.responsive {
  background: red;
  padding: 20px;
}

/* Changes for small screens */
@media (max-width: 600px) {
  .responsive {
    background: blue;
  }
}</pre>`
          },
          hint: {
              es: 'Usa @media (max-width: 600px) { ... }',
              en: 'Use @media (max-width: 600px) { ... }'
          },
          validation: (css) => css.includes('@media') && css.includes('max-width')
      }
  ],
  avanzado: [
      {
          id: 'animation-1',
          name: {
              es: '1. Animación básica',
              en: '1. Basic Animation'
          },
          html: '<div class="animated">Animado</div>',
          targetCSS: '@keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } } .animated { animation: pulse 2s infinite; background: #d7ba7d; padding: 20px; text-align: center; }',
          instructions: {
              es: 'Crea una animación de pulso infinita',
              en: 'Create an infinite pulse animation'
          },
          theory: {
              es: `<h3>✨ Animaciones CSS</h3>
              <p>Las animaciones CSS permiten crear transiciones entre estilos sin necesidad de JavaScript.</p>
              
              <h4>Componentes principales:</h4>
              <ol>
                  <li><strong>@keyframes:</strong> Define los estados de la animación</li>
                  <li><strong>animation:</strong> Aplica la animación al elemento</li>
              </ol>
              
              <h4>Definiendo keyframes:</h4>
              <pre>@keyframes nombreAnimacion {
  0% { /* Estilos al inicio */ }
  50% { /* Estilos a la mitad */ }
  100% { /* Estilos al final */ }
}</pre>
              
              <h4>Propiedad animation (shorthand):</h4>
              <pre>selector {
  animation: nombre duración timing-function delay iteraciones dirección fill-mode;
}</pre>
              
              <h4>Propiedades individuales:</h4>
              <ul>
                  <li><strong>animation-name:</strong> Nombre de la animación (@keyframes)</li>
                  <li><strong>animation-duration:</strong> Duración (2s, 300ms)</li>
                  <li><strong>animation-timing-function:</strong> Curva de velocidad (ease, linear, ease-in, ease-out, cubic-bezier)</li>
                  <li><strong>animation-delay:</strong> Retraso antes de comenzar</li>
                  <li><strong>animation-iteration-count:</strong> Número de repeticiones (número o infinite)</li>
                  <li><strong>animation-direction:</strong> Dirección (normal, reverse, alternate, alternate-reverse)</li>
                  <li><strong>animation-fill-mode:</strong> Estado antes/después (none, forwards, backwards, both)</li>
                  <li><strong>animation-play-state:</strong> Estado de reproducción (running, paused)</li>
              </ul>
              
              <h4>Ejemplo de animación de pulso:</h4>
              <pre>@keyframes pulse {
  0% { transform: scale(1); }    /* Tamaño normal */
  50% { transform: scale(1.2); }  /* 20% más grande */
  100% { transform: scale(1); }   /* Vuelve a tamaño normal */
}

.animated {
  animation: pulse 2s infinite;  /* Nombre, duración, repeticiones */
  background: #d7ba7d;
  padding: 20px;
  text-align: center;
}</pre>`,
              en: `<h3>✨ CSS Animations</h3>
              <p>CSS animations allow you to create transitions between styles without JavaScript.</p>
              
              <h4>Main components:</h4>
              <ol>
                  <li><strong>@keyframes:</strong> Defines the states of the animation</li>
                  <li><strong>animation:</strong> Applies the animation to the element</li>
              </ol>
              
              <h4>Defining keyframes:</h4>
              <pre>@keyframes animationName {
  0% { /* Styles at start */ }
  50% { /* Styles at middle */ }
  100% { /* Styles at end */ }
}</pre>
              
              <h4>Animation property (shorthand):</h4>
              <pre>selector {
  animation: name duration timing-function delay iterations direction fill-mode;
}</pre>
              
              <h4>Individual properties:</h4>
              <ul>
                  <li><strong>animation-name:</strong> Name of the animation (@keyframes)</li>
                  <li><strong>animation-duration:</strong> Duration (2s, 300ms)</li>
                  <li><strong>animation-timing-function:</strong> Speed curve (ease, linear, ease-in, ease-out, cubic-bezier)</li>
                  <li><strong>animation-delay:</strong> Delay before starting</li>
                  <li><strong>animation-iteration-count:</strong> Number of repetitions (number or infinite)</li>
                  <li><strong>animation-direction:</strong> Direction (normal, reverse, alternate, alternate-reverse)</li>
                  <li><strong>animation-fill-mode:</strong> State before/after (none, forwards, backwards, both)</li>
                  <li><strong>animation-play-state:</strong> Playback state (running, paused)</li>
              </ul>
              
              <h4>Pulse animation example:</h4>
              <pre>@keyframes pulse {
  0% { transform: scale(1); }    /* Normal size */
  50% { transform: scale(1.2); }  /* 20% larger */
  100% { transform: scale(1); }   /* Back to normal size */
}

.animated {
  animation: pulse 2s infinite;  /* Name, duration, repetitions */
  background: #d7ba7d;
  padding: 20px;
  text-align: center;
}</pre>`
          },
          hint: {
              es: 'Define @keyframes y usa animation: pulse 2s infinite;',
              en: 'Define @keyframes and use animation: pulse 2s infinite;'
          },
          validation: (css) => css.includes('@keyframes') && css.includes('animation')
      },
      {
          id: 'transform-1',
          name: {
              es: '2. Transformaciones',
              en: '2. Transformations'
          },
          html: '<div class="transform-box">Transformado</div>',
          targetCSS: '.transform-box { background: #4ec9b0; padding: 20px; transform: rotate(45deg) scale(1.2); margin: 50px; }',
          instructions: {
              es: 'Rota el elemento 45 grados y escálalo 1.2 veces',
              en: 'Rotate the element 45 degrees and scale it 1.2 times'
          },
          theory: {
              es: `<h3>🔄 Transformaciones CSS</h3>
              <p>La propiedad <code>transform</code> permite modificar la apariencia visual de un elemento sin afectar el flujo del documento.</p>
              
              <h4>Funciones de transformación principales:</h4>
              <ul>
                  <li><strong>rotate():</strong> Rota un elemento
                      <pre>transform: rotate(45deg);      /* Rota 45 grados en sentido horario */
transform: rotate(-90deg);     /* Rota 90 grados en sentido antihorario */</pre>
                  </li>
                  <li><strong>scale():</strong> Cambia el tamaño
                      <pre>transform: scale(1.5);         /* Escala 1.5 veces en ambos ejes */
transform: scale(1.2, 0.8);    /* Escala 1.2 en X y 0.8 en Y */
transform: scaleX(1.5);        /* Escala solo en eje X */
transform: scaleY(0.7);        /* Escala solo en eje Y */</pre>
                  </li>
                  <li><strong>translate():</strong> Mueve un elemento
                      <pre>transform: translateX(20px);    /* Mueve 20px a la derecha */
transform: translateY(-10px);   /* Mueve 10px hacia arriba */
transform: translate(20px, 10px); /* Mueve 20px derecha, 10px abajo */</pre>
                  </li>
                  <li><strong>skew():</strong> Inclina un elemento
                      <pre>transform: skewX(15deg);        /* Inclina en eje X */
transform: skewY(10deg);        /* Inclina en eje Y */
transform: skew(15deg, 10deg);  /* Inclina en ambos ejes */</pre>
                  </li>
              </ul>
              
              <h4>Combinando transformaciones:</h4>
              <p>Puedes aplicar múltiples transformaciones en una sola declaración:</p>
              <pre>transform: rotate(45deg) scale(1.2) translateX(20px);</pre>
              <p>El orden importa: las transformaciones se aplican de derecha a izquierda.</p>
              
              <h4>Punto de origen:</h4>
              <p>La propiedad <code>transform-origin</code> define el punto desde donde se aplica la transformación:</p>
              <pre>transform-origin: center;        /* Predeterminado */
transform-origin: top left;      /* Esquina superior izquierda */
transform-origin: 50px 30px;     /* Coordenadas específicas */</pre>
              
              <h4>Ejemplo:</h4>
              <pre>.transform-box {
  background: #4ec9b0;
  padding: 20px;
  transform: rotate(45deg) scale(1.2);
  margin: 50px; /* Espacio para evitar solapamiento */
}</pre>`,
              en: `<h3>🔄 CSS Transformations</h3>
              <p>The <code>transform</code> property allows you to modify the visual appearance of an element without affecting the document flow.</p>
              
              <h4>Main transformation functions:</h4>
              <ul>
                  <li><strong>rotate():</strong> Rotates an element
                      <pre>transform: rotate(45deg);      /* Rotates 45 degrees clockwise */
transform: rotate(-90deg);     /* Rotates 90 degrees counter-clockwise */</pre>
                  </li>
                  <li><strong>scale():</strong> Changes the size
                      <pre>transform: scale(1.5);         /* Scales 1.5 times on both axes */
transform: scale(1.2, 0.8);    /* Scales 1.2 on X and 0.8 on Y */
transform: scaleX(1.5);        /* Scales only on X axis */
transform: scaleY(0.7);        /* Scales only on Y axis */</pre>
                  </li>
                  <li><strong>translate():</strong> Moves an element
                      <pre>transform: translateX(20px);    /* Moves 20px to the right */
transform: translateY(-10px);   /* Moves 10px upward */
transform: translate(20px, 10px); /* Moves 20px right, 10px down */</pre>
                  </li>
                  <li><strong>skew():</strong> Skews an element
                      <pre>transform: skewX(15deg);        /* Skews on X axis */
transform: skewY(10deg);        /* Skews on Y axis */
transform: skew(15deg, 10deg);  /* Skews on both axes */</pre>
                  </li>
              </ul>
              
              <h4>Combining transformations:</h4>
              <p>You can apply multiple transformations in a single declaration:</p>
              <pre>transform: rotate(45deg) scale(1.2) translateX(20px);</pre>
              <p>Order matters: transformations are applied from right to left.</p>
              
              <h4>Origin point:</h4>
              <p>The <code>transform-origin</code> property defines the point from which the transformation is applied:</p>
              <pre>transform-origin: center;        /* Default */
transform-origin: top left;      /* Top left corner */
transform-origin: 50px 30px;     /* Specific coordinates */</pre>
              
              <h4>Example:</h4>
              <pre>.transform-box {
  background: #4ec9b0;
  padding: 20px;
  transform: rotate(45deg) scale(1.2);
  margin: 50px; /* Space to avoid overlap */
}</pre>`
          },
          hint: {
              es: 'Usa transform: rotate(45deg) scale(1.2);',
              en: 'Use transform: rotate(45deg) scale(1.2);'
          },
          validation: (css) => css.includes('transform') && css.includes('rotate')
      },
      {
          id: 'transition-1',
          name: {
              es: '3. Transiciones',
              en: '3. Transitions'
          },
          html: '<div class="transition-box">Hover me</div>',
          targetCSS: '.transition-box { background: #ce9178; padding: 20px; transition: all 0.5s ease; } .transition-box:hover { transform: translateY(-10px); background: #ff6b6b; }',
          instructions: {
              es: 'Crea una transición suave al hacer hover',
              en: 'Create a smooth transition on hover'
          },
          theory: {
              es: `<h3>🚀 Transiciones CSS</h3>
              <p>Las transiciones CSS permiten cambiar valores de propiedades de manera suave durante un periodo de tiempo determinado.</p>
              
              <h4>Propiedad transition (shorthand):</h4>
              <pre>transition: propiedad duración timing-function delay;</pre>
              
              <h4>Propiedades individuales:</h4>
              <ul>
                  <li><strong>transition-property:</strong> Propiedad CSS a animar (color, transform, all, etc.)</li>
                  <li><strong>transition-duration:</strong> Duración de la transición (0.5s, 300ms)</li>
                  <li><strong>transition-timing-function:</strong> Curva de velocidad
                      <ul>
                          <li>ease (default): inicio lento, rápido, final lento</li>
                          <li>linear: velocidad constante</li>
                          <li>ease-in: inicio lento</li>
                          <li>ease-out: final lento</li>
                          <li>ease-in-out: inicio y final lentos</li>
                          <li>cubic-bezier(n,n,n,n): curva personalizada</li>
                      </ul>
                  </li>
                  <li><strong>transition-delay:</strong> Retraso antes de iniciar la transición</li>
              </ul>
              
              <h4>Múltiples transiciones:</h4>
              <pre>transition: background 0.3s ease, transform 0.5s ease-out;</pre>
              
              <h4>Propiedades animables comunes:</h4>
              <ul>
                  <li>Colores (color, background-color)</li>
                  <li>Tamaños (width, height, font-size)</li>
                  <li>Posiciones (top, left, margin, padding)</li>
                  <li>Transformaciones (transform)</li>
                  <li>Opacidad (opacity)</li>
              </ul>
              
              <h4>Ejemplo con :hover:</h4>
              <pre>.transition-box {
  background: #ce9178;
  padding: 20px;
  transition: all 0.5s ease;
  /* Aplica transición a todas las propiedades */
}

.transition-box:hover {
  transform: translateY(-10px); /* Se eleva al hacer hover */
  background: #ff6b6b;          /* Cambia de color */
}</pre>`,
              en: `<h3>🚀 CSS Transitions</h3>
              <p>CSS transitions allow you to change property values smoothly over a specified duration.</p>
              
              <h4>Transition property (shorthand):</h4>
              <pre>transition: property duration timing-function delay;</pre>
              
              <h4>Individual properties:</h4>
              <ul>
                  <li><strong>transition-property:</strong> CSS property to animate (color, transform, all, etc.)</li>
                  <li><strong>transition-duration:</strong> Duration of the transition (0.5s, 300ms)</li>
                  <li><strong>transition-timing-function:</strong> Speed curve
                      <ul>
                          <li>ease (default): slow start, fast, slow end</li>
                          <li>linear: constant speed</li>
                          <li>ease-in: slow start</li>
                          <li>ease-out: slow end</li>
                          <li>ease-in-out: slow start and end</li>
                          <li>cubic-bezier(n,n,n,n): custom curve</li>
                      </ul>
                  </li>
                  <li><strong>transition-delay:</strong> Delay before starting the transition</li>
              </ul>
              
              <h4>Multiple transitions:</h4>
              <pre>transition: background 0.3s ease, transform 0.5s ease-out;</pre>
              
              <h4>Common animatable properties:</h4>
              <ul>
                  <li>Colors (color, background-color)</li>
                  <li>Sizes (width, height, font-size)</li>
                  <li>Positions (top, left, margin, padding)</li>
                  <li>Transformations (transform)</li>
                  <li>Opacity (opacity)</li>
              </ul>
              
              <h4>Example with :hover:</h4>
              <pre>.transition-box {
  background: #ce9178;
  padding: 20px;
  transition: all 0.5s ease;
  /* Applies transition to all properties */
}

.transition-box:hover {
  transform: translateY(-10px); /* Rises on hover */
  background: #ff6b6b;          /* Changes color */
}</pre>`
          },
          hint: {
              es: 'Usa transition: all 0.5s ease; y cambia propiedades en :hover',
              en: 'Use transition: all 0.5s ease; and change properties in :hover'
          },
          validation: (css) => css.includes('transition') && css.includes(':hover')
      },
      {
          id: 'gradient-1',
          name: {
              es: '4. Gradientes',
              en: '4. Gradients'
          },
          html: '<div class="gradient">Gradiente</div>',
          targetCSS: '.gradient { background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1); padding: 40px; color: white; text-align: center; font-weight: bold; }',
          instructions: {
              es: 'Crea un gradiente lineal con tres colores',
              en: 'Create a linear gradient with three colors'
          },
          theory: {
              es: `<h3>🎨 Gradientes CSS</h3>
              <p>Los gradientes CSS son transiciones suaves entre dos o más colores, y se consideran imágenes.</p>
              
              <h4>Tipos de gradientes:</h4>
              <ul>
                  <li><strong>Gradiente lineal:</strong> Transición de colores en línea recta</li>
                  <li><strong>Gradiente radial:</strong> Transición desde un punto central hacia afuera</li>
                  <li><strong>Gradiente cónico:</strong> Transición rotacional alrededor de un punto central</li>
              </ul>
              
              <h4>Gradiente lineal:</h4>
              <pre>background: linear-gradient(dirección, color1, color2, ...);</pre>
              
              <p>La dirección puede especificarse como:</p>
              <ul>
                  <li><strong>Ángulo:</strong> <code>45deg</code>, <code>90deg</code>, etc.</li>
                  <li><strong>Palabra clave:</strong> <code>to top</code>, <code>to right</code>, <code>to bottom left</code>, etc.</li>
              </ul>
              
              <h4>Ejemplos de gradientes lineales:</h4>
              <pre>/* De arriba a abajo (predeterminado) */
background: linear-gradient(red, blue);

/* De izquierda a derecha */
background: linear-gradient(to right, red, blue);

/* En ángulo de 45 grados */
background: linear-gradient(45deg, red, blue);

/* Múltiples colores */
background: linear-gradient(45deg, red, yellow, blue);</pre>
              
              <h4>Gradiente radial:</h4>
              <pre>background: radial-gradient(forma tamaño at posición, color1, color2, ...);</pre>
              
              <h4>Gradiente cónico:</h4>
              <pre>background: conic-gradient(from ángulo at posición, color1, color2, ...);</pre>
              
              <h4>Paradas de color:</h4>
              <p>Puedes especificar dónde comienza y termina cada color:</p>
              <pre>background: linear-gradient(to right, red 20%, yellow 50%, blue 80%);</pre>
              
              <h4>Gradientes repetitivos:</h4>
              <pre>background: repeating-linear-gradient(45deg, red, red 10px, blue 10px, blue 20px);</pre>`,
              en: `<h3>🎨 CSS Gradients</h3>
              <p>CSS gradients are smooth transitions between two or more colors, and they are considered images.</p>
              
              <h4>Types of gradients:</h4>
              <ul>
                  <li><strong>Linear gradient:</strong> Color transition in a straight line</li>
                  <li><strong>Radial gradient:</strong> Transition from a central point outward</li>
                  <li><strong>Conic gradient:</strong> Rotational transition around a central point</li>
              </ul>
              
              <h4>Linear gradient:</h4>
              <pre>background: linear-gradient(direction, color1, color2, ...);</pre>
              
              <p>Direction can be specified as:</p>
              <ul>
                  <li><strong>Angle:</strong> <code>45deg</code>, <code>90deg</code>, etc.</li>
                  <li><strong>Keyword:</strong> <code>to top</code>, <code>to right</code>, <code>to bottom left</code>, etc.</li>
              </ul>
              
              <h4>Linear gradient examples:</h4>
              <pre>/* Top to bottom (default) */
background: linear-gradient(red, blue);

/* Left to right */
background: linear-gradient(to right, red, blue);

/* 45 degree angle */
background: linear-gradient(45deg, red, blue);

/* Multiple colors */
background: linear-gradient(45deg, red, yellow, blue);</pre>
              
              <h4>Radial gradient:</h4>
              <pre>background: radial-gradient(shape size at position, color1, color2, ...);</pre>
              
              <h4>Conic gradient:</h4>
              <pre>background: conic-gradient(from angle at position, color1, color2, ...);</pre>
              
              <h4>Color stops:</h4>
              <p>You can specify where each color begins and ends:</p>
              <pre>background: linear-gradient(to right, red 20%, yellow 50%, blue 80%);</pre>
              
              <h4>Repeating gradients:</h4>
              <pre>background: repeating-linear-gradient(45deg, red, red 10px, blue 10px, blue 20px);</pre>`
          },
          hint: {
              es: 'Usa background: linear-gradient(45deg, color1, color2, color3);',
              en: 'Use background: linear-gradient(45deg, color1, color2, color3);'
          },
          validation: (css) => css.includes('linear-gradient')
      },
      {
          id: 'shadow-1',
          name: {
              es: '5. Sombras',
              en: '5. Shadows'
          },
          html: '<div class="shadow-box">Con sombra</div>',
          targetCSS: '.shadow-box { background: white; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); border-radius: 10px; margin: 20px; }',
          instructions: {
              es: 'Agrega una sombra suave y bordes redondeados',
              en: 'Add a soft shadow and rounded corners'
          },
          theory: {
              es: `<h3>🔶 Sombras y Bordes en CSS</h3>
              <p>CSS ofrece propiedades para agregar efectos de sombra y bordes redondeados a los elementos.</p>
              
              <h4>Box Shadow:</h4>
              <p>La propiedad <code>box-shadow</code> agrega una sombra alrededor del elemento.</p>
              <pre>box-shadow: offsetX offsetY blurRadius spreadRadius color;</pre>
              
              <h4>Parámetros de box-shadow:</h4>
              <ul>
                  <li><strong>offsetX:</strong> Desplazamiento horizontal (positivo = derecha, negativo = izquierda)</li>
                  <li><strong>offsetY:</strong> Desplazamiento vertical (positivo = abajo, negativo = arriba)</li>
                  <li><strong>blurRadius:</strong> Radio de desenfoque (opcional, valor mayor = más borroso)</li>
                  <li><strong>spreadRadius:</strong> Expansión de la sombra (opcional, positivo = expande, negativo = contrae)</li>
                  <li><strong>color:</strong> Color de la sombra</li>
                  <li><strong>inset:</strong> Palabra clave opcional para sombra interior</li>
              </ul>
              
              <h4>Ejemplos de box-shadow:</h4>
              <pre>/* Sombra básica */
box-shadow: 5px 5px 5px black;

/* Sombra con desenfoque y expansión */
box-shadow: 0 10px 20px 5px rgba(0,0,0,0.2);

/* Sombra interior */
box-shadow: inset 0 0 10px #000000;

/* Múltiples sombras (separadas por comas) */
box-shadow: 3px 3px 5px black, inset 0 0 10px blue;</pre>
              
              <h4>Border Radius:</h4>
              <p>La propiedad <code>border-radius</code> redondea las esquinas de un elemento.</p>
              
              <h4>Sintaxis de border-radius:</h4>
              <pre>/* Todas las esquinas iguales */
border-radius: 10px;

/* Esquinas individuales (superior-izquierda, superior-derecha, inferior-derecha, inferior-izquierda) */
border-radius: 10px 20px 30px 40px;

/* Esquinas elípticas (horizontal/vertical) */
border-radius: 50% / 20%;</pre>
              
              <h4>Combinación de efectos:</h4>
              <pre>.elemento {
  background: white;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  border-radius: 10px;
  margin: 20px;
}</pre>`,
              en: `<h3>🔶 Shadows and Borders in CSS</h3>
              <p>CSS offers properties to add shadow effects and rounded corners to elements.</p>
              
              <h4>Box Shadow:</h4>
              <p>The <code>box-shadow</code> property adds a shadow around an element.</p>
              <pre>box-shadow: offsetX offsetY blurRadius spreadRadius color;</pre>
              
              <h4>Box-shadow parameters:</h4>
              <ul>
                  <li><strong>offsetX:</strong> Horizontal offset (positive = right, negative = left)</li>
                  <li><strong>offsetY:</strong> Vertical offset (positive = down, negative = up)</li>
                  <li><strong>blurRadius:</strong> Blur radius (optional, higher value = more blur)</li>
                  <li><strong>spreadRadius:</strong> Shadow spread (optional, positive = expand, negative = contract)</li>
                  <li><strong>color:</strong> Shadow color</li>
                  <li><strong>inset:</strong> Optional keyword for inner shadow</li>
              </ul>
              
              <h4>Box-shadow examples:</h4>
              <pre>/* Basic shadow */
box-shadow: 5px 5px 5px black;

/* Shadow with blur and spread */
box-shadow: 0 10px 20px 5px rgba(0,0,0,0.2);

/* Inner shadow */
box-shadow: inset 0 0 10px #000000;

/* Multiple shadows (comma-separated) */
box-shadow: 3px 3px 5px black, inset 0 0 10px blue;</pre>
              
              <h4>Border Radius:</h4>
              <p>The <code>border-radius</code> property rounds the corners of an element.</p>
              
              <h4>Border-radius syntax:</h4>
              <pre>/* All corners equal */
border-radius: 10px;

/* Individual corners (top-left, top-right, bottom-right, bottom-left) */
border-radius: 10px 20px 30px 40px;

/* Elliptical corners (horizontal/vertical) */
border-radius: 50% / 20%;</pre>
              
              <h4>Combining effects:</h4>
              <pre>.element {
  background: white;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  border-radius: 10px;
  margin: 20px;
}</pre>`
          },
          hint: {
              es: 'Usa box-shadow y border-radius',
              en: 'Use box-shadow and border-radius'
          },
          validation: (css) => css.includes('box-shadow') && css.includes('border-radius')
      },
      {
          id: 'advanced-grid',
          name: {
              es: '6. Grid avanzado',
              en: '6. Advanced Grid'
          },
          html: '<div class="advanced-grid"><div class="header">Header</div><div class="grid-sidebar">Sidebar</div><div class="main">Main</div><div class="footer">Footer</div></div>',
          targetCSS: '.advanced-grid { display: grid; grid-template-areas: "header header" "grid-sidebar main" "footer footer"; grid-template-rows: auto 1fr auto; gap: 10px; height: 300px; } .header { grid-area: header; background: #ff6b6b; } .grid-sidebar { grid-area: grid-sidebar; background: #4ecdc4; } .main { grid-area: main; background: #45b7d1; } .footer { grid-area: footer; background: #96ceb4; } .advanced-grid div { padding: 20px; color: white; text-align: center; }',
          instructions: {
              es: 'Crea un layout con grid-template-areas',
              en: 'Create a layout using grid-template-areas'
          },
          theory: {
              es: `<h3>🗺️ Grid Layout Avanzado</h3>
              <p>CSS Grid ofrece funcionalidades avanzadas para crear layouts complejos, como <code>grid-template-areas</code>.</p>
              
              <h4>Grid Template Areas:</h4>
              <p>Esta propiedad permite definir un layout usando nombres para las áreas de la cuadrícula.</p>
              
              <h4>Cómo funciona:</h4>
              <ol>
                  <li>Define las áreas con <code>grid-template-areas</code> en el contenedor</li>
                  <li>Asigna elementos a esas áreas con <code>grid-area</code></li>
              </ol>
              
              <h4>Sintaxis:</h4>
              <pre>grid-template-areas:
  "header header header"
  "grid-sidebar main main"
  "footer footer footer";</pre>
              
              <p>Cada string representa una fila, y cada palabra dentro de la string representa una celda. Las palabras repetidas crean áreas que abarcan múltiples celdas.</p>
              
              <h4>Asignación de áreas:</h4>
              <pre>.header { grid-area: header; }
.grid-sidebar { grid-area: grid-sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }</pre>
              
              <h4>Espacios vacíos:</h4>
              <p>Puedes usar un punto (<code>.</code>) para representar celdas vacías:</p>
              <pre>grid-template-areas:
  "header header header"
  "grid-sidebar main ."
  "footer footer footer";</pre>
              
              <h4>Combinación con otras propiedades:</h4>
              <pre>.container {
  display: grid;
  grid-template-areas:
    "header header"
    "grid-sidebar main"
    "footer footer";
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 200px 1fr;
  gap: 10px;
  height: 100vh;
}</pre>
              
              <h4>Ventajas:</h4>
              <ul>
                  <li>Layout visual y fácil de entender</li>
                  <li>Reorganización sencilla del layout</li>
                  <li>Adaptable a diferentes tamaños de pantalla con media queries</li>
              </ul>
              
              <h4>Ejemplo completo:</h4>
              <pre>.advanced-grid {
  display: grid;
  grid-template-areas:
    "header header"
    "grid-sidebar main"
    "footer footer";
  grid-template-rows: auto 1fr auto;
  gap: 10px;
  height: 300px;
}

.header { grid-area: header; background: #ff6b6b; }
.grid-sidebar { grid-area: grid-sidebar; background: #4ecdc4; }
.main { grid-area: main; background: #45b7d1; }
.footer { grid-area: footer; background: #96ceb4; }

.advanced-grid div {
  padding: 20px;
  color: white;
  text-align: center;
}</pre>`,
              en: `<h3>🗺️ Advanced Grid Layout</h3>
              <p>CSS Grid offers advanced features for creating complex layouts, such as <code>grid-template-areas</code>.</p>
              
              <h4>Grid Template Areas:</h4>
              <p>This property allows you to define a layout using named areas in the grid.</p>
              
              <h4>How it works:</h4>
              <ol>
                  <li>Define areas with <code>grid-template-areas</code> on the container</li>
                  <li>Assign elements to those areas with <code>grid-area</code></li>
              </ol>
              
              <h4>Syntax:</h4>
              <pre>grid-template-areas:
  "header header header"
  "grid-sidebar main main"
  "footer footer footer";</pre>
              
              <p>Each string represents a row, and each word within the string represents a cell. Repeated words create areas that span multiple cells.</p>
              
              <h4>Area assignment:</h4>
              <pre>.header { grid-area: header; }
.grid-sidebar { grid-area: grid-sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }</pre>
              
              <h4>Empty spaces:</h4>
              <p>You can use a dot (<code>.</code>) to represent empty cells:</p>
              <pre>grid-template-areas:
  "header header header"
  "grid-sidebar main ."
  "footer footer footer";</pre>
              
              <h4>Combining with other properties:</h4>
              <pre>.container {
  display: grid;
  grid-template-areas:
    "header header"
    "grid-sidebar main"
    "footer footer";
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 200px 1fr;
  gap: 10px;
  height: 100vh;
}</pre>
              
              <h4>Advantages:</h4>
              <ul>
                  <li>Visual and easy to understand layout</li>
                  <li>Easy reorganization of the layout</li>
                  <li>Adaptable to different screen sizes with media queries</li>
              </ul>
              
              <h4>Complete example:</h4>
              <pre>.advanced-grid {
  display: grid;
  grid-template-areas:
    "header header"
    "grid-sidebar main"
    "footer footer";
  grid-template-rows: auto 1fr auto;
  gap: 10px;
  height: 300px;
}

.header { grid-area: header; background: #ff6b6b; }
.grid-sidebar { grid-area: grid-sidebar; background: #4ecdc4; }
.main { grid-area: main; background: #45b7d1; }
.footer { grid-area: footer; background: #96ceb4; }

.advanced-grid div {
  padding: 20px;
  color: white;
  text-align: center;
}</pre>`
          },
          hint: {
              es: 'Usa grid-template-areas y grid-area',
              en: 'Use grid-template-areas and grid-area'
          },
          validation: (css) => css.includes('grid-template-areas') && css.includes('grid-area')
      },
      {
          id: 'css-variables',
          name: {
              es: '7. Variables CSS',
              en: '7. CSS Variables'
          },
          html: '<div class="theme"><div class="card">Tarjeta con tema</div><div class="card accent">Tarjeta con acento</div></div>',
          targetCSS: ':root { --primary-color: #3498db; --accent-color: #e74c3c; --text-color: #333; --card-padding: 20px; --border-radius: 8px; } .theme { padding: 30px; background-color: #f5f5f5; } .card { background-color: white; color: var(--text-color); padding: var(--card-padding); margin: 10px; border-radius: var(--border-radius); border-left: 4px solid var(--primary-color); } .accent { border-left-color: var(--accent-color); }',
          instructions: {
              es: 'Crea un sistema de temas usando variables CSS',
              en: 'Create a theme system using CSS variables'
          },
          theory: {
              es: `<h3>🌈 Variables CSS (Propiedades personalizadas)</h3>
              <p>Las variables CSS, también conocidas como propiedades personalizadas, permiten almacenar valores específicos para reutilizarlos en toda la hoja de estilos.</p>
              
              <h4>Declaración de variables:</h4>
              <p>Las variables se declaran usando el prefijo <code>--</code> y generalmente se definen en el selector <code>:root</code> para acceso global:</p>
              <pre>:root {
  --primary-color: #3498db;
  --accent-color: #e74c3c;
  --spacing-unit: 8px;
  --font-size-base: 16px;
}</pre>
              
              <h4>Uso de variables:</h4>
              <p>Se accede a las variables con la función <code>var()</code>:</p>
              <pre>.elemento {
  color: var(--primary-color);
  margin: var(--spacing-unit);
  font-size: var(--font-size-base);
}</pre>
              
              <h4>Valores de respaldo:</h4>
              <p>Puedes proporcionar un valor de respaldo en caso de que la variable no esté definida:</p>
              <pre>color: var(--primary-color, blue);</pre>
              
              <h4>Ámbito de las variables:</h4>
              <p>Las variables respetan la cascada y la herencia de CSS:</p>
              <pre>:root { --color: blue; }
.contenedor { --color: red; }
/* Los elementos dentro de .contenedor usarán --color: red */</pre>
              
              <h4>Modificación dinámica:</h4>
              <p>Las variables pueden modificarse con JavaScript:</p>
              <pre>// Obtener valor
getComputedStyle(document.documentElement).getPropertyValue('--primary-color');

// Establecer valor
document.documentElement.style.setProperty('--primary-color', '#ff0000');</pre>
              
              <h4>Casos de uso:</h4>
              <ul>
                  <li><strong>Temas:</strong> Cambiar entre modo claro/oscuro</li>
                  <li><strong>Consistencia:</strong> Mantener colores, espaciados y tamaños consistentes</li>
                  <li><strong>Responsive design:</strong> Cambiar valores según el tamaño de pantalla</li>
              </ul>
              
              <h4>Ejemplo de sistema de temas:</h4>
              <pre>:root {
  --primary-color: #3498db;
  --accent-color: #e74c3c;
  --text-color: #333;
  --card-padding: 20px;
  --border-radius: 8px;
}

.dark-theme {
  --primary-color: #2980b9;
  --accent-color: #c0392b;
  --text-color: #f5f5f5;
}

.card {
  background-color: white;
  color: var(--text-color);
  padding: var(--card-padding);
  border-radius: var(--border-radius);
  border-left: 4px solid var(--primary-color);
}

.accent {
  border-left-color: var(--accent-color);
}</pre>`,
              en: `<h3>🌈 CSS Variables (Custom Properties)</h3>
              <p>CSS variables, also known as custom properties, allow you to store specific values to reuse throughout your stylesheet.</p>
              
              <h4>Declaring variables:</h4>
              <p>Variables are declared using the <code>--</code> prefix and are typically defined in the <code>:root</code> selector for global access:</p>
              <pre>:root {
  --primary-color: #3498db;
  --accent-color: #e74c3c;
  --spacing-unit: 8px;
  --font-size-base: 16px;
}</pre>
              
              <h4>Using variables:</h4>
              <p>Variables are accessed with the <code>var()</code> function:</p>
              <pre>.element {
  color: var(--primary-color);
  margin: var(--spacing-unit);
  font-size: var(--font-size-base);
}</pre>
              
              <h4>Fallback values:</h4>
              <p>You can provide a fallback value in case the variable isn't defined:</p>
              <pre>color: var(--primary-color, blue);</pre>
              
              <h4>Variable scope:</h4>
              <p>Variables respect CSS cascade and inheritance:</p>
              <pre>:root { --color: blue; }
.container { --color: red; }
/* Elements inside .container will use --color: red */</pre>
              
              <h4>Dynamic modification:</h4>
              <p>Variables can be modified with JavaScript:</p>
              <pre>// Get value
getComputedStyle(document.documentElement).getPropertyValue('--primary-color');

// Set value
document.documentElement.style.setProperty('--primary-color', '#ff0000');</pre>
              
              <h4>Use cases:</h4>
              <ul>
                  <li><strong>Theming:</strong> Switching between light/dark modes</li>
                  <li><strong>Consistency:</strong> Maintaining consistent colors, spacing, and sizes</li>
                  <li><strong>Responsive design:</strong> Changing values based on screen size</li>
              </ul>
              
              <h4>Theme system example:</h4>
              <pre>:root {
  --primary-color: #3498db;
  --accent-color: #e74c3c;
  --text-color: #333;
  --card-padding: 20px;
  --border-radius: 8px;
}

.dark-theme {
  --primary-color: #2980b9;
  --accent-color: #c0392b;
  --text-color: #f5f5f5;
}

.card {
  background-color: white;
  color: var(--text-color);
  padding: var(--card-padding);
  border-radius: var(--border-radius);
  border-left: 4px solid var(--primary-color);
}

.accent {
  border-left-color: var(--accent-color);
}</pre>`
          },
          hint: {
              es: 'Usa :root para definir variables con -- y accede a ellas con var(--nombre-variable)',
              en: 'Use :root to define variables with -- and access them with var(--variable-name)'
          },
          validation: (css) => css.includes(':root') && css.includes('--') && css.includes('var(')
      }
  ],
  exercises: [
   
  ]
};