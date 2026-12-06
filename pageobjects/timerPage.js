const { id, ui, openTab } = require('./clockPage');

class TimerPage {
  get startButton() { return $('~Start'); }
  get pauseButton() { return $('~Pause'); }
  get deleteButton() { return $('~Delete'); }
  get plusMinuteButton() {
    return $('//*[@text="+1:00" or @text="+1 min" or @content-desc="Add one minute" or @content-desc="Add 1 minute"]');
  }

  async open() {
    await openTab('timer');
    await id('timer_setup_digit_0').waitForDisplayed();
  }

  async configure(seconds) {
    if (!Number.isInteger(seconds) || seconds < 1 || seconds > 3599) {
      throw new Error('Usa una duración entre 1 y 3599 segundos.');
    }
    const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
    const remainder = String(seconds % 60).padStart(2, '0');
    for (const digit of minutes + remainder) {
      await id(`timer_setup_digit_${digit}`).click();
    }
  }

  async readCounter() {
    const counter = ui('textMatches("^[0-9]{1,2}:[0-9]{2}(:[0-9]{2})?$")');
    await counter.waitForDisplayed({ timeout: 4000 });
    const value = await counter.getText();
    const seconds = value.split(':').reduce((total, part) => total * 60 + Number(part), 0);
    return { value, seconds };
  }

  async waitForSetup() {
    await id('timer_setup_digit_0').waitForDisplayed();
  }
}

module.exports = new TimerPage();
