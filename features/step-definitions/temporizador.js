const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const { addAttachment } = require('@wdio/allure-reporter');
const timer = require('../../pageobjects/timerPage');
const { capture, interaction } = require('../../support/evidence');

Given('estoy en la pestaña Temporizador', async () => {
  await timer.open();
  await capture('Teclado del temporizador visible');
});

When('configuro el temporizador en {int} segundos', async (seconds) => {
  await timer.configure(seconds);
  await timer.startButton.waitForDisplayed();
  await capture(`Duración ingresada antes de iniciar: ${seconds} segundos`);
});

When('inicio el temporizador', async () => {
  await interaction('Pulsar Start', () => timer.startButton.click());
  await timer.pauseButton.waitForDisplayed();
  await capture('Temporizador en marcha después de Start');
});

When('sumo un minuto mientras el temporizador está corriendo', async function () {
  await timer.pauseButton.waitForDisplayed();
  this.beforeAt = performance.now();
  this.beforeCounter = await timer.readCounter();
  await capture(`Antes de sumar un minuto: ${this.beforeCounter.value}`);
  await interaction('Pulsar +1:00', () => timer.plusMinuteButton.click());
  this.afterCounter = await timer.readCounter();
  this.afterAt = performance.now();
  await capture(`Después de pulsar +1:00: ${this.afterCounter.value}`);
});

When('pauso el temporizador', async function () {
  await interaction('Pulsar Pause', () => timer.pauseButton.click());
  this.pausedAt = performance.now();
  await timer.startButton.waitForDisplayed();
  await capture('Temporizador pausado con control para reanudar');
});

Then('aparece el botón de reanudar y el contador refleja el minuto añadido', async function () {
  assert.equal(await timer.startButton.isDisplayed(), true, 'No aparece el botón para reanudar');
  assert.equal(await timer.pauseButton.isDisplayed(), false, 'El temporizador sigue corriendo');
  const paused = await timer.readCounter();
  const beforeToAfter = (this.afterAt - this.beforeAt) / 1000;
  const beforeToPause = (this.pausedAt - this.beforeAt) / 1000;
  const expected = this.beforeCounter.seconds + 60;
  const evidence = {
    antes: this.beforeCounter.value,
    despuesDeSumar: this.afterCounter.value,
    pausado: paused.value,
    tiempoEntreLecturasSegundos: beforeToAfter,
    tiempoHastaPausarSegundos: beforeToPause
  };
  addAttachment('Validación numérica de +1:00', JSON.stringify(evidence, null, 2), 'application/json');
  assert.ok(this.afterCounter.seconds >= expected - Math.ceil(beforeToAfter) - 2 &&
    this.afterCounter.seconds <= expected + 1, 'El valor después de sumar no refleja +60 s');
  assert.ok(paused.seconds >= expected - Math.ceil(beforeToPause) - 2 &&
    paused.seconds <= this.afterCounter.seconds + 1, 'El contador pausado no conserva el minuto añadido');
  await capture(`Pausa verificada con ${paused.value} restante`);
});

When('elimino el temporizador', async () => {
  await interaction('Pulsar Delete', () => timer.deleteButton.click());
  await timer.waitForSetup();
  await capture('Teclado visible tras eliminar el temporizador');
});

Then('se muestra la pantalla para configurar un temporizador', async () => {
  await timer.waitForSetup();
  await timer.deleteButton.waitForDisplayed({ reverse: true });
  await capture('Eliminación del temporizador verificada');
});
