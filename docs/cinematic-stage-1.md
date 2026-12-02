# Leia Lab — primera etapa cinematográfica

Rama: `feat/cinematic-experience-stage-1`. La rama principal y producción no forman parte de esta entrega.

## Experiencia

La portada «Del código a lo real» usa el logo original, una paleta tinta/lila y un núcleo modular construido para Leia Lab. El código flota en planos 3D con volumen y perspectiva. Al hacer scroll, las 27 piezas del núcleo se separan y dan lugar a una interfaz HTML que se ensambla progresivamente. Sus pestañas permiten explorar una app, una automatización y una interfaz de IA con datos de ejemplo; no llaman a un modelo ni a servicios externos.

Se conservan servicios, los seis casos de uso sin accesos a las apps, contactos, favicons, copyright y LeiaBot con su saludo animado y enlace directo a WhatsApp. El reinicio del scroll existente permanece intacto.

## Arquitectura

- `CinematicExperience.tsx`: composición, preferencias, visibilidad y ciclo de vida de GSAP/ScrollTrigger.
- `SceneCanvas.tsx`: un Canvas de React Three Fiber, núcleo instanciado, código en texturas locales y partículas. Importación diferida, sin modelos ni HDR externos.
- `BuildInterface.tsx`: demostración interactiva HTML, pestañas accesibles y navegación con flechas/Home/End.
- `ScenePoster.tsx`: composición SVG para la alternativa estática.
- `preferences.ts`: suscripción a reducción de movimiento y ahorro de datos.
- `app/experience.css`: composición adaptable y estética de la escena.

El scroll es nativo. Un contenedor sticky evita fijaciones con espaciadores y saltos de altura. GSAP actualiza una referencia compartida; no hay actualizaciones de estado React por cada cuadro. El DPR está limitado a 1,25. El render se suspende cuando la escena queda fuera de pantalla o la pestaña está oculta. El control «Pausar 3D» conserva las transiciones ligadas al scroll pero detiene el movimiento continuo. Texturas y geometrías propias se liberan al desmontar.

Con reducción de movimiento, ahorro de datos o pérdida/error de WebGL, la página conserva todo el contenido en un flujo estático. Los títulos y el contenido principal se generan en HTML y el 3D es decorativo para lectores de pantalla.

## Verificación

Ejecutar `npm ci`, `npm run lint`, `npm run build`, y `npm run start -- --hostname 0.0.0.0 --port 3030`.

Verificaciones realizadas en la compilación de producción local:

- Chromium: escritorio 1440×900, celular 390×844 y pantalla pequeña 360×667; portada, transición y tres interfaces; ausencia de desbordamiento horizontal y de errores JavaScript.
- Tablets: composición en 768×1024 y 1024×768; transición e interfaz de automatización, sin desbordamiento ni errores JavaScript.
- Teclado: selección de pestañas, flechas y End; menú móvil y Escape.
- Pausa de animación, cambio de preferencia de movimiento en vivo y alternativa sin WebGL o ante pérdida de contexto.
- Seis casos de uso sin enlaces de acceso y contactos correctos de WhatsApp, Instagram y correo.
- Recarga desde abajo y apertura con hash: inicio desde arriba conservando parámetros de consulta.
- WebKit móvil: navegación al contacto desde el menú y recarga desde abajo.

Las capturas y pruebas de navegador se realizaron con renderizado de GPU por software en Cloud. No equivalen a una medición de FPS o batería en dispositivos reales. Antes de producción falta la aprobación visual y la prueba final en un celular físico.

## Alcance siguiente

Esta etapa transforma la portada y su primera transición. Las secciones inferiores conservan su estructura y contenido; unificar su dirección artística corresponde a la siguiente etapa. No se agregó un backend de IA ni se publicaron otros proyectos.
