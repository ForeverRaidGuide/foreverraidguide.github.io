(() => {
  const steps = [{
    title: "Split the pull",
    what: "Use two tanks, two healers and six DPS. Both bosses share one health bar.",
    tip: "Each tank takes one boss straight to the opposite platform. Split DPS evenly and keep healers in range of both tanks.",
    menu: "Starting positions"
  }, {
    title: "Love Crazed",
    what: "The pair gain attack speed and hit harder if they get too close.",
    tip: "Keep at least 40 yards between bosses. Melee stay behind their own boss. Healers stand off centre, outside both novas when possible.",
    menu: "Love Crazed — keep apart"
  }, {
    title: "Passion Nova",
    what: "Both bosses cast for 2 seconds, then deal Shadow damage within 30 yards. The tinted circles show who will be hit.",
    tip: "Stay clear of the overlap. Healers top up both groups after the hit."
  }, {
    title: "Ravish",
    what: "Both tanks take a heavy physical hit. A healer may be mind-controlled during a later hit.",
    tip: "Top up both tanks before Ravish. Use a defensive if healing is limited.",
    menu: "Ravish — tank damage"
  }, {
    title: "Out With a Bang",
    what: "Two marked players have 6 seconds before they explode. Anyone within 15 yards can be hit.",
    tip: "Run to separate wall spots. Keep the red circles clear of teammates and wait for the explosion.",
    menu: "Out With a Bang — move out"
  }, {
    title: "Wicked Discharge",
    what: "Each explosion leaves a damaging pool. The dark red areas stay dangerous.",
    tip: "Return to your own group immediately. Drop later marks beside old pools to save space.",
    menu: "Out With a Bang — persistent pools"
  }, {
    title: "Primal Attraction",
    what: "Each boss controls one player and draws them in. The red rings show the danger zone. Heartbreak kills a player who gets too close.",
    tip: "Melee follow and strike as they walk. Slow, root or stun them to buy time. Use direct damage to break each charm at about 50% HP. Avoid DoTs. Stop attacking when they are free and heal them.",
    menu: "Primal Attraction — break both charms"
  }, {
    title: "Repeat · protect the tanks",
    what: "The same abilities repeat and can overlap. Watch for Ravish while someone is charmed.",
    tip: "Keep both tanks healthy. If a charmed player gets close, move the boss back a few steps while staying in healing range.",
    menu: "Repeat the mechanics"
  }, {
    title: "Shared health · finish",
    what: "Damage to either boss lowers the same health bar. Both fall together.",
    tip: "Stay on your side until the end. Keep moving marks out and breaking charms even at low health.",
    menu: "Finish — shared health"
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
    const E = (a, b) => {
        const v = Math.min(1, Math.max(0, (u - a) / (b - a)));
        return v * v * (3 - 2 * v);
      },
      lerp = (a, b, k) => a.map((v, j) => v + (b[j] - v) * k);
    const hp = Math.max(0, 1 - (i + (i === 8 ? Math.min(1, u / 8) : u / 10)) / 9),
      pull = i ? 1 : E(.3, 6),
      bang = i === 4,
      ch = i === 6,
      hit = i === 3 || i === 7,
      nova = i === 2;
    const grad = ctx.createLinearGradient(0, 0, 800, 0);
    ['#482536', '#211d34', '#37264c'].forEach((c, j) => grad.addColorStop(j / 2, c));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 480);
    for (let y = 70; y <= 410; y += 34) line([22, y], [778, y], '#ffdbec0b');
    ctx.strokeStyle = '#a68a8666';
    ctx.strokeRect(22, 64, 756, 352);
    dot([400, 240], 111, '#140e2122', '#d1b1de22');
    dot([400, 240], 100, 'transparent', '#d1b1de22');
    bar([400, 39], hp, 260);
    word([400, 21], 'Shared health · ' + Math.ceil(hp * 100) + '%', '#ffe4ec', 17);
    let msg = ['Pull apart immediately', '40+ yd apart', 'Passion Nova · 30 yd', 'Ravish · both tanks', 'Move to the wall', 'Return clear of the pools', 'Break both charms', 'Ravish · heal both tanks', 'Keep attacking'][i];
    const P = [],
      B = [],
      ids = ['T', 'M', 'M', 'R', 'H'],
      cols = ['#68aaff', '#ff7960', '#ff7960', '#d58aff', '#8bdd78'];
    for (let s = 0; s < 2; s++) {
      const pos = (x, y) => [s ? 800 - x : x, y],
        x = 353 - 179 * pull,
        b = pos(x, 230),
        c = s ? '#d9afff' : '#ffabc1';
      B.push(b);
      dot(pos(174, 230), 99, '#0e0e2233', c + '55');
      dot(pos(174, 230), 91, 'transparent', c + '33');
      if (!i && pull < .99) line(b, pos(174, 230), c + '88', 3);
      if (nova) {
        const r = 195;
        dot(b, r, u < 3 ? '#d766aa22' : u < 3.6 ? '#ff77ad66' : '#cf79aa16', c + 'bb');
        if (u >= 3 && u < 4) dot(b, r * E(3, 4), 'transparent', c, 4);
        if (u >= 1 && u < 3) bar([b[0], 130], (u - 1) / 2, 96);
      }
      if (ch && u < 6.5) dot(b, 97.5, '#ed365522', '#ff757d');
      if (hp) {
        line(b, pos(x, 175), '#ffce8a', 3);
        dot(b, 25, s ? '#603689' : '#883553', c);
        word(b, s ? 'D' : 'R', '#fff', 21);
        word(pos(x, 98), s ? 'Darlissa' : 'Ravus', c, 17);
      }
      const home = pos(300, 320),
        wall = pos(80, 372),
        target = pos(800 - 174, 230);
      let r = bang ? lerp(home, wall, E(.4, 5)) : i === 5 ? lerp(wall, home, E(0, 4)) : home;
      if (ch) {
        const end = lerp(home, target, .24);
        r = lerp(home, end, Math.min(1, u / 6.5) - E(6.5, 9.6));
        if (u < 6.5) {
          line(r, target, '#ffb7ea77');
          dot(r, 21, '#c759de66', '#ffc5ff');
        }
      }
      if (bang && u < 6) {
        dot(r, 97.5, '#ff52601f', '#ff859a');
        msg = 'Out With a Bang · ' + Math.ceil(6 - u) + 's';
      }
      if (i >= 5 || bang && u >= 6) {
        dot(wall, 33, '#791c40', '#ff8499');
        dot(wall, 23, '#44172c', '#bc456c');
        if (bang) {
          msg = 'Explosion · move clear';
          if (u < 7) dot(wall, 97.5 * E(6, 7), '#ff798044', '#ffc0bc');
        }
      }
      const group = [pos(x, 175), pos(x - 23, 276), pos(x + 23, 276), r, pos(378, 116)];
      if (ch) {
        const run = E(.1, 2.1) - E(6.5, 9.4);
        group[1] = lerp(group[1], [r[0] + (s ? 44 : -44), r[1] + 17], run);
        group[2] = lerp(group[2], [r[0] + (s ? 23 : -23), r[1] - 40], run);
      }
      P.push(group);
    }
    const shot = (a, b, k, c) => {
      dot(lerp(a, b, k), 4, c, '#fff', 1);
    };
    for (let s = 0; s < 2; s++) P[s].forEach((p, j) => {
      let h = 1;
      if (nova && j !== 4) h -= .31 * (E(3, 3.25) - E(4, 8));
      if (hit && !j) {
        h -= .57 * (E(2, 2.25) - E(3, 7));
        if (u > 1.6 && u < 2.5) line(B[s], p, '#ff785b', 7);
      }
      if (j === 3 && bang) h -= .36 * (E(6, 6.2) - E(7, 10));
      if (ch && j === 3) {
        h -= .5 * (E(2.1, 6.5) - E(7, 9.9));
        msg = u < 2.1 ? 'Melee · close the gap' : u < 6.5 ? 'Direct damage · no DoTs' : 'Freed · heal and return';
      }
      if (hp && pull === 1) {
        if (j === 3 && !ch && !bang && i !== 5) shot(p, B[s], (u * 1.25 + s * .5) % 1, '#d68aff');
        if (j === 1 || j === 2) {
          if (ch && u >= .1 && u < 9.4) {
            const q = P[s][3],
              phase = ((u - 2.1) * 1.55 + (j - 1) * .5) % 1;
            if (u >= 2.1 && u < 6.5 && phase < .42) {
              const dx = q[0] - p[0],
                dy = q[1] - p[1],
                d = Math.hypot(dx, dy);
              if (d < 52) {
                const angle = Math.atan2(dy, dx) + 1.5 * (phase / .42 - .5);
                const tip = [p[0] + 32 * Math.cos(angle), p[1] + 32 * Math.sin(angle)];
                line(lerp(p, q, .26), tip, '#ffbb6d', 5);
                line(lerp(p, q, .31), tip, '#fff3cb', 2);
              }
            }
          } else if ((u * 2 + j * .5) % 1 < .32) line(p, B[s], '#ffb077', 3);
        }
        if (j === 4 && (hit && u > 2.5 && u < 7 || nova && u > 3.5 && u < 8 || ch && u > 6.5 || bang && u > 6)) shot(p, P[s][hit ? 0 : nova ? 1 : 3], u * 1.4 % 1, '#83ff99');
      }
      dot(p, 15, cols[j], '#111421');
      word(p, ids[j] + (j === 1 || j === 2 ? s * 2 + j : s + 1), '#101828', 13);
      if (h < 1 || ch && j === 3) bar([p[0], p[1] - 26], h);
    });
    word([400, 448], hp ? msg : 'Ravus and Darlissa defeated', hp ? '#ffdfa8' : '#9efbc0', 18);
  }
  encounters.set("ravus-and-darlissa", {
    name: "Ravus and Darlissa",
    steps,
    draw
  });
})();

