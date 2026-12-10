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

Usa `@inciso2` o `@inciso3` para otro inciso. Para los tres, ejecuta `npm run clean:allure && npx wdio run wdio.conf.js`. Allure muestra dos PNG por paso, uno antes y otro después de la acción, navegación o comprobación. Para revisar el instante de un toque o gesto transitorio, consulta el video de esa misma sesión en BrowserStack.

## Validación local antes de BrowserStack

Usa un emulador dedicado para las pruebas. La suite reinicia los datos de Google Clock al inicio de cada escenario. Mantén una sesión de Inspector aparte o ciérrala antes de compartir el mismo emulador.

```sh
adb devices -l
export APPIUM_UDID=emulator-5580
npm run clean:allure && npx wdio run wdio.local.conf.js
npx allure serve allure-results
```

Si el emulador todavía no tiene Google Clock, define `APPIUM_APP_PATH` con la ruta de tu APK antes de ejecutar. El runner local inicia Appium en el puerto 4725. Puedes cambiarlo con `APPIUM_PORT`. Comprueba los tres resultados en Allure antes de enviar una corrida a BrowserStack.

## Selectores y datos del escenario

En Appium Inspector, identifica el control en la pantalla exacta donde se usa. Para una alarma, localiza la tarjeta `alarm_card_layout` por la hora en su hijo `digital_clock`. Lee `edit_label`, `onoff` y `repeat_summary` dentro de esa tarjeta. El interruptor `onoff` expone `checked`. Usa la descripción de accesibilidad de cada día para seleccionar los días que vienen del `.feature`.

Para el temporizador, lee `timer_text`. Clock puede mostrar `20`, `1:05` o `1:00:05`. Divide el texto por `:`, valida sus partes y convierte el valor a segundos de izquierda a derecha. Conserva la duración en el `.feature`.

## Jenkins

Crea un job Pipeline con **Pipeline script from SCM**, Git, rama `*/main` y ruta `Jenkinsfile`. Asocia la credencial `browserstack-account` y lanza **Build with Parameters**, con el ID del APK y `todos` o el inciso que corresponda. El pipeline obtiene el commit remoto y publica JUnit, Allure y los artefactos de esa corrida. Revisa las etapas y sus logs en **Open Blue Ocean**.

# Validacion browser stack
`
source ../.env.browserstack.local
export BROWSERSTACK_APP_ID='bs://c2c8343aa8adeb884b18c252a6f9a600b8986d37'


npm run clean:allure && npx wdio run wdio.conf.js --cucumberOpts.tagExpression="@inciso1"
`
