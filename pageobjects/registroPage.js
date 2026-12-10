const { randomBytes } = require('node:crypto');
const TiendaPage = require('./tiendaPage');

class RegistroPage extends TiendaPage {
  get nombre() { return this.porId('alta-nombre-completo'); }
  get correo() { return this.porTexto('nombre@correo.test'); }
  get alias() { return this.porAccesibilidad('Elija un alias para ingresar'); }
  get clave() { return this.porId('registro-clave'); }
  get repetirClave() { return $('(//android.widget.EditText[@password="true"])[2]'); }
  get tipo() { return this.porId('elegir-tipo-cuenta'); }
  get condiciones() { return this.porAccesibilidad('Acepto las condiciones de uso'); }
  get crear() { return this.porAccesibilidad('Guardar el nuevo cliente'); }

  async completarRegistro(nombre, aliasBase, dominio, clave, tipo) {
    const alias = aliasBase + randomBytes(3).toString('hex');
    await this.escribir(this.nombre, nombre);
    await this.escribir(this.correo, alias + '@' + dominio);
    await this.escribir(this.alias, alias);
    await this.escribir(this.clave, clave);
    await this.escribir(this.repetirClave, clave);
    await this.tipo.click();
    await this.porAccesibilidad(tipo).click();
    await this.condiciones.click();
    return alias;
  }
}

module.exports = new RegistroPage();
