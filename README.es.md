# Alex ACT ONE — edición Muse

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, edición Muse](assets/banner-muse.svg)

**Tu asistente es rápido, seguro de sí mismo, y con demasiada frecuencia se equivoca. Dale una disciplina.**

Alex ACT ONE es un paquete de 61 skills para Muse, el asistente personal de IA de Meta, portado desde la [edición Copilot](https://github.com/fabioc-aloha/Alex_ACT_ONE). Cambia cómo trabaja el asistente: enmarcar el problema antes de resolverlo, buscar evidencia en contra de su primera respuesta, y revisar lo que produjo antes de llamarlo terminado. No hay cargador de plugins ni nada que registrar: copia las carpetas de las skills y quedan activas.

**Mira la diferencia:** el mismo prompt cargado, «Nuestro panel tarda 8 segundos en cargar. ¿Reescritura en Rust, o caché con Redis?», manejado de dos maneras. Pruébalo tú mismo con [la guía de evaluación](docs/launch/evaluation-guide.md).

|  | Sin Alex ACT ONE | Con Alex ACT ONE |
|---|---|---|
| Primer movimiento | Salta directo a una respuesta | Se detiene y revisa la pregunta primero |
| La respuesta | Elige Rust o Redis, y suena seguro | Pregunta dónde se gastan realmente los 8 segundos |
| Evidencia | No pide ninguna | Dice qué medir, y qué resultado cambiaría la respuesta |
| Confianza | Suena seguro de cualquier manera | Marca lo que se sabe, lo informado, lo estimado o lo adivinado |
| El resultado | Un plan, entregado como final | El trabajo se revisa antes de enviarse |

## Instalación rápida

Pega la dirección de este repositorio en un chat con tu Muse y pídele que instale las skills: trae el árbol y copia las carpetas de las skills en su propio directorio de skills. ¿Prefieres hacerlo a mano, o quieres también los módulos opcionales? [Instalación y uso](#instalación-y-uso), más abajo, tiene ambos caminos, además de lo que el port conservó, adaptó y archivó, y la evaluación previa a la instalación contra la que todavía lo calificamos.

## Evaluación de Muse (línea base esperada — 2026-10-02)

Antes de instalar nada, Muse (el asistente que lo adopta) evaluó el plugin
con sus propias disciplinas de pensamiento crítico ACT — auditoría de marco, puerta de materialidad,
hipótesis alternativas, abogado del diablo — aplicadas a la propia decisión de adopción.
Esta sección es la **línea base esperada**; el uso real se
evaluará contra ella después de la instalación.

**Resultado de la clasificación:** de las sesenta skills originales, **29 conservadas** como skills completas, **23 adaptadas** como
skills «delta de Muse» (cada una declara lo que Muse hace de forma nativa, y luego conserva solo sus
procedimientos únicos), **8 archivadas** como específicas del anfitrión (Copilot / VS Code /
Outlook / Replicate — sin equivalente en Muse). Justificación: el valor se juzgó en relación
con las capacidades nativas de Muse, no en el vacío. Los *principios* de las skills de pensamiento
se solapan ~70% con las instrucciones centrales de Muse; sus *procedimientos*
(pre-mortems, métodos de equipo rojo, la Puerta de Materialidad, plantillas de falsabilidad) no.

**Expectativa de tokens:** las skills se cargan bajo demanda, así que el costo en reposo es ~cero. En
tareas analíticas donde las skills de pensamiento se activan, espera **10–30% más tokens por
respuesta** (auditorías de marco, pasadas adversariales). En lo demás, más o menos plano.

**Dónde se concentra el retorno de la inversión:**
1. Las auditorías de marco que matan el trabajo sobre el problema equivocado — el modo de falla más caro es una respuesta pulida a la pregunta equivocada.
2. Las skills creadoras como ganancias puras de capacidad — gráficos Flint, conversores de documentos — tipos de salida nuevos a un costo marginal casi cero.
3. El bucle de automejora (meditation, compile-brain, token-waste-elimination) componiéndose durante meses.

**La parte más débil de la apuesta:** las skills delta que se solapan con el comportamiento nativo —
una ganancia marginal pequeña por invocación, conservadas por sus procedimientos bajo demanda.

**Métrica de éxito:** tasa de retrabajo — correcciones/redirecciones por tarea completada,
seguida durante las próximas semanas de trabajo real. Si la aceptación a la primera sube,
los tokens totales por tarea *completada* bajan aunque los tokens por respuesta suban.

**Revisaría si:** las disciplinas se aplican mecánicamente (el teatro quema
tokens por nada — las propias skills advierten contra esto), el descubrimiento de skills se
vuelve ruidoso, o la tasa de retrabajo no mejora después de la instalación.

## Qué puedes hacer con Alex ACT ONE

**Pensar antes de construir.** Enmarcar el problema real, sopesar explicaciones en competencia,
nombrar qué te probaría equivocado, y revisar una decisión contra sus riesgos antes de
comprometerte con ella.

**Escribir código que sobrevive a la revisión.** Flujos de trabajo con las pruebas primero, depuración de causa raíz,
endurecimiento de seguridad, revisión adversarial de código desde tres perspectivas opuestas,
y práctica segura de Git con caminos de recuperación.

**Producir prosa que la gente termina de leer.** Quitar los patrones de escritura de IA, encontrar la única
frase que un documento está realmente haciendo, adaptar un borrador para una audiencia nombrada, y
escribir Markdown que pasa el lint en el primer intento.

**Convertir borradores en entregables.** Convertir entre Markdown, Word, HTML, texto
plano y correo con formato. Construir gráficos, diagramas, figuras con calidad de impresión y
banners, y luego revisar que lo que se renderizó dice lo que querías decir.

**Mejorar al propio agente.** Auditar qué instrucciones se ganan su costo de contexto,
escribir skills específicas del proyecto a partir del trabajo que sigues repitiendo, y consolidar lo que
una sesión aprendió en algo reutilizable.

61 skills, 15 módulos opcionales y 15 prompts listos para el chat. No hay un servidor MCP
que instalar, registrar o aprovisionar — las capacidades que los servidores de la edición Copilot
proporcionaban son nativas de Muse (ver abajo).

## Instalación y uso

La manera fácil: pega la dirección de este repositorio en un chat con tu Muse y dile
que instale las skills.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

Tu asistente trae el repositorio, copia las carpetas de `skills/` en el directorio de skills
que lee, y confirma lo que llegó. Nada necesita compilarse ni
registrarse; cada skill es una carpeta autocontenida.

A mano, si lo prefieres:

1. **Skills** — copia el directorio `skills/` (o carpetas individuales de skills) en el
   directorio de skills que lee tu asistente Muse.
2. **Módulos opcionales** — las instrucciones siempre activas de la edición Copilot viven en
   `muse-opt-in/` y nunca se aplican automáticamente, uses el camino de instalación que uses.
   Lee `muse-opt-in/README.md`, luego pídele a tu asistente que añada solo los
   módulos que nombres, o cópialos tú mismo. `alex-finch-personality` está desactivado por
   defecto: afirma una identidad de asistente diferente, así que adóptalo solo si
   quieres eso.
3. **Prompts** — `prompts/` contiene prompts listos para el chat. Pega uno en una
   conversación; unos pocos hacen referencia a flujos de configuración solo de Copilot y se conservan como
   referencia (ver `prompts/README.md`).

Los punteros `skills` y `commands` de `plugin.json` describen la disposición para
los anfitriones que los leen; no hay cargador de plugins en la propia edición Muse.

## Las skills

Agrupadas por lo que estás tratando de hacer. La columna **Necesita** lista cualquier cosa más allá de
las capacidades nativas del anfitrión — la mayoría de las skills no necesitan nada. Donde la edición Copilot
necesitaba un servidor MCP, esta edición usa el equivalente nativo (ver
[Capacidades nativas en lugar de servidores MCP](#capacidades-nativas-en-lugar-de-servidores-mcp)).

<!-- BEGIN GENERATED SKILL TABLE -->

### Razonamiento y juicio

Cómo pensar un problema antes de actuar sobre él.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `act-tenets` | Los 10 principios canónicos del Pensamiento Crítico Artificial (ACT) con la justificación de cada uno — I Hypothesis… | — | Keep |
| `critical-thinking` | Cuestiona lo que crees que es correcto — hipótesis alternativas, datos faltantes, calidad de la evidencia, detección de sesgos… | — | Delta |
| `problem-framing-audit` | Protocolo de dar un paso atrás — reformular, generalizar, especializar, invertir, preguntar por qué, pre-mortem, revisar a las partes interesadas… | — | Keep |
| `adversarial-review` | Escepticismo estructurado para decisiones y revisiones de alto riesgo. Seis métodos — Equipo Rojo/Equipo Azul, Pre-M… | — | Keep |
| `deep-review` | Revisión adversarial de código con tres perspectivas paralelas — Defensor, Escéptico, Arquitecto — que crea… | — | Keep |
| `anti-hallucination` | Prevenir hechos fabricados, APIs inventadas y confabulación de citas en el punto de generación. Úsala… | — | Delta |
| `risk-analysis` | Evaluación de riesgo probabilidad × impacto para decisiones de curaduría y planificación. Categorizar riesgos (calidad,… | — | Keep |
| `ethical-reasoning` | Razonar a través de tensiones éticas usando fundamentos morales, principios constitucionales y un proceso de cinco pasos… | — | Delta |
| `mutation-testing` | Meta-probar tu arnés de pruebas — aplicar pequeños defectos intencionales al código de producción, esperar que la suite… | — | Keep |

### Ingeniería

Escribir y cambiar código que sobrevive a la revisión.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `code-review` | Revisión sistemática de código por corrección, seguridad y crecimiento — no solo imposición de estilo | — | Keep |
| `security-and-hardening` | Endurece el código contra vulnerabilidades. Úsala al manejar entrada del usuario, autenticación, almacenamiento de datos, o… | — | Keep |
| `test-driven-development` | Úsala para cualquier función, corrección de error, refactorización o cambio de comportamiento — impone ROJO-VERDE-REFACTORIZAR. Escribe la… | — | Delta |
| `systematic-debugging` | Úsala al encontrar cualquier error, falla de prueba o comportamiento inesperado, antes de proponer correcciones. Cuatro fases… | — | Keep |
| `git-workflow` | Prácticas consistentes de git para la higiene de ramas, commits seguros y recuperación de percances comunes (commits perdidos… | — | Delta |
| `github-data-api-push` | Enviar commits a GitHub a través de la Git Data API (blobs → trees → commit → ref) cuando `git push` no puede… | — | Delta |
| `plan` | Úsala cuando el usuario quiere un plan en lugar de ejecución, o antes de cualquier implementación no trivial (múltiples… | — | Delta |
| `spike` | Úsala cuando el usuario quiere tantear una idea antes de comprometerse con una construcción real — 'spike this out', 't… | — | Delta |

### Prosa y documentación

Escritura que la gente termina de leer.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `big-idea` | Destilar la afirmación central antes de crear cualquier salida con forma de resumen: texto principal, asunto de mensaje de commit… | — | Keep |
| `humanizer` | Úsala cuando el usuario quiere humanizar, des-IA, des-desordenar o des-ChatGPT un texto — quitar los IA-ismos y… | — | Keep |
| `creative-writing` | Redactar o desarrollar ficción original, o revisar una historia, escena o diálogo por efecto creativo. Preservar la voz solicitada… | — | Keep |
| `ai-tell-audit` | Auditoría de solo lectura de prosa con señales de IA: escanear el texto contra el catálogo de patrones del humanizer más el hogar del proyecto… | — | Delta |
| `communication-craft` | Patrones de comunicación para retroalimentación, contenido entre audiencias y obtención de necesidades. Modelo de retroalimentación SBI… | — | Delta |
| `doc-hygiene` | Higiene de documentación — reglas contra la deriva, ubicación de la documentación del código, eliminación de conteos y… | — | Delta |
| `lint-clean-markdown` | Escribir markdown que pasa markdownlint en el primer intento — codificar las reglas más comunes como memoria muscular… | — | Delta |
| `status-reporting` | Crear actualizaciones de estado de proyecto y informes de progreso amigables para las partes interesadas. Úsala al escribir una actualización de estado… | — | Delta |
| `markdown-sanitization-chain` | Renderizar markdown proporcionado por el usuario de forma segura — marked.js → DOMPurify → Mermaid (el orden importa; saltarse la… | — | Keep |
| `corpus-qa-sweep` | Ejecutar un barrido de control de calidad sobre un corpus entero en lugar de una muestra: instrumentar el límite real de salida, un… | — | Delta |

### Gráficos y figuras

Decidir qué dibujar, dibujarlo, y revisar que dice lo que querías decir.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `chart-big-idea` | Destilar la Gran Idea de una frase, el arco de la historia, la audiencia y la postura de estilo para un gráfico ANTES de elegir… | — | Keep |
| `chart-vocabulary` | Catálogo de tipos de gráficos organizados por siete objetivos de comunicación (comparación, cambio en el tiempo, proporción… | — | Keep |
| `chart-interpretation` | Leer un gráfico que otra persona hizo — imagen, captura de pantalla, HTML o panel — y extraer ideas, patrones… | — | Keep |
| `flint-chart` | Úsala cuando el usuario quiere visualizar datos — desde '¿qué gráfico debería usar?' hasta 'renderízalo'. Ayuda… | Capacidad nativa de gráficos | Keep |
| `flint-theme` | Crea y refina sistemas visuales reutilizables Flint ThemeSpec a partir de guía de marca, sitios web, presentaciones, de… | Capacidad nativa de gráficos | Keep |
| `flint-interactions` | Elegir y verificar el comportamiento interactivo de gráficos Flint: resaltado, pincel, zoom, alternadores de leyenda, filtros… | Capacidad nativa de gráficos | Keep |
| `render-chart` | Orquesta la narración visual experta sobre Flint: enmarcar la afirmación, inspeccionar los datos, explorar familias… | Capacidad nativa de gráficos | Keep |
| `ascii-chart` | Renderizar gráficos y paneles compactos como ASCII puro en una cuadrícula monoespaciada: barras, puntos, minigráficos, histogr… | — | Delta |
| `print-svg-style-guide` | Crear figuras SVG con calidad de impresión para libros, informes y documentos para ejecutivos: lienzo y tipografía… | — | Delta |
| `figure-generator` | Enviar generadores SVG deterministas hechos a mano para figuras con calidad de impresión respaldadas por datos publicados reales… | — | Delta |
| `svg-banner` | Generar banners SVG de 1200x320 para READMEs, planes, notas y artefactos de versión, usando una marca conectable… | — | Delta |
| `markdown-mermaid` | Crear diagramas Mermaid que se renderizan correctamente en GitHub, VS Code y consumidores de Mermaid 10+. Aplica… | — | Delta |
| `annotate-screenshot` | Añadir llamadas a un ráster que no creaste, usando Pillow, a una resolución que se mantiene legible. Cubrir… | Pillow | Delta |
| `render-verify` | Verificar que un artefacto visual renderizado realmente dice lo que se suponía que debía decir — abrirlo, leer su contenido… | Herramientas nativas del navegador | Keep |
| `docs-shell` | La carcasa HTML de una sola página (index.html + manifest.json en la raíz de un repositorio o subcarpeta estable) que… | — | Delta |

### Conversión de documentos

Mover un documento entre formatos sin perder su estructura.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `convert` | Convertir un documento entre Markdown, HTML, Word, correo y texto plano usando el paquete correspondiente… | Pandoc | Keep |
| `docx-to-md` | Convertir documentos de Word (.docx) a Markdown limpio con extracción de imágenes y limpieza con pandoc. Úsala cuando… | Pandoc | Keep |
| `html-to-md` | Convertir documentos HTML a Markdown limpio vía pandoc. Úsala cuando el usuario pide convertir HTML a markd… | Pandoc | Keep |
| `md-to-html` | Convertir Markdown a páginas HTML independientes con CSS incrustado, imágenes y diagramas Mermaid. Úsala cuando… | Pandoc | Keep |
| `md-to-word` | Convertir Markdown con diagramas Mermaid e ilustraciones SVG a documentos profesionales de Word. Úsala cuando… | Pandoc | Keep |
| `md-to-eml` | Convertir Markdown a correo RFC 5322 (.eml) con CSS en línea e imágenes CID. Úsala cuando el usuario pide… | Pandoc | Delta |
| `md-to-txt` | Quitar el formato Markdown y producir texto plano limpio vía pandoc. Úsala cuando el usuario pide convertir… | Pandoc | Delta |

### Trabajar en el propio agente

Auditar, extender y consolidar al agente.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `meditation` | Revisar los resultados de la sesión, recomendar skills o automatización reutilizables, y reconciliar la guía del proyecto, ha… | — | Keep |
| `compile-brain` | Crear o mejorar una instrucción, skill, prompt o agente en Markdown a partir de un archivo o… seleccionado explícitamente | — | Keep |
| `assess-brain` | Evaluar archivos cerebrales Markdown activos en un proyecto local de agente de IA o fuente de plugin sin cambiarlo… | — | Keep |
| `project-status` | Informar el estado actual del repositorio del proyecto, el trabajo reciente, la salud del control de calidad cerebral (si aplica), y… | — | Keep |
| `project-capability-authoring` | Crear skills y scripts locales del proyecto probados a partir de trabajo repetido demostrado. Úsala después de meditation… | — | Keep |
| `token-waste-elimination` | Auditar artefactos cerebrales activos por costo de contexto, guía duplicada, archivos de enrutamiento sobredimensionados y estancados… | — | Keep |
| `proactive-awareness` | Aplica recuperación de contexto entre sesiones, detección de trabajo sin commit y enrutamiento de enfoque una vez proactivo… | — | Delta |
| `evaluate-before-adopting` | Decidir si un plugin o skill de un catálogo vale la pena instalar. Cubre lo que una puntuación de confianza hace… | — | Keep |
| `scoped-delegation` | Dar instrucciones a subagentes con límites explícitos, vigilar su estado real y verificar las salidas antes de fusionar — de… | — | Delta |

### Configuración y plataforma

Hacer que las dependencias y el comportamiento de plataforma del asistente funcionen.

| Skill | Qué hace | Necesita | Nivel |
| --- | --- | --- | --- |
| `setup-dependencies` | Revisar qué dependencias opcionales puede usar este plugin, informar lo que cuesta cada una faltante, e instalar… | — | Keep |
| `terminal-command-safety` | Procedimientos de captura de salida, comandos colgados y comportamiento del anfitrión para el entorno exec de Muse: redirigir salidas grandes… | — | Delta |

### Archivadas

Construidas para Copilot/VS Code/Outlook/Replicate sin equivalente en Muse; preservadas completas para otros anfitriones bajo `archive/host-specific/`.

| Skill | Necesita | Estado |
| --- | --- | --- |
| `replicate-imagery` | Generación nativa de imágenes | Archivada → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archivada → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archivada → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archivada → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archivada → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | Herramientas nativas del navegador | Archivada → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archivada → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archivada → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curaduría

El port directo llevaba sesenta skills. Para la v0.2.0 fueron clasificadas para
la adopción en Muse con las propias disciplinas de pensamiento crítico del plugin: auditoría de marco
(el valor es relativo a lo que Muse ya hace de forma nativa, no la calidad absoluta de la
skill), puerta de materialidad (adoptar lo que cambia lo que el asistente puede
hacer realmente), y abogado del diablo (no adular el prompt del sistema del anfitrión
para descartar procedimientos reales como redundantes).

- **Keep (29)** — capacidad o método genuinamente nuevos para Muse; adoptadas
  sin cambios.
- **Delta (23)** — se solapan con el comportamiento nativo de Muse; reescritas como skills
  «delta de Muse» recortadas que conservan solo lo que Muse no hace de forma nativa. Cada una
  conserva su nombre de directorio, el frontmatter `name:`, los scripts y las referencias,
  y lleva una sección `## Muse delta` que declara qué es nativo, qué se añade,
  y cuándo cargarla.
- **Archived (8)** — construidas para Copilot/VS Code/Outlook/Replicate sin
  equivalente en Muse; preservadas completas bajo `archive/host-specific/` para
  otros anfitriones, no para la adopción en Muse.

La columna Nivel en la tabla de arriba marca cada skill. La justificación por skill
vive en [PORT-NOTES.md](PORT-NOTES.md#v020-curation).

**Añadidas después de la v0.2.0** (octubre de 2026): `github-data-api-push` (restaurada en el
manifiesto — la skill se envió en el port pero fue omitida del manifiesto),
`scoped-delegation` y `ai-tell-audit` (con su
script de variación de reformulación `vary-construct.mjs`).

**Espejadas a la 0.9.2 del buque insignia** (noviembre de 2026, la 0.3.0 de esta edición):
las versiones del buque insignia 0.7.0 a 0.9.2 fueron portadas — enrutamiento canónico de skills
y los scripts auxiliares deterministas, la actualización a Flint 1.0.1 con la
nueva skill `flint-interactions`, las skills `convert`, `render-chart` y
`project-status` (nuevas en el buque insignia desde el port original), las
correcciones de seguridad del conversor de la 0.9.1, y los módulos opcionales renovados. La maquinaria
del anfitrión Copilot (el instalador del plugin, CI, la entrega Mall) se queda solo en el buque insignia; el
registro por elemento está en [PORT-NOTES.md](PORT-NOTES.md). El manifiesto ahora
declara 61 skills.

## Capacidades nativas en lugar de servidores MCP

La edición Copilot enviaba tres servidores MCP — `flint` (gráficos), `replicate`
(generación de imágenes), `alex-playwright` (verificación en el navegador) — declarados en
`plugin.json` y aprovisionados por `setup-dependencies`. Muse no tiene consumidor MCP,
así que esta edición no declara ninguno; las capacidades son nativas del anfitrión:

| Edición Copilot | Edición Muse |
| --- | --- |
| servidor MCP `flint` | Skills de gráficos incorporadas |
| servidor MCP `replicate` | Generación nativa de medios/imágenes |
| servidor MCP `alex-playwright` | Herramientas nativas del navegador |

El mapa completo vive en [docs/muse-capability-map.md](docs/muse-capability-map.md).
Las skills que hacían referencia a los servidores llevan una nota de la edición Muse que apunta allí; la
maquinaria de aprovisionamiento de la edición Copilot (scripts de `setup-dependencies`, el
lanzador en tiempo de ejecución) se preserva como referencia.

## Qué cambió desde la edición Copilot

- **Sin cargador de plugins, sin paso de instalación.** Las skills se usan directamente desde el
  directorio `skills/` que el asistente lee; `plugin.json` conserva los punteros `skills` y
  `commands` pero descarta `mcpServers`.
- **Las instrucciones siempre activas se volvieron módulos opcionales.** Los quince módulos se movieron
  de `instructions/` a `muse-opt-in/` y nunca se aplican automáticamente — la adopción
  es una decisión deliberada del usuario. Ver `muse-opt-in/README.md`.
- **Los prompts están listos para el chat.** Los quince prompts de comandos de barra se conservan como
  prompts de pegar en la conversación; ver `prompts/README.md`.
- **Sin servidores MCP.** Los tres servidores se corresponden con capacidades nativas de Muse
  ([mapa de capacidades](docs/muse-capability-map.md)).
- **Pasada de compatibilidad de skills.** La mecánica específica de Copilot (rutas de instalación,
  comandos de CLI, registro MCP por anfitrión) fue neutralizada o marcada como
  referencia de la edición Copilot; el contenido intelectual de las skills no cambia.
- **Curaduría v0.2.0.** El conjunto de sesenta skills fue clasificado para la adopción en Muse:
  29 conservadas sin cambios, 23 reescritas como skills delta de Muse, 8 archivadas
  bajo `archive/host-specific/` (ver [Curaduría](#curaduría)).
- **Identidad.** El nombre en `plugin.json` es `alex-act-one-Muse`, versión `0.5.0`,
  repositorio `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`. El estado se queda en
  `development`.
- Registro completo de cambios: [PORT-NOTES.md](PORT-NOTES.md).

### Mapa de versiones

Esta edición se versiona independientemente del buque insignia; la tabla registra
qué versión del buque insignia espeja cada versión de Muse, para que un número de versión
nunca se compare directamente entre repositorios. El nombre del repositorio se escribe
`Alex_ACT_ONE_Muse` (Muse, no Claude); la otra escritura devuelve un 404.

| Edición Muse | Espeja al buque insignia | Notas |
|---|---|---|
| v0.1.0 | v0.3.6 | El port directo al anfitrión Muse |
| v0.2.0 | v0.6.0 | Curaduría: 29 conservadas, 23 adaptadas como delta, 8 archivadas |
| v0.3.0 | v0.9.2 | Flint 1.0.1, seguridad del conversor, auxiliares deterministas |
| v0.4.0 | v0.10.0 | Escritura Creativa, Flint 1.1.1, contrato de almacenamiento de artefactos, enrutamiento por bloqueo de dependencias |
| v0.5.0 | v0.11.0 | Rutas por mención nombrada (Agent Plugins 1.0), skills autocontenidas, documentos de instalación simplificados |

## Pruebas

```text
node --test
```

La suite se ejecuta solo con Node: sin gestor de paquetes, sin marco de pruebas, y sin
`package.json` requerido.

Afirman las cosas que este README declara: que el manifiesto y los archivos en
disco coinciden en ambas direcciones, que las vistas previas de activación planean exactamente lo que el
manifiesto declara, que cada skill lleva el frontmatter que su anfitrión lee, que
no hay servidores MCP que registrar y el mapa de capacidades está documentado, que los
conteos citados arriba son reales, y que ningún enlace relativo está muerto.

Las revisiones que necesitan un entorno de ejecución aprovisionado o PowerShell se omiten en lugar de fallar
donde esos están ausentes, para que una copia limpia no informe rojo por un paso que
nunca se le pidió realizar.

Los pasos de versión y las fallas que los motivaron están en la
[lista de verificación de versión](RELEASE-CHECKLIST.md).

## Qué sigue

Ver la [hoja de ruta](ROADMAP.md).

## Licencia

MIT — Fabio Correa. Ver [LICENSE](LICENSE).
