const id = name => $(`id=com.google.android.deskclock:id/${name}`);
const ui = expression => $(`android=new UiSelector().${expression}`);
const literal = value => JSON.stringify(value);

async function openTab(name) {
  const tab = id(`tab_menu_${name}`);
  await tab.waitForDisplayed();
  if (!(await tab.isSelected())) await tab.click();
}

module.exports = { id, ui, literal, openTab };
