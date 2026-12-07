# QA II móvil

- Conserva exactamente los tres escenarios `@inciso1`, `@inciso2` y `@inciso3`. Edita horas, texto de etiquetas, días, ciudades y duración en los archivos `.feature`.
- Inspecciona el control que recibe el toque o expone el estado. Prioriza `resource-id` y descripciones de accesibilidad estables. Si hay varias alarmas, ubica la tarjeta `alarm_card_layout` por el contenido de `digital_clock` y busca sus controles dentro de esa tarjeta. Lee `checked` en `onoff` y el texto de etiqueta en `edit_label`.
- Usa verificaciones con nombres claros y conversiones numéricas explícitas. Para el contador separa los campos por dos puntos y calcula el total en segundos. Mantén los selectores en los Page Objects.
- Captura la evidencia en el estado exacto que describe cada paso. Para toques y gestos transitorios, registra la acción y su intervalo, guarda la captura del estado inmediato y describe qué muestra cada evidencia.
- Ejecuta primero los tres incisos con `wdio.local.conf.js` en un emulador dedicado. Consulta la captura y el XML de Appium si falla un selector. Después de un resultado local satisfactorio, confirma el mismo código en una sola corrida de BrowserStack y revisa JUnit y Allure desde Jenkins. Los comandos de ambos entornos están en el README.
