# Definiciones del Proyecto — Sitio de Juegos Educativos

**Versión:** 1.0
**Fecha:** 30 de agosto de 2026
**Estado:** definiciones aprobadas, pendiente de implementación

---

## 1. Objetivo

Construir un sitio web de juegos educativos para un niño de **5 a 6 años**, publicado gratuitamente en GitHub Pages, que refuerce de forma lúdica el aprendizaje de **matemática**, **lenguaje**, **memoria** y **lógica**.

El sitio debe poder usarse sin supervisión constante de un adulto: el niño entra, elige un juego con un dibujo y juega. No debe requerir leer instrucciones largas, ni escribir, ni tomar decisiones de configuración.

### Qué NO es este proyecto

- No es una plataforma con cuentas de usuario, login ni servidor.
- No recolecta datos personales ni envía información a ningún servicio externo.
- No tiene publicidad, enlaces externos, ni compras.
- No tiene chat, comentarios ni contenido generado por terceros.

---

## 2. Perfil del usuario y sus consecuencias de diseño

Un niño de 5–6 años está en transición: reconoce letras y números, empieza a leer palabras cortas, cuenta hasta 20–30, y tiene una capacidad de atención de 5 a 10 minutos por actividad.

| Característica del niño | Consecuencia obligatoria en el diseño |
|---|---|
| Aún no lee con fluidez | Los íconos y colores mandan. Todo texto debe tener respaldo en voz y en imagen. |
| Motricidad fina en desarrollo | Objetivos táctiles grandes (mínimo 64×64 px, ideal 88×88 px), separados entre sí. Nada de arrastres de precisión. |
| Se frustra rápido con el error | Nunca se pierde. El error no resta puntos ni reinicia; solo invita a reintentar. |
| Atención corta | Partidas de 2 a 4 minutos. Nunca más de 10 rondas por sesión de juego. |
| Memoria de trabajo limitada | Una sola instrucción a la vez, siempre visible o repetible con un botón. |
| Aprende repitiendo | Los juegos deben ser rejugables con contenido aleatorio, no una secuencia fija. |
| No distingue publicidad de contenido | Cero elementos externos, cero navegación fuera del sitio. |

---

## 3. Principios pedagógicos

1. **Error sin castigo.** Una respuesta incorrecta produce una animación suave y un sonido neutro, y el elemento vuelve a su lugar. Nunca aparece una X roja grande, un sonido de fracaso, ni se pierde progreso.
2. **Refuerzo inmediato y concreto.** Cada acierto se celebra al instante (sonido alegre, animación, estrella). El niño no espera al final para saber si va bien.
3. **Dificultad progresiva dentro del juego.** Cada juego tiene 3 niveles (Fácil / Medio / Difícil) que amplían el rango numérico o la cantidad de elementos, no la velocidad ni la presión.
4. **Sin cronómetro visible.** No se mide tiempo. La presión temporal genera ansiedad y no aporta aprendizaje a esta edad.
5. **Un solo objetivo de aprendizaje por juego.** Cada juego entrena una sola habilidad concreta y declarada.
6. **Autonomía.** El niño puede entrar, jugar y salir sin ayuda. El botón de volver al menú está siempre en el mismo lugar.
7. **Contenido en español neutro**, con vocabulario cotidiano y concreto (animales, frutas, objetos de casa).

---

## 4. Principios de interfaz

- **Idioma de la interfaz:** español.
- **Dispositivos objetivo:** tablet táctil (prioridad 1) y PC con mouse (prioridad 2). El diseño es *táctil primero*; el mouse funciona como caso derivado.
- **Orientación:** horizontal (landscape) preferente. En vertical el sitio funciona pero muestra un aviso amable sugiriendo girar el dispositivo.
- **Sin teclado.** Ningún juego requiere escribir. Toda entrada es tocar o arrastrar.
- **Tipografía:** grande y redondeada, mínimo 24 px en textos de juego, 32 px en instrucciones. Fuente del sistema sin serifas para máxima compatibilidad y cero descargas.
- **Color:** paleta alegre y saturada, con alto contraste entre elemento y fondo. **El color nunca es la única señal**: siempre acompañado de forma, ícono o posición (por daltonismo).
- **Animaciones:** suaves y cortas (150–400 ms). Se respeta `prefers-reduced-motion`.
- **Cero scroll dentro de un juego.** Todo el juego cabe en una pantalla.
- **Navegación:** solo dos niveles — Menú principal → Juego. Siempre un botón grande de "🏠 Inicio" arriba a la izquierda y "🔊" para repetir la instrucción hablada.

