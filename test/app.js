const barrowKeys = ["chillhowl", "elder-tangleclaw", "khalith-the-dreadspinner", "well-of-sorrow", "amethrax", "ravus-and-darlissa", "dellynar-songwood", "sonya-darkhallow"];
const barrowPlayer = player('', ['step', 'name', 'what', 'tip', 'mechanic-explainer']);
const dragonPlayer = player('o', ['os', 'on', 'ow', 'ot']);
const summitPlayer = player('hy-', ['hy-step', 'hy-name', 'hy-what', 'hy-tip', 'hy-note']);
const bossSelect = byId('boss');
barrowKeys.forEach((key, i) => bossSelect.add(new Option(encounters.get(key).name, i)));
bossSelect.onchange = () => barrowPlayer.load(barrowKeys[bossSelect.value]);
bossSelect.onchange();
dragonPlayer.load('onyxia');
summitPlayer.load('bandalar');
function chooseRaid(id) {
  for (const p of [barrowPlayer, dragonPlayer, summitPlayer]) p.pause();
  for (const raid of ['barrow', 'onyxia', 'hyjal']) byId(raid).hidden = id !== raid;
  byId('raid-home').hidden = Boolean(id);
  byId('back-raids').hidden = !id;
  if (id === 'hyjal') summitPlayer.reset();
  window.scrollTo(0, 0);
}
(function () {
  const sliderIds = ['animation-size-hyjal', 'animation-size', 'animation-size-barrow'];
  function setSize(v) {
    document.documentElement.style.setProperty('--raid-animation-width', v + 'px');
    for (const id of sliderIds) {
      const slider = document.getElementById(id);
      const out = document.getElementById(id + '-value');
      if (slider) slider.value = v;
      if (out) out.textContent = v + ' px';
    }
  }
  for (const id of sliderIds) {
    const slider = document.getElementById(id),
      reset = document.getElementById(id + '-reset');
    if (slider) slider.addEventListener('input', () => setSize(slider.value));
    if (reset) reset.addEventListener('click', () => setSize(800));
  }
  setSize(800);
})();

