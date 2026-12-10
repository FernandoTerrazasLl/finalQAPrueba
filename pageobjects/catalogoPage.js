const assert = require('node:assert/strict');
const TiendaPage = require('./tiendaPage');

class CatalogoPage extends TiendaPage {
  get buscar() { return this.porId('buscar-producto'); }
  get referencia() { return this.porId('producto-referencia'); }
  get cantidad() { return this.porId('cantidad-elegida'); }
  get sumar() { return this.porId('detalle-incrementar'); }
  get agregar() { return this.porAccesibilidad('Añadir al carrito'); }
  get irAlCarrito() { return this.porId('abrir-carrito-desde-ficha'); }
  get unidadesEnCarrito() { return this.porId('detalle-en-carrito'); }

  async buscarProducto(codigo) {
    await this.escribir(this.buscar, codigo);
    const fila = $(`android=new UiSelector().descriptionStartsWith(${JSON.stringify(codigo + ',')})`);
    await fila.waitForDisplayed();
    return fila;
  }

  async seleccionarCantidad(unidades) {
    assert.ok(Number.isInteger(unidades) && unidades > 0, 'La cantidad debe ser positiva.');
    for (let actual = Number(await this.cantidad.getText()); actual < unidades; actual++) {
      await this.sumar.click();
      await browser.waitUntil(async () => Number(await this.cantidad.getText()) === actual + 1,
        { timeoutMsg: 'La cantidad solicitada excede el stock o límite del producto.' });
    }
    assert.equal(Number(await this.cantidad.getText()), unidades);
  }

  async comprobarUnidades(unidades) {
    await browser.waitUntil(async () => Number.parseInt(await this.unidadesEnCarrito.getText(), 10) === unidades,
      { timeoutMsg: 'La ficha no refleja las unidades añadidas al carrito.' });
  }
}

module.exports = new CatalogoPage();