---

## 5. Restricciones técnicas del servidor

GitHub Pages es **hosting de archivos estáticos**. Esto define todo lo demás:

| Puede | No puede |
|---|---|
| Servir HTML, CSS, JS, imágenes, audio, fuentes | Ejecutar código de servidor (Node, PHP, Python) |
| Servir sobre HTTPS con dominio gratuito | Usar base de datos |
| Servir un sitio de hasta 1 GB | Procesar formularios o guardar datos del lado servidor |
| Rutas y archivos públicos | Ocultar secretos o claves de API |

**Consecuencias asumidas:**
- Toda la lógica corre en el navegador del niño.
- El progreso se guarda en `localStorage` del propio dispositivo (no se sincroniza entre dispositivos, y eso es aceptable).
- El sitio funciona offline una vez cargado, si se agrega un Service Worker (fase posterior, opcional).

---

## 6. Stack técnico

**Decisión: HTML5 + CSS3 + JavaScript (ES6+) puro. Sin frameworks, sin build, sin dependencias, sin Node.**

### Justificación

| Criterio | HTML/CSS/JS puro | Vite + React |
|---|---|---|
| Instalaciones en el equipo | **Ninguna** | Node ~110 MB + node_modules ~200 MB |
| Paso de build antes de publicar | **No** | Sí |
| Abrir un juego con doble clic para probar | **Sí** | No (requiere dev server) |
| Deploy | **`git push`** | Build + push, o GitHub Actions |
| Mantenimiento a 3 años | **Nulo** | Dependencias que caducan, vulnerabilidades, migraciones |
| Peso total del proyecto | **< 5 MB** | > 200 MB en disco local |
| Complejidad justificada por la escala | Sí (juegos de 150–400 líneas) | No |

Cada juego es autocontenido y simple. Un framework agregaría un paso de build, cientos de megabytes y una superficie de mantenimiento sin ningún beneficio a esta escala.

**Reevaluar esta decisión solo si:** el sitio supera ~30 juegos, o se agregan perfiles de múltiples niños con estadísticas comparadas, o se necesita compartir estado complejo entre pantallas.

### Herramientas necesarias

- **Git** (ya se usa para publicar) — obligatorio.
- **Un navegador moderno** — obligatorio.
- **VS Code + extensión Live Server** — opcional, solo por comodidad de recarga automática.

### APIs del navegador que se van a usar

| API | Para qué | Fallback |
|---|---|---|
| `localStorage` | Guardar progreso, estrellas y último nivel | Si falla, el juego funciona sin guardar |
| `SpeechSynthesis` (Web Speech) | **Leer las instrucciones en voz alta en español**, sin archivos de audio | Si no está disponible, se muestra el texto |
| `Web Audio API` | Generar sonidos de acierto/error por síntesis, sin archivos | Silencio |
| Pointer Events | Arrastrar y soltar unificado para dedo y mouse | — |
| `prefers-reduced-motion` | Reducir animaciones | — |

> Usar `SpeechSynthesis` y `Web Audio` en lugar de archivos de audio elimina megabytes de assets y el trabajo de grabar voces. La voz en español está instalada de fábrica en Windows, Android e iOS.

### Estrategia de imágenes

**Los gráficos se construyen con emoji y SVG en línea, no con archivos de imagen.**

- **Emoji** (🍎 🐶 🚗 ⭐) para objetos, animales y frutas: son coloridos, escalables, universales, pesan cero y se ven bien en cualquier tamaño.
- **SVG en línea** para fichas de dominó, tarjetas, marcos y formas geométricas.
- Archivos PNG/SVG solo si más adelante se decide un set gráfico propio.

Esto mantiene el repositorio en pocos cientos de kilobytes y elimina por completo el problema de licencias de imágenes.

---

