const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('node:assert/strict');
const alarm = require('../../pageobjects/alarmPage');
const { capture } = require('../../support/evidence');

Given('estoy en la pestaña Alarma', async () => {
  await capture('Pantalla inicial antes de abrir Alarma');
  await alarm.open();
  await capture('Pestaña Alarma visible');
});

When('creo una alarma a las {string}', async function (time) {
  this.alarmTime = time;
  await alarm.selectTime(time);
  await capture(`Selector antes de confirmar la alarma a las ${time}`);
  await alarm.saveTime();
  await alarm.card(time).waitForDisplayed();
  await capture(`Alarma de ${time} creada`);
});

When('le asigno la etiqueta {string}', async function (label) {
  this.alarmLabel = label;
  await alarm.openLabel(this.alarmTime);
  await alarm.labelField.setValue(label);
  await capture(`Editor con la etiqueta ${label} ingresada`);
  await alarm.confirmLabel(this.alarmTime);
  await capture(`Etiqueta ${label} guardada`);
});

When('activo la repetición los días {string} y {string}', async function (first, second) {
  this.alarmDays = [first, second];
  await capture('Selector de repetición antes de activar los días');
  await alarm.selectDays(this.alarmTime, first, second);
  await capture(`Selector de repetición con ${first} y ${second}`);
});

Then('la alarma aparece encendida en la lista con su etiqueta y días configurados', async function () {
  await capture('Lista de alarmas antes de comprobar la configuración');
  await alarm.card(this.alarmTime).waitForDisplayed();
  assert.equal(await alarm.label(this.alarmTime).getText(), this.alarmLabel, 'Etiqueta de alarma incorrecta');
  assert.equal(await alarm.switchFor(this.alarmTime).getAttribute('checked'), 'true', 'La alarma debe estar encendida');
  const summary = await alarm.repeatSummary(this.alarmTime).getAttribute('content-desc');
  assert.deepEqual(summary.split(',').map(day => day.trim()).sort(), [...this.alarmDays].sort(),
    'La repetición debe incluir exactamente los dos días solicitados');
  await capture('Alarma encendida con la etiqueta y la repetición verificadas');
});

When('elimino la alarma creada', async function () {
  await alarm.expand(this.alarmTime);
  await capture('Alarma visible antes de eliminarla');
  await alarm.delete(this.alarmTime);
  await alarm.card(this.alarmTime).waitForExist({ reverse: true });
  await capture('Lista tras eliminar la alarma');
});

Then('la alarma creada ya no existe', async function () {
  await capture('Lista antes de comprobar la ausencia de la alarma');
  await alarm.card(this.alarmTime).waitForExist({ reverse: true });
  await capture('Ausencia verificada de la hora y la etiqueta de la alarma');
});
