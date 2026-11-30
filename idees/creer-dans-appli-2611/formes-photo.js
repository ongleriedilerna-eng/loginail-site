/* 28/11 nuit · LES EN-TÊTES DU STUDIO = celles que Marie a touchées sur la planche des 102 (cent-entetes.html), « au pire, tu me les mets tous sur le truc,
   comme ça je vois avec mon téléphone ce que je préfère et ce que je voudrais enlever ».
   Toutes SANS CADRE : juste sa photo découpée à la forme + une ombre douce ; la case (350 × 426) et la carte du bas ne bougent JAMAIS.
   La forme du site = le même dessin que l'icône (case 44 × 54 de l'icône agrandie ×7,9).
   FORMES_PHOTO.liste = [{ k, nom }] ; .css(k) ; .svg(k). Besoin de formes-cent.js avant. */
(() => {
  const C = window.CENT_ENTETES; if (!C) return;
  /* 28/11 nuit : les 12 gardées par Marie après l'essai sur son téléphone ;
     29/11 (Marie : « arche, fenêtre ronde et demi-ovale, c'est les 3 mêmes ; le carré très doux, un peu similaire ») : 39, 78 et 3 enlevées → 9,
     + les 18 nouvelles de formes-nouvelles.js (103 à 120) → 27, comme les écritures */
  /* 29/11 (Marie : « on garde ruban, ongle carré, et c'est tout, le reste je suis pas fan ») : 9 + 106 Ongle carré + 112 Ruban = 11 */
  /* 29/11 soir (Marie : « oui, remets-les ») : + 33 Rond (la photo ronde de « Tête dans les nuages ») */
  /* 29/11 soir (Marie : « enlève bandeau et donne-m'en 2 autres, mais pas ça ») : + 53 Coins creusés, + 69 Octogone doux */
  const CHOIX = [1, 2, 8, 11, 13, 24, 27, 33, 50, 53, 55, 69, 106, 112];
  /* 28/11 nuit (Marie : « il faut pas que ça se colle […] aucune ne doit se coller au carré en bas », comme l'Arche courte) :
     la photo s'arrête AVANT la carte — un espace de 34 px entre les deux, pour toutes */
  const W0 = 350, H0 = 426, PAD = 24, ESPACE = 34, s = Math.min(W0 / C.W, (H0 - ESPACE) / C.H), ox = (W0 - C.W * s) / 2 + PAD, oy = PAD;
  /* agrandit un chemin SVG (M L H V Q A Z, coordonnées absolues) de l'icône vers le site */
  const agrandit = (d, rot = 0) => { const T = d.match(/[MLHVQAZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || []; let out = "", i = 0, cmd = "", px = 0, py = 0;
    /* les formes penchées : chaque point tourne autour du centre de la case */
    const a = rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), mx = W0 / 2 + PAD, my = H0 / 2 + PAD;
    const P = (x, y) => { const X0 = (+x - C.X) * s + ox, Y0 = (+y - C.Y) * s + oy, dx = X0 - mx, dy = Y0 - my; return `${(mx + dx * ca - dy * sa).toFixed(1)} ${(my + dx * sa + dy * ca).toFixed(1)}`; };
    const R = v => (+v * s).toFixed(1);
    while (i < T.length) { if (/[A-Z]/i.test(T[i])) { cmd = T[i].toUpperCase(); out += cmd; i++; if (cmd === "Z") continue; }
      /* H et V deviennent des L (un trait penché n'est plus horizontal) */
      if (cmd === "M" || cmd === "L") { px = T[i]; py = T[i + 1]; out += `${P(px, py)} `; i += 2; }
      else if (cmd === "H") { px = T[i]; out = out.replace(/H$/, "L") + `${P(px, py)} `; i += 1; }
      else if (cmd === "V") { py = T[i]; out = out.replace(/V$/, "L") + `${P(px, py)} `; i += 1; }
      else if (cmd === "Q") { out += `${P(T[i], T[i + 1])} ${P(T[i + 2], T[i + 3])} `; px = T[i + 2]; py = T[i + 3]; i += 4; }
      else if (cmd === "A") { px = T[i + 5]; py = T[i + 6]; out += `${R(T[i])} ${R(T[i + 1])} ${(+T[i + 2] + rot).toFixed(1)} ${T[i + 3]} ${T[i + 4]} ${P(px, py)} `; i += 7; }
      else i++; }
    return out.trim(); };
  const FORMES = CHOIX.map(n => C.liste[n - 1]).filter(Boolean).map(e => ({ k: "c" + e.n, n: e.n, nom: e.nom, d: e.d, rot: e.rot, clip: agrandit(e.d, e.rot) }));
  const css = k => { const F = FORMES.find(f => f.k === k) || FORMES[0];
    return `.he-w-cadre .wx-cad{width:${W0}px!important;max-width:none!important;height:${H0}px!important;overflow:visible!important;box-shadow:none!important;border-radius:0!important;background:none!important;
      filter:drop-shadow(0 18px 22px rgba(60,30,40,.38))}
    .he-w-cadre .wx-cad .he-ph{inset:-${PAD}px!important;border-radius:0!important;clip-path:path("${F.clip}")}`; };
  const svg = k => { const F = FORMES.find(f => f.k === k) || FORMES[0]; return C.svg({ d: F.d, rot: F.rot }); };
  /* 30/11 (D135, en ligne) : .clip(k) = le dessin de la forme pour le site (enregistré dans son site : BR.formeD, reposé par loginail-creer/decor-site.js) */
  const clip = k => (FORMES.find(f => f.k === k) || FORMES[0]).clip;
  window.FORMES_PHOTO = { liste: FORMES.map(f => ({ k: f.k, nom: `${f.n} · ${f.nom}` })), css, svg, clip, depart: "c1" };
})();
