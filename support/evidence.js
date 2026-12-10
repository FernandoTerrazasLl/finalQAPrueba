const { addAttachment } = require('@wdio/allure-reporter');

async function capture(name) {
  const image = await browser.takeScreenshot();
  addAttachment(name, Buffer.from(image, 'base64'), 'image/png');
}

module.exports = { capture };
