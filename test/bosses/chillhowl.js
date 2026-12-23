(() => {
  const steps = [{
    title: "Pull and starting positions",
    what: "Clear the room first. T1 faces Chillhowl away from the raid near the edge.",
    tip: "Two tanks, two healers and six DPS. Keep the next tank close to T1 and both healers central."
  }, {
    title: "Spread out — melee included",
    what: "Leave at least 5 yards between players, even in melee.",
    tip: "Melee fan out behind Chillhowl. Hold your spot so others can keep their distance."
  }, {
    title: "Rime Slam / Bitter Cold",
    what: "Rime Slam adds a permanent stack of Bitter Cold to the active tank.",
    tip: "Each stack adds 2% to future Rime Slams. Heal T1 and plan defensives before the next hit.",
    note: "<b>What are Bitter Cold stacks?</b><p>Each Rime Slam adds one Bitter Cold stack. Each stack increases damage taken from subsequent Rime Slams by 2%.<table class=\"stack-table\"><thead><tr><th>Stacks</th><th>Extra Rime Slam damage</th></tr></thead><tbody><tr><td>5</td><td>+10%</td></tr><tr><td>10</td><td>+20%</td></tr><tr><td>15</td><td>+30%</td></tr><tr><td>20</td><td>+40%</td></tr><tr><td>25</td><td>+50%</td></tr></tbody></table><p>Stacks persist through the fight, including after a tank swap. Coordinate swaps and defensive cooldowns based on tank survival and healer mana.</p></p>"
  }, {
    title: "Stalagmite Upheaval",
    what: "Spikes erupt under random players and hit anyone within 5 yards.",
    tip: "Stay spread. A small adjustment is enough if someone moves too close."
  }, {
    title: "Snowlder Toss",
    what: "Chillhowl turns toward a ranged player. The shadow marks the landing spot.",
    tip: "Move more than 5 yards away. Return once the snowball lands."
  }, {
    title: "Frigid Squall — pulled inward",
    what: "Frigid Squall pulls everyone in while Blizzard damages the raid.",
    tip: "Top up before the pull. Run straight out past 20 yards before the channel ends. Both tanks exit right."
  }, {
    title: "Furious Smash — escape the impact",
    what: "Furious Smash hits the area around Chillhowl and leaves Snowdrift.",
    tip: "Stay outside the ring through impact. Wait for the tank to move the boss."
  }, {
    title: "Relocate to clean ground",
    what: "The blue patch stays dangerous. T1 leads the boss along the edge to clean ground.",
    tip: "Follow around the ice. Keep the front clear for tanks."
  }, {
    title: "Tank handoff — Bitter Cold",
    what: "T2 taunts when T1 needs relief. The stack counts shown are examples.",
    tip: "Agree on the swap based on damage and healer mana. T1 keeps the stacks after the swap.",
    note: "<b>What are Bitter Cold stacks?</b><p>Each Rime Slam adds one Bitter Cold stack. Each stack increases damage taken from subsequent Rime Slams by 2%.<table class=\"stack-table\"><thead><tr><th>Stacks</th><th>Extra Rime Slam damage</th></tr></thead><tbody><tr><td>5</td><td>+10%</td></tr><tr><td>10</td><td>+20%</td></tr><tr><td>15</td><td>+30%</td></tr><tr><td>20</td><td>+40%</td></tr><tr><td>25</td><td>+50%</td></tr></tbody></table><p>Stacks persist through the fight, including after a tank swap. Coordinate swaps and defensive cooldowns based on tank survival and healer mana.</p></p>"
  }, {
    title: "Re-form the spread",
    what: "Set up behind the boss again. The next spikes can hit while the raid is still recovering.",
    tip: "Check 5-yard spacing before resuming DPS. Leave room for the next escape."
  }, {
    title: "Repeat mechanics / final burn",
    what: "The mechanics repeat until Chillhowl falls. Repeated cycles are shortened here.",
    tip: "Keep swapping tanks, dodging snowballs and moving to clean ground after each Smash."
  }];
  const ctx = document.getElementById('arena').getContext('2d');
  const names = ['T1', 'T2', 'M1', 'M2', 'M3', 'R1', 'R2', 'R3', 'H1', 'H2'];
  const {
    dot,
    line,
    word
  } = drawing(ctx);
  const lerp = mix;
  function bar([x, y], k, w = 32) {
    ctx.fillStyle = '#0b1521';
    ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, 8);
    ctx.fillStyle = k < .55 ? '#ffa777' : '#7ee9ac';
    ctx.fillRect(x - w / 2, y, w * k, 6);
  }
  const floor = makeFloor();
  const g = floor.getContext('2d'),
    gradient = g.createRadialGradient(380, 230, 10, 400, 240, 440);
  gradient.addColorStop(0, '#345269');
  gradient.addColorStop(1, '#101d30');
  g.fillStyle = gradient;
  g.fillRect(0, 0, 800, 480);
  for (let j = 0; j < 105; j++) {
    let a = j * 2.4,
      x = 400 + 397 * Math.cos(a),
      y = 240 + 240 * Math.sin(a),
      r = 14 + j % 19;
    g.beginPath();
    g.moveTo(x - r, y);
    g.lineTo(x, y - r);
    g.lineTo(x + r, y + 4);
    g.lineTo(x + 6, y + r);
    g.closePath();
    g.fillStyle = ['#182b40', '#233b50', '#43637b'][j % 3];
    g.fill();
    g.strokeStyle = '#52788e';
    g.stroke();
  }
  for (let j = 0; j < 175; j++) {
    g.fillStyle = '#c7efff55';
    g.fillRect(j * 137 % 790, j * j * 17 % 465, 2, 2);
  }
  const start = [[325, 92], [376, 108], [277, 182], [325, 210], [373, 182], [174, 263], [476, 263], [325, 378], [262, 295], [388, 295]],
    end = [[644, 111], [659, 161], [535, 164], [549, 207], [599, 216], [276, 334], [681, 321], [499, 407], [433, 311], [553, 318]],
    exit = [[482, 115], [497, 164], [182, 222], [325, 327], [458, 245], [127, 298], [521, 296], [325, 408], [231, 358], [419, 358]];
  // Illustrative hits on the compressed timeline. Pause during Squall and relocation.
  const swapAt = 83;
  const slams = [23, 26, 29, 32, 35, 38, 46.5, 49, 75, 77, 79, 81.5, 87, 92, 97, 102, 106];
  function draw(i, u) {
    const time = i * 10 + u,
      E = (a, b) => {
        let r = Math.max(0, Math.min(1, (time - a) / (b - a)));
        return r * r * (3 - 2 * r);
      },
      origin = [325, 150],
      B = lerp(origin, [591, 150], E(71, 77)),
      P = start.map((p, j) => {
        let q = lerp(p, lerp(origin, p, .22), E(50, 51.6));
        if (j === 5) q[0] -= 56 * (E(42, 45) - E(47, 49.5));
        q = lerp(q, exit[j], E(51.6, 56));
        if (j === 2 || j === 3) {
          let way = j === 2 ? [426, 320] : [489, 285];
          let a = j === 2 ? [211, 314] : [383, 340];
          return lerp(lerp(lerp(q, a, E(71, 73)), way, E(73, 76)), end[j], E(76, 79));
        }
        return lerp(q, end[j], j < 2 ? E(70, 75) : E(73, 79));
      });
    ctx.drawImage(floor, 0, 0);
    let hp = 100 - 74 * E(0, 100) - 26 * E(100, 108);
    bar([400, 17], hp / 100, 186);
    word([400, 39], 'Chillhowl  ·  ' + Math.ceil(hp) + '%', '#dcf6ff');
    if (time >= 50 && time < 63) {
      dot(origin, 130, time < 60 ? '#78dfff24' : '#ff775566', time < 60 ? '#91e4ff' : '#ff976c', 3);
      word([325, 445], time < 60 ? 'Run beyond 20 yd' : 'Furious Smash', '#ffe3af', 18);
    }
    if (time >= 62) {
      let r = 130 * E(62, 63);
      dot(origin, r, '#6bcafa66', '#a6edff');
      for (let j = 0; j < 12; j++) {
        let a = j * Math.PI / 6;
        line(origin, [325 + r * .92 * Math.cos(a), 150 + r * .92 * Math.sin(a)], '#b6eeff62', 3);
      }
      if (time > 65) word([325, 204], 'Snowdrift', '#e4faff');
    }
    if (i === 7 && u < 6) dot([591, 150], 24, '#80ffad33', '#71f1ac');
    if (i === 1 || i === 9) P.forEach(p => dot(p, 32, '#a1e8ff0c', '#b8f4ff44', 1));
    if (i === 3 && u < 7) for (let j of [2, 6, 8]) {
      let [x, y] = P[j];
      dot(P[j], 32, '#addfff42', '#c5edff');
      for (let dx of [-18, 18]) line([x + dx, y + 8], [x + dx * .8, y - 28 * E(31, 32)], '#acf2ff', 6);
    }
    if (i === 4 && u < 7) {
      let a = start[5];
      dot(a, 33, '#071328aa', '#ffc172');
      if (u < 5.9) dot(lerp(B, a, E(41, 46)), 11, '#efffff', '#9ce5ff');else dot(a, 32, '#ddf7ffaa');
    }
    const stacks = [0, 0], slamDamage = [0, 0];
    for (const hit of slams) {
      if (time < hit) break;
      const tank = hit < swapAt ? 0 : 1;
      stacks[tank]++;
      slamDamage[tank] = (.45 + .009 * (stacks[tank] - 1)) * (1 - E(hit + .4, hit + 1.9));
    }
    let active = time >= swapAt ? 1 : 0,
      focus = i === 4 && u < 6 ? start[5] : P[active],
      angle = Math.atan2(focus[1] - B[1], focus[0] - B[0]);
    if (hp > 0) {
      line(B, P[active], '#ffd783', 3);
      dot(B, 26, '#694153', '#f7ca9f', 3);
      word(B, 'C', '#fff', 22);
      dot([B[0] + 25 * Math.cos(angle), B[1] + 25 * Math.sin(angle)], 5, '#ffdf93');
    }
    if (i === 8 && u > 1 && u < 6) {
      line(P[1], B, '#ffef8b', 4);
      word([597, 66], u < 3 ? 'T2 · Taunt' : 'T2 · Aggro', '#ffef8b', 18);
    }
    if (i >= 2 && hp > 0) {
      word([130, 56], 'Bitter Cold', '#b5efff');
      word([130, 79], 'T1 × ' + stacks[0] + '    T2 × ' + stacks[1]);
    }
    if (i === 5) {
      bar([647, 66], E(50, 60), 150);
      word([647, 49], 'Frigid Squall', '#fff', 13);
    }
    P.forEach((p, j) => {
      let dmg = (slamDamage[j] || 0) + ([2, 6, 8].includes(j) ? .29 * (E(31, 32) - E(34, 38)) : 0) + .36 * (E(50, 56) - E(57, 64));
      if (j === active && hp) dot(p, 19, 'transparent', '#ffde8c');
      dot(p, 15, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78']['TMRH'.indexOf(names[j][0])], '#0d192b');
      word(p, names[j], '#101828', 13);
      if (dmg > .001) bar([p[0], p[1] - 25], 1 - dmg);
    });
    if (!hp) word([400, 240], 'Chillhowl defeated', '#afffd2', 24);
  }
  encounters.set("chillhowl", {
    name: "Chillhowl",
    steps,
    draw
  });
})();

