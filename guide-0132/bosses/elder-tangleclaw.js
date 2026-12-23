(() => {
  const steps = [{
    title: "Pull and starting positions",
    what: "One tank holds Tangleclaw in place. Four melee spread behind him. Two healers cover the centre and three ranged spread out.",
    tip: "Assign the tank to collect Rumblers. Save damage and healing cooldowns for 30%."
  }, {
    title: "Chain Lightning — spread",
    what: "Chain Lightning jumps to nearby players. Watch how the bolt stops at R1.",
    tip: "Keep at least 5 yards apart, including when switching targets."
  }, {
    title: "Two totems appear",
    what: "Two random totems appear, usually around 15 seconds in and roughly every 45 seconds after that. This pair is Fire and Water.",
    tip: "Switch to Fire. Only single-target attacks damage totems. Cleave and AoE will miss them."
  }, {
    title: "Fire Totem — raid damage",
    what: "Flame Nova hits everyone. Each Kindling Flame stack adds 20% of the base damage to the next pulse.",
    tip: "Kill Fire first. Heal the raid between pulses and watch for a Water bubble.",
    note: "<b>Fire Totem — Flame Nova / Kindling Flame</b><p>Flame Nova hits the whole raid approximately every 3 seconds. Each pulse adds a Kindling Flame stack, increasing subsequent damage by 20% of the base damage per stack (additive, not compounded).</p><p>Illustrative example using 460 base damage: pulse 1 = 460, pulse 2 = 552, pulse 3 = 644, pulse 4 = 736, pulse 5 = 828. Actual damage varies with tuning and mitigation. Kill Fire quickly.</p>"
  }, {
    title: "Water Totem — trapped player",
    what: "Crushing Waters traps H1 and deals periodic damage. The bubble survives the death of Water Totem.",
    tip: "Ranged attack the bubble immediately while melee finish Water. Heal H1 until free.",
    note: "<b>Water Totem — Crushing Waters</b><p>Traps a player and deals Nature damage every 1.5 seconds. Recent guides report approximately 525 damage per tick after tuning; actual damage may vary. The bubble remains even after Water Totem dies, so other players must destroy it to free the target. Free trapped healers immediately.</p>"
  }, {
    title: "Wind Totem — faster boss attacks",
    what: "The next pair is Wind and Earth. Each successful boss melee hit adds 10% attack speed while Wind is alive.",
    tip: "Use a tank defensive. Focus Wind to remove the speed buff. The tank picks up the Rumblers.",
    note: "<b>Wind Totem — Furious Assault</b><p>Each successful boss melee hit adds a stack granting 10% increased attack speed. At 5 stacks that is +50%; at 10 stacks, +100% attack speed. The stacks reset when Wind Totem dies. Tank: use defensive cooldowns and call for fast single-target damage on Wind.</p>"
  }, {
    title: "Earth Totem — Rumblers",
    what: "Earth summons more Rumblers over time. Their numbers grow while the totem lives.",
    tip: "Keep the adds on T1. Kill Earth with single-target attacks and the whole pack disappears.",
    note: "<b>Earth Totem — Raging Rumblers</b><p>Earth initially summons 4 small rock elementals, then another roughly every 5 seconds while active. The tank collects them; DPS focus the Earth Totem. All its Rumblers disappear when the totem is destroyed.</p><p><b>Do we need two tanks?</b> One tank can handle the boss and Rumblers; a second is optional.</p>"
  }, {
    title: "Repeat pairs — priority",
    what: "New pairs can appear in any combination. Here Wind threatens the tank while Water traps R2.",
    tip: "Ranged break the bubble. Melee focus Wind first if the tank is struggling, otherwise prioritise Water."
  }, {
    title: "Approaching 30% health",
    what: "Any surviving totem will heal to full at 30%. Here the raid holds boss damage at 32% to finish Fire.",
    tip: "Clear dangerous totems before pushing. The surviving Earth Totem illustrates the heal."
  }, {
    title: "Totemic Resurgence — all four",
    what: "At 30%, Totemic Resurgence restores Earth to full health and summons the three missing totems.",
    tip: "Use cooldowns now. Burn Fire first, break bubbles and keep the tank alive."
  }, {
    title: "Manage the four totems",
    what: "With Fire down, finish Water, Wind and Earth. If the tank is in danger, take Wind before Water.",
    tip: "Keep picking up Rumblers until Earth falls. Move back to your spread positions.",
    note: "<b>Earth Totem — Raging Rumblers</b><p>Earth initially summons 4 small rock elementals, then another roughly every 5 seconds while active. The tank collects them; DPS focus the Earth Totem. All its Rumblers disappear when the totem is destroyed.</p><p><b>Do we need two tanks?</b> One tank can handle the boss and Rumblers; a second is optional.</p>"
  }, {
    title: "Final burn and repeat",
    what: "Return to Tangleclaw and stay spread for Chain Lightning. More pairs can still appear.",
    tip: "Only ignore a final pair if the raid can finish the boss safely. Otherwise repeat the same priority."
  }];
  const c = document.getElementById('arena').getContext('2d'),
    B = [400, 176],
    home = [[400, 109], [340, 186], [375, 231], [425, 231], [460, 186], [137, 288], [663, 288], [400, 394], [297, 350], [503, 350]],
    tot = [[254, 244], [546, 244], [254, 126], [546, 126]],
    names = ['Fire', 'Water', 'Wind', 'Earth'],
    colors = ['#ff8053', '#58ceff', '#bfabff', '#f4c575'],
    tags = ['T1', 'M1', 'M2', 'M3', 'M4', 'R1', 'R2', 'R3', 'H1', 'H2'];
  const {
    dot,
    line,
    label
  } = drawing(c, {
    arc: 7,
    fixed: true
  });
  function bar([x, y], hp, w = 32) {
    c.fillStyle = '#111a1d';
    c.fillRect(x - w / 2 - 1, y - 1, w + 2, 7);
    c.fillStyle = hp < .48 ? '#ff9366' : '#87dc94';
    c.fillRect(x - w / 2, y, w * Math.max(0, hp), 5);
  }
  const floor = makeFloor();
  const g = floor.getContext('2d'),
    bg = g.createRadialGradient(400, 210, 5, 400, 210, 438);
  bg.addColorStop(0, '#4c4a36');
  bg.addColorStop(1, '#102d27');
  g.fillStyle = bg;
  g.fillRect(0, 0, 800, 480);
  g.save();
  g.translate(400, 240);
  g.scale(1.64, 1);
  for (let r = 44; r <= 220; r += 44) {
    for (let j = 0; j < 16; j++) {
      let a = (j + r / 88) * Math.PI / 8;
      g.beginPath();
      g.arc(0, 0, r, a, a + Math.PI / 8);
      g.arc(0, 0, r - 44, a + Math.PI / 8, a, true);
      g.closePath();
      g.strokeStyle = '#191f1e69';
      g.stroke();
    }
  }
  for (let r of [214, 220]) {
    g.beginPath();
    g.arc(0, 0, r, 0, 7);
    g.strokeStyle = '#ad955f';
    g.stroke();
  }
  g.restore();
  for (let j = 0; j < 200; j++) {
    let a = j * 2.4;
    g.beginPath();
    g.ellipse(400 + (386 + j % 51) * Math.cos(a), 240 + (238 + j % 31) * Math.sin(a), 9 + j % 18, 8 + j % 8, a, 0, 7);
    g.fillStyle = ['#18362e', '#254938', '#37543a', '#1c392c'][j % 4];
    g.fill();
  }
  // Element, spawn, start of melee movement, first hit, defeat.
  const waves = [[0, 20, 22, 26, 39], [1, 20, 39, 43, 46], [2, 50, 50, 53, 59], [3, 50, 59, 63, 67], [2, 70, 70, 72, 75], [1, 70, 75, 77, 78.5], [0, 81, 81, 83, 87], [3, 81, 103, 106, 108], [0, 90, 90, 93, 99], [1, 90, 99, 101, 102], [2, 90, 102, 103, 104.5]];
  const route = [[0, -1], [22, -1], [26, 0], [39, 0], [43, 1], [46, 1], [49, -1], [50, -1], [53, 2], [59, 2], [63, 3], [67, 3], [70, -1], [72, 2], [75, 2], [77, 1], [78.5, 1], [80, -1], [81, -1], [83, 0], [87, 0], [89, -1], [90, -1], [93, 0], [99, 0], [101, 1], [102, 1], [103, 2], [104.5, 2], [106, 3], [108, 3], [110, -1], [121, -1]];
  function slot(k, j) {
    if (k < 0) return home[j];
    let [x, y] = tot[k],
      a = [2.86, 2.03, 1.11, .28][j - 1];
    return [x + 52 * Math.cos(a), y + 52 * Math.sin(a)];
  }
  function draw(i, u) {
    const t = i * 10 + u,
      E = (a, b) => {
        let r = Math.min(1, Math.max(0, (t - a) / (b - a)));
        return r * r * (3 - 2 * r);
      };
    let ix = route.findIndex(v => v[0] > t),
      [a, k] = route[ix - 1],
      [b, l] = route[ix],
      r = E(a, b);
    let p = home.map((v, j) => {
      if (j < 1 || j > 4) return v;
      let q = mix(slot(k, j), slot(l, j), r);
      if (k >= 0 && l >= 0 && k !== l) q[1] += (k >= 2 || l >= 2 ? 132 : 25) * Math.sin(Math.PI * r);
      if (k !== l && (k < 0 || l < 0)) q[1] += 86 * Math.sin(Math.PI * r);
      return q;
    });
    let hp = 100 - 23 * E(0, 20) - 18 * E(46, 50) - 15 * E(67, 70) - 12 * E(78.5, 81) - 2 * E(89, 90) - 30 * E(110, 119);
    c.drawImage(floor, 0, 0);
    bar([400, 18], hp / 100, 184);
    label([400, 41], 'Elder Tangleclaw · ' + Math.ceil(hp) + '%', '#ffe3a7', 16);
    let bubble = [[40, 48, 8], [71, 74, 6], [94, 98, 9]].find(([x, y]) => t >= x && t < y),
      lightning = [[12, 5], [113, 7]].find(([x]) => t >= x && t < x + 3);
    if (lightning) {
      let [x, j] = lightning;
      for (let n = 0; n < 9; n++) {
        let q = z => {
          let v = mix(B, p[j], z / 9);
          v[1] += z % 2 * 13;
          return v;
        };
        line(q(n), q(n + 1), '#a4f3ff', 4);
      }
    }
    let damage = 0,
      speed = 0,
      focus = '',
      adds = 0;
    for (let [id, start, go, hit, end] of waves) {
      if (t < start || t >= end) continue;
      let q = tot[id],
        f = colors[id],
        life = 1 - E(hit, end),
        age = t - start;
      if (id === 3 && start === 81) life -= .55 * (E(87, 89) - E(90, 90.55));
      if (id === 0) {
        let pulse = Math.floor(age / 3);
        if (pulse) {
          let d = age % 3;
          damage = (.11 + .022 * (pulse - 1)) * (1 - d / 3);
          c.save();
          c.globalAlpha = .35 * (1 - d / 3);
          dot(q, d * 245, '#ff714838', f);
          c.restore();
        }
      }
      if (id === 2) speed = Math.floor(age / 1.6);
      if (id === 3) {
        adds = 4 + Math.min(3, Math.floor(age / 5));
        for (let n = 0; n < adds; n++) {
          let v = (n - 3) * .62,
            z = mix(q, [400 + 66 * Math.sin(v), 109 - 41 * Math.cos(v)], E(start + (n < 4 ? n * .27 : (n - 3) * 5), start + (n < 4 ? n * .27 : (n - 3) * 5) + 2.4));
          dot(z, 9, '#8c693f', '#e7c795');
          label(z, 'R', '#fff', 10);
        }
      }
      if (t >= go && t < end) {
        focus = names[id];
        dot(q, 27, '#fff1', '#ffe4a5');
        if (t >= hit) for (let j = 5; j <= 7; j++) {
          if (bubble) continue;
          dot(mix(p[j], q, (t * 1.7 + j * .31) % 1), 4, f);
        }
      }
      c.save();
      c.translate(...q);
      let scale = .15 + .85 * E(start, start + .6);
      c.scale(scale, scale);
      line([0, -3], [0, 16], f, 9);
      line([-12, 15], [12, 15], f, 4);
      dot([0, -7], 13, '#17232b', f);
      label([0, -7], names[id][0], f, 14);
      bar([0, -28], life, 46);
      label([0, -43], names[id], f);
      c.restore();
    }
    if (hp) {
      line(B, p[0], '#ffc678', 3);
      dot(B, 28, '#723d2b', '#f5c58a');
      label(B, 'ET', '#ffebba', 18);
    }
    if (bubble) {
      let [x, y, j] = bubble;
      dot(p[j], 32, '#46c9ff55', '#80e4ff');
      bar([p[j][0], p[j][1] - 43], 1 - E(x, y), 56);
      for (let n = 5; n <= 7; n++) if (j !== n) dot(mix(p[n], p[j], (t * 1.8 + n * .3) % 1), 5, '#c6edff');
    }
    p.forEach((q, j) => {
      let loss = damage + (lightning?.[1] === j ? .32 * (1 - E(lightning[0] + 1, lightning[0] + 3)) : 0) + (j === 0 && speed ? .23 + .13 * Math.sin(t * (3 + speed * .15)) : 0) + (bubble?.[2] === j ? .33 : 0);
      if (!j && speed) dot(q, 21, '#ffbd5922', '#ffbd59');
      dot(q, 15, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78']['TMRH'.indexOf(tags[j][0])], '#14201c');
      label(q, tags[j], '#101824', 13);
      if (loss > 0) bar([q[0], q[1] - 24], 1 - loss);
    });
    let msg = !hp ? 'Elder Tangleclaw defeated' : bubble ? 'Break bubble · ' + tags[bubble[2]] : i === 9 && u < 3 ? '30% · Earth restored to full health' : focus ? 'Focus · ' + focus + ' Totem' : lightning ? 'Chain Lightning · no jump' : i === 8 && t < 87 ? 'Hold at 32% until Fire falls' : '';
    if (msg) label([400, 444], msg, '#ffdf98', 18);
    if (i === 3 && t < 39) label([120, 192], 'Pulse +' + Math.max(0, Math.floor((t - 20) / 3) - 1) * 20 + '%', '#ffae83');
    if (speed) label([134, 199], 'Speed +' + speed * 10 + '%', '#dfceff');
    if (adds) label([664, 199], adds + ' Rumblers', '#ffdf98');
  }
  encounters.set("elder-tangleclaw", {
    name: "Elder Tangleclaw",
    steps,
    draw
  });
})();

