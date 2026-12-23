(() => {
  const steps = [{
    title: "Pre-pull — assign positions",
    what: "The Well stays in place. MT holds the edge, melee and OT take the sides, and healers cover the centre.",
    tip: "Assign OT to the Tears. The diamond, triangle and square mark three separate kill spots."
  }, {
    title: "Violent Swell — keep melee occupied",
    what: "An empty melee area triggers repeated raid damage from Violent Swell.",
    tip: "Keep at least one player inside the dashed line, even when MT leaves to clear stacks."
  }, {
    title: "Power Overwhelming — first carriers",
    what: "Three players gain Power Overwhelming. Spells cost no resources and each stack grants 3% haste. Frost damage rises with stacks.",
    tip: "Blue rings show the 8-yard danger zone. Stay put if clear. Only the carrier benefits, but nearby allies take damage too."
  }, {
    title: "Hydraulic Press — tank damage",
    what: "Hydraulic Press hits MT hard. The blue rings stay on the same three players.",
    tip: "Prepare a defensive before the hit. Heal MT promptly while watching the carriers."
  }, {
    title: "Merciless Flood — raid damage",
    what: "Merciless Flood deals Frost damage to the whole raid. Players with high stacks are especially vulnerable.",
    tip: "Top everyone up before the cast. Coordinate healing cooldowns and call an early cleanse if needed."
  }, {
    title: "Corrupted Tears — adds arrive",
    what: "Three Corrupted Tears appear. OT picks them up while MT holds the Well.",
    tip: "Give OT time to establish threat. Keep damage on the Well until the first Tear is in position."
  }, {
    title: "Kill Tears separately",
    what: "Each dead Tear leaves a green pool. Stacked pools can be wasted by a single player.",
    tip: "Follow OT from square to triangle to diamond. Kill one Tear per marker and leave the pools for carriers."
  }, {
    title: "Clear Power Overwhelming",
    what: "Each pool clears one carrier and disappears on contact. The number above a blue ring shows current stacks.",
    tip: "Healers call the order. Clear sooner if damage becomes unsafe. The counts here are examples."
  }, {
    title: "Return to formation — cover melee",
    what: "As soon as your blue ring disappears, return to your spot. OT is back beside the Well.",
    tip: "Keep the melee area occupied. Watch for the next set of carriers."
  }, {
    title: "Next Power Overwhelming",
    what: "This time H1, MT and H2 get Power Overwhelming. The targets can change each cycle.",
    tip: "Stay 8 yards from other players. If MT needs a pool, melee must stay in range."
  }, {
    title: "Next Corrupted Tears",
    what: "OT repeats the pickup and leads the Tears to separate markers. This second wave is shown faster.",
    tip: "Focus the marked Tear. Keep the route to the middle pool clear for MT."
  }, {
    title: "Under 20% — final burn",
    what: "MT takes the centre pool while melee stay inside the dashed line. H1 and H2 use their own sides.",
    tip: "Use damage cooldowns below 20%. Keep healing through Flood and clear dangerous stacks."
  }, {
    title: "Berserk — expected around 5:00",
    what: "Berserk is expected around five minutes. This example shows a kill before the deadline.",
    tip: "Maintain spacing and cover the tank. Keep handling Tears if another wave arrives.",
    note: "<b>Hotfix note</b><p>Older guides use 4:00. Blizzard extended Berserk by 60 seconds, so ~5:00 is expected but not yet verified in a recent combat log.</p>"
  }, {
    title: "Finish — role recap",
    what: "The Well is defeated. The raid kept melee covered and preserved a separate pool for every carrier.",
    tip: "MT holds the Well. OT positions Tears. DPS split the kills. Healers call the cleanses."
  }];
  const c = document.getElementById('arena').getContext('2d'),
    B = [400, 125],
    home = [[400, 194], [328, 110], [472, 110], [338, 166], [462, 166], [221, 370], [579, 370], [400, 413], [316, 369], [484, 369]],
    tags = ['MT', 'M1', 'M2', 'M3', 'OT', 'R1', 'R2', 'R3', 'H1', 'H2'],
    marks = [[260, 280], [400, 280], [540, 280]],
    inks = ['#ffce62', '#ff8680', '#69caff'];
  const {
    dot,
    line,
    label
  } = drawing(c, {
    arc: 7,
    fixed: false
  });
  function bar([x, y], hp, w = 32, f = hp < .48 ? '#ff9366' : '#87dc94') {
    c.fillStyle = '#10101b';
    c.fillRect(x - w / 2 - 1, y - 1, w + 2, 7);
    c.fillStyle = f;
    c.fillRect(x - w / 2, y, w * Math.max(0, hp), 6);
  }
  const floor = makeFloor();
  const g = floor.getContext('2d'),
    bg = g.createRadialGradient(400, 150, 12, 400, 200, 465);
  bg.addColorStop(0, '#285260');
  bg.addColorStop(.6, '#203944');
  bg.addColorStop(1, '#101d2a');
  g.fillStyle = bg;
  g.fillRect(0, 0, 800, 480);
  for (let j = 0; j < 8; j++) for (let n = -1; n < 7; n++) {
    let x = n * 139 + j % 2 * 69,
      y = j * 62;
    g.strokeStyle = '#728e9029';
    g.strokeRect(x, y, 138, 61);
  }
  for (let side of [-1, 1]) for (let n = 0; n < 24; n++) {
    let x = 400 + side * (350 + 26 * Math.sin(n * .46)),
      y = n * 22;
    g.fillStyle = ['#0f2430', '#142837', '#29454e'][n % 3];
    g.beginPath();
    g.ellipse(x, y, 43, 26, n, 0, 7);
    g.fill();
  }
  function draw(i, u) {
    const t = i * 10 + u,
      E = (a, b) => ease((t - a) / (b - a)),
      second = t >= 90,
      v = second ? (t - 100) * 2 : t - 50,
      V = (a, b) => ease((v - a) / (b - a)),
      hp = 100 - 80 * E(0, 110) - 20 * E(110, 130),
      P = home.map(q => q.slice()),
      carriers = second ? [8, 0, 9] : [5, 7, 6],
      calls = second ? [115, 112.6, 117.5] : [72, 75, 78],
      killed = [18, 15, 12],
      stacks = {};
    let ot = mix(home[4], [539, 236], V(0, 4));
    ot = mix(ot, [400, 236], V(12, 13.8));
    ot = mix(ot, [260, 236], V(15, 16.8));
    ot = mix(ot, [470, 234], V(18, 21));
    ot = mix(ot, home[4], V(21, 22.5));
    P[4] = ot;
    c.drawImage(floor, 0, 0);
    bar([400, 13], hp / 100, 196);
    label([400, 31], 'Well of Sorrow · ' + Math.ceil(hp) + '%', '#cbf7ff', 15);
    c.setLineDash([7, 6]);
    dot(B, 87, '#a3e7ff08', i === 1 || i === 11 ? '#ffe29a' : '#f3dd9caa');
    c.setLineDash([]);
    dot(B, 46, '#132637', '#979781', 5);
    dot(B, 39, '#186774', '#4f939a');
    for (let n = 0; n < 3; n++) dot(B, 8 + (t * 9 + n * 10) % 30, 'transparent', '#a5eff955');
    label(B, hp ? 'W' : '✓', '#f2ffff', 22);
    if (i === 1 || i === 11) label([167, 93], 'Keep 1 in melee', '#ffe29a', 15);
    let aim = B;
    marks.forEach(([x, y], j) => {
      let q = marks[j],
        id = carriers[j],
        at = calls[j],
        start = second ? 90 : 20,
        move = E(at - 1.8, at + .7) - E(at + .8, at + 3.1);
      P[id] = mix(home[id], q, move);
      let used = Math.hypot(P[id][0] - x, P[id][1] - y) <= 26 && t >= at - 1.8 || t >= at + .7;
      if (t >= start && !used) stacks[id] = 1 + Math.floor((t - start) / (second ? 1.4 : 3));
      let pool = v >= killed[j] && !used;
      if (pool) dot(q, 26, '#42e78088', '#8effad', 3);
      label([x, y], ['◆', '▲', '■'][j], inks[j], 22);
      if (v >= 0 && v < killed[j]) {
        let delay = (2 - j) * .8,
          add = mix([[95, 202], [601, 75], [703, 212]][j], [ot[0] + (j - 1) * 32, ot[1] + 23], V(delay, 6 + delay));
        let hit = killed[j] - 1.4;
        add = mix(add, q, V(hit - 1.3, hit));
        if (v >= hit) aim = add;
        dot(add, 14, '#863c58', '#ffadba');
        label(add, 'T', '#fff', 12);
        bar([add[0], add[1] - 23], 1 - V(hit, killed[j]));
      }
    });
    if (hp > 0) for (let j = 5; j < 8; j++) {
      if (!second && Math.abs(t - calls[carriers.indexOf(j)]) < 2) continue;
      let f = (t * .97 + j / 3) % 1;
      dot(mix(P[j], aim, f), 4, '#bf83ff', '#f0d4ff');
    }
    let flood = t >= 40 && t < 49 || t >= 110 && t < 119,
      cast = t < 100 ? 42 : 111;
    if (flood) {
      let r = E(cast, cast + 2);
      if (r > 0 && r < 1) dot(B, 530 * r, '#6bcaff22', '#91eaff');
      label([632, 92], 'Merciless Flood', '#b8efff');
      bar([632, 109], E(cast - 2, cast), 125, '#85d8ff');
    }
    if (i === 3) {
      label([623, 103], 'Hydraulic Press', '#bfedff');
      bar([623, 120], E(31, 34), 130, '#8acaff');
      if (u < 4) dot(P[0], 21, '#71cfff33', '#84dfff');
    }
    P.forEach((p, j) => {
      let n = stacks[j] || 0,
        loss = (j === 0 ? .57 * (E(34, 34.4) - E(35, 39)) : 0) + .32 * (E(cast, cast + .6) - E(cast + 1, cast + 6)) + n * .013 * (1 + .45 * Math.sin(t * 2));
      if (n) {
        dot(p, 38, '#5fcbfc18', '#70dbff');
        label([p[0], p[1] - 36], '×' + n, '#cff7ff', 14);
      }
      dot(p, 15, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78'][tags[j] === 'MT' || tags[j] === 'OT' ? 0 : 'TMRH'.indexOf(tags[j][0])], '#0b1720');
      label(p, tags[j], '#0b1720', 12);
      if (loss > .01) bar([p[0], p[1] - 25], 1 - loss);
    });
    let msg = !hp ? 'Well of Sorrow defeated' : i === 2 ? 'Power Overwhelming · keep 8 yd clear' : v >= 0 && v < 18 ? aim === B ? 'OT positions Tears' : 'Focus one Tear' : i === 7 || i === 11 ? 'Green pool clears blue ring' : i === 12 ? 'Finish before Berserk' : '';
    if (msg) label([400, 465], msg, '#d1f4eb', 15);
  }
  encounters.set("well-of-sorrow", {
    name: "Well of Sorrow",
    steps,
    draw
  });
})();

