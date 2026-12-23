(() => {
  const steps = [{
    title: "Pull and starting positions",
    what: "T1 holds Arrax in the centre. Melee cover her sides and rear. Ranged and healers group 25–35 yards south.",
    tip: "Assign R3 to slow Khalith and R1 as backup. Keep the circular route clear of white webs."
  }, {
    title: "Fixate – Initial target",
    what: "Khalith ignores threat and chases the gold-ringed player for about 20 seconds. Anyone can be chosen, even T1.",
    tip: "Call your name and run. Everyone else leaves the route clear. Watch for a new target as Fixate ends.",
    note: "<b>Fixate — mechanic details</b><p>A random player is chased for approximately 20 seconds; the next target is selected roughly every 21 seconds. Keep Khalith slowed.</p>"
  }, {
    title: "Fixate – Target selection",
    what: "Loop close to Arrax so melee can hit Khalith as she passes. The white patches slow players.",
    tip: "Stay ahead of Khalith. Keep damage on Arrax between passes.",
    note: "<b>Fixate — mechanic details</b><p>A random player is chased for approximately 20 seconds; the next target is selected roughly every 21 seconds. Keep Khalith slowed.</p>"
  }, {
    title: "Fixate – Target selection",
    what: "R3 is now the target, so R1 takes over the slow. Keep Khalith slowed throughout the fight.",
    tip: "Warriors can use Hamstring, hunters Wing Clip, shamans Frost Shock or Earthbind, and rogues Crippling Poison.",
    note: "<b>Fixate — mechanic details</b><p>A random player is chased for approximately 20 seconds; the next target is selected roughly every 21 seconds. Keep Khalith slowed.</p>"
  }, {
    title: "Coiled Gallows — if caught",
    what: "If Khalith catches the runner, Coiled Gallows traps them. This example shows a missed slow.",
    tip: "Break the cocoon immediately. Heal the trapped player, restore the slow and switch back to Arrax.",
    note: "<b>Gallows — mechanic details</b><p>A caught player is incapacitated in a destructible cocoon. Nearby allies must destroy it; healers keep the player alive.</p>"
  }, {
    title: "Dreadful Pierce — tank hit",
    what: "Arrax uses Dreadful Pierce roughly every 15 seconds, even while Khalith is chasing someone else.",
    tip: "T1 uses a defensive or receives a shield before the hit. Healers restore tank health immediately.",
    note: "<b>Pierce — mechanic details</b><p>Dreadful Pierce is a heavy physical tank hit after a roughly 2-second cast, recurring about every 15 seconds. Reported post-hotfix hits are around 2,500–3,200 after armor, but vary by gear and mitigation.</p>"
  }, {
    title: "Ruinous Blight — raid poison",
    what: "Ruinous Blight hits everyone, then poisons the raid for 15 seconds. The poison ticks every 3 seconds.",
    tip: "Paladins, druids and shamans cleanse promptly. Heal the initial hit and keep the kite going.",
    note: "<b>Blight — mechanic details</b><p>Ruinous Blight starts around 20 seconds, repeats roughly every 25–26 seconds and applies a 15-second Poison ticking every 3 seconds. December 16 hotfix reduced its initial and periodic damage; avoid relying on older fixed damage values.</p>"
  }, {
    title: "Pierce + Blight overlap",
    what: "Pierce can land alongside Blight. Watch T1 take both hits while the runner keeps moving.",
    tip: "Shield T1 before the overlap. Prioritise a tank heal and cleanse, then stabilise the raid.",
    note: "<b>Pierce — mechanic details</b><p>Dreadful Pierce is a heavy physical tank hit after a roughly 2-second cast, recurring about every 15 seconds. Reported post-hotfix hits are around 2,500–3,200 after armor, but vary by gear and mitigation.</p>"
  }, {
    title: "Balance both health bars",
    what: "Arrax has more health. Focus her while melee hit Khalith on each pass.",
    tip: "Compare both bars. Shift damage to the healthier spider if the gap grows.",
    note: "<b>health bars — mechanic details</b><p>Arrax has substantially more health than Khalith. Most DPS stays on Arrax while Khalith takes cleave damage. Adjust near the end.</p>"
  }, {
    title: "Prepare the synchronized kill",
    what: "Bring both spiders low before committing to the kill. Keep refreshing the slow.",
    tip: "If Arrax dies first, Khalith should already be close to death. Save enough damage to finish her.",
    note: "<b>synchronized — mechanic details</b><p>Aim to kill both within a few seconds. Do not commit to a kill while the other boss still has significant health.</p>"
  }, {
    title: "Arrax dies — switch to Khalith",
    what: "Arrax falls first in this example. Everyone switches to Khalith.",
    tip: "Melee follow Khalith immediately. The marked player keeps moving and the assigned slow stays active.",
    note: "<b>Arrax dies — mechanic details</b><p>If Arrax dies first, Khalith must already be nearly dead. Switch all damage immediately and maintain the slow.</p>"
  }, {
    title: "Enrage danger — about 10 seconds",
    what: "The surviving spider can enrage after roughly 10 seconds. Arrax attacks harder and faster, while Khalith accelerates.",
    tip: "Finish Khalith before enrage. The warning shows the risk if the second kill is late.",
    note: "<b>Enrage — mechanic details</b><p>The survivor enrages roughly 10 seconds after its partner dies. This is an approximate window, not a guaranteed exact countdown.</p>"
  }, {
    title: "Finish — both spiders down",
    what: "Both spiders are down. The last two kills should be only seconds apart.",
    tip: "One tank on Arrax. Keep Khalith slowed, free trapped players, cleanse Blight and coordinate the finish."
  }];
  const c = document.getElementById('arena').getContext('2d'),
    A = [400, 215],
    home = [[400, 154], [338, 204], [367, 265], [433, 265], [462, 204], [348, 386], [400, 380], [452, 386], [370, 427], [430, 427]],
    tags = ['T1', 'M1', 'M2', 'M3', 'M4', 'R1', 'R2', 'R3', 'H1', 'H2'];
  const {
    dot,
    line,
    label
  } = drawing(c, {
    arc: 7,
    fixed: true
  });
  function bar([x, y], hp, w = 32, f = hp < .48 ? '#ff9366' : '#87dc94') {
    c.fillStyle = '#10101b';
    c.fillRect(x - w / 2 - 1, y - 1, w + 2, 8);
    c.fillStyle = f;
    c.fillRect(x - w / 2, y, w * Math.max(0, hp), 6);
  }
  const floor = makeFloor();
  const g = floor.getContext('2d'),
    bg = g.createRadialGradient(400, 240, 32, 400, 240, 421);
  bg.addColorStop(0, '#403850');
  bg.addColorStop(.68, '#272539');
  bg.addColorStop(1, '#0d101a');
  g.fillStyle = bg;
  g.fillRect(0, 0, 800, 480);
  for (let j = 0; j < 124; j++) {
    let a = j * 2.4;
    g.beginPath();
    g.ellipse(400 + (404 + j % 22) * Math.cos(a), 240 + (248 + j % 16) * Math.sin(a), 30, 15 + j % 17, a, 0, 7);
    g.fillStyle = ['#171924', '#25263b', '#34324b'][j % 3];
    g.fill();
    g.strokeStyle = '#49445e';
    g.stroke();
  }
  function web(d, [x, y], r) {
    d.save();
    d.translate(x, y);
    d.strokeStyle = '#edf1ff99';
    d.lineWidth = 1.5;
    for (let n = 1; n <= 4; n++) {
      d.beginPath();
      for (let j = 0; j <= 10; j++) {
        let a = j * Math.PI / 5;
        d.lineTo(Math.cos(a) * r * n / 4, Math.sin(a) * r * n / 4);
      }
      d.stroke();
    }
    for (let j = 0; j < 5; j++) {
      d.rotate(Math.PI / 5);
      d.beginPath();
      d.moveTo(-r, 0);
      d.lineTo(r, 0);
      d.stroke();
    }
    d.restore();
  }
  for (let v of [[144, 172, 55], [636, 310, 54], [177, 335, 37], [633, 147, 40]]) web(g, v, v[2]);
  function spider([x, y], r, f, n, t) {
    for (let side of [-1, 1]) for (let j = 0; j < 4; j++) {
      let dy = (j - 1.5) * r * .64,
        m = [x + side * r * 1.27, y + dy];
      line([x, y], m, f, 3);
      line(m, [x + side * (r * 1.55 + Math.sin(t * 6 + j) * 2), y + dy * 1.35 + 4], f, 3);
    }
    dot([x, y], r, '#241c31', f);
    label([x, y], n, f, 17);
  }
  const runners = [6, 7, 5, 6, 7, 5];
  function path(s) {
    let a = s * Math.PI / 10;
    return [400 + 122 * Math.sin(a), 215 + 119 * Math.cos(a)];
  }
  function draw(i, u) {
    let t = i * 10 + u,
      E = (a, b) => ease((t - a) / (b - a)),
      cycle = Math.min(5, Math.max(0, Math.floor((t - 10) / 20))),
      d = t - 10 - cycle * 20,
      target = runners[cycle],
      caught = t >= 42 && t < 46,
      dead = t >= 114,
      swap = t >= 106,
      active = t >= 10 && !dead;
    let phase = t < 42 ? t : t < 46 ? 42 : t < 50 ? 42 + (t - 46) * 2 : t;
    let s = phase - 10,
      lag = 2 - 1.10 * E(40, 42) + 1.10 * E(46, 47),
      K = path(s - lag);
    if (t < 10) K = path(-2);
    if (dead) K = path(102);
    let P = home.map((p, j) => {
      if (!active && t < 114) return p;
      if (j === target) return mix(p, path(Math.min(s, 104)), E(10 + cycle * 20, 12 + cycle * 20) * (1 - E(114, 119)));
      if (cycle && j === runners[cycle - 1]) return mix(path(0), p, ease(d / 2));
      if (j < 5) {
        let theta = [-1.57, 3.14, 2.27, 1.25, .22][j];
        let q = [K[0] + 50 * Math.cos(theta), K[1] + 50 * Math.sin(theta)];
        return mix(p, q, E(106, 108) * (1 - E(114, 119)));
      }
      return p;
    });
    let hpA = 1 - .69 * E(0, 80) - .25 * E(80, 100) - .06 * E(100, 106),
      hpK = 1 - .52 * E(10, 80) - .4 * E(80, 100) - .02 * E(100, 106) - .06 * E(106, 114);
    c.drawImage(floor, 0, 0);
    for (let [x, n, h, f] of [[246, 'Arrax', hpA, '#f8ad93'], [554, 'Khalith', hpK, '#ceabff']]) {
      bar([x, 34], h, 208, f);
      label([x, 19], n + ' · ' + (h < .00001 ? '0' : Math.ceil(h * 100)) + '%', f);
    }
    if (!swap) spider(A, 23, '#ffb79b', 'A', t);
    if (!dead) {
      if (active) {
        c.setLineDash([4, 6]);
        line(K, P[target], '#ffdc8199');
        c.setLineDash([]);
        dot(P[target], 21, '#ffc44a24', '#ffcd56');
        if (t < 40 || t >= 46) dot(K, 24, '#6ddcff18', '#86dfff');
      }
      spider(K, 17, '#dab5ff', 'K', t);
    }
    let poison = t >= 62 && t < 68 || t >= 73 && t < 79,
      hit = t >= 53 && t < 58 || t >= 73 && t < 78;
    if (i === 2 || i === 8 || i === 9) for (let j = 1; j < 5; j++) if (Math.hypot(P[j][0] - K[0], P[j][1] - K[1]) < 90) dot(mix(P[j], K, t * 2 % 1), 4, '#ffa87c');
    if (caught) {
      web(c, P[target], 34);
      bar([P[target][0], P[target][1] - 40], 1 - E(42, 46), 64);
    }
    if (!dead) {
      const aim = caught ? P[target] : swap ? K : A;
      for (let j = 5; j <= 7; j++) {
        if (active && j === target) continue;
        const from = P[j],
          distance = Math.hypot(aim[0] - from[0], aim[1] - from[1]);
        const flight = (t * .94 + (j - 5) / 3) % 1;
        const point = q => mix(from, aim, (17 + (distance - 17 - (caught ? 31 : swap ? 18 : 24)) * q) / distance);
        dot(point(Math.max(0, flight - .055)), 2.5, '#cd8aff88');
        dot(point(flight), 5, '#b06cff', '#edcfff');
        dot(point(flight), 2, '#fff');
      }
    }
    if (t > 50 && t < 53 || t > 70 && t < 73) {
      dot(P[0], 22, '#7bdfff3a', '#a7eaff');
      label([400, 60], 'Dreadful Pierce', '#ffbeaf');
      bar([400, 74], E(i * 10, i * 10 + 3), 112, '#ffab80');
    }
    P.forEach((p, j) => {
      let a = t < 70 ? 62 : 73,
        clean = a + 1.2 + j * .37,
        loss = (poison ? .29 * (1 - E(clean, clean + 1)) : 0) + (hit && j === 0 ? .5 * (1 - E(t < 70 ? 54 : 74, t < 70 ? 58 : 78)) : 0) + (caught && j === target ? .4 : 0);
      if (poison && t < clean) dot(p, 19, '#98f94140', '#abef58');
      dot(p, 14, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78']['TMRH'.indexOf(tags[j][0])], '#141622');
      label(p, tags[j], '#101828', 13);
      if (loss > .001) bar([p[0], p[1] - 25], 1 - loss);
    });
    if (active) {
      label([122, 228], 'Fixate · ' + tags[target], '#ffdc83', 17);
      label([122, 251], caught ? 'Break cocoon' : t >= 40 && t < 42 ? 'Slow lost' : 'Slow · ' + (target === 7 ? 'R1' : 'R3'), caught ? '#ffab93' : '#99e7ff');
    }
    if (poison) label([679, 224], 'Cleanse poison', '#c1f482');
    if (swap && !dead) {
      label([400, 194], 'Switch to Khalith', '#ffdf97', 18);
      label([400, 221], 'Enrage risk · ~' + Math.ceil(10 - (t - 106)) + 's', '#ffab95');
    }
    if (dead) label([400, 215], 'Both spiders defeated', '#a8f3ce', 21);
  }
  encounters.set("khalith-the-dreadspinner", {
    name: "Khalith the Dreadspinner",
    steps,
    draw
  });
})();

