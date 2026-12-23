(() => {
  const $ = id => document.getElementById(id);
  const colors = ['#68aaff', '#ff7960', '#d58aff', '#8bdd78'];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mix = (a, b, m) => a + (b - a) * m;
  const steps = [{
    "title": "Starting positions",
    "what": "40 players in this example. T1 pulls north. T2 and T3 cover the left and right sides.",
    "tip": "Stay clear of both egg nests. Move up the flanks and leave the centre lane open for T1."
  }, {
    "title": "Establish threat",
    "what": "T1 takes Onyxia to the north wall and turns her away from the raid.",
    "tip": "Wait for a stable threat lead. Melee attack from the sides. Healers cover both groups."
  }, {
    "title": "Flame Breath and Cleave",
    "what": "The orange cone shows the front. Only T1 should be exposed to the breath and cleave.",
    "tip": "Heal T1. T2 and T3 attack from the flanks while free. Keep the front clear."
  }, {
    "title": "Tail Sweep",
    "what": "The rear arc is dangerous. A knockback into the eggs can hatch more whelps.",
    "tip": "Hold the flanks. Go around the tail when changing sides."
  }, {
    "title": "Wing Buffet",
    "what": "The knockback can cost the tank threat. The wall limits how far T1 moves.",
    "tip": "Watch threat and ease off if needed. Keep both backup tanks ready."
  }, {
    "title": "Takeoff · 65%",
    "what": "Onyxia takes flight. The raid spreads and both off-tanks move toward the nests.",
    "tip": "Ranged keep attacking when safe. Melee get ready for adds. Assign healing to both sides."
  }, {
    "title": "Whelps · collect before AoE",
    "what": "Whelps hatch from both nests. T2 and T3 meet them before they reach the healers.",
    "tip": "Wait for tank control, then help clear the first wave with AoE. Watch for more during flight."
  }, {
    "title": "Lair Guards · Blast Nova",
    "what": "Elite guards enter from the south. Two are shown here. The off-tanks pull them apart and face them away.",
    "tip": "Melee attack from behind. Leave the orange circles during the 5-second Blast Nova cast, then return. Ranged help if needed."
  }, {
    "title": "Fireball · spread",
    "what": "Fireball hits the highest-threat player, splashes nearby allies and clears the target’s threat.",
    "tip": "Keep roughly 8 yards apart. Give the target space and heal the hit. Track who will have threat on landing."
  }, {
    "title": "Deep Breath · across",
    "what": "The amber strip shows the flight path. Fire sweeps across it after the warning.",
    "tip": "Find Onyxia first. Move to the nearest safe side of the strip and wait for the flames to clear."
  }, {
    "title": "Deep Breath · vertical",
    "what": "This is another possible direction. The three examples are not a fixed sequence.",
    "tip": "Step sideways out of the lane. Stay away from the egg nests."
  }, {
    "title": "Deep Breath · diagonal",
    "what": "A diagonal flight cuts across both groups. The warning shows where the fire will travel.",
    "tip": "Take the shortest safe route out. At about 42%, ease off damage and check threat before landing."
  }, {
    "title": "Landing · 40%",
    "what": "Onyxia lands. Fireballs may have changed who holds threat.",
    "tip": "Pause DPS until the tank has control. Anyone above the tank on threat should move to the tank spot to keep her facing north."
  }, {
    "title": "Return to the flanks",
    "what": "T1 holds the wall again. Ground attacks return and the floor cracks become dangerous.",
    "tip": "Keep the head and tail clear. T2 and T3 stay close enough to cover T1."
  }, {
    "title": "Prepare for fear",
    "what": "Bellowing Roar can interrupt healing and send players toward eggs or eruptions.",
    "tip": "Priests coordinate Fear Ward on the active tank. Warriors can use Berserker Rage. Shamans help their groups with Tremor Totem."
  }, {
    "title": "Bellowing Roar",
    "what": "The purple wave shows fear. A protected tank keeps Onyxia facing the wall while others lose control.",
    "tip": "Top up the tank before the roar. Return to your flank and resume healing as soon as control returns."
  }, {
    "title": "Backup tank · example",
    "what": "If T1 lacks fear protection, a protected backup can take over. This is a contingency, not a required rotation.",
    "tip": "T2 moves into line with T1 before taking over. Confirm aggro before T1 leaves the wall."
  }, {
    "title": "Eruption",
    "what": "Cracks erupt around Bellowing Roar. The glowing sections show where damage is coming.",
    "tip": "Step off the glowing ground. Keep the head and tail clear as you recover from fear."
  }, {
    "title": "Finish · cover both nests",
    "what": "Whelps can still appear. T2 holds Onyxia while T1 covers the left nest and T3 covers the right.",
    "tip": "Help clear loose whelps. Keep protecting the tank from fear and avoid eruptions until Onyxia falls."
  }];
  function drawFrame(i, u) {
    const c = $('oa').getContext('2d'),
      z = i * 10 + u,
      E = (a, b) => {
        let h = clamp((z - a) / (b - a), 0, 1);
        return h * h * (3 - 2 * h);
      },
      W = (a, b, d, e) => E(a, b) - E(d, e),
      L = (p, q, v) => [mix(p[0], q[0], v), mix(p[1], q[1], v)];
    const {
      dot
    } = drawing(c);
    function line(a, b, f, w = 2) {
      c.beginPath();
      c.moveTo(...a);
      c.lineTo(...b);
      c.strokeStyle = f;
      c.lineWidth = w;
      c.stroke();
    }
    function word(q, v, f = '#fff', n = 15) {
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = f;
      c.font = 'bold ' + n + 'px system-ui';
      c.fillText(v, ...q);
    }
    function bar([x, y], h, w = 23, f = '#93e897') {
      c.fillStyle = '#17111d';
      c.fillRect(x - w / 2 - 1, y - 1, w + 2, 6);
      c.fillStyle = f;
      c.fillRect(x - w / 2, y, w * h, 4);
    }
    function shot(a, b, t, col) {
      dot(L(a, b, t), 3.4, col, '#fff9', 1);
    }
    const role = j => j < 3 ? 0 : j < 17 ? 1 : j < 32 ? 2 : 3,
      side = j => j === 1 || j >= 3 && j < 10 || j >= 17 && j < 25 || j >= 32 && j < 36 ? -1 : 1;
    const floor = c.createRadialGradient(400, 228, 16, 400, 228, 418);
    floor.addColorStop(0, '#513437');
    floor.addColorStop(1, '#17131e');
    c.fillStyle = floor;
    c.fillRect(0, 0, 800, 480);
    c.strokeStyle = '#926356';
    c.strokeRect(23, 45, 754, 396);
    for (let x = 58; x < 780; x += 68) for (let y = 70; y < 441; y += 66) {
      dot([x, y], 31, '#130f1912', '#ffbd8a09', 1);
    }
    for (let s of [-1, 1]) {
      let x = 400 + s * 337;
      dot([x, 300], 32, '#271627', '#996044');
      for (let n = 0; n < 7; n++) dot([x + 19 * Math.sin(n * 1.04), 300 + 17 * Math.cos(n * 1.04)], 6, '#eab879', '#533531');
      word([x, 300], 'Eggs', '#ffe2ad', 11);
    }
    const hp = 100 - 35 * E(14, 50) - 23 * E(50, 117) - 2 * E(117, 120) - 40 * E(130, 189),
      air = z >= 50 && z < 120,
      act = z < 164 ? 0 : 1;
    let msg = steps[i].title,
      B = L([400, 235], [400, 146], E(10, 15)),
      angle = -Math.PI / 2,
      targets = [],
      loss = Array(40).fill(0),
      P = [];
    if (air) B = L(B, [400, 95], E(50, 55));
    if (z >= 120) B = L(L([400, 95], [400, 225], E(120, 123)), [400, 146], E(123, 129));
    const hatch = i === 6 || i === 18,
      guard = i === 7,
      pack = hatch || guard,
      at = i * 10;
    for (let j = 0; j < 40; j++) {
      const r = role(j),
        s = i === 18 && j === 0 ? -1 : side(j),
        m = (j - 3) % 7,
        n = (j - 17) % 8,
        h = (j - 32) % 4;
      let ground = r === 0 ? [[400, 77], [340, 99], [460, 99]][j] : r === 1 ? [400 + s * (58 + 26 * (m % 3)), 128 + Math.floor(m / 3) * 28] : r === 2 ? [400 + s * (217 + 48 * (n % 2)), 94 + Math.floor(n / 2) * 48] : [400 + s * (140 + 38 * (h % 2)), 193 + Math.floor(h / 2) * 45];
      let sky = r === 0 ? [[400, 176], [190, 317], [610, 317]][j] : r === 1 ? [400 + s * (82 + 33 * (m % 3)), 268 + Math.floor(m / 3) * 35] : r === 2 ? [400 + s * (196 + 73 * (n % 2)), 82 + Math.floor(n / 2) * 54] : [400 + s * (80 + 60 * (h % 2)), 157 + Math.floor(h / 2) * 58];
      let start = [400, 300];
      if (j > 0) {
        start = [400 + s * (r === 0 ? 56 : r === 1 ? 56 + 32 * (m % 3) : r === 2 ? 212 + 41 * (n % 2) : 148 + 31 * (h % 2)), r === 0 ? 273 : r === 1 ? 313 + Math.floor(m / 3) * 34 : r === 2 ? 283 + Math.floor(n / 2) * 39 : 331 + Math.floor(h / 2) * 38];
      }
      let p = L(L(start, ground, E(j === 0 ? 10 : 11, j === 0 ? 15 : 17)), sky, W(50, 57, 123, 130));
      if (j === 0) {
        p[1] -= 19 * W(42, 42.5, 43.5, 46);
        if (i === 12) p = L([400, 176], [400, 77], E(123, 129));
      }
      if (i === 8 && j === 21) p = L(p, [49, 184], W(80, 83, 86, 89));
      if (i === 15 && j > 0) {
        const f = W(152, 154, 155, 159);
        p = [p[0] + 12 * f * Math.cos(j * .22), p[1] + 12 * f * Math.sin(j * .12)];
      }
      if (z >= 160 && j < 2) {
        const f = E(160, 163),
          v = E(164, 168);
        p = j === 1 ? L(L(ground, [400, 106], f), [400, 77], v) : L(ground, [340, 99], v);
        if (j === 0) p[1] -= 16 * Math.sin(Math.PI * v);
      }
      if (pack) {
        const q = guard ? [400 + s * 175, 341] : [400 + s * 201, 312];
        targets[s === 1 ? 1 : 0] = q;
        if (j === 2 || j === (i === 18 ? 0 : 1)) {
          if (guard) {
            p = L(p, [400 + s * 59, 386], E(70, 71.5));
            p = L(p, [400 + s * 215, 341], E(71.5, 73));
            p = L(p, sky, E(79, 80));
          } else p = L(p, [q[0] + s * 39, 312], W(at, at + 2.5, at + 8, at + 10));
        }
        if (r === 1) {
          let a = (m - 3) * .32,
            reach = 48 + m % 2 * 18 + (guard ? 59 * W(73.8, 76, 78.3, 79.1) : 0);
          p = L(p, [q[0] - s * reach * Math.cos(a), q[1] + (guard && a > 0 ? Math.min(80, reach * Math.sin(a)) : reach * Math.sin(a))], W(at + 1.8, at + 3.4, guard ? 79.35 : at + 8.6, at + 10));
        }
      }
      P.push(p);
    }
    if (i >= 9 && i <= 11) {
      const a = [0, Math.PI / 2, Math.PI / 4][i - 9],
        dx = Math.cos(a),
        dy = Math.sin(a),
        length = i === 9 ? 331 : i === 10 ? 164 : 230,
        flight = E(at + 4, at + 8),
        warn = W(at, at + 1, at + 8, at + 9),
        from = [400 - length * dx, 240 - length * dy],
        to = [400 + length * dx, 240 + length * dy];
      B = L(L([400, 95], from, E(at, at + 1)), to, flight);
      B = L(B, [400, 95], E(at + 8, at + 10));
      angle = mix(angle, a, warn);
      c.save();
      c.beginPath();
      c.rect(24, 46, 752, 394);
      c.clip();
      c.translate(400, 240);
      c.rotate(a);
      c.globalAlpha = warn;
      c.fillStyle = '#ffaf3738';
      c.fillRect(-460, -51, 920, 102);
      for (let y of [-51, 51]) line([-460, y], [460, y], '#ffc764', 2);
      if (u >= 4) {
        c.fillStyle = '#e8532baf';
        c.fillRect(-length, -51, flight * 2 * length, 102);
        for (let k = 0; k < 30 * flight; k++) dot([-length + 2 * length * k / 30, 30 * Math.sin(k * 6.8)], 12, '#ffb23999');
      }
      c.restore();
      const taken = [];
      P = P.map(([x, y]) => {
        const d = (y - 240) * dx - (x - 400) * dy;
        const sign = d < 0 ? -1 : 1;
        let best = null,
          score = Infinity;
        for (let r = 0; r < 9 && !best; r++) for (let h = -r; h <= r; h++) for (let v = -r; v <= r; v++) {
          if (Math.max(Math.abs(h), Math.abs(v)) !== r) continue;
          const X = x + 24 * h,
            Y = y + 24 * v,
            dist = h * h + v * v;
          if (dist >= score || X < 42 || X > 758 || Y < 65 || Y > 415 || ((Y - 240) * dx - (X - 400) * dy) * sign < 69 || Math.hypot(Math.abs(X - 400) - 337, Y - 300) < 51 || taken.some(([a, b]) => Math.hypot(X - a, Y - b) < 24)) continue;
          best = [X, Y];
          score = dist;
        }
        taken.push(best || [x, y]);
        return L([x, y], best || [x, y], W(at + .7, at + 3.7, at + 8.5, at + 10));
      });
      msg = u < 4 ? 'Deep Breath · leave the amber lane' : u < 8.5 ? 'Stay clear of the flames' : 'Return to position';
    }
    if (z >= 120) {
      for (let s of [-1, 1]) {
        let q = [400 + s * 160, 432];
        for (let k = 1; k < 8; k++) {
          let next = [400 + s * (160 + 19 * (k % 2)), 432 - k * 35];
          line(q, next, i === 17 ? '#ff873a' : '#97604e', i === 17 ? 5 : 2);
          q = next;
        }
      }
      if (i === 17) P = P.map((p, j) => j >= 32 ? [p[0] + side(j) * (Math.abs(p[0] - 400) > 150 ? 11 : -27) * W(170, 173, 177, 180), p[1]] : p);
    }
    if (i === 2 || i === 3) {
      const a = i === 2 ? -Math.PI / 2 : Math.PI / 2;
      c.beginPath();
      c.moveTo(...B);
      c.arc(...B, 121, a - .61, a + .61);
      c.closePath();
      c.fillStyle = u < 3 ? '#f9bf5044' : '#ef633d88';
      c.fill();
      if (i === 2) loss[0] = .54 * W(23, 23.4, 24, 28);
    }
    if (i === 4) loss[0] = .38 * W(42, 42.6, 43, 47);
    if (i === 8) {
      let q = P[21];
      if (u < 5) {
        dot(q, 35, '#ff793833', '#ff9964');
        dot(L(B, q, E(81, 84)), 9, '#ffad48', '#ffdf86');
      }
      loss[21] = .59 * W(84, 84.4, 85, 89);
    }
    if (i === 15) dot(B, 460 * E(151, 156), 'transparent', '#db9aff', 3);
    if (i === 14 || i === 15) dot(P[0], 18, '#c696fb33', '#dabdff');
    if (i === 16) msg = u < 4 ? 'T2 lines up · fear protection ready' : 'T2 takes over · T1 moves aside';
    if (hp > 0) {
      if (!air && z >= 10) line(B, P[act], '#ffd37b', 2);
      c.save();
      c.translate(...B);
      c.rotate(angle + Math.PI / 2);
      for (let s of [-1, 1]) {
        c.beginPath();
        c.moveTo(0, -12);
        c.lineTo(s * 47, -29);
        c.lineTo(s * 33, 4);
        c.lineTo(s * 45, 20);
        c.lineTo(0, 11);
        c.closePath();
        c.fillStyle = '#542838';
        c.fill();
        c.strokeStyle = '#ee9965';
        c.stroke();
      }
      line([0, 12], [0, 61], '#c87958', 6);
      dot([0, -26], 10, '#ed994a');
      dot([0, 0], 23, '#311923', '#ffb170');
      word([0, 0], 'O', '#ffdfb7', 20);
      c.restore();
    }
    if (pack) for (let n = 0; n < 2; n++) {
      const s = n ? 1 : -1,
        q = targets[n],
        tank = n ? 2 : i === 18 ? 0 : 1;
      if (guard) {
        let v = L(L([400 + s * 29, 427], [400 + s * 59, 414], E(70, 71.5)), q, E(71.5, 73));
        if (u >= 3 && u < 8) {
          dot(q, 83, '#ff7a3533', '#ffbb76');
          bar([q[0], q[1] + 43], (u - 3) / 5, 88, '#ffc958');
          word([q[0], q[1] + 57], 'Blast Nova', '#ffdda1', 12);
        }
        if (u >= 8 && u < 8.3) dot(q, 83, '#ff763574', '#ffb879');
        if (u < 9.4) {
          dot(v, 17, '#8c392d', '#ffbd6e');
          word(v, 'G');
          bar([v[0], v[1] - 24], 1 - .45 * E(73, 75) - .55 * E(78.3, 79.4), 42);
        }
        msg = u < 3 ? 'T2 and T3 · collect the guards' : u < 8 ? 'Blast Nova · move out' : 'Finish the guards';
      } else {
        for (let k = 0; k < 8; k++) {
          let f = E(at + k * .19, at + 2.9 + k * .19),
            a = k * Math.PI / 4,
            dest = [q[0] + 16 * Math.cos(a), q[1] + 16 * Math.sin(a)],
            v = L([400 + s * 337, 300], dest, f);
          if (u > k * .19 && u < 6.8 + k * .22) dot(v, 6, '#d05e33', '#ffda91', 1);
        }
        if (u > 4.4 && u < 8) dot(q, 25 + 9 * Math.sin(u * 5), '#ca7bff33', '#ce91f4');
      }
      loss[tank] = .37 * W(at + 2, at + 4, at + 6, at + 9);
    }
    P.forEach((p, j) => {
      let r = role(j),
        s = side(j),
        q = pack ? targets[s > 0 ? 1 : 0] : B,
        f = (z * 1.32 + j * .173) % 1;
      if (hp && z > 16 && (z < 117 || z > 131) && !(i === 15 && u > 2 && u < 6)) {
        if (r === 2 && (!pack || u > 4.4 && u < 8.4 || guard || i === 18)) {
          const target = guard || i === 18 && j % 2 ? B : q;
          if (f < .58) shot(p, target, f / .58, '#cf88f8');
        }
        if (r === 0 && j !== act && !air && !pack && z >= 17 && (j === 2 || z < 160 || z >= 168) && Math.hypot(p[0] - B[0], p[1] - B[1]) < 82) {
          const swing = (z * 1.16 + j * .5) % 1;
          if (swing < .38) {
            const a = Math.atan2(B[1] - p[1], B[0] - p[0]) + (swing / .38 - .5) * .88;
            const edge = [p[0] + 49 * Math.cos(a), p[1] + 49 * Math.sin(a)];
            line(L(p, B, .13), edge, '#ffbb65', 5);
            line(L(p, B, .16), edge, '#fff0bc', 2);
          }
        }
        if (r === 1 && f < .24 && (!air || pack) && (!pack || u > 3.5 && u < 9.3) && Math.hypot(p[0] - q[0], p[1] - q[1]) < (pack ? 72 : 125)) line(p, L(p, q, .64), '#ffc17c', 3);
      }
      if (loss[j] > .01) {
        bar([p[0], p[1] - 18], 1 - loss[j]);
        shot(P[s < 0 ? 32 : 36], p, f, '#81f499');
      }
    });
    P.forEach((p, j) => {
      let r = role(j);
      if (j === act && !air && z >= 10) dot(p, 15, 'transparent', '#ffe287');
      dot(p, r === 0 ? 12 : 10, colors[r], '#100f19', 1.6);
      word(p, r === 0 ? 'T' + (j + 1) : 'TMRH'[r], '#111425', 12);
    });
    bar([400, 28], hp / 100, 210);
    word([400, 15], 'Onyxia · ' + Math.ceil(hp) + '%', '#ffdcbe', 16);
    word([400, 459], hp ? msg : 'Onyxia defeated', '#ffe2ac', 16);
  }
  encounters.set('onyxia', {
    steps,
    draw: drawFrame
  });
})();

