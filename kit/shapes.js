/* Shapes for company guides (design decision, December 2026): the cover and chapter-opener pictures of a company guide
   are geometric shapes the kit draws from the theme's five colours, never photographs or generated illustrations.
   Each type is one rule set that fills the space it is given; the ones here are those the design team approved.
   Every type is built from general geometric techniques (transit lines, extruded steps, quarter circles, tiles of
   arcs, concentric rings, isometric cubes, halftone dots, waves, a fan), never from a particular artwork.
   P: the theme's stops, light → dark (P[0] is the opener field). o: { id (unique per picture), multi (the stops
   change hue, so colour ramps walk through the middle stop instead of mixing the ends into grey) }. */
window.SHAPES = (() => {
  const W = 816;
  const f = (n) => n.toFixed(1);
  const mix = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const ramp3 = (P, t) => (t < 0.5 ? mix(P[3], P[2], t * 2) : mix(P[2], P[1], (t - 0.5) * 2));
  const ramp = (P, t, o) => (o.multi ? ramp3(P, t) : mix(P[3], P[1], t));
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // paper grain: a fine noise multiplied into the shapes only, never into the ground
  const grain = (id, amt) => `<filter id="${id}" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="${amt} 0 0 0 ${1 - amt}  ${amt} 0 0 0 ${1 - amt}  ${amt} 0 0 0 ${1 - amt}  0 0 0 0 1" result="g"/><feBlend in="SourceGraphic" in2="g" mode="multiply" result="b"/><feComposite in="b" in2="SourceGraphic" operator="in"/></filter>`;
  const svg = (H, defs, body) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block;overflow:hidden"><defs>${defs}</defs>${body}</svg>`;
  // a transit line through points, its corners rounded
  const line = (pts, r) => {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
      const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by), rr = Math.min(r, l1 / 2, l2 / 2);
      const p1 = [bx - (bx - ax) / l1 * rr, by - (by - ay) / l1 * rr], p2 = [bx + (cx - bx) / l2 * rr, by + (cy - by) / l2 * rr];
      d += ` L ${f(p1[0])} ${f(p1[1])} Q ${bx} ${by} ${f(p2[0])} ${f(p2[1])}`;
    }
    const z = pts[pts.length - 1];
    return d + ` L ${z[0]} ${z[1]}`;
  };
  const stroke = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const dot = (x, y, c = "#fff", r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  // a quarter disc in a u-cell at (X, Y), centred on one of the cell's corners, shaded from the corner out
  const quarter = (id, X, Y, u, k, c) => {
    const fx = k[1] === "r" ? 1 : 0, fy = k[0] === "b" ? 1 : 0, cx = X + fx * u, cy = Y + fy * u, sx = fx ? -1 : 1, sy = fy ? -1 : 1;
    return [`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${u}"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, "#ffffff", 0.55)}"/></radialGradient>`,
      `<path d="M ${cx} ${cy} L ${cx + sx * u} ${cy} A ${u} ${u} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * u} Z" fill="url(#${id})"/>`];
  };
  // extruded block: a square with its depth drawn down-left as one chevron
  const block = (x, y, u, t, top, side) => `<polygon points="${x},${y} ${x},${y + u} ${x + u},${y + u} ${x + u - t},${y + u + t} ${x - t},${y + u + t} ${x - t},${y + t}" fill="${side}"/><rect x="${x}" y="${y}" width="${u}" height="${u}" fill="${top}"/>`;

  /* ---------------- covers: the band between the cover's words and its foot ---------------- */
  const cover = {
    // Routes: four lines share one station, then each leaves at its own point and height. Every cover sits on the
    // theme's darkest (design decision, December 2026: no white covers), so the lines run violet to the palest stop
    routes: { ground: "dark", family: "lines", draw(P, H) {
      const bw = 40, pitch = 46, base = H - 40 - 3 * pitch, ys = [0, 1, 2, 3].map((i) => base + i * pitch);
      const col = [P[3], P[2], P[1], P[0]], dc = ["#fff", "#fff", P[4], P[4]], leave = [[260, 28], [400, 28 + pitch * 1.6], [540, 28 + pitch * 3.2], null];
      let b = "";
      const st = [];
      ys.forEach((y, i) => {
        const lv = leave[i];
        b += stroke(line(lv ? [[-10, y], [lv[0], y], [lv[0] + (y - lv[1]), lv[1]], [W + 10, lv[1]]] : [[-10, y], [W + 10, y]], 34), col[i], bw);
        st.push([118, y, i], [lv ? lv[0] + (y - lv[1]) + 140 + i * 40 : 690, lv ? lv[1] : y, i]);
      });
      st.forEach(([x, y, i]) => { b += dot(x, y, dc[i], 13); });
      return svg(H, "", b);
    } },
    // Vesting steps (dark ground): extruded blocks rising in steps, lighter as they climb
    steps: { ground: "dark", family: "solid", draw(P, H, o) {
      const u = 54, t = 24, s = u + t, cols = 11, rows = 4, x0 = -30, y0 = H - rows * s + 4, heights = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4];
      let b = "";
      for (let c = 0; c < cols; c++) for (let k = 0; k < heights[c]; k++) b += block(x0 + c * s + t, y0 + (rows - 1 - k) * s, u, t, P[0], ramp(P, c / (cols - 1), o));
      return svg(H, grain(`${o.id}g`, 0.3), `<g filter="url(#${o.id}g)">${b}</g>`);
    } },
    // Rising circles (dark ground): one circle caught in motion, gaining strength as it rises
    circles: { ground: "dark", family: "circles", draw(P, H, o) {
      const n = 9, d = 168, r = d / 2;
      let b = "";
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1), x = 40 + t * 690, y = H - r - 6 - Math.sin(t * Math.PI / 2) * (H - d - 12), last = i === n - 1;
        b += `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${last ? P[1] : (o.multi ? mix(P[3], P[2], t) : P[2])}" fill-opacity="${last ? 1 : (0.1 + 0.5 * t).toFixed(2)}"/>`;
      }
      return svg(H, "", b);
    } },
    // Quarter turns: quarter circles that keep changing direction, each shading from its colour into the dark ground
    quarters: { ground: "dark", family: "quarters", draw(P, H, o) {
      const u = 108, y0 = (H - 3 * u) / 2, x0 = (W - 7 * u) / 2;
      const tiles = [[0, 1, "br", 3], [0, 2, "tr", 3], [1, 1, "bl", 2], [1, 0, "br", 1], [2, 0, "bl", 1], [2, 1, "tl", 3], [3, 1, "tr", 2],
        [3, 2, "tl", 2], [4, 2, "tr", 1], [4, 1, "br", 3], [5, 1, "bl", 3], [5, 0, "br", 2], [6, 0, "bl", 2], [6, 1, "tl", 1]];
      const corner = { tl: [0, 0], tr: [1, 0], br: [1, 1], bl: [0, 1] };
      let defs = "", b = "";
      tiles.forEach(([c, r, k, ci], i) => {
        const [fx, fy] = corner[k], X = x0 + c * u, Y = y0 + r * u, cx = X + fx * u, cy = Y + fy * u, sx = fx ? -1 : 1, sy = fy ? -1 : 1;
        defs += `<linearGradient id="${o.id}q${i}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${cx + sx * u * (i % 2 ? 1 : 0)}" y2="${cy + sy * u * (i % 2 ? 0 : 1)}"><stop offset="0" stop-color="${P[ci - 1]}"/><stop offset="1" stop-color="${mix(P[ci - 1], P[4], 0.55)}"/></linearGradient>`;
        b += `<path d="M ${cx} ${cy} L ${cx + sx * u} ${cy} A ${u} ${u} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * u} Z" fill="url(#${o.id}q${i})" style="mix-blend-mode:screen"/>`;
      });
      return svg(H, defs, b);
    } },
  };

  /* ---------------- chapter openers: the band at the foot, bleeding left, right and bottom ---------------- */
  const opener = {
    // The fit: a field of quarter circles; at the centre four meet and close into a whole circle
    fit(P, H, o) {
      const u = 150, x0 = -42, y0 = H - 3 * u;
      const T = [[0, 0, "tr", 2], [0, 2, "tl", 3], [1, 1, "bl", 1], [1, 2, "br", 4], [2, 0, "br", 3], [3, 0, "bl", 2], [2, 1, "tr", 4], [3, 1, "tl", 1],
        [2, 2, "tr", 2], [4, 1, "br", 3], [4, 2, "tl", 1], [5, 0, "bl", 2], [5, 2, "tr", 4]];
      let defs = "", b = "";
      T.forEach(([c, r, k, ci], i) => { const [g, p] = quarter(`${o.id}f${i}`, x0 + c * u, y0 + r * u, u, k, P[ci]); defs += g; b += p; });
      return svg(H, defs, b);
    },
    // Vesting steps: white blocks climbing in steps out of the bottom edge
    steps(P, H, o) {
      const u = 70, t = 30, s = u + t, x0 = -48, heights = [1, 1, 2, 2, 3, 3, 4, 4, 4];
      let b = "";
      heights.forEach((hgt, c) => { for (let k = 0; k < hgt; k++) b += block(x0 + c * s + t, H - 70 - k * s, u, t, "#ffffff", ramp3(P, c / (heights.length - 1))); });
      return svg(H, grain(`${o.id}g`, 0.3), `<g filter="url(#${o.id}g)">${b}</g>`);
    },
    // Stepped route: three lines climb together in steps, a station at every step
    stepRoute(P, H) {
      const base = [[-10, H - 40], [150, H - 40], [250, H - 140], [400, H - 140], [500, H - 240], [650, H - 240], [750, H - 340], [W + 60, H - 340]];
      const shift = [[0, -110], [22, -58], [44, -6]], col = [P[4], P[3], P[2]];
      let b = "";
      shift.forEach(([dx, dy], i) => { b += stroke(line(base.map(([x, y]) => [x + dx, y + dy]), 40), col[i], 44); });
      [[90, 0], [330, 1], [570, 2]].forEach(([x, k]) => shift.forEach(([dx, dy]) => { b += dot(x + dx, base[2 * k][1] + dy); }));
      return svg(H, "", b);
    },
    // Rising circles: one shape rising out of the bottom edge and gaining strength
    rising(P, H) {
      const n = 9, r = 100;
      let b = "";
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1), x = 40 + t * 640, y = H + 30 - Math.sin(t * Math.PI / 2) * (H - 110);
        b += i === n - 1 ? `<circle cx="${x}" cy="${f(y)}" r="${r}" fill="${P[3]}"/>` : `<circle cx="${x}" cy="${f(y)}" r="${r}" fill="${mix(P[1], P[2], t)}" fill-opacity="${(0.25 + 0.45 * t).toFixed(2)}"/>`;
      }
      return svg(H, "", b);
    },
    // The turn: six lines rise out of the bottom edge and turn together
    turn(P, H) {
      const w = 46, pitch = 54, cx = 430, cy = H - 30, col = [P[4], P[3], P[2], P[1], P[4], P[3]];
      let b = "";
      for (let i = 0; i < 6; i++) {
        const r = 70 + i * pitch, x = cx - r, y = cy - r;
        b += `<path d="M ${x} ${H + 10} V ${cy} A ${r} ${r} 0 0 1 ${cx} ${y} H ${W + 10}" fill="none" stroke="${col[i]}" stroke-width="${w}"/>` + dot(640 + (i % 2) * 70, y);
      }
      return svg(H, "", b);
    },
    // Four ways: four lines leave one station in four directions
    fourWays(P, H) {
      const w = 46, xs = [336, 390, 444, 498];
      let b = stroke(line([[xs[0], H + 10], [xs[0], 230], [-10, 230]], 80), P[4], w);
      b += stroke(line([[xs[1], H + 10], [xs[1], 70]], 0), P[3], w) + dot(xs[1], 70, "#fff", 14);
      b += stroke(line([[xs[2], H + 10], [xs[2], 300], [xs[2] + 130, 170], [xs[2] + 130, 110]], 50), P[2], w) + dot(xs[2] + 130, 110, "#fff", 14);
      b += stroke(line([[xs[3], H + 10], [xs[3], 380], [W + 10, 380]], 80), P[1], w);
      b += `<rect x="${xs[0] - 40}" y="${H - 92}" width="${xs[3] - xs[0] + 80}" height="52" rx="26" fill="#fff" stroke="${P[4]}" stroke-width="6"/>` + dot(130, 230) + dot(700, 380, P[4]);
      return svg(H, "", b);
    },
    // One into many: a large circle; beside it the same weight spread across smaller ones
    oneIntoMany(P, H) {
      let b = `<circle cx="210" cy="${H - 150}" r="190" fill="${P[3]}"/>`;
      [[520, 150, 2], [650, 150, 1], [780, 150, 4], [520, 290, 4], [650, 290, 2], [780, 290, 3], [520, 430, 1], [650, 430, 3], [780, 430, 2]]
        .forEach(([x, y, c]) => { b += `<circle cx="${x}" cy="${y - (466 - H)}" r="56" fill="${P[c]}"/>`; });
      return svg(H, "", b);
    },
    // Arc tiles: each tile holds two quarter arcs joining neighbouring sides; turned at random they join into paths
    arcTiles(P, H) {
      const u = 136, cols = 7, rows = Math.ceil(H / u) + 1, x0 = -50, y0 = H - rows * u + 40, r = u / 2, R = rng(11);
      let b = "";
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const X = x0 + i * u, Y = y0 + j * u, c = ramp3(P, i / (cols - 1));
        const arcs = R() < 0.5 ? [[X, Y, X + r, Y, X, Y + r], [X + u, Y + u, X + r, Y + u, X + u, Y + r]] : [[X + u, Y, X + r, Y, X + u, Y + r], [X, Y + u, X + r, Y + u, X, Y + r]];
        arcs.forEach(([cx, cy, ax, ay, bx, by]) => { b += `<path d="M ${ax} ${ay} A ${r} ${r} 0 0 ${(ax - cx) * (by - cy) - (ay - cy) * (bx - cx) > 0 ? 1 : 0} ${bx} ${by}" fill="none" stroke="${c}" stroke-width="30"/>`; });
      }
      return svg(H, "", b);
    },
    // Ripples: rings spreading from one point, cropped by the page
    ripples(P, H) {
      const cx = 300, cy = H - 120, col = [P[3], P[2], P[1], P[4], P[2], P[3], P[1], P[4], P[2], P[3]];
      let b = "";
      for (let i = col.length - 1; i >= 0; i--) b += `<circle cx="${cx}" cy="${cy}" r="${48 + i * 46}" fill="${col[i]}"/><circle cx="${cx}" cy="${cy}" r="${48 + i * 46 - 30}" fill="${i ? P[0] : col[0]}"/>`;
      return svg(H, "", b);
    },
    // Circles in squares: large squares, one circle each, and open squares to breathe
    circlesInSquares(P, H) {
      const u = 204, y0 = H - 3 * u + 140;
      const cells = [[0, 0, P[3], P[1]], [2, 0, P[2], "#ffffff"], [1, 1, P[4], P[2]], [3, 1, P[1], P[3]], [0, 2, P[2], P[4]], [2, 2, P[3], "#ffffff"]];
      let b = "";
      cells.forEach(([c, r, sq, ci]) => { const X = c * u, Y = y0 + r * u; b += `<rect x="${X}" y="${Y}" width="${u}" height="${u}" fill="${sq}"/><circle cx="${X + u / 2}" cy="${Y + u / 2}" r="${u * 0.33}" fill="${ci}"/>`; });
      return svg(H, "", b);
    },
    // Blocks: one symmetrical stepped block of isometric cubes, rising in even steps to its centre
    blocks(P, H, o) {
      const s = 56, cx = Math.cos(Math.PI / 6) * s, cy = Math.sin(Math.PI / 6) * s, N = 8, ox = W / 2, oy = s + 14;
      const pt = (x, y, z) => `${f(ox + (x - y) * cx)},${f(oy + (x + y) * cy - z * s)}`;
      const poly = (pts, c) => `<polygon points="${pts.map((p) => pt(...p)).join(" ")}" fill="${c}"/>`;
      const cells = [];
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < 1 + Math.min(i, j, N - 1 - i, N - 1 - j); k++) cells.push([i, j, k]);
      cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[2] - b[2]);
      let b = "";
      cells.forEach(([i, j, k]) => {
        b += poly([[i + 1, j, k], [i + 1, j + 1, k], [i + 1, j + 1, k + 1], [i + 1, j, k + 1]], P[3]);
        b += poly([[i, j + 1, k], [i + 1, j + 1, k], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]], P[2]);
        b += poly([[i, j, k + 1], [i + 1, j, k + 1], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]], "#ffffff");
      });
      return svg(H, grain(`${o.id}g`, 0.28), `<g filter="url(#${o.id}g)">${b}</g>`);
    },
    // Growing dots: a halftone field whose dots grow from left to right
    dots(P, H) {
      const g = 52, cols = 17, rows = Math.ceil(H / g) + 1;
      let b = "";
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const t = i / (cols - 1); b += `<circle cx="${f(-10 + i * g + (j % 2) * g / 2)}" cy="${f(H - 20 - j * g * 0.87)}" r="${f(3 + 22 * t * t)}" fill="${ramp3(P, t)}"/>`; }
      return svg(H, "", b);
    },
    // Corner squares: squares sharing one corner, standing on the foot of the page, the shared corner alternating
    cornerSquares(P, H, o) {
      const sets = [[P[4], P[3], P[2], P[1]], [P[2], P[1], "#ffffff", P[3]], [P[3], P[2], P[1], "#ffffff"]], S = 300, sizes = [300, 228, 156, 84];
      let b = "";
      sets.forEach((cs, n) => { const X = -30 + n * (S - 12), right = n % 2 === 1; cs.forEach((c, k) => { const z = sizes[k]; b += `<rect x="${right ? X + S - z : X}" y="${H - z + 10}" width="${z}" height="${z + 10}" fill="${c}"/>`; }); });
      return svg(H, grain(`${o.id}g`, 0.25), `<g filter="url(#${o.id}g)">${b}</g>`);
    },
    // Half-circle clock: circles split in two, the split turning a little further from cell to cell
    clock(P, H) {
      const u = 136, cols = 6, rows = Math.ceil(H / u), y0 = H - rows * u, r = 56;
      let b = "", n = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++, n++) {
        const cx = i * u + u / 2, cy = y0 + j * u + u / 2, a = (n * 22.5) * Math.PI / 180, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
        b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${P[1]}"/><path d="M ${f(cx + dx)} ${f(cy + dy)} A ${r} ${r} 0 0 1 ${f(cx - dx)} ${f(cy - dy)} Z" fill="${j % 2 ? P[3] : P[4]}"/>`;
      }
      return svg(H, "", b);
    },
    // Waves: broad stripes that ripple a little more towards the right
    waves(P, H) {
      const n = 14, band = 34, col = [P[4], P[3], P[2], P[1]];
      let b = "";
      for (let k = 0; k < n; k++) {
        const y = H - 10 - k * band, top = [], bot = [];
        for (let x = -10; x <= W + 10; x += 8) { const amp = 4 + 22 * (x / W); top.push([x, y - band + Math.sin(x / 70 + k * 0.35) * amp]); bot.push([x, y + Math.sin(x / 70 + (k - 1) * 0.35) * amp]); }
        b += `<polygon points="${top.concat(bot.reverse()).map((p) => p.map(f).join(",")).join(" ")}" fill="${k % 2 ? P[0] : col[(k / 2) % 4]}"/>`;
      }
      return svg(H, "", b);
    },
    // The fan: segments opening out from one point at the foot of the page
    fan(P, H) {
      const cx = W / 2, cy = H + 30, r0 = 120, r1 = 470, n = 9, col = [P[4], P[3], P[2], P[1]], p = (r, a) => `${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}`;
      let b = "";
      for (let i = 0; i < n; i++) { const a0 = Math.PI + (i / n) * Math.PI + 0.012, a1 = Math.PI + ((i + 1) / n) * Math.PI - 0.012; b += `<path d="M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z" fill="${col[i % 4]}"/>`; }
      return svg(H, "", b + `<circle cx="${cx}" cy="${cy}" r="${r0 - 18}" fill="${P[3]}"/>`);
    },
    // Two corners: rings from the two bottom corners cross in the middle
    twoCorners(P, H) {
      const set = (cx, cy, c) => { let s = ""; for (let r = 70; r < 900; r += 70) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="26"/>`; return s; };
      return svg(H, "", `<g>${set(-20, H + 20, P[3])}</g><g style="mix-blend-mode:multiply">${set(W + 20, H + 20, P[1])}</g>`);
    },
  };
  // families (design decision, December 2026): a guide's cover and openers all come from one family, so they look like
  // one set. "solid" is the three-dimensional one and never mixes with the flat ones; the flat ones keep to their own
  // style too (lines with lines, circles with circles). A family is complete when it has a cover and enough opener types
  // for the guide's chapters; "squares" has no cover yet.
  const family = {
    fit: "quarters", steps: "solid", blocks: "solid",
    stepRoute: "lines", turn: "lines", fourWays: "lines", arcTiles: "lines", waves: "lines", twoCorners: "lines",
    rising: "circles", oneIntoMany: "circles", ripples: "circles", circlesInSquares: "circles", dots: "circles", clock: "circles", fan: "circles",
    cornerSquares: "squares",
  };
  return { cover, opener, family };
})();