## 7. Convenciones de código y archivos

Reglas que evitan errores reales al publicar en GitHub Pages:

1. **Nombres de archivos y carpetas: minúsculas, sin espacios, sin acentos, sin ñ.** Usar guiones. Ejemplo: `contar-bichitos/`, no `Contar Bichitos/` ni `contar-bichítos/`.
   > *Motivo:* GitHub Pages distingue mayúsculas de minúsculas; Windows no. Un `Index.html` que funciona local da 404 al publicar.
2. **Rutas siempre relativas** (`../css/base.css`), nunca absolutas (`/css/base.css`).
   > *Motivo:* el sitio vive en `usuario.github.io/repo/`, no en la raíz del dominio.
3. **Un archivo `index.html` por juego**, en su propia carpeta.
4. **JavaScript en módulos ES** (`<script type="module">`), sin variables globales.
5. **Código y comentarios en español**, para que el proyecto sea legible por quien lo mantenga.
6. **Codificación UTF-8** declarada en todos los HTML (`<meta charset="utf-8">`).
7. **Sin dependencias externas de ningún CDN.** Todo lo que el sitio necesita está en el repositorio.

---

## 8. Estructura de carpetas

```
webproject/
├── index.html                  Menú principal con las tarjetas de juegos
├── DEFINICIONES.md             Este documento
├── README.md                   Descripción y cómo publicar
├── .nojekyll                   Evita que GitHub Pages procese el sitio con Jekyll
│
├── css/
│   ├── base.css                Variables de color, tipografía, reset, botones
│   ├── menu.css                Estilos del menú principal
│   └── juego.css               Estilos compartidos por todos los juegos
│
├── js/
│   ├── core/
│   │   ├── audio.js            Voz (SpeechSynthesis) y sonidos (Web Audio)
│   │   ├── progreso.js         Lectura/escritura de localStorage
│   │   ├── ui.js               Cabecera, modal de fin de partida, estrellas
│   │   ├── aleatorio.js        Barajar, elegir sin repetir, rangos
│   │   └── arrastrar.js        Arrastrar y soltar táctil + mouse unificado
│   ├── datos/
│   │   ├── palabras.js         Banco de palabras con su emoji y sílabas
│   │   └── objetos.js          Banco de objetos contables con su emoji
│   └── menu.js                 Lógica del menú principal
│
└── juegos/
    ├── memoria-pares/
    │   ├── index.html
    │   └── juego.js
    ├── contar-bichitos/
    ├── sumas-frutas/
    ├── mas-o-menos/
    ├── domino-numeros/
      ├── numeros-hasta-50/
      ├── numeros-hasta-100/
    ├── caza-letras/
    ├── forma-la-palabra/
    ├── silabas/
    ├── secuencia-colores/
    ├── el-intruso/
    ├── completa-patron/
      ├── empareja-sombras/
      └── ingles-parejas/
```

---

## 9. Arquitectura común de un juego

Todos los juegos comparten el mismo esqueleto para que agregar uno nuevo sea copiar y adaptar:

```
1. Pantalla de nivel   → tres botones grandes: Fácil / Medio / Difícil
2. Instrucción         → texto grande + voz automática + botón 🔊 para repetir
3. Ronda               → el niño responde tocando o arrastrando
4. Retroalimentación   → acierto: sonido + animación + estrella
                          error:   temblor suave + el elemento vuelve, sin penalización
5. Repetir 6 a 10 rondas
6. Pantalla final      → estrellas ganadas, "Jugar otra vez" y "🏠 Inicio"
```

### Contrato que cumple cada juego

- Expone una función `iniciar(nivel)` y una `terminar()`.
- Guarda su progreso llamando a `progreso.guardar(idJuego, { estrellas, nivel })`.
- No manipula el DOM fuera de su contenedor `#juego`.
- Funciona igual con dedo y con mouse.
- Cabe en una pantalla sin scroll a 1024×600 (tablet horizontal típica).

---

## 10. Catálogo de juegos

### Área: Matemática

