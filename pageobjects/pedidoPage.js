const assert = require('node:assert/strict');
const TiendaPage = require('./tiendaPage');

class PedidoPage extends TiendaPage {
  get continuar() { return this.porId('avanzar-compra'); }
  get destinatario() {
    return $('//android.widget.TextView[@text="Nombre de quien recibe"]/following-sibling::android.widget.EditText[1]');
  }
  get direccion() { return this.porId('despacho-direccion-input'); }
  get notas() { return this.porId('envio-indicaciones'); }
  get zona() { return this.porId('entrega-zona'); }
  get abrirCalendario() { return this.porId('envio-dia'); }
  get aviso() { return this.porId('barra-avisos'); }
  get confirmar() { return this.porAccesibilidad('Confirmar pedido'); }

  async completarEntrega({ destinatario, direccion, notas, zona, franja }) {
    await this.escribir(this.destinatario, destinatario);
    await this.escribir(this.direccion, direccion);
    await this.escribir(this.notas, notas);
    await this.zona.click();
    await this.porAccesibilidad(zona).click();
    assert.ok(['mañana', 'tarde'].includes(franja), 'La franja debe ser mañana o tarde.');
    const opcion = franja === 'mañana' ? this.porAccesibilidad('Entrega por la mañana') : this.porId('franja-tarde');
    await opcion.click();
    assert.equal(await this.destinatario.getText(), destinatario);
    assert.equal(await this.notas.getText(), notas);
  }

  async calcularFecha(dias) {
    assert.ok(Number.isInteger(dias) && dias > 0, 'Los días deben ser un entero positivo.');
    const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/La_Paz' }).format(new Date());
    const fecha = new Date(hoy + 'T00:00:00Z');
    fecha.setUTCDate(fecha.getUTCDate() + dias);
    if (fecha.getUTCDay() === 0) fecha.setUTCDate(fecha.getUTCDate() + 1);
    const [anio, mes, dia] = fecha.toISOString().slice(0, 10).split('-');
    return { clave: anio + mes + dia, visible: [dia, mes, anio].join('/') };
  }

  async abrirSelectorDeFecha(fecha) {
    await this.abrirCalendario.click();
    const dia = this.porId('fecha_' + fecha.clave);
    if (!(await dia.isExisting())) {
      await this.porAccesibilidad('Ir al mes siguiente').click();
    }
    await dia.waitForDisplayed();
    const descripcion = await dia.getAttribute('content-desc');
    assert.ok(descripcion.startsWith(`Fecha ${fecha.visible}: disponible`),
      `El calendario marca ${fecha.visible} como no disponible.`);
    return dia;
  }

  async obtenerPedidoConfirmado(fecha) {
    await this.aviso.waitForDisplayed();
    const mensaje = await this.aviso.getText();
    const [pedido, codigo] = mensaje.split(' ');
    assert.equal(pedido, 'Pedido');
    assert.equal(mensaje, `Pedido ${codigo} confirmado. Entrega el ${fecha.visible}.`);
    return codigo;
  }

  async comprobarEntrega(codigo, fecha) {
    await this.esperarPantalla('Mis pedidos');
    const entrega = this.porId('entrega-' + codigo);
    await entrega.waitForDisplayed();
    const [fechaRegistrada] = (await entrega.getText()).split(' · ');
    assert.equal(fechaRegistrada, fecha.visible);
  }
}

module.exports = new PedidoPage();
