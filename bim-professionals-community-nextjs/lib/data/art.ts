// @ts-nocheck: drawing code, ported as-is from the static site
const escAttr = (s: string) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" } as any)[c]);
/* inline SVG illustrations for services; drawn from code, so they contain no user input */
export const artSvg: (kind: string, label?: string) => string = (function () {
  const L = 'class="art__l"', A = 'class="art__a"', F = 'class="art__f"', D = 'class="art__d"';
  /* a small deterministic random, so drawings are the same on every load */
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const iso = (x, y, z) => [160 + (x - y) * 0.87, 150 + (x + y) * 0.5 - z];
  const poly = (pts, cls) => '<polygon ' + cls + ' points="' + pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ') + '"/>';
  const slab = (z, s, cls) => poly([iso(-s, -s, z), iso(s, -s, z), iso(s, s, z), iso(-s, s, z)], cls);
  const draw = {
    model() {
      let o = '';
      for (let i = 0; i < 4; i++) { const z = i * 26; o += slab(z, 62, i === 2 ? A + ' fill-opacity=".18"' : F); [[-62, -62], [62, -62], [62, 62], [-62, 62], [0, 0]].forEach(([x, y]) => { if (i < 3) { const a = iso(x, y, z), b = iso(x, y, z + 26); o += '<line ' + L + ' x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; } }); }
      return o + slab(104, 62, L + ' fill="none"');
    },
    cloud() {
      const r = rnd(7); let o = '';
      for (let i = 0; i < 230; i++) { const t = r() * Math.PI, rad = 70 + (r() - 0.5) * 10, x = 160 + Math.cos(t) * rad * 1.5, y = 175 - Math.sin(t) * rad; if (r() > 0.25) o += '<circle ' + D + ' cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.3"/>'; }
      for (let i = 0; i < 70; i++) { const x = 40 + r() * 240; o += '<circle ' + D + ' cx="' + x.toFixed(1) + '" cy="' + (175 + (r() - 0.5) * 4).toFixed(1) + '" r="1.3"/>'; }
      return o + '<path ' + A + ' fill="none" d="M55 175 A105 70 0 0 1 265 175"/><line ' + A + ' x1="40" y1="175" x2="280" y2="175"/>';
    },
    sheets() {
      return '<rect ' + F + ' x="28" y="40" width="120" height="120" rx="4"/><path ' + L + ' fill="none" d="M44 60h88v80H44zM44 100h50v40M94 60v40M110 100h22"/><path ' + A + ' fill="none" d="M162 100h26m-8-7 8 7-8 7"/>' +
        poly([iso(10, -40, 60), iso(70, -40, 60), iso(70, 20, 60), iso(10, 20, 60)].map(p => [p[0] + 40, p[1] - 10]), F) + poly([iso(10, -40, 0), iso(70, -40, 0), iso(70, -40, 60), iso(10, -40, 60)].map(p => [p[0] + 40, p[1] - 10]), A + ' fill-opacity=".18"') + poly([iso(70, -40, 0), iso(70, 20, 0), iso(70, 20, 60), iso(70, -40, 60)].map(p => [p[0] + 40, p[1] - 10]), L + ' fill="none"');
    },
    family() {
      return '<rect ' + F + ' x="110" y="30" width="100" height="150"/><rect ' + L + ' fill="none" x="122" y="42" width="76" height="138"/><circle ' + A + ' cx="186" cy="114" r="4"/>' +
        '<path ' + A + ' fill="none" d="M110 192h100M110 187v10M210 187v10M226 30v150M221 30h10M221 180h10"/><text class="art__t" x="160" y="210" text-anchor="middle">Width</text><text class="art__t" x="240" y="109">Height</text>' +
        '<path ' + L + ' fill="none" d="M40 60h48M40 80h40M40 100h44"/><text class="art__t" x="40" y="50">Type parameters</text>';
    },
    shop() {
      let o = '';
      [70, 110, 150].forEach((y, i) => { o += '<rect ' + (i === 1 ? A + ' fill-opacity=".18"' : F) + ' x="30" y="' + (y - 9) + '" width="260" height="18" rx="9"/>'; });
      [70, 160, 250].forEach(x => { o += '<path ' + L + ' fill="none" d="M' + x + ' 30v140M' + (x - 14) + ' 30h28"/>'; });
      return o + '<path ' + A + ' fill="none" d="M30 190h130M30 185v10M160 185v10"/><text class="art__t" x="95" y="210" text-anchor="middle">Spool 03</text>';
    },
    clash() {
      return '<rect ' + F + ' x="20" y="80" width="280" height="44" rx="4"/><path ' + L + ' fill="none" d="M20 102h280"/><rect ' + L + ' fill="none" x="138" y="20" width="26" height="170" rx="13"/>' +
        '<circle class="art__ring" cx="151" cy="102" r="30"/><circle ' + A + ' cx="151" cy="102" r="9"/><text class="art__t" x="200" y="62">Clash 0142</text><path ' + A + ' fill="none" d="M164 92l30-24"/>';
    },
    gantt() {
      const bars = [[30, 70], [70, 90], [120, 80], [150, 110], [200, 80]]; let o = '';
      bars.forEach(([x, w], i) => { o += '<rect ' + (i === 3 ? A : F) + ' x="' + x + '" y="' + (40 + i * 26) + '" width="' + w + '" height="14" rx="7"/>'; });
      return o + '<path ' + L + ' fill="none" d="M20 30v150h280M180 30v150" stroke-dasharray="4 4"/><text class="art__t" x="186" y="26">Week 18</text>';
    },
    cost() {
      let o = '';
      for (let i = 0; i < 5; i++) { const y = 46 + i * 30; o += '<rect ' + F + ' x="150" y="' + (y - 10) + '" width="140" height="20" rx="4"/><rect ' + (i === 1 ? A : L + ' fill="none"') + ' x="160" y="' + (y - 4) + '" width="' + [90, 60, 110, 40, 75][i] + '" height="8" rx="4"/>'; }
      return o + slab(0, 34, F).replace(/points="([^"]+)"/, (m, p) => 'points="' + p.split(' ').map(q => q.split(',').map((n, k) => (+n + (k ? -40 : -90)).toFixed(1)).join(',')).join(' ') + '"') + '<path ' + A + ' fill="none" d="M100 106C125 106 125 76 150 76"/>';
    },
    vr() {
      return '<rect ' + F + ' x="20" y="20" width="280" height="170" rx="6"/><path ' + L + ' fill="none" d="M20 20l110 60M300 20l-110 60M20 190l110-60M300 190l-110-60"/><rect ' + L + ' fill="none" x="130" y="80" width="60" height="50"/>' +
        '<path ' + L + ' fill="none" d="M60 42v126M95 62v86M260 42v126M225 62v86"/><circle ' + A + ' cx="160" cy="150" r="7"/><path ' + A + ' fill="none" d="M160 150l-24-34M160 150l24-34" stroke-dasharray="3 4"/>';
    },
    iso() {
      const st = ['Work in progress', 'Shared', 'Published', 'Archived']; let o = '';
      st.forEach((s, i) => { const x = 20 + i * 74; o += '<rect ' + (i === 1 ? A + ' fill-opacity=".18"' : F) + ' x="' + x + '" y="80" width="64" height="50" rx="6"/><text class="art__t" x="' + (x + 32) + '" y="150" text-anchor="middle">' + s.split(' ')[0] + '</text>' + (i < 3 ? '<path ' + L + ' fill="none" d="M' + (x + 64) + ' 105h10"/>' : ''); });
      return o + '<path ' + A + ' fill="none" d="M126 75c0-30 64-30 64 0"/><text class="art__t" x="158" y="40" text-anchor="middle">Check, review, approve</text>';
    },
    team() {
      const r = rnd(3), pts = []; let o = '';
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; pts.push([160 + Math.cos(a) * (78 + r() * 18), 105 + Math.sin(a) * (60 + r() * 14)]); }
      pts.forEach(p => { o += '<line ' + L + ' x1="160" y1="105" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>'; });
      pts.forEach(p => { o += '<circle ' + F + ' cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="12"/>'; });
      return o + '<circle ' + A + ' cx="160" cy="105" r="18"/>';
    },
    learn() {
      let o = '<path ' + L + ' fill="none" d="M40 170C90 170 80 110 140 110S200 50 280 50"/>';
      [[40, 170], [110, 128], [175, 92], [280, 50]].forEach(([x, y], i) => { o += '<circle ' + (i < 3 ? A : F) + ' cx="' + x + '" cy="' + y + '" r="11"/>' + (i < 3 ? '<path class="art__k" d="M' + (x - 5) + ' ' + y + 'l3.5 3.5 6.5-7"/>' : ''); });
      return o + '<text class="art__t" x="280" y="80" text-anchor="middle">Assessed</text>';
    }
  };
  draw.hub = function () {
    const p = iso(30, -20, 52), q = iso(62, -62, 130);
    return draw.model() + '<circle class="art__ring" style="transform-origin:' + p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="22"/><circle ' + A + ' cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="6"/>' +
      '<path ' + A + ' fill="none" d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + (p[0] + 40).toFixed(1) + ' ' + (p[1] - 50).toFixed(1) + 'h12"/><text class="art__t" x="' + (p[0] + 56).toFixed(1) + '" y="' + (p[1] - 46).toFixed(1) + '">Level 03</text>';
  };
  return function (kind, label) { const f = draw[kind] || draw.model; return '<svg class="art" viewBox="0 0 320 220" role="img" aria-label="' + escAttr(label || 'Illustration') + '">' + f() + '</svg>'; };
})();
