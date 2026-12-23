(() => {
  const steps = [{
    title: "Clear the room and assign tanks",
    what: "Two tanks, two healers and six DPS. T1 faces the boss into the wall. T2 waits on the right. Melee form a tight arc along the flanks and back.",
    tip: "Move clockwise after each large crystal appears. Confirm aggro after every taunt and agree on backup coverage if one fails.",
    note: "<b>Community report — possible taunt issues (under investigation)</b><p>Multiple player reports describe unreliable or resisted taunts during Amethrax tank swaps, particularly around Crystal Breaker. We have not confirmed whether this is a bug, hit/resist mechanics, or a timing issue. Check combat logs for resisted/missed taunts, coordinate backup tank coverage, and avoid assuming every taunt will land.</p><p>We are monitoring further reports and official fixes and will update this guide as soon as reliable information becomes available. This is a community report, not a confirmed Blizzard bug.</p>"
  }, {
    title: "Geode Pulse · 1 of 2",
    what: "The first pulse hits everyone with Arcane damage, followed by five seconds of additional damage.",
    tip: "Heal through the ticks. Moving farther away will not avoid the pulse."
  }, {
    title: "Geode Pulse · 2 of 2",
    what: "A second wave hits the entire raid before the first large crystal forms.",
    tip: "Top up the raid. Wait for the crystal to appear before moving the boss."
  }, {
    title: "Amethyst Attunement · move right",
    what: "Small crystals pull inward. A permanent Unstable Amethyst forms under Amethrax.",
    tip: "T1 leads along the wall just far enough to clear the red zone. Next, T1 takes hits 1 and 3, T2 takes hit 2. Taunt after each hit."
  }, {
    title: "Crystal Breaker · T1 → T2 → T1",
    what: "Each frontal strike knocks the tank back and resets their threat. Jagged Wounds increases Crystal Breaker damage by 50% per stack.",
    tip: "T2 taunts after hit 1, T1 after hit 2 and T2 after hit 3. T1 uses a defensive for the third hit. Check aggro every time."
  }, {
    title: "Amethyst Expulsion · move again",
    what: "Small crystals scatter and another permanent crystal forms under the boss.",
    tip: "T2 moves Amethrax along the wall. Stay behind the boss and clear the crystal before resuming attacks."
  }, {
    title: "Geode Pulse · 1 of 2",
    what: "The cycle repeats. Both red zones remain dangerous.",
    tip: "Heal through the initial hit and the following five seconds. Leave the next section of wall free."
  }, {
    title: "Geode Pulse · 2 of 2",
    what: "The second pulse hits everyone. T2 still has aggro.",
    tip: "Heal up before Attunement. Keep the next tank close and the raid behind Amethrax."
  }, {
    title: "Amethyst Attunement · third crystal",
    what: "Wait for the new crystal, then follow T2 clockwise around the room.",
    tip: "T2 will take the first and third hits this time. T1 prepares to taunt after the first hit."
  }, {
    title: "Crystal Breaker · T2 → T1 → T2",
    what: "The same three strikes repeat with the tank roles reversed. Only the active tank stands in front.",
    tip: "T1 taunts after hit 1, T2 after hit 2 and T1 after hit 3. T2 uses a defensive for hit 3."
  }, {
    title: "Amethyst Expulsion · fourth crystal",
    what: "Another crystal stays on the floor as the smaller shards move outward.",
    tip: "T1 moves the boss to the next clear spot. Save space for further cycles."
  }, {
    title: "Finish the encounter",
    what: "Repeat two pulses, Attunement, three Breakers and Expulsion until Amethrax falls.",
    tip: "Keep moving after each crystal and confirm every taunt, even at low boss health."
  }];
  const c = document.getElementById('arena').getContext('2d'),
    tags = ['T1', 'T2', 'M1', 'M2', 'M3', 'R1', 'R2', 'R3', 'H1', 'H2'];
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
    bg = g.createRadialGradient(395, 195, 12, 400, 210, 455);
  bg.addColorStop(0, '#4a3b59');
  bg.addColorStop(1, '#161829');
  g.fillStyle = bg;
  g.fillRect(0, 0, 800, 480);
  for (let n = 0; n < 8; n++) for (let j = -1; j < 10; j++) {
    g.strokeStyle = '#ba9ec51f';
    g.strokeRect(j * 88 + n % 2 * 44, 57 + n * 56, 88, 56);
  }
  for (let n = 0; n < 20; n++) {
    g.fillStyle = n % 2 ? '#554668' : '#483c5b';
    g.fillRect(n * 40, 43, 39, 15);
  }
  function gem([x, y], r) {
    for (let j of [-1, 1]) {
      c.fillStyle = j < 0 ? '#d0a4ff' : '#9450da';
      c.beginPath();
      c.moveTo(x, y - r);
      c.lineTo(x + j * r * .58, y);
      c.lineTo(x, y + r);
      c.closePath();
      c.fill();
    }
  }
  const drops = [33, 53, 83, 103],
    hits = [41, 44, 47, 91, 94, 97];
  function draw(i, u) {
    let t = i * 10 + u,
      E = (a, b) => ease((t - a) / (b - a)),
      x = 154 + 114 * drops.reduce((v, a) => v + E(a + .6, a + 5), 0),
      B = [x, 148],
      hp = 100 - 84 * E(0, 110) - 16 * E(110, 119),
      active = hits.filter(a => t >= a + .45).length % 2;
    const clearLeft = drops.reduce((v, a) => v + E(a - 1.5, a) - E(a + 3.8, a + 5), 0);
    let P = [[x, 88], [x + 55, 144], [x - 43 + 9 * clearLeft, 182 + 22 * clearLeft], [x, 203], [x + 43, 182], [x - 98, 316], [x + 52, 389], [x + 150, 296], [x - 29, 311], [x + 80, 309]];
    let impact = hits.findIndex(a => t >= a && t < a + 2.85),
      dt = t - hits[impact],
      strike = impact % 3 + 1;
    if (active) [P[0], P[1]] = [P[1], P[0]];
    if (impact >= 0) {
      let old = impact % 2,
        r = ease((dt - .15) / 2.35),
        q = ease((dt - .12) / 1.35);
      P[old] = [x + 55 * r + 85 * Math.sin(Math.PI * r), 88 + 56 * r - 29 * Math.sin(Math.PI * r) - 13 * Math.sin(Math.PI * Math.min(1, dt / .64))];
      P[1 - old] = [x + 55 * (1 - q) + 19 * Math.sin(Math.PI * q), 144 - 56 * q];
    }
    c.drawImage(floor, 0, 0);
    bar([400, 10], hp / 100, 204);
    label([400, 29], 'Amethrax · ' + Math.ceil(hp) + '%', '#e4c8ff', 16);
    drops.forEach((a, j) => {
      let center = [154 + j * 114, 148],
        v = E(a - 3, a + .3),
        radius = j % 2 ? 26 + v * 210 : 236 - v * 215;
      if (t >= a - 3 && t < a + .6) for (let n = 0; n < 6; n++) {
        let angle = .18 + n * .55;
        gem([center[0] + radius * Math.cos(angle), 148 + radius * Math.sin(angle)], 10);
      }
      if (t >= a) {
        dot(center, 38, '#ef49584a', '#ff808c');
        gem(center, 26);
      }
    });
    let pulse = [13, 23, 63, 73].find(a => t >= a - 3 && t < a + 7),
      loss = 0,
      msg = '';
    if (pulse) {
      let r = E(pulse, pulse + 2);
      if (r > 0 && r < 1) dot(B, 690 * r, '#c48bff33', '#e3baff', 3);
      loss = .32 * (E(pulse, pulse + .3) - E(pulse + 1, pulse + 6.8)) + .07 * Math.max(0, Math.sin((t - pulse) * 6.28)) * (t >= pulse && t < pulse + 5);
      msg = t < pulse ? 'Casting Geode Pulse' : t < pulse + 5 ? 'Arcane damage · heal through the ticks' : 'Recover before the next cast';
    }
    let next = hits.findIndex(a => t >= a - .8 && t < a + .17);
    if (next >= 0) {
      c.beginPath();
      c.moveTo(...B);
      c.arc(...B, 88, -2.03, -1.11);
      c.closePath();
      c.fillStyle = '#ff745396';
      c.fill();
      if (next % 3 === 2) dot(P[next % 2], 22, '#8fe9ff55', '#9feeff', 3);
    }
    if (hp) for (let j = 2; j <= 4; j++) {
      const f = (t * 1.25 + j / 3) % 1;
      if (f < .31) {
        c.beginPath();
        c.moveTo(...mix(P[j], B, .22));
        c.lineTo(...mix(P[j], B, .42 + .11 * Math.sin(Math.PI * f / .31)));
        c.strokeStyle = '#ffce89';
        c.lineWidth = 4;
        c.stroke();
      }
    }
    if (hp) {
      dot(B, 28, '#59406e', '#deacff', 3);
      label(B, 'A', '#fff', 22);
      dot([x, 123], 5, '#ffe39f');
      dot(P[active], 19, 'transparent', '#ffdf88');
      for (let j = 5; j < 8; j++) {
        let f = (t * .96 + j / 3) % 1;
        dot(mix(P[j], B, f * .84 + .08), 4, '#c28aff', '#f1ddff');
      }
    }
    if (impact >= 0) {
      let old = impact % 2;
      msg = 'Hit ' + strike + '/3 · T' + (old + 1) + (dt < .45 ? ' knocked back' : ' → T' + (2 - old) + ' taunts');
      if (dt > .45 && dt < 1.7) dot(mix(P[1 - old], B, ease((dt - .45) / 1.25)), 6, '#ffda78');
    }
    if (next >= 0) msg = 'Crystal Breaker ' + (1 + next % 3) + '/3' + (next % 3 === 2 ? ' · Defensive now' : '');
    if (drops.some(a => t >= a && t < a + 5)) msg = 'T' + (active + 1) + ' · Move right →';
    P.forEach((p, j) => {
      let dmg = loss + (impact >= 0 && impact % 2 === j ? .57 * (1 - ease((dt - .3) / 2)) : 0);
      dot(p, 14, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78']['TMRH'.indexOf(tags[j][0])], '#121622');
      label(p, tags[j], '#121622', 13);
      if (dmg > .01) bar([p[0], p[1] - 23], 1 - dmg);
    });
    if (hp) label([115, 27], 'Aggro · T' + (active + 1), '#ffdf88');
    if (!hp) msg = 'Amethrax defeated';
    label([400, 449], msg, '#ffe5b5', 17);
  }
  encounters.set("amethrax", {
    name: "Amethrax",
    steps,
    draw
  });
})();