#### 10.1 Contar Bichitos
- **Objetivo de aprendizaje:** conteo uno a uno y reconocimiento de la cifra.
- **Mecánica:** aparecen N animalitos dispersos. El niño toca los tres números grandes de abajo y elige el correcto.
- **Niveles:** Fácil 1–5 · Medio 1–10 · Difícil 1–20.
- **Ayuda:** al tocar cada bichito, este se marca y se escucha el número en voz alta.

#### 10.2 Sumas con Frutas
- **Objetivo:** suma con apoyo visual concreto.
- **Mecánica:** dos canastas con frutas (ej. 🍎🍎🍎 + 🍎🍎). El niño elige el resultado entre tres opciones.
- **Niveles:** Fácil resultado ≤ 5 · Medio ≤ 10 · Difícil ≤ 10 con resta incluida.

#### 10.3 ¿Cuál tiene más?
- **Objetivo:** comparación de cantidades (mayor, menor, igual).
- **Mecánica:** dos grupos de objetos. El niño toca el grupo que tiene más. Si son iguales, toca el signo "=".
- **Niveles:** Fácil diferencia grande y ≤ 5 · Medio ≤ 10 · Difícil diferencia de 1 y ≤ 20.

#### 10.4 Dominó de Números
- **Objetivo:** correspondencia entre cantidad de puntos y cifra; noción de emparejar.
- **Mecánica:** una fila de fichas de dominó en la mesa y tres fichas en la mano. El niño arrastra la ficha cuyo extremo coincide con el de la mesa. En Difícil, un extremo muestra puntos y el otro la cifra escrita.
- **Niveles:** Fácil 0–3 puntos · Medio 0–6 puntos · Difícil puntos contra cifra.

#### 10.4b Números hasta 50
- **Objetivo:** lectura y reconocimiento de números de dos cifras, con foco en las decenas exactas (10, 20, 30, 40, 50) y los números irregulares del 11 al 15, que son los que más cuesta memorizar a esta edad.
- **Mecánica:** se muestran grupos de diez puntos (una fila por cada decena, más un resto de un color distinto) representando un número. El niño cuenta los grupos y toca la cifra correcta entre las opciones.
- **Niveles:** Fácil 1–20 · Medio 1–35 · Difícil 1–50.
- **Nota:** el número a adivinar se elige con más frecuencia entre las decenas exactas y el rango 11–15 que el resto, para dar más práctica justo donde más se necesita.

#### 10.4c Misión 100
- **Objetivo:** comprender los números del 1 al 100 relacionando su nombre, orden, cantidad y composición en decenas y unidades.
- **Mecánica:** rondas breves que alternan entre reconocer una cantidad agrupada en decenas y unidades, identificar un número escuchado, completar una secuencia, elegir el anterior o siguiente y comparar dos números.
- **Niveles:** Fácil 1–30 · Medio 1–60 · Difícil 1–100.
- **Refuerzo:** equivocarse no reduce las estrellas; cada partida completada recibe la recompensa completa.

#### 10.5 La Tiendita
- **Objetivo:** practicar sumas y relacionar precios con cantidades de monedas.
- **Mecánica:** observar dos productos con sus precios y elegir cuántas monedas se necesitan para comprarlos juntos.
- **Niveles:** Fácil total hasta 5 · Medio hasta 10 · Difícil hasta 20.

### Área: Lenguaje

#### 10.6 Caza-Letras
- **Objetivo:** reconocer la letra inicial de una palabra.
- **Mecánica:** se muestra un dibujo (🐘) y se escucha su nombre. El niño toca, entre varias letras grandes, la que empieza la palabra.
- **Niveles:** Fácil 3 opciones muy distintas · Medio 4 opciones · Difícil 4 opciones con letras confundibles (b/d, p/q, m/n).

#### 10.7 Forma la Palabra
- **Objetivo:** composición de palabras cortas letra por letra.
- **Mecánica:** un dibujo y casillas vacías debajo. El niño arrastra las letras desordenadas a su casilla. Las casillas correctas se fijan y no se pueden mover.
- **Niveles:** Fácil 3 letras (SOL, PAN) · Medio 4 letras (CASA, GATO) · Difícil 5 letras (PERRO, LIBRO).

