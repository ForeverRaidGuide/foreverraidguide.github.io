(() => {
  const c = document.getElementById('hy-arena').getContext('2d'),
    steps = [{
      "title": "Starting positions",
      "what": "3 tanks • 4 healers • 5 melee • 8 ranged. T1 turns Bandalar away. T2 and T3 cover opposite sides for adds.",
      "tip": "Melee behind the boss. Healers and ranged spread about 11 yards apart. Leave Moon and Triangle clear."
    }, {
      "title": "Wild Slash",
      "what": "Roughly every 20 seconds, Bandalar strikes everyone in front. Only T1 should take this hit.",
      "tip": "Keep T1 topped up. Use a defensive before the slash if healing is tight.",
      "note": "Thorns Aura returns Nature damage to physical attackers. Prayer of Mending helps cover repeated hits."
    }, {
      "title": "Force of Nature · ~20s",
      "what": "Seven Treants arrive from around the arena. Healing can draw their attention first.",
      "tip": "T2 and T3 intercept them. DPS stay on Bandalar until both tanks have threat."
    }, {
      "title": "Gather the Treants",
      "what": "Bring both packs behind Bandalar, clear of Wild Slash. Keep healing T1 while a second healer covers the add tanks.",
      "tip": "If a healer is in danger, a paladin can use Blessing of Protection while the tanks catch up."
    }, {
      "title": "Stun and AoE",
      "what": "Once the tanks have control, stun the Treants and use AoE and cleave to kill them together.",
      "tip": "Return to Bandalar as soon as the pack dies. Add tanks reset to their sides."
    }, {
      "title": "Entangling Roots · ~45s",
      "what": "Roots immobilize players just before Heaven’s Wrath. The vines show example targets.",
      "tip": "Priests use Dispel Magic and paladins use Cleanse immediately. DPS who can dispel should help."
    }, {
      "title": "Heaven’s Wrath · ~48s",
      "what": "Three players are marked. Get more than 10 yards from everyone before the six-second countdown ends.",
      "tip": "Melee use separate side markers. Ranged and healers can stay if clear, otherwise step back.",
      "note": "Add tanks can also be marked. Check your route and never follow another marked player."
    }, {
      "title": "Detonation",
      "what": "Each explosion hits the marked player and everyone within 10 yards. Wait for the rings to disappear.",
      "tip": "Heal the three targets. Return to your spots once the blasts have gone off."
    }, {
      "title": "Repeat and finish",
      "what": "This is a single-phase fight. Treants, Roots and Wrath repeat roughly every minute. Wild Slash continues throughout.",
      "tip": "Keep picking up adds and moving bombs even at low boss health. The demo skips repeated cycles."
    }];
  const colors = ['#68aaff', '#ff7960', '#8bdd78', '#d58aff'],
    base = [[400, 87], [249, 139], [551, 139], [339, 167], [365, 193], [400, 202], [435, 193], [461, 167], [280, 274], [360, 286], [440, 286], [520, 274], [182, 264], [618, 264], [208, 352], [304, 368], [400, 376], [496, 368], [592, 352], [400, 455]],
    marks = [[164, 183], [636, 183]],
    targets = [3, 7, 16],
    spawn = [[89, 244], [154, 112], [206, 413], [675, 141], [721, 259], [617, 394], [513, 456]];
  const {
    dot,
    line
  } = drawing(c);
  function label(p, v, f = '#fff', n = 14) {
    c.fillStyle = f;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold ' + n + 'px system-ui';
    c.fillText(v, ...p);
  }
  function bar([x, y], k, w = 30) {
    c.fillStyle = '#141619';
    c.fillRect(x - w / 2 - 1, y - 1, w + 2, 7);
    c.fillStyle = k < .6 ? '#ff9562' : '#89eb9e';
    c.fillRect(x - w / 2, y, w * k, 5);
  }
  const floor = makeFloor(520);
  const g = floor.getContext('2d');
  g.fillStyle = '#152c27';
  g.fillRect(0, 0, 800, 520);
  g.translate(400, 260);
  g.scale(1.54, 1);
  for (let j = 0; j < 220; j++) {
    let a = j * 2.4,
      r = 251 + j % 55;
    g.fillStyle = ['#234435', '#2d503d', '#1e392f'][j % 3];
    g.beginPath();
    g.arc(r * Math.cos(a), r * Math.sin(a), 9 + j % 14, 0, 7);
    g.fill();
  }
  for (let j = 0; j < 7; j++) {
    let count = 6 * (j + 1);
    for (let i = 0; i < count; i++) {
      let a = (i + j * .5) * 2 * Math.PI / count,
        b = a + 2 * Math.PI / count;
      g.beginPath();
      g.arc(0, 0, 35 * (j + 1), a, b);
      g.arc(0, 0, 35 * j, b, a, true);
      g.closePath();
      g.fillStyle = j === 6 ? '#645741' : ['#453f37', '#49433b', '#4e473e'][(i * 7 + j) % 3];
      g.fill();
      g.strokeStyle = '#302e28';
      g.stroke();
    }
  }
  for (let r of [211, 241]) {
    g.beginPath();
    g.arc(0, 0, r, 0, 7);
    g.strokeStyle = '#b99961';
    g.lineWidth = 2;
    g.stroke();
  }
  function draw(i, u) {
    let t = i * 10 + u,
      E = (a, b) => ease((t - a) / (b - a));
    c.drawImage(floor, 0, 0);
    let P = base.map(p => p.slice()),
      bomb = E(61, 68) - E(72, 78);
    for (let j = 0; j < 2; j++) {
      let side = j ? 1 : -1,
        m = marks[j];
      label([m[0], m[1] - 52], j ? '▼' : '☾', j ? '#8eff92' : '#fafaff', 31);
      P[1 + j] = mix(mix(base[1 + j], [400 + side * 164, 224], E(21, 27)), [400 + side * 57, 218], E(30, 38));
      P[1 + j] = mix(P[1 + j], base[1 + j], E(46, 50));
      P[targets[j]] = mix(base[targets[j]], m, bomb);
    }
    let boss = [400, 139],
      hp = [100, 96, 90, 82, 74, 72, 64, 57, 51, 0],
      h = Math.ceil(hp[i] + (hp[i + 1] - hp[i]) * ease(u / 9));
    bar([400, 28], h / 100, 212);
    label([400, 48], 'Bandalar  ·  ' + h + '%', '#ffe1a4', 16);
    if (i === 1 && u < 6) {
      c.beginPath();
      c.moveTo(...boss);
      c.arc(...boss, 81, -2.17, -.97);
      c.closePath();
      c.fillStyle = u > 4 ? '#ff6045aa' : '#fd805244';
      c.fill();
      label([521, 94], 'Wild Slash', '#ffb995');
    }
    if (h) {
      dot(boss, 26, '#804736', '#f3c684', 3);
      label(boss, 'B', '#fff', 21);
      let a = Math.PI * (.5 - E(.3, 2));
      line(boss, [400 + 25 * Math.cos(a), 139 + 25 * Math.sin(a)], '#ffdf95', 4);
    }
    if (t >= 20 && t < 46) {
      for (let j = 0; j < 7; j++) {
        let tank = j < 3 ? 1 : 2,
          off = [(j < 3 ? j - 1 : j - 4.5) * 18, 22 + j % 2 * 14],
          p = mix(spawn[j], mix(base[j < 3 ? 8 : 11], spawn[j], .24), E(20, 25));
        p = mix(p, P[tank].map((v, k) => v + off[k]), E(25, 29));
        if (t > 40) dot(p, 16 + 5 * Math.sin(t * 6), '#ffc95344', '#ffd682');
        dot(p, 9, '#39582b', '#bbe18b');
        label(p, 'A', '#fff', 11);
        bar([p[0], p[1] - 14], 1 - E(40, 46), 16);
      }
    }
    if (t >= 60 && t < 71.4) {
      for (let j of targets) {
        dot(P[j], 64 * (1 + .35 * E(70, 71.4)), t < 70 ? '#fbad2726' : '#ffcf6666', '#ffca5f');
        if (t < 70) label([P[j][0], P[j][1] - 32], Math.ceil((70 - t) * .6), '#ffdf83', 18);
      }
    }
    P.forEach((p, j) => {
      let role = j < 3 ? 0 : j < 8 ? 1 : j < 12 ? 2 : 3;
      if ([4, 10, 14].includes(j) && i === 5 && u < 4 + j * .22) {
        dot(p, 19, '#34743c88', '#95e574');
        if (u > 3) line(P[j === 10 ? 9 : 10], p, '#a9fafa');
      }
      dot(p, 14, colors[role], '#17191e');
      label(p, 'TMHR'[role] + (j - [0, 3, 8, 12][role] + 1), '#111926', 12);
      let dmg = (j === 0 ? .58 * (E(14, 14.4) - E(15, 19)) : 0) + (targets.includes(j) ? .49 * (E(70, 70.3) - E(71, 76)) : 0) + (role === 1 ? .2 * (E(11, 15) - E(16, 19)) : 0);
      if (dmg > 0) bar([p[0], p[1] - 23], 1 - dmg);
    });
    label([400, 495], !h ? 'Bandalar defeated' : i === 4 && u < 6 ? 'Stun + AoE' : i === 5 && u < 8 ? 'Dispel Roots' : i === 6 ? 'Heaven’s Wrath' : i === 3 ? 'Hold AoE until tanks have threat' : '', '#ffdf99', 16);
  }
  encounters.set('bandalar', {
    steps,
    draw
  });
})();

