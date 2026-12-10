const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('node:assert/strict');
const acceso = require('../../pageobjects/accesoPage');
const registro = require('../../pageobjects/registroPage');
const catalogo = require('../../pageobjects/catalogoPage');
const pedido = require('../../pageobjects/pedidoPage');
const { capture: captura } = require('../../support/evidence');

Given('que abro la pantalla de acceso', async () => {
  await captura('Antes · pantalla inicial de Tienda QA');
  await acceso.ingresar.waitForDisplayed();
  await captura('Después · pantalla de acceso con botón Ingresar');
});

When('ingreso con el alias {string} y la contraseña {string}', async (alias, clave) => {
  await acceso.completarCredenciales(alias, clave);
  await captura(`Antes · botón Ingresar con ${alias} en el campo Alias o correo`);
  await acceso.ingresar.click();
  await catalogo.esperarPantalla('Catálogo');
  await captura('Después · catálogo abierto tras iniciar sesión');
});

Then('veo el catálogo de Tienda QA', async () => {
  await captura('Antes · catálogo que se va a comprobar');
  await catalogo.buscar.waitForDisplayed();
  await captura('Después · catálogo comprobado con el buscador de productos');
});

When('abro el formulario de registro', async () => {
  await captura('Antes · enlace Crear una cuenta en la pantalla de acceso');
  await acceso.nuevaCuenta.click();
  await registro.esperarPantalla('Registro');
  await captura('Después · formulario de registro abierto');
});

When('registro a {string} con el alias base {string}, el dominio {string}, la contraseña {string} y el tipo {string}',
  async function (nombre, alias, dominio, clave, tipo) {
    this.aliasNuevo = await registro.completarRegistro(nombre, alias, dominio, clave, tipo);
    await registro.acercar(registro.crear);
    await captura('Antes · formulario de registro con el botón Crear cuenta');
    await registro.crear.click();
    this.claveNueva = clave;
    await acceso.ingresar.waitForDisplayed();
    await captura('Después · pantalla de acceso al finalizar el registro');
  });

When('ingreso con la cuenta recién registrada', async function () {
    await acceso.completarCredenciales(this.aliasNuevo, this.claveNueva);
    await captura(`Antes · botón Ingresar con el alias nuevo ${this.aliasNuevo}`);
    await acceso.ingresar.click();
    await catalogo.esperarPantalla('Catálogo');
    await captura('Después · catálogo abierto con la cuenta recién registrada');
  });

When('abro la ficha del producto {string}', async function (codigo) {
  const producto = await catalogo.buscarProducto(codigo);
  await captura(`Antes · resultado de búsqueda del producto ${codigo} en el catálogo`);
  await producto.click();
  await catalogo.referencia.waitForDisplayed();
  assert.equal(await catalogo.referencia.getText(), codigo);
  this.codigo = codigo;
  await captura(`Después · ficha del producto ${codigo}`);
});

When('agrego el producto al carrito con cantidad {int}', async function (cantidad) {
  await catalogo.seleccionarCantidad(cantidad);
  await captura(`Antes · ficha con cantidad ${cantidad} y el botón Agregar al carrito`);
  await catalogo.agregar.click();
  await catalogo.comprobarUnidades(cantidad);
  this.cantidad = cantidad;
  await captura(`Después · ficha con cantidad ${cantidad} en el carrito`);
});

When('abro el carrito de compra', async function () {
  await captura('Antes · ficha del producto con el botón Ir al carrito');
  await catalogo.irAlCarrito.click();
  await pedido.esperarPantalla('Mi carrito');
  const cantidad = pedido.porId('cantidad-' + this.codigo);
  await cantidad.waitForDisplayed();
  assert.equal(Number(await cantidad.getText()), this.cantidad);
  await captura(`Después · carrito con ${this.codigo} y la cantidad seleccionada`);
});

When('continúo para finalizar la compra', async () => {
  await pedido.acercar(pedido.continuar);
  await captura('Antes · carrito con Continuar con el pedido visible');
  await pedido.continuar.click();
  await pedido.esperarPantalla('Finalizar compra');
  await captura('Después · pantalla Finalizar compra con los datos de entrega');
});

When('indico el destinatario {string}, la dirección {string}, las notas {string}, la zona {string} y la franja {string}',
  async (destinatario, direccion, notas, zona, franja) => {
    await captura('Antes · formulario de entrega por completar');
    await pedido.completarEntrega({ destinatario, direccion, notas, zona, franja });
    await captura('Después · formulario con destinatario, dirección, notas, zona y franja de entrega');
  });

When('elijo una fecha de entrega a {int} días', async function (dias) {
  this.fecha = await pedido.calcularFecha(dias);
  const dia = await pedido.abrirSelectorDeFecha(this.fecha);
  await captura(`Antes · calendario abierto para elegir el ${this.fecha.visible}`);
  await dia.click();
  await pedido.porTexto(this.fecha.visible).waitForDisplayed();
  await captura(`Después · formulario con fecha de entrega ${this.fecha.visible}`);
});

When('confirmo el pedido', async function () {
  await pedido.acercar(pedido.confirmar);
  await captura('Antes · resumen con el botón Confirmar pedido');
  await pedido.confirmar.click();
  this.pedido = await pedido.obtenerPedidoConfirmado(this.fecha);
  await captura(`Después · mensaje de confirmación del pedido ${this.pedido}`);
});

Then('veo el pedido confirmado con la fecha de entrega seleccionada', async function () {
  await captura('Antes · confirmación del pedido que se va a comprobar');
  await pedido.comprobarEntrega(this.pedido, this.fecha);
  await captura(`Después · pedido confirmado con entrega el ${this.fecha.visible}`);
});
