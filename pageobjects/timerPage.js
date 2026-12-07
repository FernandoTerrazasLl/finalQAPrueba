const { id, openTab } = require('./clockPage');

class TimerPage {
  get startButton() { return $('~Start'); }
  get pauseButton() { return $('~Pause'); }
  get deleteButton() { return $('~Delete'); }
  get plusMinuteButton() {
    return $('//*[@resource-id="com.google.android.deskclock:id/primary_button" and (@text="+1:00" or @content-desc="Add 1 minute")]');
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
    const counter = id('timer_text');
    await counter.waitForDisplayed({ timeout: 4000 });
    const value = (await counter.getText()).trim();
    const parts = value.split(':');
    const displaysNumbers = parts.every((part, index) => {
      const validLength = index === 0 ? part.length >= 1 && part.length <= 2 : part.length === 2;
      const onlyDigits = [...part].every(character => character >= '0' && character <= '9');
      return validLength && onlyDigits;
    });
    if (parts.length > 3 || !displaysNumbers) {
      throw new Error(`Contador inesperado: "${value}". Se esperaban segundos o una hora separada por dos puntos.`);
    }

    // Clock muestra SS, M:SS o H:MM:SS según el tiempo restante.
    let seconds = 0;
    for (const part of parts) {
      seconds = seconds * 60 + Number(part);
    }
    return { value, seconds };
  }

  async waitForSetup() {
    await id('timer_setup_digit_0').waitForDisplayed();
  }
}

module.exports = new TimerPage();
