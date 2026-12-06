# QA II · Google Clock

Tres escenarios de Appium con WebdriverIO, Cucumber y BrowserStack.

| Inciso | Escenario |
|---|---|
| `@inciso1` | Crear, etiquetar, repetir, validar y eliminar una alarma |
| `@inciso2` | Buscar, agregar, validar y eliminar una ciudad |
| `@inciso3` | Iniciar, sumar un minuto, pausar, validar y eliminar un temporizador |

Los datos se cambian en los archivos `.feature`.

## Ejecución

Define en tu entorno `BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY` y `BROWSERSTACK_APP_ID`. El último valor tiene formato `bs://...` y apunta al APK ya cargado.

```sh
npm ci
npm run clean:allure && npx wdio run wdio.conf.js --cucumberOpts.tagExpression="@inciso1"
npx allure serve allure-results
```

Usa `@inciso2` o `@inciso3` para otro inciso. Para los tres, ejecuta `npm run clean:allure && npx wdio run wdio.conf.js`. Los PNG representan el estado visible del paso y la traza adjunta identifica la acción transitoria y su intervalo en la misma sesión. Consulta los logs visuales y el video de BrowserStack para revisar el momento de un toque o gesto.

## Jenkins

Crea un job Pipeline con **Pipeline script from SCM**, Git, rama `*/main` y ruta `Jenkinsfile`. Asocia la credencial `browserstack-account` y lanza **Build with Parameters**, con el ID del APK y `todos` o el inciso que corresponda. El pipeline obtiene el commit remoto y publica JUnit, Allure y los artefactos de esa corrida. Revisa las etapas y sus logs en **Open Blue Ocean**.
