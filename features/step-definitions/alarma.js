const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('node:assert/strict');
const alarm = require('../../pageobjects/alarmPage');
const { capture, interaction } = require('../../support/evidence');

Given('estoy en la pestaña Alarma', async () => {
  await alarm.open();
  await capture('Pestaña Alarma visible');
});

When('creo una alarma a las {string}', async function (time) {
  this.alarmTime = time;
  await interaction('Elegir la hora en el selector', () => alarm.selectTime(time));
  await capture(`Selector antes de confirmar la alarma a las ${time}`);
  await interaction('Confirmar hora de la alarma', () => alarm.saveTime());
  await alarm.card(time).waitForDisplayed();
  await capture(`Alarma de ${time} creada`);
});

When('le asigno la etiqueta {string}', async function (label) {
  this.alarmLabel = label;
  await interaction('Abrir el editor de etiqueta', () => alarm.openLabel(this.alarmTime));
  await alarm.labelField.setValue(label);
  await capture(`Editor con la etiqueta ${label} ingresada`);
  await interaction('Confirmar la etiqueta', () => alarm.confirmLabel(this.alarmTime));
  await capture(`Etiqueta ${label} guardada`);
});

When('activo la repetición los días {string} y {string}', async function (first, second) {
  this.alarmDays = [first, second];
  await interaction(`Seleccionar ${first} y ${second}`, () => alarm.selectDays(this.alarmTime, first, second));
  await capture(`Selector de repetición con ${first} y ${second}`);
});

Then('la alarma aparece encendida en la lista con su etiqueta y días configurados', async function () {
  await alarm.card(this.alarmTime).waitForDisplayed();
  assert.equal(await alarm.label(this.alarmTime).getText(), this.alarmLabel, 'Etiqueta de alarma incorrecta');
  assert.equal(await alarm.switchFor(this.alarmTime).getAttribute('checked'), 'true', 'La alarma debe estar encendida');
  const summary = await alarm.repeatSummary(this.alarmTime).getAttribute('content-desc');
  assert.deepEqual(summary.split(',').map(day => day.trim()).sort(), [...this.alarmDays].sort(),
    'La repetición debe incluir exactamente los dos días solicitados');
  await capture('Alarma encendida con la etiqueta y la repetición verificadas');
});

When('elimino la alarma creada', async function () {
  await interaction('Pulsar Eliminar en la alarma creada', () => alarm.delete(this.alarmTime));
  await alarm.card(this.alarmTime).waitForExist({ reverse: true });
  await capture('Lista tras eliminar la alarma');
});

Then('la alarma creada ya no existe', async function () {
  await alarm.card(this.alarmTime).waitForExist({ reverse: true });
  await capture('Ausencia verificada de la hora y la etiqueta de la alarma');
});
