(() => {
  const steps = [{
    title: "Set up two Orb groups",
    what: "Two tanks, two healers and six DPS. The four purple I markers are immune Arcane Images. Their circles show Arcane Cascade.",
    tip: "T1 starts on the left. Assign three melee to T1 and three ranged to T2. Healers stay off the Orb lanes.",
    menu: "Starting positions"
  }, {
    title: "Arcane Orb · T1",
    what: "The Orb starts with four charges. Each blocker takes a hit and removes one charge. At least one remains.",
    tip: "T1 runs straight out as the cast begins. M1–M3 line up. When the Orb reaches T1, everyone takes damage and T2 taunts.",
    menu: "Arcane Orb — first group"
  }, {
    title: "Arcane Vulnerability",
    what: "The violet rings mark T1 and the three blockers. For 30 seconds, another Orb hit deals 500% more damage to them.",
    tip: "T2 holds the boss. Heal the entire raid and keep the first group out of the next Orb.",
    menu: "Arcane Vulnerability / tank swap"
  }, {
    title: "Arcane Images · move clear",
    what: "The four images relocate to players. Arcane Cascade repeatedly hits anyone within 8 yards.",
    tip: "Leave the purple circles immediately. Move the boss if necessary to keep the next Orb lane clear.",
    menu: "Arcane Images — move away"
  }, {
    title: "Runic Tempest",
    what: "The golden ring marks a player who can damage nearby allies within 5 yards.",
    tip: "Give the marked player room. Heal them and keep clear of Arcane Cascade while repositioning.",
    menu: "Runic Tempest — spread"
  }, {
    title: "Arcane Orb · T2",
    what: "The second Orb follows T2. R1–R3 take the three hits while the first group stays clear.",
    tip: "T2 runs out on cast. T1 steps in and taunts on impact. Heal everyone before the wall.",
    menu: "Arcane Orb — second group"
  }, {
    title: "Inexorable Advance · run now",
    what: "After two Orbs, the boss and all four images teleport to one edge. Their landing blasts hit within about 10 yards.",
    tip: "Run straight to the opposite wall as soon as they teleport. Keep healers central along the safe edge.",
    menu: "Inexorable Advance — teleport"
  }, {
    title: "Inexorable Advance · hold",
    what: "The line advances in jumps. Each blast leaves a pool of Overflowing Mana.",
    tip: "Hold the far edge. The last jump stops short of the wall. Keep healing and stay out of the pools.",
    menu: "Inexorable Advance — sweeping wall"
  }, {
    title: "Overflowing Mana",
    what: "The line has stopped, but the pools can still hurt you.",
    tip: "Wait for the pools to clear. T1 then approaches first to pick up the boss.",
    menu: "Overflowing Mana — wait"
  }, {
    title: "Reform the groups",
    what: "T1 brings the boss back to the centre. Both groups return to their assigned sides.",
    tip: "Repeat the two Orbs and the wall. Check vulnerability before each soak. Additional cycles are condensed here.",
    menu: "Reset positions / repeat"
  }, {
    title: "Time Stop · 10%",
    what: "At about 10% health, Time Stop stuns the entire raid for 12 seconds.",
    tip: "Use damage cooldowns before this point. Once time stops, the raid cannot act.",
    menu: "Time Stop — about 10%"
  }, {
    title: "Open Portal · victory",
    what: "Del’lynar opens a portal and escapes. The encounter ends with health remaining.",
    tip: "The escape counts as a kill. There is no final burn.",
    menu: "Open Portal — victory"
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
  function draw(i, u) {
    const z = i * 10 + u,
      C = x => Math.min(1, Math.max(0, x)),
      E = (a, b) => {
        let f = C((z - a) / (b - a));
        return f * f * (3 - 2 * f);
      },
      L = (a, b, f) => a.map((v, j) => v + (b[j] - v) * f);
    const home = [[347, 240], [488, 240], [349, 188], [349, 292], [400, 300], [542, 183], [553, 240], [542, 297], [300, 362], [500, 362]],
      P = home.map(p => p.slice()),
      safe = [[670, 207], [722, 157], [670, 104], [670, 314], [670, 157], [722, 104], [722, 207], [722, 314], [670, 261], [722, 261]],
      O = [[185, 127], [615, 127], [185, 362], [615, 362]],
      targets = [2, 5, 8, 9],
      off = [[0, -62], [-62, -30], [-68, 0], [68, 0]],
      B = [400, 240],
      rows = [88, 164, 240, 316, 392];
    let msg = steps[i].title,
      active = z < 18.4 || z >= 58.4 ? 0 : 1,
      hp = 100 - 55 * C(z / 60) - 35 * E(94, 100),
      loss = Array(10).fill(0),
      vul = [],
      orb = null;
    const bg = ctx.createRadialGradient(400, 240, 10, 400, 240, 465);
    bg.addColorStop(0, '#393554');
    bg.addColorStop(1, '#111528');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 800, 480);
    ctx.strokeStyle = '#8679a3';
    ctx.strokeRect(22, 50, 756, 380);
    for (let r of [82, 92, 178, 185]) dot(B, r, 'transparent', '#b7aff32b');
    for (let a = 0; a < 12; a++) {
      let p = [Math.cos(a * Math.PI / 6), Math.sin(a * Math.PI / 6)];
      line(p.map((v, j) => B[j] + 92 * v), p.map((v, j) => B[j] + 178 * v), '#bdacf21c');
    }
    function image(p, f, zone) {
      if (f < .01) return;
      if (zone) dot(p, 42 * f, '#bc83f32b', '#cf9cff');
      dot(p, 15 * f, '#704caa', '#dac7ff');
      word(p, 'I', '#fff', 15 * f);
    }
    function missile(a, b, f, c) {
      dot(L(a, b, f), 4, c, '#fff', 1);
    }
    for (let side of [0, 1]) {
      const a = 10 + 40 * side,
        d = side ? 1 : -1,
        other = 1 - side,
        G = side ? [5, 6, 7] : [2, 3, 4],
        f = E(a, a + 3.5) - E(a + 10, a + 15),
        travel = C((z - a - 3.5) / 4.9);
      if (z < a) continue;
      P[side] = L([400 + d * 53, 240], [400 + d * 270, 240], f);
      P[other] = L(home[other], [400 - d * 53, 240], E(a + 3.5, a + 5));
      let charges = 4;
      G.forEach((j, k) => {
        const dist = 85 + 55 * k;
        if (z < a + 15) P[j] = L(home[j], [400 + d * dist, 240], E(a + .8, a + 3.5) - E(a + 10, a + 15));
        if (travel * 270 >= dist) {
          charges--;
          if (z < a + 40) vul.push(j);
          loss[j] += .17 * (1 - E(a + 10, a + 14));
        }
      });
      if (z >= a + 8.4) {
        if (z < a + 40) vul.push(side);
        loss = loss.map(h => h + .32 * (1 - E(a + 9, a + 14)));
      }
      if (z < a + 3.5) {
        bar([400, 136], (z - a) / 3.5, 146);
        word([400, 119], 'Arcane Orb · ' + (a + 3.5 - z).toFixed(1) + 's', '#ffdf95');
        msg = 'T' + (side + 1) + ' runs out · line up three blockers';
      } else if (z < a + 8.4) {
        orb = [400 + d * 270 * travel, 240];
        msg = 'Orb charges · ' + charges + ' / 4';
      } else if (z < a + 10) {
        msg = 'Raid-wide burst · T' + (other + 1) + ' taunts';
        dot(P[side], 20 + 200 * E(a + 8.4, a + 10), '#dabaff18', '#f3d9ff');
      }
    }
    if (z >= 10 && z < 25) {
      const f = E(10.15, 13.5) - E(20, 24.8);
      P[4] = L([400, 300], [205, 240], f);
      P[4][1] += 54 * Math.sin(Math.PI * f);
    }
    if (z >= 20 && z < 25) P[0][1] -= 53 * Math.sin(Math.PI * E(20, 25));
    const spread = E(31.6, 34.5) - E(46, 49);
    P[0][0] -= 66 * (E(31, 33.4) - E(46, 49));
    targets.forEach((j, k) => {
      P[j] = P[j].map((v, m) => v + off[k][m] * spread);
    });
    if (z >= 40 && z < 50) {
      let f = E(40.8, 41.6) - E(45, 46);
      P[6][0] += 74 * (E(41, 43) - E(46, 49));
      if (f > 0) dot(P[6], 30 * f, '#ffbd3438', '#ffdc71');
      loss[6] = .38 * (E(42, 43) - E(44, 48));
    }
    const wall = E(60, 61),
      back = E(90, 98);
    if (z >= 60) {
      const arrive = E(61, 68);
      P.forEach((p, j) => {
        const start = j === 1 ? [670, 240] : j === 5 ? [485, 240] : j === 6 ? [540, 240] : j === 7 ? [595, 240] : p;
        P[j] = L(L(start, safe[j], arrive), home[j], E(91, 99));
        if (j === 8 || j === 9) {
          P[j][1] = 362 - 101 * (E(65, 68) - E(91, 94));
          P[j][0] -= 42 * Math.sin(Math.PI * (E(65, 68) - E(91, 94)));
        }
      });
      B[0] = z < 61 ? 400 : 80 + 165 * (E(70, 70.7) + E(74, 74.7) + E(77, 77.7)) - 175 * back;
      if (z >= 91) P[4] = L(safe[4], home[4], E(91, 96));
      if (z >= 86) P[0] = z < 90 ? L(safe[0], [522, 240], E(86, 90)) : [B[0] - 53, 240];
      if (z >= 61 && z < 86) for (let k = 0; k < 4; k++) {
        let a = [61, 70.7, 74.7, 77.7][k];
        if (z < a) continue;
        for (let y of rows) {
          const q = [80 + 165 * k, y];
          dot(q, 37 * (1 - E(82, 86)), '#7742ad99', '#bb91dc');
          if (z < a + 1.5) dot(q, 52, '#f193f555', '#ffcfed');
        }
      }
      if (z >= 86 && z < 91) msg = 'Pools clear · T1 picks up Del’lynar';
      if (z >= 100) msg = z < 110 ? 'Time Stop · raid stunned' : z < 117 ? 'Open Portal' : 'Encounter complete';
    }
    O.forEach((p, k) => {
      let q = p,
        f = 1,
        zone = true;
      if (z >= 30 && z < 46) {
        q = z < 31 ? p : home[targets[k]];
        f = z < 31 ? 1 - E(30, 31) : E(31, 32) - E(45, 46);
      } else if (z >= 46 && z < 48) f = E(46, 48);
      if (z >= 60 && z < 91) {
        q = z < 61 ? p : [B[0], rows[k < 2 ? k : k + 1]];
        zone = z < 61;
        f = z < 61 ? 1 - wall : E(61, 61.6) - E(85, 86);
      }
      if (z >= 91) f = E(98, 100) - E(110, 112);
      image(q, f, zone);
    });
    if (z >= 110) {
      let f = E(110, 112) - E(116, 118);
      dot([498, 240], 38 * f, '#291046', '#b27af2', 4);
      dot([498, 240], 27 * f, '#101128', '#e7c5ff');
      B[0] += 98 * E(112, 116);
    }
    if (z < 60 || z >= 86 && z < 100) {
      line(B, P[active], '#ffda86', 2);
      if (z < 60 || z >= 98) for (let j = 2; j < 8; j++) {
        const p = P[j],
          d = Math.hypot(p[0] - B[0], p[1] - B[1]);
        if (j < 5 && d < 82 && (z * 1.6 + j * .33) % 1 < .24) line(p, L(p, B, .68), '#ffb789', 4);
        if (j >= 5) missile(p, B, (z * 1.25 + j * .33) % 1, '#d586ff');
      }
    }
    const scale = z < 61 ? 1 - wall : z < 62 ? E(61, 61.6) : 1 - E(115, 116);
    if (scale > .01) {
      dot(B, 25 * scale, '#7d457f', '#ffc1e5');
      word(B, 'D', '#fff', 20 * scale);
    }
    P.forEach((p, j) => {
      if (vul.includes(j)) dot(p, 20, '#8853bd55', '#dfa6ff');
      if (j === active && (z < 60 || z >= 86 && z < 100)) dot(p, 18, 'transparent', '#ffda86');
      dot(p, 14, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78']['TMRH'.indexOf(names[j][0])], '#101321');
      word(p, names[j], '#101828', 12);
      if (loss[j] > .002) bar([p[0], p[1] - 26], 1 - loss[j], 29);
      if (z >= 100 && z < 117) dot(p, 17, '#aaeaff44', '#c4efff');
    });
    if (orb) {
      dot(orb, 11, '#c693ff99', '#fff');
      dot(orb, 5, '#fff');
    }
    bar([400, 33], hp / 100, 230);
    word([400, 17], 'Del’lynar · ' + Math.ceil(hp) + '%', '#eedaff', 16);
    word([400, 454], msg, '#ffe3ae', 17);
  }
  encounters.set("dellynar-songwood", {
    name: "Del'lynar Songwood",
    steps,
    draw
  });
})();

