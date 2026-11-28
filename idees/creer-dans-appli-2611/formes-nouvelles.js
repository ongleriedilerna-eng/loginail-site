/* 29/11 · 18 NOUVELLES FORMES de photo pour l'en-tête (Marie : « arche, fenêtre ronde et demi-ovale, c'est les 3 mêmes ; le carré très doux, un peu similaire ;
   ce serait bien qu'il y ait des trucs un petit peu différents […] au total, le même nombre que les écritures » = 27).
   Ajoutées à la suite des 102 de CENT_ENTETES (n° 103 à 120), même case d'icône (x 8, y 11, 44 × 54), sans cadre.
   Chemins en M L H V Q A Z seulement (formes-photo.js sait les agrandir). À charger APRÈS formes-cent.js et AVANT formes-photo.js. */
(() => {
  const C = window.CENT_ENTETES; if (!C) return;
  const X = 8, Y = 11, W = 44, H = 54, CX = 30, CY = 38, f = v => +v.toFixed(2);
  const pts = P => "M" + P.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z";
  const pol = (fn, n = 180, cx = CX, cy = CY) => pts(Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, [x, y] = fn(t); return [cx + x, cy + y]; }));
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const el = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
  /* un ONGLE : le bout en haut (amande, stiletto, ballerine, carré), la base arrondie comme une cuticule en bas */
  const ongle = (w, bout) => { const l = CX - w / 2, r = CX + w / 2, yb = Y + H - w / 2;
    const haut = bout === "amande" ? `V${Y + 30}Q${l + 1} ${Y + 8} ${CX} ${Y}Q${r - 1} ${Y + 8} ${r} ${Y + 30}`
      : bout === "stiletto" ? `V${Y + 26}L${CX} ${Y}L${r} ${Y + 26}`
      : bout === "ballerine" ? `V${Y + 22}L${CX - 7} ${Y + 1}Q${CX - 6.5} ${Y} ${CX - 5} ${Y}H${CX + 5}Q${CX + 6.5} ${Y} ${CX + 7} ${Y + 1}L${r} ${Y + 22}`
      : `V${Y + 7}A7 7 0 0 1 ${l + 7} ${Y}H${r - 7}A7 7 0 0 1 ${r} ${Y + 7}`;
    return `M${l} ${yb}${haut}V${yb}A${w / 2} ${w / 2} 0 0 1 ${l} ${yb}Z`; };
  /* bords ondulés / festonnés : des points qui suivent le contour */
  const ligne = (x0, y0, x1, y1, n, amp, k) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny) || 1, o = amp * Math.sin(t * Math.PI * k);
    return [x0 + (x1 - x0) * t + nx / L * o, y0 + (y1 - y0) * t + ny / L * o]; });
  const NOUV = [
    ["Ongle amande", ongle(34, "amande")],
    ["Ongle ballerine", ongle(34, "ballerine")],
    ["Ongle stiletto", ongle(32, "stiletto")],
    ["Ongle carré", ongle(36, "carre")],
    ["Bouteille de vernis", rr(CX - 7, Y, 14, 13, 3) + " " + rr(X + 3, Y + 11, W - 6, H - 11, 11)],
    ["Arche bulbe", `M${X} ${Y + H}V${Y + 27}Q${X} ${Y + 13} ${CX - 5} ${Y + 8}Q${CX} ${Y + 5} ${CX} ${Y}Q${CX} ${Y + 5} ${CX + 5} ${Y + 8}Q${X + W} ${Y + 13} ${X + W} ${Y + 27}V${Y + H}Z`],
    ["Arche festonnée", pts([[X, Y + H], ...Array.from({ length: 121 }, (_, i) => { const a = Math.PI - i / 120 * Math.PI, r = 20.6 + 1.4 * Math.abs(Math.sin(a * 8)); return [CX + r * Math.cos(a), Y + 22 - r * Math.sin(a)]; }), [X + W, Y + H]])],
    ["Festons", pol(t => { const c = Math.cos(t), s = Math.sin(t), m = 5, x = 21 * Math.sign(c) * Math.abs(c) ** (2 / m), y = 26 * Math.sign(s) * Math.abs(s) ** (2 / m), k = .955 + .045 * Math.abs(Math.sin(t * 14)); return [x * k, y * k]; }, 420)],
    ["Bas en vague", pts([[X, Y + 5], [X + 5, Y], [X + W - 5, Y], [X + W, Y + 5], ...ligne(X + W, Y + H - 4, X, Y + H - 4, 60, 3.2, 4)])],
    ["Ruban", pts([...ligne(X + 2, Y, X + W - 2, Y, 1, 0, 1), ...ligne(X + W - 2, Y, X + W - 2, Y + H, 60, 2.4, 6), ...ligne(X + W - 2, Y + H, X + 2, Y + H, 1, 0, 1), ...ligne(X + 2, Y + H, X + 2, Y, 60, 2.4, 6)])],
    ["Étincelle", pol(t => { const c = Math.cos(t), s = Math.sin(t), m = .9; return [23 * Math.sign(c) * Math.abs(c) ** (2 / m), 28 * Math.sign(s) * Math.abs(s) ** (2 / m)]; }, 360)],
    ["Fleur douce", pol(t => { const r = 1 + .11 * Math.cos(6 * t); return [20 * r * Math.cos(t), 24 * r * Math.sin(t)]; }, 360)],
    ["Cœur", pol(t => { const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); return [x * 1.36, -y * 1.62 - 3]; }, 360)],
    ["Message", rr(X, Y, W, H - 7, 11) + ` M${X + 8} ${Y + H - 12}L${X + 20} ${Y + H - 9}L${X + 3} ${Y + H}Z`],
    ["Bulles", el(CX + 3, CY - 3, 19, 23) + " " + el(X + 8, Y + H - 9, 6.5, 6.5) + " " + el(X + 2.6, Y + H - 2.2, 2.4, 2.4)],
    ["Stores", rr(X, Y, W, 16, 5) + " " + rr(X, Y + 19, W, 16, 5) + " " + rr(X, Y + 38, W, 16, 5)],
    ["Page cornée", `M${X + 5} ${Y}H${X + W - 13}L${X + W} ${Y + 13}V${Y + H - 5}A5 5 0 0 1 ${X + W - 5} ${Y + H}H${X + 5}A5 5 0 0 1 ${X} ${Y + H - 5}V${Y + 5}A5 5 0 0 1 ${X + 5} ${Y}Z`],
    ["Éventail", `M${CX} ${Y + H}L${X} ${Y + 22}A26 26 0 0 1 ${X + W} ${Y + 22}Z`],
  ];
  NOUV.forEach(([nom, d]) => C.liste.push({ n: C.liste.length + 1, nom, d, rot: 0, ombre: 0, nouv: 1 }));
})();
