/* 28/11 nuit · les 102 en-têtes sans cadre de la planche cent-entetes.html, en données (même dessin, mêmes numéros).
   CENT_ENTETES.liste = [{ n, nom, d (chemin SVG dans la case 44 × 54 à x 8, y 11), rot, ombre }] ; .svg(d, ombre) = la petite icône. */
(() => {
const PHOTO = new URL("../../loginail-site/exemple-dilerna/beige-coffin.webp", document.currentScript ? document.currentScript.src : location.href).href;
/* la case de la photo dans l'icône : x 8, y 11, 44 × 54 (comme dans le studio) */
const X = 8, Y = 11, W = 44, H = 54, CX = 30, CY = 38, f = v => +v.toFixed(2);
/* ---- outils de formes (chemins SVG) ---- */
const rr = (x, y, w, h, r) => { const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r];
  return `M${x + a} ${y}H${x + w - b}${b ? `A${b} ${b} 0 0 1 ${x + w} ${y + b}` : ""}V${y + h - c}${c ? `A${c} ${c} 0 0 1 ${x + w - c} ${y + h}` : ""}H${x + d}${d ? `A${d} ${d} 0 0 1 ${x} ${y + h - d}` : ""}V${y + a}${a ? `A${a} ${a} 0 0 1 ${x + a} ${y}` : ""}Z`; };
const el = (cx, cy, rx, ry) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 0 ${cx + rx} ${cy}A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}Z`;
const pol = (fn, n = 160, cx = CX, cy = CY) => "M" + Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, [x, y] = fn(t); return `${f(cx + x)} ${f(cy + y)}`; }).join("L") + "Z";
const arche = (x, y, w, h, ry = w / 2, rb = 3) => `M${x} ${y + h - rb}V${y + ry}A${w / 2} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - rb}${rb ? `A${rb} ${rb} 0 0 1 ${x + w - rb} ${y + h}` : ""}H${x + rb}${rb ? `A${rb} ${rb} 0 0 1 ${x} ${y + h - rb}` : ""}Z`;
const ogive = (x, y, w, h, k = .55) => `M${x} ${y + h}V${y + h * (1 - k) + w * .1}Q${x} ${y + w * .3} ${x + w / 2} ${y}Q${x + w} ${y + w * .3} ${x + w} ${y + h * (1 - k) + w * .1}V${y + h}Z`;
const superE = (a, b, m) => pol(t => { const c = Math.cos(t), s = Math.sin(t); return [a * Math.sign(c) * Math.abs(c) ** (2 / m), b * Math.sign(s) * Math.abs(s) ** (2 / m)]; });
const blob = (a, b, h) => pol(t => { let r = 1; h.forEach(([k, amp, ph]) => r += amp * Math.cos(k * t + ph)); return [a * r * Math.cos(t), b * r * Math.sin(t)]; });
const polyR = (pts, rad) => { const n = pts.length; let d = ""; for (let i = 0; i < n; i++) { const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const v1 = [p0[0] - p1[0], p0[1] - p1[1]], v2 = [p2[0] - p1[0], p2[1] - p1[1]], l1 = Math.hypot(...v1), l2 = Math.hypot(...v2), r = Math.min(rad, l1 / 2, l2 / 2);
    const a = [p1[0] + v1[0] / l1 * r, p1[1] + v1[1] / l1 * r], b = [p1[0] + v2[0] / l2 * r, p1[1] + v2[1] / l2 * r];
    d += (i ? "L" : "M") + `${f(a[0])} ${f(a[1])}Q${f(p1[0])} ${f(p1[1])} ${f(b[0])} ${f(b[1])}`; } return d + "Z"; };
const reg = (n, rx, ry, rot = -Math.PI / 2) => Array.from({ length: n }, (_, i) => { const t = rot + i / n * Math.PI * 2; return [CX + rx * Math.cos(t), CY + ry * Math.sin(t)]; });
const tourne = (d, deg) => ({ d, rot: deg });
const multi = (...ds) => ({ d: ds.join(" ") });
/* ---- les 100 ---- */
const F = [
 ["Les carrés et rectangles", [
  ["Carré", rr(X, Y, W, H, 4), 1], ["Carré net", rr(X, Y, W, H, 0)], ["Carré très doux", rr(X, Y, W, H, 8)], ["Carré galet", rr(X, Y, W, H, 12)],
  ["Rectangle étroit", rr(12, Y, 36, H, 4)], ["Rectangle très étroit", rr(16, Y, 28, H, 4)], ["Rectangle court", rr(X, 18, W, 40, 4)], ["Carré parfait", rr(X, 16, W, 44, 4)],
  ["Petit rectangle", rr(13, 15, 34, 46, 3)], ["Grand rectangle", rr(5, 9, 50, 58, 4)], ["Carré coins pointus en bas", rr(X, Y, W, H, [8, 8, 0, 0])], ["Carré arrondi en bas", rr(X, Y, W, H, [0, 0, 10, 10])],
 ]],
 ["Les arches", [
  ["Arche", arche(X, Y, W, H), 1], ["Arche douce", arche(X, Y, W, H, 14)], ["Arche basse", arche(X, Y, W, H, 9)], ["Arche étroite", arche(12, Y, 36, H)],
  ["Arche très étroite", arche(15, Y, 30, H)], ["Arche courte", arche(X, 17, W, 46)], ["Arche bas arrondi", arche(X, Y, W, H, 22, 9)], ["Arche bas net", arche(X, Y, W, H, 22, 0)],
  ["Arche pointue", ogive(X, Y, W, H)], ["Arche pointue douce", ogive(X, Y, W, H, .42)], ["Arche inversée", `M${X} ${Y + 3}A3 3 0 0 1 ${X + 3} ${Y}H${X + W - 3}A3 3 0 0 1 ${X + W} ${Y + 3}V${Y + H - 22}A22 22 0 0 1 ${X} ${Y + H - 22}Z`],
  ["Demi-arche gauche", rr(X, Y, W, H, [22, 4, 4, 4])], ["Demi-arche droite", rr(X, Y, W, H, [4, 22, 4, 4])], ["Double arche", multi(arche(X, Y, 20.5, H, 10.25), arche(X + 23.5, Y, 20.5, H, 10.25))],
 ]],
 ["Les ovales et les ronds", [
  ["Ovale", el(CX, CY, 22, 27), 1], ["Ovale fin", el(CX, CY, 18, 27)], ["Ovale très fin", el(CX, CY, 15, 27)], ["Ovale rond", el(CX, CY, 22, 24)],
  ["Œuf", pol(t => [22 * Math.cos(t) * (1 + .08 * Math.sin(t)), 27 * Math.sin(t)])], ["Œuf inversé", pol(t => [22 * Math.cos(t) * (1 - .08 * Math.sin(t)), 27 * Math.sin(t)])],
  ["Rond", el(CX, CY, 21, 21)], ["Grand rond", el(CX, CY, 24, 24)], ["Petit rond", el(CX, CY, 17, 17)], ["Ovale couché", el(CX, CY, 24, 19)],
  ["Ovale penché", tourne(el(CX, CY, 20, 26), -8)], ["Ovale en haut", el(CX, 32, 22, 21)], ["Demi-ovale", `M${X} ${CY}A22 27 0 0 1 ${X + W} ${CY}V${Y + H}H${X}Z`], ["Lentille", `M${CX} ${Y}Q${X + W + 6} ${CY} ${CX} ${Y + H}Q${X - 6} ${CY} ${CX} ${Y}Z`],
 ]],
 ["Les coins qui changent", [
  ["Feuille", rr(X, Y, W, H, [18, 2, 18, 2])], ["Feuille inversée", rr(X, Y, W, H, [2, 18, 2, 18])], ["Pétale", rr(X, Y, W, H, [22, 22, 22, 2])], ["Pétale inversé", rr(X, Y, W, H, [2, 22, 22, 22])],
  ["Coin haut gauche", rr(X, Y, W, H, [16, 3, 3, 3])], ["Coin haut droit", rr(X, Y, W, H, [3, 16, 3, 3])], ["Coin bas droit", rr(X, Y, W, H, [3, 3, 16, 3])], ["Coin bas gauche", rr(X, Y, W, H, [3, 3, 3, 16])],
  ["Goutte", rr(X, 16, W, 44, [22, 22, 22, 0])], ["Onglet", rr(X, Y, W, H, [10, 10, 2, 2])], ["Coins coupés fins", polyR([[X + 5, Y], [X + W - 5, Y], [X + W, Y + 5], [X + W, Y + H - 5], [X + W - 5, Y + H], [X + 5, Y + H], [X, Y + H - 5], [X, Y + 5]], 1)],
  ["Coins coupés doux", polyR([[X + 9, Y], [X + W - 9, Y], [X + W, Y + 9], [X + W, Y + H - 9], [X + W - 9, Y + H], [X + 9, Y + H], [X, Y + H - 9], [X, Y + 9]], 3)],
  ["Coins creusés", `M${X + 6} ${Y}H${X + W - 6}A6 6 0 0 0 ${X + W} ${Y + 6}V${Y + H - 6}A6 6 0 0 0 ${X + W - 6} ${Y + H}H${X + 6}A6 6 0 0 0 ${X} ${Y + H - 6}V${Y + 6}A6 6 0 0 0 ${X + 6} ${Y}Z`],
  ["Coins en escalier", polyR([[X + 6, Y], [X + W - 6, Y], [X + W - 6, Y + 3], [X + W, Y + 3], [X + W, Y + H - 3], [X + W - 6, Y + H - 3], [X + W - 6, Y + H], [X + 6, Y + H], [X + 6, Y + H - 3], [X, Y + H - 3], [X, Y + 3], [X + 6, Y + 3]], 1)],
 ]],
 ["Les formes douces", [
  ["Coussin doux", superE(22, 27, 4)], ["Coussin plat", superE(22, 27, 6)], ["Coussin rond", superE(22, 27, 3)], ["Coussin très carré", superE(22, 27, 10)],
  ["Galet", blob(21, 26, [[2, .05, .3], [3, .03, 1]])], ["Galet penché", blob(21, 26, [[2, .07, 1.2], [3, .025, .2]])], ["Nuage doux", blob(21, 25, [[5, .035, 0]])], ["Vague douce", blob(21, 26, [[3, .045, .5]])],
  ["Bulle", blob(21, 25, [[1, .06, 1.57], [2, .03, 0]])], ["Pierre", blob(21, 26, [[2, .06, 2], [4, .025, .7]])], ["Coquillage", pol(t => { const r = 1 + .06 * Math.cos(9 * t) * Math.max(0, -Math.sin(t)); return [22 * r * Math.cos(t), 27 * r * Math.sin(t)]; })],
  ["Cœur doux", pol(t => { const x = 16 * Math.sin(t) ** 3, y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); return [x * 1.38, (y + 1.5) * 1.62]; })],
 ]],
 ["Les formes géométriques douces", [
  ["Hexagone doux", polyR(reg(6, 23, 28, 0), 5)], ["Hexagone debout", polyR(reg(6, 23, 28), 5)], ["Octogone doux", polyR(reg(8, 24, 29, Math.PI / 8), 4)], ["Losange doux", polyR(reg(4, 26, 31), 7)],
  ["Bouclier", `M${X} ${Y + 4}Q${X} ${Y} ${X + 4} ${Y}H${X + W - 4}Q${X + W} ${Y} ${X + W} ${Y + 4}V${Y + 30}Q${X + W} ${Y + 46} ${CX} ${Y + H}Q${X} ${Y + 46} ${X} ${Y + 30}Z`],
  ["Écusson", `M${X} ${Y + 4}Q${X} ${Y} ${X + 4} ${Y}H${X + W - 4}Q${X + W} ${Y} ${X + W} ${Y + 4}V${Y + H - 14}Q${X + W} ${Y + H} ${CX} ${Y + H}Q${X} ${Y + H} ${X} ${Y + H - 14}Z`],
  ["Pentagone doux", polyR(reg(5, 25, 30), 5)], ["Triangle doux", polyR([[CX, Y], [X + W + 2, Y + H], [X - 2, Y + H]], 7)], ["Diamant", polyR([[X + 8, Y], [X + W - 8, Y], [X + W, Y + 14], [CX, Y + H], [X, Y + 14]], 3)],
  ["Étiquette", polyR([[X, Y + 10], [CX, Y], [X + W, Y + 10], [X + W, Y + H], [X, Y + H]], 4)], ["Maison", polyR([[X, Y + 16], [CX, Y], [X + W, Y + 16], [X + W, Y + H], [X, Y + H]], 3)],
  ["Fenêtre ronde haute", `M${X} ${Y + H}V${Y + 22}A22 22 0 0 1 ${X + W} ${Y + 22}V${Y + H}Z`],
 ]],
 ["Les mises en scène", [
  ["Carré penché à gauche", tourne(rr(X + 2, Y + 2, W - 4, H - 4, 4), -4)], ["Carré penché à droite", tourne(rr(X + 2, Y + 2, W - 4, H - 4, 4), 4)], ["Arche penchée", tourne(arche(X + 2, Y + 2, W - 4, H - 4), -4)],
  ["Ovale penché droite", tourne(el(CX, CY, 20, 26), 8)], ["Duo", multi(rr(X, Y, 20.5, H, 4), rr(X + 23.5, Y, 20.5, H, 4))], ["Duo arches", multi(arche(X, Y, 20.5, H), arche(X + 23.5, Y, 20.5, H))],
  ["Trio", multi(rr(X, Y, 13.3, H, 3), rr(X + 15.3, Y, 13.4, H, 3), rr(X + 30.7, Y, 13.3, H, 3))], ["Mosaïque", multi(rr(X, Y, 20.5, 25.5, 3), rr(X + 23.5, Y, 20.5, 25.5, 3), rr(X, Y + 28.5, 20.5, 25.5, 3), rr(X + 23.5, Y + 28.5, 20.5, 25.5, 3))],
  ["Grande + petite", multi(rr(X, Y, 30, H, 4), rr(X + 33, Y + 26, 11, 28, 3))], ["Deux étages", multi(rr(X, Y, W, 31, 4), rr(X, Y + 34, W, 20, 4))], ["Rond + carré", multi(rr(X, Y, W, H - 12, 4), el(X + W - 9, Y + H - 9, 9, 9))],
  ["Bande", rr(X - 8, 20, W + 16, 36, 0)], ["Bande douce", rr(X - 2, 20, W + 4, 36, 10)], ["Superposées", multi(rr(X + 6, Y, W - 6, H - 8, 4), rr(X, Y + 8, W - 6, H - 8, 4))],
 ]],
 ["Les variantes des 3 gardées", [
  ["Carré + ombre portée", rr(X, Y, W, H, 4), 0, "ombre"], ["Carré décalé à gauche", rr(X - 3, Y, W - 4, H, 4)], ["Carré décalé à droite", rr(X + 7, Y, W - 4, H, 4)],
  ["Ovale + ombre portée", el(CX, CY, 22, 27), 0, "ombre"], ["Ovale décalé", el(CX - 3, CY, 20, 27)], ["Arche + ombre portée", arche(X, Y, W, H), 0, "ombre"], ["Arche décalée", arche(X - 2, Y, W - 4, H)],
  ["Carré flottant", rr(X + 3, Y + 3, W - 6, H - 6, 6), 0, "flotte"], ["Ovale flottant", el(CX, CY, 20, 25), 0, "flotte"], ["Arche flottante", arche(X + 3, Y + 3, W - 6, H - 6), 0, "flotte"],
 ]],
];
let n = 0;
const svg = (d, ombre) => { const id = "s" + (++n), D = typeof d === "string" ? { d } : d, tr = D.rot ? ` transform="rotate(${D.rot} ${CX} ${CY})"` : "";
  const sh = ombre === "ombre" ? `<path d="${D.d}" fill="#3C1E28" opacity=".22" transform="translate(3 3)"/>` : ombre === "flotte" ? `<ellipse cx="${CX}" cy="${Y + H + 1}" rx="17" ry="2.2" fill="#3C1E28" opacity=".18"/>` : "";
  return `<svg viewBox="-3 -3 66 116" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="c${id}"><rect width="60" height="110" rx="9"/></clipPath><clipPath id="p${id}"><path d="${D.d}"${tr}/></clipPath>
    <filter id="o${id}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2.2" stdDeviation="1.8" flood-color="#3C1E28" flood-opacity=".32"/></filter></defs>
    <g clip-path="url(#c${id})"><rect width="60" height="110" fill="#FAF7F4"/><g${tr}>${sh}</g>
      <g filter="url(#o${id})"><image href="${PHOTO}" x="-2" y="3" width="64" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#p${id})"/></g>
      <rect x="8" y="70" width="44" height="34" rx="5" fill="#fff" stroke="#EDE6E0" stroke-width=".6"/>
      <rect x="16" y="76" width="28" height="4" rx="1.4" fill="#1E1C1B"/><rect x="21" y="83" width="18" height="1.6" rx=".8" fill="#CFC8C2"/><rect x="18" y="93" width="24" height="6" rx="3" fill="#1E1C1B"/></g>
    <rect x="23" y="3" width="14" height="3.4" rx="1.7" fill="#1E1C1B"/><rect width="60" height="110" rx="9" fill="none" stroke="#1E1C1B" stroke-width="2.2"/></svg>`; };
  const liste = []; F.forEach(([fam, L]) => L.forEach(([nom, d, garde, ombre]) => { const D = typeof d === "string" ? { d } : d; liste.push({ n: liste.length + 1, nom, d: D.d, rot: D.rot || 0, ombre }); }));
  window.CENT_ENTETES = { liste, svg, X, Y, W, H };
})();
