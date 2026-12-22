const encounters = new Map();
const mix = (a, b, k) => a.map((v, j) => v + (b[j] - v) * k);
const ease = x => {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
};
function drawing(c, {
  arc = 2 * Math.PI,
  fontSize = 15,
  fixed = false
} = {}) {
  function dot([x, y], r, f, s, w = 2) {
    c.beginPath();
    c.arc(x, y, r, 0, arc);
    c.fillStyle = f;
    c.fill();
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = fixed ? 2 : w;
      c.stroke();
    }
  }
  function line(a, b, f, w = 2) {
    c.strokeStyle = f;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
  }
  function label(p, v, f = '#fff', n = fontSize) {
    c.font = 'bold ' + n + 'px system-ui';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = f;
    c.fillText(v, ...p);
  }
  return {
    dot,
    line,
    label,
    word: label
  };
}
function makeFloor(height = 480) {
  const floor = document.createElement('canvas');
  floor.width = 800;
  floor.height = height;
  return floor;
}

