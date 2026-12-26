/* 18/12 · D340 — l'aperçu VIVANT de « Choisir un look » (appli › Mon site › un toucher sur un look).
   L'appli ouvre appli-pont.html?p=apercu&look=… dans un petit cadre ; le pont range son brouillon puis ouvre glisse-calque.html?apercu&look=…
   Ici (seulement avec ?apercu) : son VRAI site (le calque de Personnaliser) prend le look demandé (un look de Marie ou une fête),
   puis on dit à l'appli « look-vivant » ; elle pose ce cadre par-dessus la photo. Rien n'est enregistré tout seul.
   Quand elle touche « Le mettre sur mon site » ou « Modifier », l'appli demande « look-garde » : on renvoie son site avec ce look (« look-br »),
   et c'est l'appli qui l'écrit (même chemin que « J'ai fini » de Personnaliser). */
(function () {
  "use strict";
  /* 25/12 (Marie : « au lieu de directement avoir son site, elle a ça », une carte vide) : l'image figée sert aussi à « J'ai fini » de Personnaliser
     (glisse-studio.js, enregistrer), donc elle est prête avant la ligne qui réserve le reste à l'aperçu. Son explication est plus bas (« l'IMAGE d'un look »). */
  const fige = D => { const W = D.defaultView, H = W.innerHeight;
    const sansPseudo = s => s.replace(/::?(before|after|placeholder|selection|marker|first-line|first-letter|backdrop)/g, "").replace(/:(hover|active|focus-visible|focus-within|focus|visited|target)/g, "");
    const vit = s => { try { return !!D.querySelector(sansPseudo(s)); } catch (e) { return true; } };
    const garde = [], polices = [], danses = [];
    const absolu = (t, b) => b ? t.replace(/url\((['"]?)(?!data:|https?:|blob:|#)([^'")]+)\1\)/g, (m, q, u) => { try { return 'url("' + new URL(u, b).href + '")'; } catch (e) { return m; } }) : t;
    const passe = (rules, b, out) => { for (const r of rules) {
      if (r.type === 1) { if (vit(r.selectorText)) out.push(absolu(r.cssText, b)); }
      else if (r.type === 5) polices.push([r.style.getPropertyValue("font-family").replace(/["']/g, "").trim().toLowerCase(), absolu(r.cssText, b)]);
      else if (r.type === 7) danses.push([r.name, r.cssText]);
      else if (r.type === 4 || r.type === 12) { const inn = []; passe(r.cssRules, b, inn); if (inn.length) out.push((r.type === 4 ? "@media " : "@supports ") + r.conditionText + "{" + inn.join("\n") + "}"); }
      else out.push(absolu(r.cssText, b)); } };
    for (const s of D.styleSheets) { try { passe(s.cssRules, s.href || D.baseURI, garde); } catch (e) { if (s.href) garde.unshift('@import url("' + s.href + '");'); } }
    /* ce qui est sous le premier écran et ce qui ne se voit pas : enlevé */
    D.querySelectorAll(".defile > *").forEach(el => { if (el.getBoundingClientRect().top > H + 150) el.setAttribute("data-fx", ""); });
    D.querySelectorAll("body *").forEach(el => { if (el.offsetParent === null && !el.closest("[data-fx]") && W.getComputedStyle(el).display === "none") el.setAttribute("data-fx", ""); });
    /* ce qui bouge (charms, fonds) est figé là où il en est */
    const marques = []; let n = 0;
    try { const par = new Map(); D.getAnimations().forEach(a => { const el = a.effect && a.effect.target; if (!el || a.effect.pseudoElement || !a.animationName) return; (par.get(el) || par.set(el, []).get(el)).push(a); });
      par.forEach((l, el) => { const noms = W.getComputedStyle(el).animationName.split(",").map(x => x.trim());
        const d = noms.map(nm => { const a = l.find(x => x.animationName === nm); if (!a) return "0s"; const t = a.effect.getTiming(); return Math.round((t.delay || 0) - (a.currentTime || 0)) + "ms"; });
        el.setAttribute("data-fg", n); marques.push([n++, d.join(",")]); }); } catch (e) {}
    const c = D.documentElement.cloneNode(true); c.classList.remove("lgn-nom");   /* 26/12 : jamais une image prise pendant que le site cache encore son nom */
    D.querySelectorAll("[data-fg]").forEach(el => el.removeAttribute("data-fg")); D.querySelectorAll("[data-fx]").forEach(el => el.removeAttribute("data-fx"));
    c.querySelectorAll("[data-fx],script,noscript,style,link,iframe,template").forEach(x => x.remove());
    marques.forEach(([i, d]) => { const x = c.querySelector('[data-fg="' + i + '"]'); if (x) { x.removeAttribute("data-fg"); x.style.animationDelay = d; x.style.animationPlayState = "paused"; } });
    c.querySelectorAll("img[src]").forEach(x => { try { x.setAttribute("src", new URL(x.getAttribute("src"), D.baseURI).href); } catch (e) {} x.removeAttribute("loading"); });
    const corps = c.querySelector("body").outerHTML; let css = garde.join("\n");
    const texte = (css + corps).toLowerCase();
    css = polices.filter(f => texte.includes(f[0])).map(f => f[1]).join("\n") + "\n" + danses.filter(k => texte.includes(k[0].toLowerCase())).map(k => k[1]).join("\n") + "\n" + css;
    c.querySelector("head").innerHTML = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="' + D.baseURI.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">';
    const st = D.createElement("style"); st.textContent = css + "\n*,*::before,*::after{animation-play-state:paused!important;transition:none!important}html,body{pointer-events:none!important;overflow:hidden!important}"; c.querySelector("head").appendChild(st);
    return "<!doctype html>" + c.outerHTML; };
  window.__lgnFige = fige;
  const Q = new URLSearchParams(location.search);
  if (!Q.has("apercu") || parent === window) return;
  const t0 = performance.now();
  const ORIGINES = location.hostname === "loginail.fr" ? ["https://app.loginail.fr", "capacitor://localhost"] : [location.origin];
  const envoie = o => ORIGINES.forEach(org => { try { parent.postMessage(o, org); } catch (e) {} });
  const NOM = Q.get("look") || "";
  /* rien ne se touche dans l'aperçu ; pas de barre de défilement */
  const st = document.createElement("style");
  st.textContent = "html,body{pointer-events:none!important}#site{pointer-events:none!important}";
  document.head.appendChild(st);
  const charge = src => new Promise(ok => { const s = document.createElement("script"); s.src = src; s.onload = s.onerror = ok; document.head.appendChild(s); });
  const quand = (f, max = 20000) => new Promise(ok => { const t = performance.now(), v = () => { let r = false; try { r = f(); } catch (e) {} if (r || performance.now() - t > max) ok(r); else setTimeout(v, 50); }; v(); });
  let pret = null, lus = null, base = null;
  const lesLooks = () => lus || (lus = Promise.all([charge("perso/looks-marie.js?v=spirale2412"), charge("perso/looks-fetes.js?v=look1812")]));
  const trouve = n => (window.LOOKS_FETES || []).find(x => x.n === n) || (window.LOOKS_MARIE || []).find(x => x.n === n);
  /* même look que dans Personnaliser (glisse-studio.js) : sa photo et son en-tête restent */
  const pose = (C, L) => C.applique({ n: L.n, f: L.f, p: L.p, co: L.co, v: L.v, nc: L.nc, bl: L.bl, lb: L.lb, c: (L.c || []).slice(), pos: L.pos, et: L.et });
  const go = async () => {
    if (NOM) lesLooks();
    const ok = await quand(() => window.CALQUE && window.CALQUE.pret);
    if (!ok) { envoie({ loginail: "look-rate" }); return null; }
    const C = await window.CALQUE.pret;
    /* 20/12 (Marie : « quand je clique dessus, ça met beaucoup de temps à s'ouvrir ») : son look à elle, gardé pour y revenir sans tout recharger */
    try { base = C.capture(); } catch (e) {}
    if (NOM) {
      await lesLooks();
      const L = trouve(NOM);
      if (!L) { envoie({ loginail: "look-rate" }); return null; }
      const ok2 = await pose(C, L);
      if (!ok2) { envoie({ loginail: "look-rate" }); return null; }
    }
    try { C.pause && C.pause(false); } catch (e) {}
    /* change : 1 = cette page sait changer de look sur place (« look-montre » ci-dessous) */
    envoie({ loginail: "look-vivant", ms: Math.round(performance.now() - t0), change: 1, n: NOM });
    /* 20/12 : la vignette de « Mon look » dans l'appli (&mini=1) : une fois arrivée, plus rien ne bouge (comme les images des looks tout prêts ; le téléphone ne se fatigue pas) */
    if (Q.has("mini")) setTimeout(() => { try { C.pause && C.pause(true); } catch (e) {} }, 1800);
    return C;
  };
  pret = go();
  /* 20/12 : l'appli prépare son site À L'AVANCE dans une fenêtre cachée ; un toucher sur un look = ce look posé SUR PLACE (moins d'une seconde)
     au lieu de tout recharger (3 à 5 s). { loginail: "look-montre", n: "Noël" } ; n vide = son look à elle. Réponse : « look-vivant » avec le même id.
     { loginail: "look-pause", on } : fenêtre cachée = plus rien ne bouge (le téléphone ne se fatigue pas). */
  let dernier = 0;
  addEventListener("message", async m => {
    if (!ORIGINES.includes(m.origin) || !m.data) return;
    const d = m.data;
    if (d.loginail === "look-pause") { const C = await pret; try { C && C.pause && C.pause(!!d.on); } catch (e) {} return; }
    if (d.loginail !== "look-montre") return;
    const id = d.id, moi = ++dernier, t1 = performance.now();
    const C = await pret; if (!C) return envoie({ loginail: "look-rate", id });
    let L = null;
    if (d.n) { await lesLooks(); L = trouve(d.n); } else L = base;
    if (!L) return envoie({ loginail: "look-rate", id });
    try { C.pause && C.pause(false); } catch (e) {}
    const ok = await pose(C, L);
    if (moi !== dernier) return;   /* un autre look a été demandé entre-temps : c'est lui qui répond */
    envoie(ok ? { loginail: "look-vivant", ms: Math.round(performance.now() - t1), change: 1, n: d.n || "", id } : { loginail: "look-rate", id });
  });
  /* ---------- 21/12 (Marie : « ça met du temps à s'afficher dans Choisir mon look » ; « que ce soit sa photo […] en en-tête ») : l'IMAGE d'un look ----------
     Avant : chaque case de « Choisir mon look » chargeait son site entier (1 à 7 s par case, à chaque fois). Maintenant l'appli demande « look-fige » :
     on lui renvoie le premier écran de son site tel qu'il est là, FIGÉ : sa photo, son en-tête, son nom, le fond, les charms, sans aucun programme
     (seulement ce qui se voit : ~100 Ko au lieu de 2 Mo). L'appli le garde dans le téléphone et l'affiche tout de suite les fois suivantes. */
  addEventListener("message", async m => {
    if (!ORIGINES.includes(m.origin) || !m.data || m.data.loginail !== "look-fige") return;
    const id = m.data.id, C = await pret; let html = "";
    try { if (C) { try { await Promise.race([document.getElementById("site").contentDocument.fonts.ready, new Promise(r => setTimeout(r, 1200))]); } catch (e) {} const w = document.getElementById("site").contentWindow; if (w.document.querySelector(".ecran>.fond-attend")) await quand(() => !w.document.querySelector(".ecran>.fond-attend"), 15000);   /* 25/12 : jamais une image avec la couleur d'attente à la place du fond */
      if (!w.document.querySelector(".ecran>.fond-attend")) html = fige(w.document); } } catch (e) { html = ""; }
    envoie({ loginail: "look-fige", id, html });
  });
  addEventListener("message", async m => {
    if (!ORIGINES.includes(m.origin) || !m.data || m.data.loginail !== "look-garde") return;
    const C = await pret; if (!C) return envoie({ loginail: "look-rate" });
    let r = false; try { r = C.enregistre(); } catch (e) {}
    const br = (r === true || r === "plein") && C.brouillon ? C.brouillon() : null;
    envoie(br ? { loginail: "look-br", br } : { loginail: "look-rate" });
  });
})();