#### 10.8 Sílabas
- **Objetivo:** conciencia silábica, base de la lectura fluida.
- **Mecánica:** un dibujo y dos o tres bloques de sílabas mezclados con distractores. El niño toca las sílabas en orden para formar la palabra, escuchándolas al tocarlas.
- **Niveles:** Fácil 2 sílabas · Medio 3 sílabas · Difícil 3 sílabas con distractores parecidos.

#### 10.9 Cazadora de Rimas
- **Objetivo:** reconocer palabras que comparten sonidos finales y fortalecer la conciencia fonológica.
- **Mecánica:** escuchar o leer una palabra y elegir, entre dibujos y palabras, la que rima con ella.
- **Niveles:** Fácil 3 opciones · Medio y Difícil 4 opciones.

### Área: Memoria y lógica

#### 10.10 Memoria de Pares *(juego piloto)*
- **Objetivo:** memoria visual de trabajo y atención sostenida.
- **Mecánica:** tarjetas boca abajo. El niño destapa dos; si coinciden quedan destapadas con una animación de celebración, si no se vuelven a tapar.
- **Niveles:** Fácil 3 pares (6 tarjetas) · Medio 6 pares (12) · Difícil 8 pares (16).
- **Variantes de contenido:** pares idénticos (Fácil), animal con su cría o número con su cantidad (Difícil).

#### 10.11 Secuencia de Colores
- **Objetivo:** memoria secuencial y atención auditiva/visual.
- **Mecánica:** cuatro botones grandes de colores se iluminan con un sonido propio en una secuencia; el niño la repite. Cada ronda agrega un paso.
- **Niveles:** Fácil hasta 4 pasos · Medio hasta 6 · Difícil hasta 8.
- **Nota:** se puede repetir la secuencia con el botón 🔊 sin perder la ronda.

#### 10.12 El Intruso
- **Objetivo:** clasificación y categorización.
- **Mecánica:** cuatro elementos, tres de una categoría y uno ajeno (tres frutas y un auto). El niño toca el que no pertenece.
- **Niveles:** Fácil categorías muy distintas · Medio categorías cercanas · Difícil por atributo (todos rojos menos uno).

#### 10.13 Completa el Patrón
- **Objetivo:** reconocimiento de patrones y razonamiento inductivo.
- **Mecánica:** una secuencia con un hueco al final (🔴🔵🔴🔵❓). El niño arrastra la pieza correcta.
- **Niveles:** Fácil patrón AB · Medio ABC · Difícil AABB y hueco en el medio.

#### 10.14 Empareja Sombras
- **Objetivo:** percepción visual y correspondencia forma-silueta.
- **Mecánica:** una columna de objetos y otra de siluetas negras desordenadas. El niño arrastra cada objeto sobre su sombra.
- **Niveles:** Fácil 3 pares · Medio 4 · Difícil 5 con siluetas parecidas.

#### 10.15 Rompecabezas 3x3
- **Objetivo:** percepción visual, razonamiento espacial y relación entre partes y todo.
- **Mecánica:** completar una de varias ilustraciones locales de nueve piezas, usando el mouse para arrastrarlas al tablero o seleccionando una pieza y luego su casilla. La imagen de referencia se puede consultar cuando se necesite.
- **Audio:** no reproduce instrucciones habladas; las instrucciones permanecen visibles en pantalla.
- **Reglas:** sin cronómetro ni penalizaciones; las piezas colocadas correctamente quedan fijas y completar el tablero otorga estrellas.

#### 10.16 Ordena la Historia
- **Objetivo:** desarrollar comprensión temporal, secuenciación y narración.
- **Mecánica:** ordenar escenas ilustradas para contar una historia desde el principio; se puede borrar el orden y volver a intentarlo antes de revisar.
- **Niveles:** Fácil 3 escenas · Medio y Difícil 4 escenas.

### Área: Inglés

