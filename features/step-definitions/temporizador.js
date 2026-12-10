const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const timer = require('../../pageobjects/timerPage');
const { capture } = require('../../support/evidence');

Given('estoy en la pestaña Temporizador', async () => {
  await capture('Pantalla inicial antes de abrir Temporizador');
  await timer.open();
  await capture('Teclado del temporizador visible');
});

When('configuro el temporizador en {int} segundos', async (seconds) => {
  await capture('Teclado antes de ingresar la duración');
  await timer.configure(seconds);
  await timer.startButton.waitForDisplayed();
  await capture(`Duración ingresada antes de iniciar: ${seconds} segundos`);
});

When('inicio el temporizador', async () => {
  await capture('Duración configurada antes de pulsar Start');
  await timer.startButton.click();
  await timer.pauseButton.waitForDisplayed();
  await capture('Temporizador recién iniciado con el botón de pausa visible');
});

When('sumo un minuto mientras el temporizador está corriendo', async function () {
  await capture('Temporizador en marcha antes de pulsar +1:00');
  const before = await timer.readCounter();
  this.beforeAt = performance.now();
  this.beforeCounter = before;
  assert.ok(before.seconds > 0, 'El temporizador debe estar corriendo antes de sumar un minuto');
  await timer.plusMinuteButton.click();
  this.afterCounter = await timer.readCounter();
  this.afterAt = performance.now();
  await capture(`Después de pulsar +1:00: ${this.afterCounter.value}`);
});

When('pauso el temporizador', async function () {
  await capture('Temporizador en marcha antes de pulsar Pausa');
  await timer.pauseButton.click();
  this.pausedAt = performance.now();
  await timer.startButton.waitForDisplayed();
  await capture('Temporizador pausado con control para reanudar');
});

Then('aparece el botón de reanudar y el contador refleja el minuto añadido', async function () {
  await capture('Temporizador antes de verificar la pausa y el minuto añadido');
  assert.equal(await timer.startButton.isDisplayed(), true, 'No aparece el botón para reanudar');
  assert.equal(await timer.pauseButton.isDisplayed(), false, 'El temporizador sigue corriendo');
  const paused = await timer.readCounter();
  const beforeToAfter = (this.afterAt - this.beforeAt) / 1000;
  const beforeToPause = (this.pausedAt - this.beforeAt) / 1000;
  const expected = this.beforeCounter.seconds + 60;
  assert.ok(this.afterCounter.seconds >= expected - Math.ceil(beforeToAfter) - 2 &&
    this.afterCounter.seconds <= expected + 1, 'El valor después de sumar no refleja +60 s');
  assert.ok(paused.seconds >= expected - Math.ceil(beforeToPause) - 2 &&
    paused.seconds <= this.afterCounter.seconds + 1, 'El contador pausado no conserva el minuto añadido');
  await capture(`Pausa verificada con ${paused.value} restante`);
});

When('elimino el temporizador', async () => {
  await capture('Temporizador visible antes de eliminarlo');
  await timer.deleteButton.click();
  await timer.waitForSetup();
  await capture('Teclado visible tras eliminar el temporizador');
});

Then('se muestra la pantalla para configurar un temporizador', async () => {
  await capture('Pantalla antes de comprobar que se eliminó el temporizador');
  await timer.waitForSetup();
  await timer.deleteButton.waitForDisplayed({ reverse: true });
  await capture('Eliminación del temporizador verificada');
});
