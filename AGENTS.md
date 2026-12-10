# QA II · Examen móvil

- Conserva los tres escenarios `@inciso1`, `@inciso2` y `@inciso3` de Tienda QA. El inciso 4 es el pipeline de Jenkins con BrowserStack. Habilita la revisión por inciso mediante tags de Cucumber.
- Usa JavaScript, WDIO, Appium, POM, Cucumber y Allure. Usa Given, When y Then en las definiciones y escribe el texto de los pasos en español. Usa un Scenario por inciso y escribe los valores directamente en sus pasos para que se puedan editar en el feature. Cuenta desde hoy en Bolivia y usa el lunes siguiente si la fecha de entrega cae en domingo.
- Inspecciona los atributos Android para identificar el control real. Coloca los IDs y Accessibility IDs comprobados en los Page Objects. Prioriza selectores legibles y usa nombres que expliquen cada operación.
- Adjunta dos PNG por paso con Allure, antes y después. Toma la primera justo antes de la acción principal y la segunda cuando su resultado sea visible. Para una comprobación sin cambios de interfaz, las dos imágenes pueden mostrar el mismo estado. Desactiva el adjunto automático con `disableWebdriverScreenshotsReporting: true`. Usa títulos descriptivos en español.
- Antes de entregar, comprueba el número de PNG de cada paso. Abre cada imagen y coteja su contenido con su título, el paso y el momento de la acción. Revisa también que los reportes publicados en Jenkins correspondan al commit del examen.
- Valida en el emulador con `wdio.local.conf.js` antes de consumir BrowserStack. Usa `wdio.conf.js` en Jenkins. Consulta Allure para las evidencias y Blue Ocean para las etapas.