#### 10.17 Palabras en Inglés
- **Objetivo:** vocabulario básico en inglés (animales, comida, partes de la casa) asociando dibujo con palabra escrita, con apoyo de pronunciación.
- **Mecánica:** el niño arrastra cada dibujo hasta la tarjeta con su nombre en inglés. Cada tarjeta tiene un botón 🔊 que pronuncia la palabra en inglés al tocarlo (voz en `en-US`, separada de la voz en español del resto del sitio).
- **Niveles:** Fácil 3 pares por ronda (2 rondas) · Medio 3 pares (3 rondas) · Difícil 4 pares (3 rondas).
- **Riesgo conocido:** depende de que el navegador tenga una voz en inglés instalada, lo cual es menos seguro aún que la voz en español ya documentada en §17 para la tablet Huawei. Si falla, la palabra sigue visible por escrito en la tarjeta, así que el juego se puede completar igual, solo sin la pronunciación.

---

## 11. Progreso y recompensa

- **Moneda única: estrellas ⭐.** Se ganan de 1 a 3 por partida completada, según los aciertos al primer intento. **Nunca se pierden estrellas.**
- Cada tarjeta del menú muestra las estrellas acumuladas en ese juego.
- El menú muestra un contador total arriba.
- El progreso se guarda en `localStorage` bajo una única clave `juegos-progreso`, con versión de esquema para poder migrar sin romper.
- **No hay ranking, ni comparación con otros, ni racha diaria, ni nada que genere presión.**

---

## 12. Accesibilidad

- Contraste mínimo AA (4.5:1) en todo texto.
- El color nunca es la única señal de estado.
- Objetivos táctiles de 64 px como mínimo absoluto, 88 px como objetivo.
- Todas las instrucciones disponibles en voz.
- `prefers-reduced-motion` respetado: se desactivan animaciones no esenciales.
- El sitio funciona con el zoom del navegador hasta 200%.

---

## 13. Publicación en GitHub Pages

1. Repositorio público en GitHub (por ejemplo `juegos-educativos`).
2. Archivo `.nojekyll` en la raíz, para que GitHub no intente procesar el sitio con Jekyll.
3. En **Settings → Pages**, origen: rama `main`, carpeta `/ (root)`.
4. El sitio queda disponible en `https://<usuario>.github.io/juegos-educativos/`.
5. Cada `git push` a `main` republica automáticamente en 1–2 minutos.
6. **Sin GitHub Actions, sin build, sin secretos.**

### Verificación obligatoria post-publicación

- [ ] El menú carga y se ven todas las tarjetas.
- [ ] Cada juego abre y se puede completar una partida entera.
- [ ] Las rutas relativas funcionan (ningún 404 en la consola).
- [ ] La voz en español funciona en la tablet real.
- [ ] El progreso se guarda al cerrar y reabrir el navegador.
- [ ] Probado en la tablet real, en horizontal, con el dedo.

---

## 14. Plan de trabajo por fases

| Fase | Contenido | Resultado |
|---|---|---|
| **0** | Este documento | Definiciones aprobadas |
| **1** | Estructura base: `index.html`, `css/base.css`, `js/core/*`, `.nojekyll`, `README.md` | Menú navegable con tarjetas (juegos aún vacíos) |
| **2** | **Juego piloto: Memoria de Pares** completo | Valida el patrón: motor, estilo, voz, sonidos, estrellas, guardado |
| **3** | **Publicación en GitHub Pages y prueba en la tablet real** | Se corrigen problemas de tamaño, táctil y voz antes de escalar |
| **4** | Matemática: Contar Bichitos, Sumas con Frutas, ¿Cuál tiene más? | Área de matemática completa |
| **5** | Lenguaje: Caza-Letras, Forma la Palabra, Sílabas | Área de lenguaje completa |
| **6** | Arrastrar y soltar: Dominó de Números, Empareja Sombras, Completa el Patrón | Mecánica de arrastre consolidada |
| **7** | Lógica: Secuencia de Colores, El Intruso, Rompecabezas 3x3 | Catálogo completo |
| **8** | *(Opcional)* Service Worker para uso sin conexión | El sitio funciona offline en la tablet |

> **La fase 3 es deliberadamente temprana.** Probar en el dispositivo real con el niño antes de construir doce juegos evita rehacer todo por un problema de tamaño de botones o de voz.

---

## 15. Definición de "juego terminado"

Un juego se considera listo cuando:

