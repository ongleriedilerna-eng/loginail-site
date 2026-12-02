/* 02/12 soir · D195 (Marie : « La 1 (Snapchat) ») — Personnaliser en mode « glisser » (personnaliser.html?glisser=1, ouvert par glisser.html).
   Dans l'appli, l'écran « Mon site » montre ce cadre DERRIÈRE son panneau : on ne voit que son site (son brouillon), en entier, sans l'écran de Personnaliser.
   Quand elle tire le panneau vers le bas, l'appli pose son site en carte et montre 5 ronds (En-tête, Fond, Couleurs, Écriture, Charms) :
   ici on lui donne les VRAIS choix (les mêmes que le studio) et on les pose sur son site, en direct, avec le moteur de Personnaliser (perso-pilote.js).
   Messages de l'appli → ici : g-ouvre (on garde une photo de ses choix), g-choix {k, v}, g-annule (tout revient), g-enregistre.
   Ici → l'appli : g-listes (les choix + ce qu'elle a), g-etat (après chaque choix), g-enregistre {br} (son brouillon, comme « J'ai fini »). */
(() => {
  if (!/[?&]glisser=1(&|$)/.test(location.search)) return;
  const R = document.documentElement; R.classList.add("glisser");
  const OK = ["https://app.loginail.fr", "capacitor://localhost", location.origin];
  let O = ""; try { O = sessionStorage.getItem("loginail-glisser-o") || ""; } catch (e) {}
  if (!OK.includes(O)) O = location.origin;
  const dit = o => { try { parent !== window && parent.postMessage(o, O); } catch (e) {} };

  /* on ne voit QUE son site : l'iframe remplit la page, tout le reste de Personnaliser est caché (il tourne quand même : c'est le moteur) */
  const st = document.createElement("style");
  st.textContent = `html.glisser,html.glisser body{margin:0!important;height:100%!important;overflow:hidden!important;background:#F6F3EF!important}
html.glisser body>*:not(#app){display:none!important}
html.glisser #app>*:not(#scene),html.glisser #scene>*:not(#tel),html.glisser #tel .ecr>*:not(#site){display:none!important}
html.glisser #app,html.glisser #scene,html.glisser #tel,html.glisser #tel .ecr{position:fixed!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;
  transform:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;opacity:1!important;visibility:visible!important;animation:none!important;overflow:hidden!important}
html.glisser #tel::before,html.glisser #tel::after,html.glisser #tel .ecr::before,html.glisser #tel .ecr::after{display:none!important}
html.glisser iframe#site{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;border-radius:0!important;transform:none!important}`;
  document.head.appendChild(st);

  /* les choix du studio : formes de la photo (En-tête), écritures choisies par Marie, tri des fonds de Marie */
  const S = "../idees/creer-dans-appli-2611/";
  ["formes-cent.js?v=2811a", "formes-photo.js?v=3011c", "ecritures-choisies.js?v=2811a", "tri-fonds-marie.js?v=2911b"].forEach(f => document.write('<script src="' + S + f + '"><\/script>'));

  const P = window.Pilote; if (!P) return;
  const deco = () => { try { return P.W && P.W.LGN_DECOR || null; } catch (e) { return null; } };
  const abs = (u, base) => { try { return new URL(u, base).href; } catch (e) { return u; } };
  const absCss = (t, base) => String(t || "").replace(/url\((['"]?)(?!data:|https?:|blob:|#)([^'")]+)\1\)/g, (m, q, u) => `url("${abs(u, base)}")`);
  let theme = null;   /* le dernier thème de charms choisi ici (pour l'entourer) */

  /* ---- ce qu'elle a maintenant ---- */
  const etat = () => { const L = deco(), FP = window.FORMES_PHOTO; let forme = "";
    try { forme = (L && L.etat().forme) || (FP && FP.depart) || ""; } catch (e) {}
    return { entete: forme, fond: P.etat.fond || "", couleur: P.etat.vif || "", ecriture: P.etat.police || "", charms: theme, nbCharms: P.poses ? P.poses().length : 0,
      premierCharm: (P.poses && P.poses()[0]) ? abs("../loginail-site/charms-mini/" + P.poses()[0] + ".webp", document.baseURI) : "" }; };

  /* ---- les VRAIS choix ---- */
  function listes() {
    const FP = window.FORMES_PHOTO;
    const entete = FP ? FP.liste.map(f => ({ k: f.k, n: String(f.nom).replace(/^\d+\s*·\s*/, ""), svg: FP.svg(f.k), clip: FP.clip(f.k) })) : [];
    /* fonds : tous ceux que Marie a gardés (TRI_FONDS), la vignette = la vraie case du fond (couleur + image), recadrée comme dans le studio */
    const TRI = (window.TRI_FONDS || { tri: {}, reg: {} });
    const t = document.createElement("div"); const fonds = [];
    P.fonds().forEach((x, i) => { if (TRI.tri && TRI.tri[x[0]] === "e") return;
      t.innerHTML = P.vignetteFond(i) || ""; const tu = t.querySelector(".tuile"); let css = tu ? (tu.getAttribute("style") || "") : "";
      css = absCss(css, document.baseURI).replace(/fonds-img\//g, "fonds-mini/");
      const r = TRI.reg && TRI.reg[x[0]]; if (r && /url\(/.test(css) && !(tu && tu.children.length)) css += `;background-size:${r[2]}% auto;background-position:${r[0]}% ${r[1]}%;background-repeat:repeat`;
      fonds.push({ k: x[0], n: x[0], css, bouge: (x[3] || []).includes("Qui bougent") }); });
    const vus = P.vifs(), noms = P.NOMS || {};
    const couleur = [{ k: "__assortie", n: "Assortie au fond", c: "" }].concat((P.VIFS_VUS || []).map(k => { const v = vus.find(z => z[0] === k); return v ? { k, n: noms[k] || k, c: v[1] } : null; }).filter(Boolean));
    const nomsPol = {}; try { P.polices().forEach(([k, n]) => nomsPol[k] = n); } catch (e) {}
    const ecriture = (window.ECRITURES_27 || Object.keys(nomsPol)).filter(k => nomsPol[k]).map(k => ({ k, n: nomsPol[k], fam: P.famille(k) }));
    /* les écritures arrivent dans l'appli avec leurs fichiers (adresses complètes) */
    const fams = new Set(ecriture.map(e => String(e.fam).split(",")[0].replace(/["']/g, "").trim().toLowerCase())); const fontes = [];
    for (const sh of P.D.styleSheets) { let rs; try { rs = sh.cssRules; } catch (e) { continue; } const base = sh.href || P.D.baseURI;
      for (const r of rs) if (r.type === 5) { const f = (r.style.getPropertyValue("font-family") || "").replace(/["']/g, "").trim().toLowerCase(); if (fams.has(f)) fontes.push(absCss(r.cssText, base)); } }
    const charms = (window.CH_FAMS || []).filter(f => !String(f[1]).startsWith("*")).map(f => { const L = P.charmsDe(f[0]).slice(0, 3); return L.length >= 2 ? { k: f[0], n: f[0], i: L, im: L.map(n => abs("../loginail-site/charms-mini/" + n + ".webp", document.baseURI)) } : null; }).filter(Boolean);
    charms.push({ k: "__aucun", n: "Sans charms", i: [], im: [] });
    return { entete, fond: fonds, couleur, ecriture, charms, fontes: fontes.join("\n") };
  }

  /* ---- poser un choix (les mêmes gestes que le studio : metForme, metFond, metPol, P.charm) ---- */
  const boite = () => P.D.querySelector(".defile") || P.D.scrollingElement;
  const enleveCharms = () => P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)").forEach(x => x.remove());
  function choisit(k, v) {
    if (k === "entete") { const FP = window.FORMES_PHOTO, L = deco(); if (!FP || !L) return; if (P.etat.entete !== "cadre") P.entete("cadre"); L.forme(v, FP.clip(v)); }
    else if (k === "fond") { P.fond(v, true); }
    else if (k === "couleur") { if (v === "__assortie") P.assortir(); else P.vif(v); }
    else if (k === "ecriture") { P.police(v); }
    else if (k === "charms") { enleveCharms(); theme = v === "__aucun" ? "__aucun" : v;
      if (v !== "__aucun") { try { boite().scrollTop = 0; } catch (e) {} P.charmsDe(v).slice(0, 3).forEach(n => P.charm(n)); } P.signale("charms"); return void [120, 700].forEach(t => setTimeout(() => dit({ loginail: "g-etat", etat: etat() }), t)); }
    [120, 700].forEach(t => setTimeout(() => dit({ loginail: "g-etat", etat: etat() }), t));
    setTimeout(() => vise(k), 260);
  }
  /* la carte de l'appli montre le haut de son site (580 px) : pour l'écriture et la couleur, on fait venir son nom et son bouton dans la carte */
  const VU = 580;
  function vise(k) { try { const b = boite(); if (!b) return;
    if (k === "ecriture" || k === "couleur") { const n = P.D.querySelector(".ecran .hent h1, .ecran .hf-nom, .ecran h1"); if (!n) return;
      const r = n.getBoundingClientRect(), y = b.scrollTop + r.top; if (r.top > 60 && r.bottom < VU - 120) return;
      b.scrollTo({ top: Math.max(0, y - (VU - 230)), behavior: "smooth" }); }
    else if (k === "entete" || k === "fond") { if (b.scrollTop > 0) b.scrollTo({ top: 0, behavior: "smooth" }); } } catch (e) {} }

  /* ---- annuler : on remet ce qu'elle avait en ouvrant (comme ✕ dans le studio) ---- */
  let snap = null;
  const prend = () => { const L = deco(); let d = null; try { d = L && L.etat(); } catch (e) {}
    return { ent: P.etat.entete, forme: d && d.forme, formeD: d && d.formeD, pol: P.etat.police, fond: P.etat.fond, couleur: P.etat.couleur, vif: P.etat.vif, nomc: P.etat.nomc, libre: Object.assign({}, P.libre), theme,
      charms: [...P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")].map(x => ({ el: x.cloneNode(true), s: x._s, r: x._r, f: x._f })) }; };
  function annule() { const s = snap; if (!s) return; const L = deco();
    if (s.ent && P.etat.entete !== s.ent) P.entete(s.ent);
    try { if (L && L.etat().forme !== s.forme) L.forme(s.forme || "", s.formeD || ""); } catch (e) {}
    if (s.pol && P.etat.police !== s.pol) P.police(s.pol);
    if (s.fond !== P.etat.fond && s.fond) P.fond(s.fond);
    if (s.couleur && P.etat.couleur !== s.couleur) P.couleur(s.couleur, true);
    if (s.vif && P.etat.vif !== s.vif) P.vif(s.vif);
    if (s.nomc && P.etat.nomc !== s.nomc) P.nomc(s.nomc);
    Object.keys(s.libre || {}).forEach(q => { if (P.libre[q] !== s.libre[q]) P.libre[q] = s.libre[q]; }); try { P.couleurLibre("bl", P.libre.bl); } catch (e) {}
    const avant = [...P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")].map(x => x.dataset.n).join();
    if (avant !== s.charms.map(c => c.el.dataset.n).join()) { enleveCharms(); const b = boite(); s.charms.forEach(c => { const el = c.el.cloneNode(true); el._s = c.s; el._r = c.r; el._f = c.f; b.appendChild(el); }); }
    theme = s.theme;
    [120, 800].forEach(t => setTimeout(() => dit({ loginail: "g-etat", etat: etat() }), t)); }

  const enHaut = () => setTimeout(() => { try { boite().scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} }, 200);
  addEventListener("message", m => {
    if (m.origin !== O || !m.data || typeof m.data !== "object" || !P.pret) return;
    const d = m.data;
    if (d.loginail === "g-ouvre") { snap = prend(); try { boite().scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} }
    else if (d.loginail === "g-choix" && typeof d.k === "string") choisit(d.k, String(d.v));
    else if (d.loginail === "g-annule") { annule(); enHaut(); }
    else if (d.loginail === "g-enregistre") { const r = window.enregistrePerso ? window.enregistrePerso() : false;
      if (r === true) { enHaut(); let br = null; try { br = JSON.parse(localStorage.getItem("loginail-brouillon")); } catch (e) {} snap = prend(); dit({ loginail: "g-enregistre", br }); }
      else dit({ loginail: "g-enregistre", erreur: r === "plein" ? "plein" : "rate" }); }
  });

  /* prêt : son site est posé, ses choix sont repris → on donne les listes à l'appli (une fois les écritures et les fonds connus) */
  const attends = () => { if (P.pret && P.D && window.FORMES_PHOTO && P.fonds().length && P.polices().length) {
      /* son site ne se touche pas ici (l'appli le montre) : pas de rond « crayon » sur sa photo */
      try { const s2 = P.D.createElement("style"); s2.textContent = ".tpEt,.tpVide{display:none!important}"; P.D.head.appendChild(s2); } catch (e) {}
      setTimeout(() => { try { dit({ loginail: "g-listes", listes: listes(), etat: etat() }); } catch (e) { console.warn(e); } }, 400); return; }
    setTimeout(attends, 150); };
  attends();
})();
