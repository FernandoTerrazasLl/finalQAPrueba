const { Given, When, Then } = require('@wdio/cucumber-framework');
const clock = require('../../pageobjects/worldClockPage');
const { capture, interaction } = require('../../support/evidence');

Given('estoy en la pestaña Reloj', async () => {
  await clock.open();
  await capture('Vista principal de Reloj');
});

When('pulso el botón para agregar una ciudad', async () => {
  await interaction('Pulsar Agregar ciudad', () => clock.addButton.click());
  await clock.searchField.waitForDisplayed();
  await capture('Buscador de ciudades abierto');
});

When('busco la ciudad {string}', async function (name) {
  this.city = name;
  await clock.searchField.setValue(name);
  await clock.result(name).waitForDisplayed();
  await capture(`Búsqueda de ${name} con el resultado visible`);
});

When('selecciono la ciudad encontrada', async function () {
  await interaction(`Seleccionar ${this.city}`, () => clock.result(this.city).click());
  await clock.city(this.city).waitForDisplayed();
  await capture(`Resultado inmediato de agregar ${this.city}`);
});

Then('la ciudad aparece en el reloj mundial', async function () {
  await clock.city(this.city).waitForDisplayed();
  await capture(`${this.city} verificada en el reloj mundial`);
});

When('elimino la ciudad del reloj mundial', async function () {
  await interaction(`Deslizar hacia la izquierda para eliminar ${this.city}`, () => clock.remove(this.city));
  await clock.city(this.city).waitForExist({ reverse: true });
  await capture(`Vista después de eliminar ${this.city}`);
});

Then('la ciudad ya no aparece en el reloj mundial', async function () {
  await clock.city(this.city).waitForExist({ reverse: true });
  await capture(`Ausencia verificada de ${this.city}`);
});
