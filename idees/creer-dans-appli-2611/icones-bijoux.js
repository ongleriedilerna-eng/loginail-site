/* 28/11 · Les ICÔNES des 6 BIJOUX (Marie : « Oui, les icônes »), dans le style validé pour les en-têtes (D135 point 8, thème « frenchnude ») :
   un petit téléphone au trait noir, la vraie photo nude dedans, et le bijou dessiné PAR-DESSUS — on voit tout de suite ce qu'il ajoute.
   ICONES_BIJOUX.svg(cle) → le dessin. Clés : xperles, xbracelet, xsusp, zdisco, zbulles, etoiles. */
(() => {
  const IMG = n => new URL(`../../loginail-site/exemple-dilerna/${n}`, document.currentScript ? document.currentScript.src : location.href).href;
  const PHOTO = IMG("beige-coffin.webp");
  const NOIR = "#1E1C1B", ROSE = "#F2A5BF", ROSE2 = "#E0457B", OR = "#E6C47E", PERLE = "#FFFFFF";
  /* petits charms dessinés : cœur, étoile, cerise, rond */
  const coeur = (x, y, s, c = ROSE) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 3 C-4 -1 -4 -5 -1.6 -5 C-.6 -5 0 -4.2 0 -3.6 C0 -4.2 .6 -5 1.6 -5 C4 -5 4 -1 0 3Z" fill="${c}" stroke="#fff" stroke-width=".5"/>`;
  const etoile = (x, y, r, c = "#fff") => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${c}"/>`;
  const rond = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width=".5"/>`;
  const perles = (x, y0, y1, pas = 3.6, r = 1.25) => { let s = ""; for (let y = y0; y <= y1; y += pas) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${PERLE}"/>`; return s; };
  const DESSINS = {
    /* Rideau de perles : des fils de perles qui tombent sur les côtés */
    xperles: () => `<g filter="url(#ombre)">${[[5, 46], [9.5, 30], [14, 54], [18.5, 22], [41.5, 26], [46, 58], [50.5, 34], [55, 48]].map(([x, l]) => perles(x, 2, l)).join("")}</g>`,
    /* Bracelet de charms : une chaîne dorée en arc, 5 charms qui pendent */
    xbracelet: () => { const pts = [8, 19, 30, 41, 52].map(x => [x, 8 + 22 * (1 - Math.pow((x - 30) / 26, 2))]);
      return `<path d="M-2 6 Q30 52 62 6" fill="none" stroke="${OR}" stroke-width="1.6" stroke-dasharray="1.6 1.4" stroke-linecap="round" filter="url(#ombre)"/>
        <g filter="url(#ombre)">${pts.map(([x, y], i) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 5}" stroke="${OR}" stroke-width=".8"/>` + [coeur(x, y + 8, .9), rond(x, y + 8, 2.6, OR), etoile(x, y + 8.5, 3.6, "#fff"), rond(x, y + 8, 2.6, ROSE), coeur(x, y + 8, .9, "#fff")][i]).join("")}</g>`; },
    /* Charms suspendus : 3 fils fins, 3 gros charms à des hauteurs différentes */
    xsusp: () => `<g filter="url(#ombre)">${[[13, 26], [30, 44], [47, 18]].map(([x, l]) => `<line x1="${x}" y1="0" x2="${x}" y2="${l}" stroke="#fff" stroke-width=".7"/>`).join("")}
      ${coeur(13, 30, 1.35)}${rond(30, 48.5, 4.2, ROSE)}<circle cx="28.6" cy="47" r="1.2" fill="#fff" opacity=".8"/>${etoile(47, 23, 5.2, OR)}</g>`,
    /* Boule disco : la boule en haut, ses rayons, des éclats */
    zdisco: () => `<g opacity=".55">${[-62, -40, -20, 0, 20, 40, 62].map(a => `<path d="M30 16 L${30 + Math.sin(a * Math.PI / 180) * 90 - 3} ${16 + Math.cos(a * Math.PI / 180) * 90} L${30 + Math.sin(a * Math.PI / 180) * 90 + 3} ${16 + Math.cos(a * Math.PI / 180) * 90}Z" fill="#fff" opacity=".45"/>`).join("")}</g>
      <line x1="30" y1="0" x2="30" y2="8" stroke="#fff" stroke-width=".8"/>
      <circle cx="30" cy="16" r="8.5" fill="url(#disco)" stroke="#fff" stroke-width=".6" filter="url(#ombre)"/>
      <g stroke="rgba(30,28,27,.35)" stroke-width=".45" fill="none"><path d="M21.5 16 H38.5 M22.6 11.6 H37.4 M22.6 20.4 H37.4 M30 7.5 V24.5"/><ellipse cx="30" cy="16" rx="4.4" ry="8.5"/></g>
      ${etoile(12, 40, 3.2)}${etoile(49, 52, 2.6)}${etoile(44, 32, 1.8)}${etoile(17, 62, 2)}`,
    /* Bulles de charms : des bulles transparentes, un charm dans chacune */
    zbulles: () => [[16, 22, 9, coeur(16, 23, 1)], [43, 36, 10.5, etoile(43, 36, 4.4, OR)], [20, 58, 8, rond(20, 58, 3, ROSE)], [46, 70, 6.5, coeur(46, 71, .75, "#fff")]].map(([x, y, r, ch]) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#bulle)" stroke="rgba(255,255,255,.95)" stroke-width=".8"/>${ch}<path d="M${x - r * .55} ${y - r * .35} A${r * .7} ${r * .7} 0 0 1 ${x - r * .1} ${y - r * .7}" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>`).join(""),
    /* Étoiles qui brillent : des étincelles blanches de toutes les tailles */
    etoiles: () => `<g filter="url(#halo)">${[[14, 16, 6], [44, 12, 3.6], [36, 34, 7.5], [11, 46, 3.4], [50, 54, 4.6], [22, 72, 5], [47, 84, 2.8]].map(([x, y, r]) => etoile(x, y, r)).join("")}</g>`,
  };
  let n = 0;
  const svg = cle => { const id = "ib" + (++n), d = DESSINS[cle]; if (!d) return "";
    return `<svg viewBox="-3 -3 66 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
      <pattern id="ph${id}" patternUnits="userSpaceOnUse" x="0" y="0" width="60" height="110"><image href="${PHOTO}" x="0" y="-42" width="60" height="152" preserveAspectRatio="xMidYMid slice"/></pattern>
      <clipPath id="cl${id}"><rect width="60" height="110" rx="9"/></clipPath>
      <radialGradient id="disco${id}" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#C9C3C0"/><stop offset="1" stop-color="#8E8682"/></radialGradient>
      <radialGradient id="bulle${id}" cx=".35" cy=".3"><stop offset="0" stop-color="rgba(255,255,255,.55)"/><stop offset="1" stop-color="rgba(255,220,235,.18)"/></radialGradient>
      <filter id="ombre${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".8" stdDeviation=".7" flood-color="#000" flood-opacity=".35"/></filter>
      <filter id="halo${id}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="1.2" flood-color="#FFC9DC" flood-opacity=".95"/></filter></defs>
      <g clip-path="url(#cl${id})"><rect width="60" height="110" fill="url(#ph${id})"/><rect width="60" height="110" fill="rgba(30,20,15,.12)"/>${d().replace(/url\(#(ombre|halo|disco|bulle)\)/g, `url(#$1${id})`)}</g>
      <rect x="23" y="3" width="14" height="3.4" rx="1.7" fill="${NOIR}"/>
      <rect width="60" height="110" rx="9" fill="none" stroke="${NOIR}" stroke-width="2.2"/></svg>`; };
  window.ICONES_BIJOUX = { svg };
})();
