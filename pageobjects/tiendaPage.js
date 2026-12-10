const assert = require('node:assert/strict');

class TiendaPage {
  porId(id) {
    return $(`android=new UiSelector().resourceId(${JSON.stringify(id)})`);
  }

  porTexto(texto) {
    return $(`android=new UiSelector().text(${JSON.stringify(texto)})`);
  }

  porAccesibilidad(nombre) {
    return $(`~${nombre}`);
  }

  async esperarPantalla(titulo) {
    await this.porTexto(titulo).waitForDisplayed();
  }

  async escribir(campo, valor) {
    await campo.waitForDisplayed();
    await campo.setValue(valor);
    if (await browser.isKeyboardShown()) await browser.hideKeyboard();
  }

  async acercar(elemento) {
    const { width, height } = await browser.getWindowSize();
    for (let intento = 0; intento < 5 && !(await elemento.isDisplayed()); intento++) {
      await browser.execute('mobile: scrollGesture', {
        left: Math.round(width * 0.15),
        top: Math.round(height * 0.28),
        width: Math.round(width * 0.70),
        height: Math.round(height * 0.55),
        direction: 'down',
        percent: 0.68
      });
    }
    assert.ok(await elemento.isDisplayed(), 'El control debe ser visible para tomar la evidencia.');
  }
}

module.exports = TiendaPage;
