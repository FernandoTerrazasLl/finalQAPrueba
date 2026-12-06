const { id, ui, literal, openTab } = require('./clockPage');

class WorldClockPage {
  get addButton() { return id('fab'); }
  get searchField() { return id('open_search_view_edit_text'); }

  city(name) {
    return ui(`resourceId("com.google.android.deskclock:id/city_name").text(${literal(name)})`);
  }

  result(name) {
    return ui(`resourceId("com.google.android.deskclock:id/city_name").textStartsWith(${literal(name)})`);
  }

  async open() {
    await openTab('clock');
    await this.addButton.waitForDisplayed();
  }

  async remove(name) {
    const city = this.city(name);
    await city.waitForDisplayed();
    const card = await $(`//*[@resource-id="com.google.android.deskclock:id/selectable_area"][.//*[@text=${literal(name)}]]`);
    await card.waitForDisplayed();
    await browser.execute('mobile: swipeGesture', {
      elementId: card.elementId, direction: 'left', percent: 0.9
    });
  }
}

module.exports = new WorldClockPage();
