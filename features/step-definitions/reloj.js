const { Given, When, Then } = require('@wdio/cucumber-framework');
const clock = require('../../pageobjects/worldClockPage');
const { capture } = require('../../support/evidence');

Given('estoy en la pestaña Reloj', async () => {
  await capture('Pantalla inicial antes de abrir Reloj');
  await clock.open();
  await capture('Vista principal de Reloj');
});

When('pulso el botón para agregar una ciudad', async () => {
  await capture('Reloj mundial antes de pulsar Agregar ciudad');
  await clock.addButton.click();
  await clock.searchField.waitForDisplayed();
  await capture('Buscador de ciudades abierto');
});

When('busco la ciudad {string}', async function (name) {
  this.city = name;
  await capture('Buscador de ciudades antes de escribir');
  await clock.searchField.setValue(name);
  await clock.result(name).waitForDisplayed();
  await capture(`Búsqueda de ${name} con el resultado visible`);
});

When('selecciono la ciudad encontrada', async function () {
  await capture(`Resultado de ${this.city} antes de seleccionarlo`);
  await clock.result(this.city).click();
  await clock.city(this.city).waitForDisplayed();
  await capture(`Resultado inmediato de agregar ${this.city}`);
});

Then('la ciudad aparece en el reloj mundial', async function () {
  await capture(`Lista antes de comprobar que aparece ${this.city}`);
  await clock.city(this.city).waitForDisplayed();
  await capture(`${this.city} verificada en el reloj mundial`);
});

When('elimino la ciudad del reloj mundial', async function () {
  await capture(`${this.city} visible antes de eliminarla`);
  await clock.remove(this.city);
  await clock.city(this.city).waitForExist({ reverse: true });
  await capture(`Vista después de eliminar ${this.city}`);
});

Then('la ciudad ya no aparece en el reloj mundial', async function () {
  await capture(`Lista antes de comprobar la ausencia de ${this.city}`);
  await clock.city(this.city).waitForExist({ reverse: true });
  await capture(`Ausencia verificada de ${this.city}`);
});
