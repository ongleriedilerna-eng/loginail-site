/* 27/11 · Les ICÔNES des 6 en-têtes (Marie : « faut qu'on fasse nous-mêmes une sorte de dessin […] des jolies icônes pour chaque en-tête »).
   Chaque icône = un petit téléphone dessiné, au format téléphone (rectangle en hauteur), qui montre EN ENTIER où vont la photo, le nom et la carte.
   On voit la différence d'un coup d'œil, même quand la photo est la même partout.
   ICONES_ENTETES.svg(cle) → le dessin ; ICONES_ENTETES.liste → l'ordre D127. */
(() => {
  const BASE = { cadre: "#2B1D20", creme: "#F7EFE9", vague: "#EBB3C5", carte: "#F7DDE5", nom: "#8A2846", gris: "#C9B9B4", bouton: "#C83C6E", blanc: "#fff" };
  /* la photo : un fond sombre rose-bordeaux avec 3 ongles en amande qui brillent */
  let C = BASE;
  const photo0 = (id) => `<linearGradient id="ph${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A2630"/><stop offset=".55" stop-color="#7E3149"/><stop offset="1" stop-color="#C8607F"/></linearGradient>
    <g id="ongles${id}"><g fill="#F6C6D4" opacity=".9"><ellipse cx="0" cy="0" rx="4.2" ry="9" transform="rotate(-28)"/><ellipse cx="9" cy="-3" rx="4.2" ry="9.5" transform="rotate(-22 9 -3)"/><ellipse cx="18" cy="-1" rx="4" ry="8.6" transform="rotate(-16 18 -1)"/></g>
    <g fill="#fff" opacity=".75"><ellipse cx="-1.5" cy="-3" rx="1" ry="3.6" transform="rotate(-28 -1.5 -3)"/><ellipse cx="7.6" cy="-6" rx="1" ry="3.8" transform="rotate(-22 7.6 -6)"/><ellipse cx="16.8" cy="-4" rx="1" ry="3.4" transform="rotate(-16 16.8 -4)"/></g></g>`;
  const fond = () => `<rect width="60" height="120" fill="${C.creme}"/><path d="M-6 26 C 14 8, 30 46, 66 20" fill="none" stroke="${C.vague}" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M-6 104 C 18 86, 38 122, 66 98" fill="none" stroke="${C.vague}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  /* le nom (une barre forte), une petite ligne, les étoiles, le bouton « Réserver » */
  const texte = (x, y, w, clair) => { const cx = x + w / 2;
    return `<rect x="${cx - w * .32}" y="${y}" width="${w * .64}" height="4.4" rx="1.4" fill="${clair ? C.blanc : C.nom}"/>
      <rect x="${cx - w * .22}" y="${y + 7}" width="${w * .44}" height="1.8" rx=".9" fill="${clair ? "rgba(255,255,255,.7)" : C.gris}"/>
      <g fill="${clair ? "#FFD6E3" : C.bouton}" opacity=".85">${[-6, -3, 0, 3, 6].map(d => `<circle cx="${cx + d}" cy="${y + 12.5}" r="1"/>`).join("")}</g>`; };
  const bouton = (cx, y, w = 26) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="6.4" rx="3.2" fill="${C.bouton}"/><rect x="${cx - w / 4}" y="${y + 2.6}" width="${w / 2}" height="1.2" rx=".6" fill="#fff" opacity=".85"/>`;
  const DESSINS = {
    /* 22 · Sans carré : la photo prend tout le haut, le nom posé dessus */
    hsans: id => `<rect width="60" height="120" fill="${C.creme}"/><rect width="60" height="80" fill="url(#ph${id})"/><use href="#ongles${id}" transform="translate(20 34) scale(1.25)"/>
      <rect x="13" y="55" width="34" height="4" rx="2" fill="#fff" opacity=".92"/>${texte(0, 62, 60, true)}${bouton(30, 92, 30)}`,
    /* 40 · Feuille du bas : photo en grand, une feuille blanche arrondie qui monte du bas (comme sur iPhone) */
    wfeuille: id => `<rect width="60" height="120" fill="url(#ph${id})"/><use href="#ongles${id}" transform="translate(20 38) scale(1.25)"/>
      <path d="M0 74 Q0 66 8 66 H52 Q60 66 60 74 V120 H0Z" fill="${C.carte}"/><rect x="25" y="69" width="10" height="1.6" rx=".8" fill="${C.gris}"/>${texte(0, 76, 60)}${bouton(30, 98, 30)}`,
    /* 59 · Bandeau : la photo en bande tout en haut, coupée droit, la carte dessous */
    bandeau: id => `<rect width="60" height="120" fill="${C.carte}"/><rect width="60" height="54" fill="url(#ph${id})"/><use href="#ongles${id}" transform="translate(20 30) scale(1.05)"/>
      <rect y="54" width="60" height="2" fill="${C.bouton}" opacity=".5"/>${texte(0, 66, 60)}${bouton(30, 88, 30)}<rect x="12" y="102" width="36" height="1.8" rx=".9" fill="${C.gris}"/><rect x="16" y="107" width="28" height="1.8" rx=".9" fill="${C.gris}"/>`,
    /* 23 · Photo encadrée : le fond se voit, la photo dans un cadre blanc arrondi, la carte dessous */
    cadre: id => `${fond()}<rect x="8" y="13" width="44" height="50" rx="5" fill="url(#ph${id})" stroke="#fff" stroke-width="2.6"/><use href="#ongles${id}" transform="translate(20 41) scale(1.05)"/>
      <rect x="8" y="68" width="44" height="40" rx="6" fill="${C.carte}"/>${texte(8, 74, 44)}${bouton(30, 95, 26)}`,
    /* 21 · Arche : le fond se voit, la photo en forme d'arche */
    harche: id => `${fond()}<path d="M10 64 V32 A20 20 0 0 1 50 32 V64 Z" fill="url(#ph${id})" stroke="#fff" stroke-width="2.6"/><use href="#ongles${id}" transform="translate(20 44) scale(1.05)"/>
      <rect x="8" y="69" width="44" height="39" rx="6" fill="${C.carte}"/>${texte(8, 75, 44)}${bouton(30, 96, 26)}`,
    /* 58 · Médaillon : le fond se voit, la photo dans un ovale, comme un bijou */
    medaillon: id => `${fond()}<ellipse cx="30" cy="38" rx="18" ry="23" fill="url(#ph${id})" stroke="#fff" stroke-width="2.6"/><ellipse cx="30" cy="38" rx="21.5" ry="26.5" fill="none" stroke="${C.bouton}" stroke-width=".8" opacity=".6"/><use href="#ongles${id}" transform="translate(21 41) scale(.95)"/>
      <rect x="8" y="69" width="44" height="39" rx="6" fill="${C.carte}"/>${texte(8, 75, 44)}${bouton(30, 96, 26)}`,
    /* Cachet et étoiles : la photo prend tout, un grand rond rose posé au milieu avec le nom, des étoiles autour */
    wcachet2: id => `<rect width="60" height="120" fill="url(#ph${id})"/><use href="#ongles${id}" transform="translate(20 100) scale(1.05)"/>
      <circle cx="30" cy="60" r="21" fill="${C.carte}" stroke="#fff" stroke-width="1.6"/>${texte(9, 49, 42)}${bouton(30, 67, 22)}
      <g fill="#fff">${[[9, 22, 2.6], [50, 30, 2], [12, 90, 2], [49, 96, 2.8], [44, 12, 1.6]].map(([x, y, r]) => `<path d="M${x} ${y - r * 1.6} Q${x} ${y} ${x + r * 1.6} ${y} Q${x} ${y} ${x} ${y + r * 1.6} Q${x} ${y} ${x - r * 1.6} ${y} Q${x} ${y} ${x} ${y - r * 1.6}Z"/>`).join("")}</g>`,
    /* 28/11 · Photo ronde (« bulles », venue de ses looks) : la photo dans un grand rond, des bulles autour, la carte dessous */
    bulles: id => `${fond()}<circle cx="30" cy="36" r="21" fill="url(#ph${id})" stroke="#fff" stroke-width="2.6"/><use href="#ongles${id}" transform="translate(21 40) scale(.95)"/>
      <g fill="rgba(255,255,255,.55)" stroke="#fff" stroke-width=".7">${[[8, 14, 4], [52, 20, 3.2], [50, 52, 4.4], [9, 54, 2.6], [44, 8, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
      <rect x="8" y="64" width="44" height="44" rx="6" fill="${C.carte}"/>${texte(8, 71, 44)}${bouton(30, 93, 26)}`,
    /* 28/11 · En direct (« live », venue de ses looks) : la photo encadrée comme un live Instagram — « EN DIRECT », des commentaires, des cœurs */
    live: id => `${fond()}<rect x="8" y="13" width="44" height="50" rx="5" fill="url(#ph${id})" stroke="#fff" stroke-width="2.6"/><use href="#ongles${id}" transform="translate(20 41) scale(1.05)"/>
      <rect x="11" y="16" width="15" height="5" rx="1.6" fill="#E0457B"/><circle cx="13.4" cy="18.5" r=".9" fill="#fff"/><rect x="15.2" y="17.8" width="9" height="1.4" rx=".7" fill="#fff"/>
      <g fill="rgba(255,255,255,.85)"><rect x="11" y="45" width="18" height="3.6" rx="1.8"/><rect x="11" y="50" width="13" height="3.6" rx="1.8"/><rect x="11" y="55" width="16" height="3.6" rx="1.8"/></g>
      <g fill="#F2A5BF">${[[46, 56, .7], [48, 49, .55], [45, 43, .45]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 3 C-4 -1 -4 -5 -1.6 -5 C-.6 -5 0 -4.2 0 -3.6 C0 -4.2 .6 -5 1.6 -5 C4 -5 4 -1 0 3Z"/>`).join("")}</g>
      <rect x="8" y="68" width="44" height="40" rx="6" fill="${C.carte}"/>${texte(8, 74, 44)}${bouton(30, 95, 26)}`,
    /* 28/11 · Réactions (« xreac », venue de ses looks) : la photo encadrée, une barre de réactions en haut, des emojis qui s'envolent */
    xreac: id => `${fond()}<rect x="8" y="13" width="44" height="50" rx="5" fill="url(#ph${id})" stroke="#fff" stroke-width="2.6"/><use href="#ongles${id}" transform="translate(20 41) scale(1.05)"/>
      <rect x="12" y="17" width="36" height="7" rx="3.5" fill="rgba(255,255,255,.92)"/>
      ${[["#F2A5BF", 17], ["#E6C47E", 23.5], ["#E0457B", 30], ["#B58BD6", 36.5], ["#EE9F86", 43]].map(([c, x]) => `<circle cx="${x}" cy="20.5" r="2.1" fill="${c}"/>`).join("")}
      <circle cx="38" cy="33" r="2.6" fill="#E0457B" opacity=".9"/><circle cx="43" cy="40" r="2" fill="#E6C47E" opacity=".9"/><circle cx="35" cy="44" r="1.6" fill="#F2A5BF" opacity=".9"/>
      <rect x="8" y="68" width="44" height="40" rx="6" fill="${C.carte}"/>${texte(8, 74, 44)}${bouton(30, 95, 26)}`,
    /* Magazine : la photo en haut comme une couverture (ville à gauche, « N° 1 » à droite), la carte dessous */
    magazine: id => `<rect width="60" height="120" fill="${C.creme}"/><rect width="60" height="64" fill="url(#ph${id})"/><use href="#ongles${id}" transform="translate(20 40) scale(1.05)"/>
      <rect x="5" y="11" width="18" height="1.8" rx=".9" fill="#fff" opacity=".9"/><text x="55" y="13.6" text-anchor="end" font-family="Georgia,serif" font-size="5.4" font-style="italic" fill="#fff">N°1</text><rect x="5" y="16" width="50" height=".6" fill="#fff" opacity=".6"/>
      <rect x="6" y="60" width="48" height="50" rx="6" fill="${C.carte}"/>${texte(6, 67, 48)}${bouton(30, 90, 26)}`,
  };
  /* 27/11 · IDÉES DE STYLE (Marie : « la photo, c'est une photo à la con […] c'est trop rose […] génère des images, je te dis ce que je veux pas, quelle couleur ») */
  const pict = (st, op = 1) => `<g fill="none" stroke="${st}" stroke-width="1.3" stroke-linejoin="round" opacity="${op}"><rect x="-4" y="-8" width="26" height="18" rx="2.5"/><circle cx="3" cy="-3" r="2.2"/><path d="M-4 8 L5 0 L10 5 L14 2 L22 9"/></g>`;
  const vraiePhoto = (img, dy = 0, h = 120) => id => `<pattern id="ph${id}" patternUnits="userSpaceOnUse" x="0" y="0" width="60" height="120"><image href="${img}" x="0" y="${dy}" width="60" height="${h}" preserveAspectRatio="xMidYMid slice"/></pattern><g id="ongles${id}"></g>`;
  const IMG = n => new URL(`../../loginail-site/exemple-dilerna/${n}`, document.currentScript ? document.currentScript.src : location.href).href;
  const THEMES = {
    actuel: { nom: "Aujourd'hui", photo: photo0 },
    croquis: { nom: "Croquis noir et blanc", c: { cadre: "#1E1C1B", creme: "#FFFFFF", vague: "#E4E0DC", carte: "#F3F1EF", nom: "#1E1C1B", gris: "#C8C3BF", bouton: "#1E1C1B", blanc: "#1E1C1B" },
      photo: id => `<linearGradient id="ph${id}"><stop stop-color="#E7E3DF"/></linearGradient><g id="ongles${id}">${pict("#9A928C")}</g>` },
    french: { nom: "Vraie photo · french", c: { cadre: "#1E1C1B", creme: "#FAF7F4", vague: "#E9E1DA", carte: "#FFFFFF", nom: "#1E1C1B", gris: "#CFC8C2", bouton: "#1E1C1B", blanc: "#fff" },
      photo: vraiePhoto(IMG("french-lait.webp")) },
    nude: { nom: "Nude chic", c: { cadre: "#3B2F2A", creme: "#F3EBE3", vague: "#DCCBBB", carte: "#FBF7F2", nom: "#4A3A31", gris: "#CDBFB2", bouton: "#8C6F5E", blanc: "#fff" },
      photo: vraiePhoto(IMG("beige-coffin.webp"), -46, 160) },   /* on remonte la photo : les ongles, pas le fond noir */
    /* 27/11 · Marie : « tu fais la 2, mais avec la photo de la 3 » → le noir et blanc propre de la 2 + la vraie photo nude de la 3 */
    frenchnude: { nom: "La 2 avec la photo nude", c: { cadre: "#1E1C1B", creme: "#FAF7F4", vague: "#E9E1DA", carte: "#FFFFFF", nom: "#1E1C1B", gris: "#CFC8C2", bouton: "#1E1C1B", blanc: "#fff" },
      photo: vraiePhoto(IMG("beige-coffin.webp"), -46, 160) },
    nacre: { nom: "Nacré Loginail, sans photo", c: { cadre: "#2B1D20", creme: "#FBF7F4", vague: "#E7D9F0", carte: "#FFFFFF", nom: "#2B1D20", gris: "#D3CAD6", bouton: "#9B7BC4", blanc: "#fff" },
      photo: id => `<linearGradient id="ph${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3B6CC"/><stop offset=".5" stop-color="#C9B3EC"/><stop offset="1" stop-color="#F6C7A8"/></linearGradient><g id="ongles${id}">${pict("#fff", .9)}</g>` },
    noir: { nom: "Noir et or", c: { cadre: "#111", creme: "#1C1A19", vague: "#3A332C", carte: "#F6EFE4", nom: "#1C1A19", gris: "#BFAF95", bouton: "#B8924A", blanc: "#E9D3A6" },
      photo: id => `<linearGradient id="ph${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A3633"/><stop offset="1" stop-color="#22201F"/></linearGradient><g id="ongles${id}">${pict("#C9A55E")}</g>` },
  };
  let n = 0;
  const svg = (cle, theme = "actuel") => { const T = THEMES[theme] || THEMES.actuel; C = Object.assign({}, BASE, T.c || {}); const id = "ie" + (++n);
    return `<svg viewBox="-3 -3 66 126" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${T.photo(id)}<clipPath id="cl${id}"><rect width="60" height="120" rx="9"/></clipPath></defs>
      <g clip-path="url(#cl${id})">${DESSINS[cle](id)}</g>
      <rect x="23" y="3" width="14" height="3.4" rx="1.7" fill="${C.cadre}"/>
      <rect width="60" height="120" rx="9" fill="none" stroke="${C.cadre}" stroke-width="2.2"/></svg>`; };
  window.ICONES_ENTETES = { svg, THEMES, liste: [
    { cle: "hsans", nom: "Sans carré" }, { cle: "wfeuille", nom: "Feuille du bas" }, { cle: "bandeau", nom: "Bandeau" },
    { cle: "cadre", nom: "Photo encadrée" }, { cle: "harche", nom: "Arche" }, { cle: "medaillon", nom: "Médaillon" },
    { cle: "wcachet2", nom: "Cachet et étoiles" }, { cle: "magazine", nom: "Magazine" },
    { cle: "bulles", nom: "Photo ronde" }, { cle: "live", nom: "En direct" }, { cle: "xreac", nom: "Réactions" } ] };
})();
