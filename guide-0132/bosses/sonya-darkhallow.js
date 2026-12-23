(() => {
  const steps = [{
    title: "Back to the wall",
    what: "Two tanks, two healers and six DPS. The wall limits the knockback from Forceful Kick.",
    tip: "T1 faces Sonya into the wall. Melee stay on her flanks. Leave two ranged players out wide, at least 13 yards from others.",
    menu: "Starting positions"
  }, {
    title: "Kick → Shadow Strike → taunt",
    what: "The kick knocks T1 back. Shadow Strike then strips 95% of T1’s armour and deals Shadow damage over 14 seconds.",
    tip: "T2 taunts immediately after the strike. Keep healing T1 through the debuff. Swap after every Shadow Strike.",
    menu: "Forceful Kick / Shadow Strike — swap"
  }, {
    title: "Blink · Fan of Knives",
    what: "Sonya jumps to a player. Nearby allies also take the hit and bleed for 15 seconds.",
    tip: "Keep the outer players isolated. Heal the bleed and let the active tank recover Sonya.",
    menu: "Blink / Fan of Knives — spread"
  }, {
    title: "Return to the wall",
    what: "T2 still has aggro in this example. Blink alone does not start darkness.",
    tip: "Guide Sonya back to the wall. Resume attacks and keep swapping after each Strike.",
    menu: "Return after Blink — maintain aggro"
  }, {
    title: "Enveloping Shadows · 75%, 50%, 25%",
    what: "Three times per fight, Sonya hides for about 22 seconds. Everyone takes Shadow damage each second. One full cycle is shown here.",
    tip: "Stack on the tank away from the wall. Rotate healing cooldowns. Small crossed runes are traps that root nearby players for 6 seconds.",
    menu: "Enveloping Shadows — 75%, 50%, 25%",
    note: "<b>Repeated darkness — only one cycle animated</b><p>This happens at 75%, 50%, and 25% HP. Each cycle has three Shadow Barrages. Every Shadow Pool remains for the entire fight; use fresh space on later cycles.</p>"
  }, {
    title: "Shadow Barrage · 1 of 3",
    what: "Sonya appears at the stack. After a 3-second cast she blasts nearby players, knocks them back and leaves a permanent Shadow Pool.",
    tip: "Move together immediately. Get more than 10 yards clear before impact.",
    menu: "Shadow Barrage — bait then escape"
  }, {
    title: "Shadow Barrage · 2 of 3",
    what: "The second blast targets the new stack. The first purple pool is still dangerous.",
    tip: "Move to the next clean spot together. Keep the pools close to leave room for later darkness phases.",
    menu: "Second Shadow Barrage — keep moving"
  }, {
    title: "Shadow Barrage · 3 of 3",
    what: "The final cast leaves a third pool. Trap of Night can root the group in the blast.",
    tip: "Avoid the crossed runes and run clear one more time. Keep healing until the room brightens.",
    menu: "Third Barrage / Trap of Night"
  }, {
    title: "Regroup · save fresh ground",
    what: "The traps fade. All three pools remain. Repeat the same movement at 50% and 25% in fresh sections of the room.",
    tip: "T2 brings Sonya back to the wall. Spread out again. The next two darkness cycles are skipped in this guide.",
    menu: "Darkness ends — pools remain"
  }, {
    title: "Mark of the Raven",
    what: "One Guardian Effigy wakes after the first darkness. Later, two beams can track players at once. Anyone caught in a beam takes heavy repeated Shadow damage, including its target.",
    tip: "Run ahead of the beam along a clear edge. Never drag it across the raid. Plan a way back to the stack.",
    menu: "Mark of the Raven — kite beams"
  }, {
    title: "Avatar of Vengeance",
    what: "After the third darkness, Sonya takes 99% less damage while the Avatar lives. T1 picks it up beside Sonya.",
    tip: "All DPS switch to the Avatar. After Shadow Strike, T1 taunts Sonya and T2 takes the Avatar. Stun the Avatar to help the swap.",
    menu: "Avatar of Vengeance — both tanks",
    note: "<b>Two-boss tank swap</b><p>Keep Sonya and Avatar close. One tank holds each; on Shadow Strike, exchange targets. DPS focus Avatar while Sonya has 99% damage reduction.</p>"
  }, {
    title: "Spirits of Vengeance",
    what: "More untargetable spirits appear while the Avatar lives. Shadow Sphere hits nearby players for roughly 750 Shadow damage per hit.",
    tip: "Focus the Avatar. Use healing cooldowns as the bolts build up. Keep swapping after each Strike.",
    menu: "Spirits of Vengeance — kill Avatar fast"
  }, {
    title: "Assimilate · finish Sonya",
    what: "The Avatar falls and the spirits vanish. Sonya loses her shield and is stunned for about 10 seconds.",
    tip: "Return to Sonya immediately and burst. If she survives, continue tank swaps, dodge beams and keep spread for knives.",
    menu: "Assimilate — stun and finish Sonya",
    note: "<b>Assimilate</b><p>Sonya is stunned for about 10 seconds and takes 15% more damage. If she survives the stun, normal mechanics continue.</p>"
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
      C = x => Math.max(0, Math.min(1, x)),
      E = (a, b) => {
        let v = C((z - a) / (b - a));
        return v * v * (3 - 2 * v);
      },
      L = (a, b, f) => a.map((v, j) => v + (b[j] - v) * f),
      W = (a, b, c, d) => E(a, b) - E(c, d);
    const home = [[400, 77], [481, 111], [345, 130], [361, 173], [439, 173], [402, 265], [163, 206], [641, 215], [329, 231], [474, 231]],
      swap = home.map(p => p.slice());
    [swap[0], swap[1]] = [home[1], home[0]];
    const B = [400, 127],
      A = [536, 127],
      add = [[536, 77], [400, 77], [490, 163], [536, 187], [582, 163], [548, 269], [163, 206], [641, 215], [329, 231], [474, 231]],
      post = add.map(p => p.slice());
    [post[0], post[1]] = [add[1], add[0]];
    const offsets = [[16, -33], [-16, -33], [-48, 0], [-16, 0], [16, 0], [16, 33], [-48, 33], [48, 33], [-16, 33], [48, 0]],
      stack = (x, y) => offsets.map(([a, b]) => [x + a, y + b]),
      sites = [98, 222, 346, 470],
      team = n => stack(sites[n], 378);
    let P = home.map(p => p.slice()),
      boss = B,
      alpha = 1,
      active = z < 13 || z >= 106 ? 0 : 1,
      msg = steps[i].title,
      loss = Array(10).fill(0);
    const move = (a, b, f) => a.map((p, j) => L(p, b[j], f)),
      hp = 100 - 25 * C(z / 40) - 25 * E(82, 90) - 25 * E(92, 99) - 5 * E(99, 101) - 20 * E(120, 129),
      ah = 1 - .38 * E(101, 110) - .62 * E(110, 120);
    const bg = ctx.createRadialGradient(400, 225, 5, 400, 225, 456);
    bg.addColorStop(0, '#48364e');
    bg.addColorStop(1, '#171624');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 800, 480);
    for (let x = 28; x < 765; x += 46) {
      ctx.fillStyle = '#766477';
      ctx.fillRect(x, 45, 43, 10);
    }
    ctx.strokeStyle = '#89758a88';
    ctx.strokeRect(24, 55, 752, 380);
    for (let r of [120, 128, 182]) dot([400, 245], r, 'transparent', '#ecc4e117');
    function bolt(a, b, f, c) {
      dot(L(a, b, f), 4, c, '#fff', 1);
    }
    function cast(txt, f) {
      word([400, 68], txt, '#ffdd95', 15);
      bar([400, 81], f, 150);
    }
    if (z >= 10) {
      P = move(home, swap, E(13, 16));
      P[0][1] -= 10 * W(11, 11.5, 13, 14);
      P[1][1] += 48 * Math.sin(Math.PI * E(13, 16));
      loss[0] = .58 * W(12.7, 13, 14, 19);
      if (i === 1) msg = u < 2 ? 'Forceful Kick' : u < 3 ? 'Shadow Strike' : 'T2 taunts · heal T1';
    }
    if (z >= 20 && z < 40) {
      P[0][1] += 55 * W(30, 32, 37, 39);
      const lure = [641, 168];
      alpha = 1 - W(20.5, 21.2, 21.2, 22);
      if (z >= 21.2) boss = L(lure, B, E(33, 39));
      P[1] = z < 33 ? L(swap[1], [641, 118], E(30, 33)) : [boss[0], boss[1] - 50];
      if (z >= 22 && z < 25) {
        dot(lure, 74, '#ff795a26', '#ff9b83');
        for (let j = 0; j < 12; j++) {
          let a = j * Math.PI / 6;
          line(lure, [641 + 73 * Math.cos(a) * E(22, 23), 168 + 73 * Math.sin(a) * E(22, 23)], '#ffbb87', 2);
        }
      }
      loss[7] = .45 * W(22.3, 22.9, 24, 34);
    }
    if (z >= 40) {
      const dark = W(40, 43, 80, 83);
      ctx.fillStyle = 'rgba(6,2,23,' + dark * .73 + ')';
      ctx.fillRect(0, 55, 800, 380);
      alpha = 1 - dark;
      const via = stack(196, 275);
      P = move(move(swap, via, E(40, 45)), team(0), E(45, 49));
      if (dark > .01) {
        for (let q of [[118, 153], [277, 107], [596, 289]]) {
          dot(q, 14, '#4c255e', '#efa6ff');
          word(q, '×', '#ffc6ff', 19);
        }
        loss = loss.map((v, j) => dark * (.22 + .13 * Math.sin(z * 2 + j * .3)));
      }
      for (let n = 0; n < 3; n++) {
        const a = 50 + n * 10,
          q = [sites[n], 378];
        if (z < a) continue;
        P = move(team(n), team(n + 1), E(a + .1, a + 2.95));
        if (z < a + 3) {
          boss = q;
          alpha = E(a, a + .4);
          dot(q, 65, '#fb667c33', '#ff897d');
          cast('Shadow Barrage · ' + (3 - z + a).toFixed(1) + 's', (z - a) / 3);
        } else {
          dot(q, 54, '#251432', '#c179ea', 3);
          dot(q, 43, '#431e53', '#884f9c');
          if (z < a + 4) dot(q, 65 * (1 - E(a + 3, a + 4)), '#fdbbff66');
        }
      }
      if (z >= 80) {
        const mid = stack(501, 222);
        P = move(move(team(3), mid, E(80, 84)), swap, E(84, 89));
        boss = L([470, 378], B, E(80, 88));
        P[1] = L(team(3)[1], swap[1], E(80, 85));
        P[1][0] -= 65 * Math.sin(Math.PI * E(80, 85));
      }
    }
    if (z >= 90 && z < 100) {
      for (let j = 0; j < 2; j++) {
        const a = 90 + j * 3;
        if (z < a) continue;
        const idx = 6 + j,
          from = home[idx],
          to = [j ? 690 : 90, 294],
          source = [j ? 751 : 49, 96],
          end = L(from, to, E(a + .7, 99.5));
        P[idx] = L(from, to, W(a, a + 4, 98.3, 100));
        dot(source, 16, '#5b3966', '#f4a3cf');
        word(source, 'E');
        if (z < 97.7) {
          line(source, end, '#d757aa88', 10);
          line(source, end, '#ffc6e7', 3);
          dot(P[idx], 20, 'transparent', '#ffe492');
          loss[idx] = .28 * W(a, a + .35, a + .5, a + 2);
        }
      }
      msg = z < 93 ? 'One beam · kite outside' : 'Two beams · keep both lanes clear';
    }
    if (z >= 100) {
      P = move(swap, add, E(100, 103));
      if (z >= 106) {
        P = move(add, post, E(106, 109));
        P[0][1] += 31 * Math.sin(Math.PI * E(106, 109));
      }
      loss[1] = .6 * W(105.6, 106, 107, 110);
      if (z < 120) {
        dot(B, 33, '#ae8bee33', '#d8aaff');
        dot(A, 24, '#753f7c', '#ffc5fc');
        word(A, 'A', '#fff', 20);
        bar([601, 21], ah, 134);
        word([601, 35], 'Avatar · ' + Math.ceil(ah * 100) + '%', '#ebc5ff', 12);
        msg = z < 105 ? 'T1 picks up Avatar · switch DPS' : z < 106 ? 'Shadow Strike · T2' : z < 110 ? 'Swap both targets · stun Avatar' : 'Ignore spirits · finish Avatar';
        line(A, P[1 - active], '#98ccff', 2);
        if (z >= 106 && z < 109) word([536, 94], 'STUN', '#ffe382', 13);
      }
      if (i === 11) [[687, 160], [690, 296], [272, 173], [403, 304]].forEach((p, j) => {
        const a = 110 + j * 2;
        if (z < a) return;
        dot(p, 13 * E(a, a + .45), '#a487d9', '#e2d7ff');
        let h = [7, 7, 8, 5][j];
        bolt(p, P[h], (z - a) * 1.4 % 1, '#dcaaff');
        loss[h] += .23 * E(a, a + 1) * (.85 + .15 * Math.sin(z * 5));
      });
      if (z >= 120) {
        P = move(post, home, E(120, 123.6));
        loss[7] = .4 * (1 - E(120, 122));
        loss[8] = loss[5] = .2 * (1 - E(120, 122));
        if (z < 121.3) dot(L(A, B, E(120, 121.3)), 19 * (1 - E(120, 121.3)), '#d799ff');
        msg = hp ? 'Sonya stunned · burn now' : 'Sonya defeated';
      }
    }
    const fight = z < 40 || z >= 88 && hp > 0,
      aim = z >= 100 && z < 120 ? A : boss;
    if (fight && alpha > .9) {
      if (z < 120) line(boss, P[active], '#ffce82', 2);
      for (let j = 2; j < 8; j++) {
        const p = P[j],
          f = (z * 1.45 + j * .31) % 1;
        if (j >= 5) bolt(p, aim, f, '#d58aff');else if (f < .35 && Math.hypot(p[0] - aim[0], p[1] - aim[1]) < 81) line(p, L(p, aim, .66), '#ffba83', 5);
      }
    }
    if (alpha > .01 && hp) {
      dot(boss, 24 * alpha, '#883c66', '#ffbdd6');
      word(boss, 'S', '#fff', 19 * alpha);
    }
    P.forEach((p, j) => {
      if (j === active && fight && z < 120) dot(p, 19, 'transparent', '#ffdd89');
      if (j === 0 && z >= 13 && z < 27 || j === 1 && z >= 106 && z < 120) dot(p, 18, 'transparent', '#dc93ff');
      dot(p, 13, ['#68aaff', '#ff7960', '#d58aff', '#8bdd78']['TMRH'.indexOf(names[j][0])], '#12131f');
      word(p, names[j], '#111729', 12);
      if (loss[j] > .01) {
        bar([p[0], p[1] - 21], 1 - loss[j], 25);
        if (j < 8 && i !== 9 && i !== 4 && !(i >= 5 && i <= 8)) bolt(P[8 + j % 2], p, (z + j * .11) % 1, '#76ea9a');
      }
    });
    bar([400, 21], hp / 100, 190);
    word([400, 36], 'Sonya · ' + Math.ceil(hp) + '%', '#ffdae6', 14);
    word([400, 458], msg, '#ffe4ad', 16);
  }
  encounters.set("sonya-darkhallow", {
    name: "Sonya Darkhallow",
    steps,
    draw
  });
})();

