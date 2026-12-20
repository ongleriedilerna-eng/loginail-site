/* 18/12 · D340 — l'aperçu VIVANT de « Choisir un look » (appli › Mon site › un toucher sur un look).
   L'appli ouvre appli-pont.html?p=apercu&look=… dans un petit cadre ; le pont range son brouillon puis ouvre glisse-calque.html?apercu&look=…
   Ici (seulement avec ?apercu) : son VRAI site (le calque de Personnaliser) prend le look demandé (un look de Marie ou une fête),
   puis on dit à l'appli « look-vivant » ; elle pose ce cadre par-dessus la photo. Rien n'est enregistré tout seul.
   Quand elle touche « Le mettre sur mon site » ou « Modifier », l'appli demande « look-garde » : on renvoie son site avec ce look (« look-br »),
   et c'est l'appli qui l'écrit (même chemin que « J'ai fini » de Personnaliser). */
(function () {
  "use strict";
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
  const lesLooks = () => lus || (lus = Promise.all([charge("perso/looks-marie.js?v=1512n"), charge("perso/looks-fetes.js?v=look1812")]));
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
  addEventListener("message", async m => {
    if (!ORIGINES.includes(m.origin) || !m.data || m.data.loginail !== "look-garde") return;
    const C = await pret; if (!C) return envoie({ loginail: "look-rate" });
    let r = false; try { r = C.enregistre(); } catch (e) {}
    const br = (r === true || r === "plein") && C.brouillon ? C.brouillon() : null;
    envoie(br ? { loginail: "look-br", br } : { loginail: "look-rate" });
  });
})();
