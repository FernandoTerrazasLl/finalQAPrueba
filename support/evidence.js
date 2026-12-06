const { addAttachment } = require('@wdio/allure-reporter');

async function capture(name) {
  const image = await browser.takeScreenshot();
  addAttachment(name, Buffer.from(image, 'base64'), 'image/png');
}

async function interaction(name, action) {
  const start = new Date().toISOString();
  const result = await action();
  addAttachment(`Interacción: ${name}`, JSON.stringify({
    sessionId: browser.sessionId,
    requestedAt: start,
    completedAt: new Date().toISOString()
  }, null, 2), 'application/json');
  return result;
}

module.exports = { capture, interaction };
