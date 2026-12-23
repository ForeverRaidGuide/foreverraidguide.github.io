const byId = id => document.getElementById(id);
function player(prefix, fields) {
  const control = key => byId(prefix + key);
  const play = control('play'),
    seek = control('seek'),
    scene = control('scene');
  const [counter, name, what, tip, note] = fields.map(byId);
  const hyjal = prefix === 'hy-',
    barrow = prefix === '';
  const ctx = barrow ? byId('arena').getContext('2d') : null;
  let fight,
    time = 0,
    index = -1,
    frame = null,
    last = 0;
  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    play.textContent = time >= Number(seek.max) ? translate('↻ Replay') : translate('▶ Play');
  }
  function show(t) {
    time = Math.min(Number(seek.max), Math.max(0, t));
    const i = Math.min(fight.steps.length - 1, Math.floor(time / 10));
    if (i !== index) {
      index = i;
      const s = fight.steps[i];
      counter.textContent = hyjal ? translate('Step').toUpperCase()+' ' + (i + 1) + ' / ' + fight.steps.length + '   ·   HYJAL SUMMIT' : translate('Step')+' ' + (i + 1) + '/' + fight.steps.length;
      name.textContent = s.title;
      what.textContent = s.what;
      tip.textContent = s.tip;
      if (note) {
        note.hidden = !s.note;
        if (hyjal) note.textContent = s.note || '';else note.innerHTML = s.note || '';
      }
      scene.value = i;
    }
    seek.value = time;
    if (ctx) ctx.save();
    try {
      fight.draw(i, time - i * 10);
    } finally {
      if (ctx) ctx.restore();
    }
    if (time >= Number(seek.max)) pause();else if (frame === null) play.textContent = translate('▶ Play');
  }
  function tick(now) {
    show(time + Math.min(.1, (now - last) / 1000) * Number(control('speed').value));
    last = now;
    if (frame !== null) frame = requestAnimationFrame(tick);
  }
  play.onclick = () => {
    if (frame !== null) return pause();
    if (time >= Number(seek.max)) show(0);
    last = performance.now();
    play.textContent = 'Ⅱ Pause';
    frame = requestAnimationFrame(tick);
  };
  seek.oninput = () => show(Number(seek.value));
  scene.onchange = () => show(Number(scene.value) * 10);
  control('prev').onclick = () => show((index - 1) * 10);
  control('next').onclick = () => show(Math.min(index + 1, fight.steps.length - 1) * 10);
  function load(key) {
    pause();
    fight = localFight(key);
    index = -1;
    scene.innerHTML = '';
    fight.steps.forEach((s, i) => scene.add(new Option((hyjal ? i + 1 + ' · ' : '') + (s.menu || s.title), i)));
    seek.max = fight.steps.length * 10 - (hyjal ? 0 : .01);
    if (barrow) byId('source').href = 'https://www.method.gg/wow-forever/raids/the-barrow-deeps/' + key;
    show(0);
  }
  return {
    load,
    pause,
    reset: () => show(0)
  };
}

