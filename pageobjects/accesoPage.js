const TiendaPage = require('./tiendaPage');

class AccesoPage extends TiendaPage {
  get usuario() { return this.porAccesibilidad('Usuario para ingresar'); }
  get clave() { return $('//android.widget.EditText[@password="true"]'); }
  get ingresar() { return this.porId('enviar-credenciales'); }
  get nuevaCuenta() { return this.porId('enlace-nueva-cuenta'); }

  async completarCredenciales(alias, clave) {
    await this.escribir(this.usuario, alias);
    await this.escribir(this.clave, clave);
  }
}

module.exports = new AccesoPage();