- [ ] Tiene sus 3 niveles funcionando.
- [ ] La instrucción se lee en voz alta al empezar y se puede repetir con 🔊.
- [ ] El acierto y el error tienen retroalimentación clara, y el error no penaliza.
- [ ] Entrega estrellas y las guarda en `localStorage`.
- [ ] Tiene botón 🏠 que vuelve al menú desde cualquier punto.
- [ ] Funciona con dedo en tablet y con mouse en PC.
- [ ] Cabe en una pantalla sin scroll a 1024×600.
- [ ] El contenido se genera al azar: dos partidas seguidas no son iguales.
- [ ] Probado por el niño, y pudo jugarlo sin ayuda.

---

## 16. Decisiones tomadas

| # | Decisión | Fecha |
|---|---|---|
| 1 | Stack: HTML/CSS/JS puro, sin Node, sin build, sin dependencias | 2026-08-30 |
| 2 | Hosting: GitHub Pages, rama `main`, carpeta raíz | 2026-08-30 |
| 3 | Dispositivos objetivo: tablet táctil (prioridad) y PC con mouse | 2026-08-30 |
| 4 | Idioma: español | 2026-08-30 |
| 5 | Gráficos con emoji y SVG en línea, sin archivos de imagen | 2026-08-30 |
| 6 | Voz con `SpeechSynthesis` y sonidos con `Web Audio`, sin archivos de audio | 2026-08-30 |
| 7 | Progreso en `localStorage`, sin cuentas ni servidor | 2026-08-30 |
| 8 | Sin cronómetro, sin penalización por error, sin ranking | 2026-08-30 |
| 9 | Juego piloto: Memoria de Pares | 2026-08-30 |
| 10 | Nombre del sitio y repositorio: **Juegos Infantiles** (`juegos-infantiles`) | 2026-08-30 |
| 11 | Dispositivo real de prueba: tablet Android Huawei, ~5 años de antigüedad (comprada ~2021) | 2026-08-30 |
| 12 | Se agrega una 4ª área, **Inglés**, con su propio color (`--color-ingles`), para vocabulario básico en inglés | 2026-08-30 |
| 13 | Feedback de acierto reforzado: un ícono ✅ grande cubre toda la pantalla brevemente en cada respuesta correcta (`JI.ui.destello`), y la pantalla final pasa de un texto sutil a un trofeo animado con "¡GANASTE!", para que el resultado sea inconfundible sin depender de que el niño lea o de que haya sonido | 2026-08-30 |

## 17. Riesgo conocido: navegador de la tablet Huawei

Una Huawei de **~2021** cae justo en o después de la salida de Huawei de los servicios de Google (mayo 2019). Es muy probable que el equipo tenga **HMS en vez de GMS**, con **Huawei Browser** (basado en Chromium, pero desactualizado) como navegador principal en lugar de Chrome, y **sin Play Store** para instalar otro.

Esto afecta directamente a dos piezas del stack elegido:

| Riesgo | Efecto si ocurre | Mitigación ya prevista en el diseño |
|---|---|---|
| `SpeechSynthesis` sin voz en español instalada, o con lista de voces vacía hasta que el usuario interactúa | El niño no escucha la instrucción | §4 exige que **todo texto tenga respaldo visual** (ícono + texto grande); la voz es una ayuda, nunca el único canal |
| Motor JS/CSS más viejo (Chromium desactualizado) | Alguna API moderna falla silenciosamente | Se evita deliberadamente todo lo experimental: solo Pointer Events, `localStorage`, Web Audio y CSS estándar, todo con soporte desde hace años |
| RAM limitada (tablets de ese segmento solían traer 2–3 GB) | Lentitud si el juego es pesado | Ya cubierto por el stack sin framework: cada juego pesa decenas de KB, no MB |

**Consecuencia práctica:** la fase 3 (publicar y probar en la tablet real) no se toca — se mantiene temprana justamente por esto. Si `SpeechSynthesis` falla en esa tablet, el juego piloto ya funciona sin voz por diseño y solo se documenta la limitación, sin rehacer nada.

## 18. Puntos abiertos

- ¿Se agrega un botón de "modo adulto" con un resumen de qué juegos usa más el niño? (Solo si se pide; agrega complejidad.)
- Modo offline con Service Worker: decidir en la fase 8 según si la tablet tiene internet estable.
