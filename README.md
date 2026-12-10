# QA II · Examen móvil de Tienda QA

Tres escenarios con JavaScript, WebdriverIO, Appium UiAutomator2, Cucumber, Page Object Model y Allure. Jenkins obtiene el Jenkinsfile de GitHub y ejecuta el inciso seleccionado en BrowserStack.

| Tag | Flujo |
| --- | --- |
| `@inciso1` | Inicio de sesión y comprobación del catálogo |
| `@inciso2` | Inicio de sesión, ficha, carrito y confirmación con entrega a 5 días |
| `@inciso3` | Registro de cliente, inicio de sesión con la cuenta nueva, ficha, carrito y confirmación con entrega a 3 días |

## Cambiar un dato durante la revisión

Edita el valor directamente en el paso del archivo `.feature` y vuelve a ejecutar el inciso. Por ejemplo, en `inciso2.feature`, cambia `5` en `And elijo una fecha de entrega a 5 días`. Los datos de texto van entre comillas y los números se escriben sin comillas. El alias de registro añade un sufijo único para que puedas repetir el escenario.

En los incisos 2 y 3 puedes cambiar el nombre de quien recibe y las notas en el paso de datos de entrega. Para omitir las notas, escribe `las notas ""`.

La fecha se calcula desde hoy en Bolivia. Si la fecha calculada cae en domingo, el escenario usa el lunes siguiente. El selector de la app informa el rango y las fechas habilitadas. En la corrida del 10 de diciembre de 2026 las fechas esperadas son 15/12/2026 y 14/12/2026.

Los Page Objects guardan los localizadores y las operaciones de cada pantalla. Los pasos en español coordinan el flujo. Cada paso tiene dos PNG de Allure. Se valida visualmente cada título contra su captura y se comprueba que cada paso contenga las dos imágenes.

## Ejecutar en el emulador

Con Android 15 o superior, UiAutomator2 instalado y el APK de la tienda en Desktop:

```sh
npm ci
adb devices
export APPIUM_UDID=emulator-5554
export APPIUM_APP_PATH="$HOME/Desktop/tienda-qa-5.apk"
npm run clean:allure && npx wdio run wdio.local.conf.js --cucumberOpts.tagExpression="@inciso1"
npx allure serve allure-results
```

Cambia `@inciso1` por `@inciso2` o `@inciso3` para probar individualmente. Para los tres, ejecuta sin `--cucumberOpts.tagExpression`. Cada escenario reinicia los datos de Tienda QA en el emulador dedicado para comenzar con una cuenta y un carrito en el estado esperado.

## Ejecutar el inciso 4

Abre el job `QA2_Examen_Tienda` en Jenkins y selecciona **Build with Parameters**. Elige `todos`, `inciso1`, `inciso2` o `inciso3` en **INCISO** y deja el App ID de Tienda QA en **BROWSERSTACK_APP_ID**. El job carga el Jenkinsfile de la rama `examen-movil` y usa la credencial de Jenkins `browserstack-account`. Abre **Open Blue Ocean** para ver las etapas y **Allure Report** para revisar cada escenario y sus capturas.
