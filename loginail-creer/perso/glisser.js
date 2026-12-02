/* 02/12 soir · D195 (Marie : « La 1 (Snapchat) ») — Personnaliser en mode « glisser » (personnaliser.html?glisser=1&studio=1, ouvert par glisser.html).
   Dans l'appli, l'écran « Mon site » a ce cadre DERRIÈRE son panneau, sur tout l'écran.
   · Fermé : on ne voit que son site (son brouillon), en haut, un peu zoomé ; l'appli tire son panneau et nous dit où elle en est (g-p, de 0 à 1) :
     son site se pose en carte, ici, au même rythme que le doigt.
   · Ouvert : 03/12 (Marie : « rangés EXACTEMENT comme dans l'écran Personnaliser actuel ») = le VRAI studio de l'appli (idees/creer-dans-appli-2611/studio.js) :
     ses 5 ronds (En-tête, Écriture, Effets, Fond, Charms) et son panneau, tels quels. Seuls changent : sa place (son site en carte au-dessus),
     et le tiroir qui se tire avec le doigt, 3 positions (fermé : les ronds en bas · moyen · grand, 85 % de l'écran), ressort + vitesse projetée (apple-design).
   Messages de l'appli → ici : g-geo (mesures), g-p {p}, g-ouvre, g-annule (tout revient), g-enregistre, g-ferme.
   Ici → l'appli : g-pret, g-enregistre {br} (son brouillon, comme « J'ai fini »), g-plus (« Tous les réglages › »), croix (le studio, déjà). */
(() => {
  if (!/[?&]glisser=1(&|$)/.test(location.search)) return;
  const R = document.documentElement; R.classList.add("glisser");
  const OK = ["https://app.loginail.fr", "capacitor://localhost", location.origin];
  let O = ""; try { O = sessionStorage.getItem("loginail-glisser-o") || ""; } catch (e) {}
  if (!OK.includes(O)) O = location.origin;
  const dit = o => { try { parent !== window && parent.postMessage(o, O); } catch (e) {} };
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const VU = 580;   /* la hauteur de son site montrée dans la carte (en px du site, 390 de large) — la même que l'appli */

  /* son site = une carte posée où on veut (--gx, --gy, --gz) ; le studio garde ses ronds et son panneau, on ne change que leur place */
  const st = document.createElement("style");
  st.textContent = `html.glisser,html.glisser body{margin:0!important;height:100%!important;overflow:hidden!important;background:#EDE6E1!important}
html.glisser.sAttente:not(.gX) body>*{visibility:visible!important}html.glisser.sAttente:not(.gX) body::after{display:none!important}
html.glisser #sFini,html.glisser #sRet,html.glisser #sLooks,html.glisser #sBulle,html.glisser #sFermer,html.glisser body #app#app .haut,html.glisser body #app#app #reglages,html.glisser #astuces,html.glisser #vueCliente{display:none!important}
html.glisser body #app#app{position:fixed!important;inset:0!important;margin:0!important;padding:0!important;transform:none!important}
html.glisser body #app#app #scene{position:fixed!important;inset:0!important;padding:0!important;margin:0!important;perspective:none!important;transform:none!important;transition:none!important;overflow:visible!important;background:none!important}
html.glisser body #app#app #scene #tel{position:fixed!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;width:390px!important;height:${VU}px!important;margin:0!important;padding:0!important;
  transform-origin:0 0!important;transform:translate(var(--gx,0px),var(--gy,0px)) scale(var(--gz,1))!important;translate:none!important;scale:none!important;rotate:none!important;
  border-radius:var(--gr,0px)!important;box-shadow:var(--gs,none)!important;background:#F6F3EF!important;overflow:hidden!important;opacity:1!important;transition:none!important;animation:none!important;will-change:transform}
/* 484 vignettes de fonds : seules celles près de l'écran sont dessinées (le reste attend qu'elle fasse défiler) */
html.glisser body #sPan .fT{content-visibility:auto;contain-intrinsic-size:auto 80px}
html.glisser body #app#app #scene #tel::before,html.glisser body #app#app #scene #tel::after,html.glisser body #app#app #scene #tel .ecr::before,html.glisser body #app#app #scene #tel .ecr::after{display:none!important}
html.glisser body #app#app #scene #tel .ecr{position:absolute!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;border-radius:inherit!important;overflow:hidden!important;box-shadow:none!important;transform:none!important;background:none!important}
html.glisser body #app#app #scene #tel .ecr>*:not(#site){display:none!important}
html.glisser body #app#app #scene #tel iframe#site{position:absolute!important;left:0!important;top:0!important;width:390px!important;height:844px!important;transform:none!important;border:0!important;border-radius:0!important}
/* les 5 ronds du studio : posés au-dessus du tiroir (ils descendent en bas quand il est fermé) */
html.glisser body #sBar{background:none!important;box-shadow:none!important;height:auto!important;padding:0 6px!important;bottom:var(--gbb,0px)!important;transform:translateY(var(--gby,0px))!important;transition:none!important;z-index:41!important;pointer-events:none;opacity:var(--gbo,0)}
html.glisser body #sBar .sPoiB{display:none!important}
html.glisser body #sBar .sB{pointer-events:auto;opacity:0;transform:translateY(16px) scale(.6);transition:opacity .15s,transform .2s}
html.glisser body #sBar.gIn .sB{opacity:1;transform:none;transition:opacity .25s calc(60ms + var(--gi,0) * 45ms),transform .5s cubic-bezier(.2,1.25,.35,1) calc(60ms + var(--gi,0) * 45ms)}
html.glisser body #sBar:not(.gOuv) .sB,html.glisser body #sBar.gBarX .sB{pointer-events:none}
html.glisser body #sBar .sB small{font-size:11px;line-height:1.25;font-weight:500;color:#1E1C1B;background:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);padding:1px 7px;border-radius:10px;white-space:nowrap}
/* 03/12 (Marie : « les ronds plus petits ») : rond 48 px (au lieu de 54 + son liseré), icônes réduites d'autant ; le bouton entier reste la zone de toucher (≥ 44 px) */
html.glisser body #sBar .sB{gap:4px!important;min-height:44px;min-width:44px}
html.glisser body #sBar .sB .rd{width:48px!important;height:48px!important}
html.glisser body #sBar .sB .rd svg{width:25px!important;height:25px!important}
html.glisser body #sBar .sB .rd .aa{font-size:19.5px!important}
html.glisser body #sBar .sB .rd .emoR{font-size:21px!important}
html.glisser body #sBar .sB .rd img{width:34px!important;height:34px!important}
html.glisser body #sBar .sB .rd.nacre{font-size:19.5px!important}
/* le panneau du studio = le tiroir : sa hauteur suit le doigt (--gph, --gpy) */
html.glisser body #sPan{height:var(--gph,300px)!important;transform:translateY(var(--gpy,110%))!important;transition:none!important;z-index:40!important}
html.glisser body #sPan .sPoi{pointer-events:none}
html.glisser body #sPan .gPlus{border:0;background:none;padding:2px 0 0;margin:0;font:500 12px Jost,system-ui,sans-serif;color:#B5475E;cursor:pointer;display:block;width:100%;text-align:center}
/* la petite bulle d'aide de Personnaliser (« Touche ton charm… ») : sur le haut de la carte, sur 2 lignes s'il le faut, jamais hors de l'écran */
html.glisser body #bulle{top:calc(var(--gy,60px) + 10px)!important;left:50%!important;width:max-content!important;max-width:calc(100vw - 32px)!important;white-space:normal!important;text-align:center;border-radius:18px!important;z-index:45!important}
/* 03/12 fluidité : la page « Fond » du tiroir a ~900 petites animations (ses vignettes de fonds). Elles dorment quand le tiroir est fermé,
   pendant un geste et sur les pages qu'on ne voit pas : sinon tout l'écran (l'appli aussi) tombe à 2 images par seconde */
html.glisser body #sPan.gDort *,html.glisser body #sPan .sPage.gHors *,html.glisser body #sPan .sPage[data-k=fond] .fT:not(.on) *{animation-play-state:paused!important}
/* (vignettes des fonds : seule celle qu'elle a choisie bouge — son fond bouge en grand sur la carte ; ~140 animations qui déplacent « top » = toute la page recalculée à chaque image) */
@media (prefers-reduced-motion:reduce){html.glisser body #sBar .sB{transform:none!important;transition:opacity .2s!important}}
@media (max-width:340px){html.glisser body #sBar .sB small{padding:1px 5px}}`;
  document.head.appendChild(st);

  const P = window.Pilote; if (!P) return;
  const S = () => window.STUDIO_IN || null;

  /* ---- mesures (l'appli nous donne les siennes : la même carte des deux côtés) ---- */
  const G = { W: innerWidth, H: innerHeight, HAUTO: 60, s0: innerWidth / 390, safeB: 0 };
  const hM = () => Math.round(Math.max(230, Math.min(330, G.H * .42)));
  const hG = () => Math.round(G.H * .85);
  const BARH = () => (G.W < 341 ? 68 : 72);   /* hauteur des ronds + étiquette (ronds 48 px, 03/12) */
  /* la carte pour un tiroir ouvert de v px : entre le haut et les ronds */
  const geo = v => { const bas = G.H - v - BARH() - 12 - (v ? 0 : G.safeB), z = Math.max(.25, Math.min(G.s0 * .9, (bas - G.HAUTO) / VU));
    return { x: (G.W - 390 * z) / 2, y: G.HAUTO, z }; };

  /* ---- l'état : p = l'appli qui tire (0 fermé → 1 carte) ; ouvert = le studio est là ; vis = ce qu'on voit du tiroir (px) ; ent = ronds + tiroir arrivés ---- */
  let p = 0, ouvert = false, fermant = false, vis = 0, ent = 0, pose = true, OF = null, aT = null, aE = null, g = null;
  /* on écrit sur l'élément qui bouge (jamais sur <html> : toute la page se recalculerait à chaque image), et seulement ce qui a changé */
  const vu = new Map(), cl = {};
  const $i = id => document.getElementById(id);
  const ecrit = (el, k, v, imp) => { if (!el) return; const m = vu.get(el) || {}; if (m[k] === v) return; m[k] = v; vu.set(el, m); el.style.setProperty(k, v, imp ? "important" : ""); };
  const QUI = { "--gx": "tel", "--gy": "tel", "--gz": "tel", "--gr": "tel", "--gs": "tel", "--gbb": "sBar", "--gby": "sBar", "--gbo": "sBar" };
  const set = (k, v) => { if (k === "--gph") return ecrit($i("sPan"), "height", v, 1); if (k === "--gpy") return ecrit($i("sPan"), "transform", `translateY(${v})`, 1);
    ecrit($i(QUI[k]), k, v); if (k === "--gy") ecrit($i("bulle"), k, v); };
  /* les classes vont sur les ronds ou le tiroir, jamais sur <html> : la page a ~15 000 éléments, Safari mettait ~150 ms à tout recalculer */
  const OU = { gBarX: "sBar", gIn: "sBar", gOuv: "sBar", gDort: "sPan" };
  const classe = (c, on) => { const el = $i(OU[c]); if (!el) return; if (el._gc && el._gc[c] === on) return; (el._gc = el._gc || {})[c] = on; el.classList.toggle(c, on); };
  /* les pages du tiroir qu'on ne voit pas : leurs animations dorment (on suit le défilement de côté, pas un observateur recalculé à chaque image) */
  const regarde = () => { const pg = document.querySelector("#sPan .sPages"); if (!pg || pg._gVu) return; pg._gVu = 1;
    const maj = () => { const L = pg.clientWidth || 1, a = pg.scrollLeft / L; pg.querySelectorAll(":scope>.sPage").forEach((x, i) => { const hors = Math.abs(i - a) >= .999; if (x._gH !== hors) { x._gH = hors; x.classList.toggle("gHors", hors); } }); };
    pg.addEventListener("scroll", maj, { passive: true }); maj(); };
  /* pendant que ça bouge, les animations de son site (défilé Instagram, fond qui bouge) sont figées : la carte se déplace sans tout redessiner */
  let gelOn = false, tGel = 0;
  const gel = on => { if (gelOn === on) return; try { const d = P.D; if (!d || !d.documentElement) return; gelOn = on;
      if (!d.getElementById("gGelSt")) { const st2 = d.createElement("style"); st2.id = "gGelSt"; st2.textContent = "html.gGel *,html.gGel *::before,html.gGel *::after{animation-play-state:paused!important}"; d.head.appendChild(st2); }
      d.documentElement.classList.toggle("gGel", on); } catch (e) {} };
  const bougeP = () => { clearTimeout(tGel); gel(true); tGel = setTimeout(() => { tGel = 0; if (!(g && g.suivi) && !aT && !aE) gel(false); }, 180); };
  function rend() {
    let x, y, z, c;
    if (!ouvert) { c = Math.max(0, Math.min(1, p)); const A = OF || geo(hM()), zC = G.s0 * 1.10; z = zC + (A.z - zC) * c; y = -18 * (1 - c) + A.y * c; x = (G.W - 390 * z) / 2; }
    else { c = 1; const g = geo(Math.min(Math.max(vis, 0), hM())); x = g.x; y = g.y; z = g.z; }
    set("--gx", x.toFixed(2) + "px"); set("--gy", y.toFixed(2) + "px"); set("--gz", z.toFixed(4));
    set("--gr", (26 * c / z).toFixed(1) + "px");
    set("--gs", c ? `0 ${(30 * c / z).toFixed(1)}px ${(60 * c / z).toFixed(1)}px -${(20 * c / z).toFixed(1)}px rgba(60,30,30,${(.45 * c).toFixed(2)})` : "none");
    /* les ronds : juste au-dessus du tiroir ; ils s'effacent quand le tiroir devient grand */
    const m = hM(), g2 = hG(), v = Math.max(0, vis);
    set("--gbb", (G.safeB + 6) + "px"); set("--gby", (-Math.max(0, v - (v ? G.safeB : 0))).toFixed(1) + "px");
    const bo = ent * Math.max(0, Math.min(1, 1 - (v - m) / ((g2 - m) * .45))); set("--gbo", String(bo)); classe("gBarX", bo < .3);
    /* le tiroir : pendant le geste, haut de 85 % et on le décale (rien ne se recalcule) ; posé, il a sa vraie hauteur (on peut tout faire défiler) */
    const sort = (1 - ent) * (m + 40);
    if (pose && vis > 0 && ent >= 1) { set("--gph", Math.round(vis) + "px"); set("--gpy", "0px"); }
    else { set("--gph", g2 + "px"); set("--gpy", (g2 - Math.max(-20, vis) + sort).toFixed(1) + "px"); }
    classe("gDort", !ouvert || (vis < 1 && !aT && !(g && g.suivi)));
    if ((g && g.suivi) || aT || aE) { clearTimeout(tGel); tGel = 0; gel(true); } else if (gelOn && !tGel) gel(false);
    if (ouvert) regarde();
  }

  /* ressort façon Apple (amortissement 1 = sans rebond ; on part de la position et de la vitesse actuelles : on peut le rattraper) */
  function ressort(o) {
    let x = o.de, v = o.vitesse || 0, der = performance.now(), id = 0, fini = false;
    const r = o.response || .42, d = o.amorti == null ? 1 : o.amorti, k = Math.pow(2 * Math.PI / r, 2), cc = 4 * Math.PI * d / r, eps = o.precision || .5;
    if (doux.matches) { o.maj(o.vers); o.fin && o.fin(); return { stop() {} }; }
    const pas = t => { if (fini) return; const dt = Math.min(.1, Math.max(0, (t - der) / 1000)); der = t; const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n;
      for (let i = 0; i < n; i++) { const a = -k * (x - o.vers) - cc * v; v += a * h; x += v * h; }
      if (Math.abs(x - o.vers) < eps && Math.abs(v) < eps * 20) { o.maj(o.vers); fini = true; o.fin && o.fin(); return; }
      o.maj(x); id = requestAnimationFrame(pas); };
    id = requestAnimationFrame(pas); return { stop() { cancelAnimationFrame(id); fini = true; } };
  }
  const elastique = (d, dim, c = .55) => (d * dim * c) / (dim + c * Math.abs(d));
  const projette = (v, dec = .994) => (v / 1000) * dec / (1 - dec);

  /* le tiroir va à 0 (fermé), moyen ou grand */
  aT = null; aE = null;
  function tiroir(vers, vitesse) { if (aT) aT.stop(); pose = false;
    aT = ressort({ de: vis, vers, vitesse: vitesse || 0, response: .42, amorti: Math.abs(vitesse || 0) > 600 ? .86 : 1, maj: x => { vis = x; rend(); },
      fin: () => { aT = null; vis = vers; pose = true; rend(); if (vers === 0) { const s = S(); if (s && R.classList.contains("sOuv")) s.ferme(); } } }); aT.vers = vers; }
  function entree(vers, fin) { if (aE) aE.stop(); pose = false;
    aE = ressort({ de: ent, vers, response: vers ? .45 : .28, precision: .002, maj: x => { ent = x; rend(); }, fin: () => { aE = null; ent = vers; pose = true; rend(); fin && fin(); } }); }

  /* ---- le geste du tiroir (sur le tiroir et sur les ronds) : suit le doigt ; la grille défile, on ne tire que quand elle est tout en haut ---- */
  const defilant = (el, stop) => { for (let e = el; e && e !== stop; e = e.parentElement) { const cs = getComputedStyle(e);
      if (/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 1) return e; } return null; };
  g = null; let apresGlisse = 0;
  const debut = (x, y, cible) => { g = null; if (!ouvert || ent < .99) return; const pan = cible.closest && cible.closest("#sPan"), bar = cible.closest && cible.closest("#sBar");
    if (!pan && !bar) return; if (cible.closest("input")) return;
    g = { x0: x, y0: y, suivi: false, sc: pan && !cible.closest(".sH") ? defilant(cible, pan) : null, hist: [{ y, t: performance.now() }] }; };
  const bouge = (x, y, ev) => { if (!g) return; const dy = y - g.y0, dx = x - g.x0;
    if (!g.suivi) { if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) || (g.sc && g.sc.scrollTop > 0) || (dy < 0 && vis >= hG() - 1)) { g = null; return; }
      g.suivi = true; g.y0 = y; g.v0 = vis; if (aT) { aT.stop(); aT = null; } pose = false;
      const s = S(); if (vis < 1 && s && !R.classList.contains("sOuv")) s.ouvre(s.ouvert || dernier || "entete"); }
    if (ev.cancelable) ev.preventDefault();
    g.hist.push({ y, t: performance.now() }); if (g.hist.length > 6) g.hist.shift();
    let v = g.v0 - (y - g.y0); const M = hG(); if (v > M) v = M + elastique(v - M, G.H); if (v < 0) v = -elastique(-v, G.H);
    vis = v; rend(); };
  const fin = () => { if (!g) return; const s = g; g = null; if (!s.suivi) return; apresGlisse = performance.now();
    const a = s.hist[0], b = s.hist[s.hist.length - 1], dt = Math.max(16, b.t - a.t); let v = (b.y - a.y) / dt * 1000; if (performance.now() - b.t > 90) v = 0;
    const ou = vis - projette(v), pts = [0, hM(), hG()]; let best = pts[0]; pts.forEach(q => { if (Math.abs(q - ou) < Math.abs(best - ou)) best = q; });
    tiroir(best, -v); };
  addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else g = null; }, { passive: true, capture: true });
  addEventListener("touchmove", e => { if (g && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false, capture: true });
  addEventListener("touchend", fin, true); addEventListener("touchcancel", fin, true);
  let souris = false;
  addEventListener("mousedown", e => { if (e.button || e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return; souris = true; debut(e.clientX, e.clientY, e.target); if (g && !e.target.closest("input")) e.preventDefault(); /* pas de glisser-déposer du navigateur */ }, true);
  addEventListener("mousemove", e => { if (souris) bouge(e.clientX, e.clientY, e); }, true);
  addEventListener("mouseup", () => { if (souris) { souris = false; fin(); } }, true);
  /* le studio a ses propres petits gestes sur la poignée et la barre : c'est le nôtre qui les remplace ici */
  addEventListener("pointerdown", e => { const t = e.target; if (!t.closest) return;
    if ((t.closest("#sPan") && (t.closest(".sPoi") || (t.closest(".sH") && !t.closest("button")))) || t.closest("#sBar")) e.stopPropagation(); }, true);
  addEventListener("click", e => { if (performance.now() - apresGlisse < 350 && e.target.closest && e.target.closest("#sPan,#sBar")) { e.stopPropagation(); e.preventDefault(); } }, true);

  /* le studio s'ouvre (un rond touché) → le tiroir monte en moyen ; il se ferme tout seul (toucher son site sur Charms) → le tiroir descend */
  let dernier = "entete";
  new MutationObserver(() => { if (!ouvert || fermant) return; const on = R.classList.contains("sOuv"), s = S(); if (s && s.ouvert) dernier = s.ouvert;
    if (on && vis < 1 && !g && !(aT && aT.vers > 0)) tiroir(hM());
    else if (!on && vis > 1 && !g && !aT) tiroir(0); }).observe(R, { attributes: true, attributeFilter: ["class"] });

  /* ---- ouvrir / fermer (l'appli) ---- */
  let snap = null;
  const boite = () => P.D.querySelector(".defile") || P.D.scrollingElement;
  const enleveCharms = () => P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)").forEach(x => x.remove());
  const signe = () => [...P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")].map(x => [x.dataset.n, x.style.left, x.style.top, x._s, x._r].join(":")).join("|");
  const prend = () => { const s = S();
    return { studio: s && s.prend(), couleur: P.etat.couleur, vif: P.etat.vif, nomc: P.etat.nomc, libre: Object.assign({}, P.libre), signe: signe(),
      charms: [...P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")].map(x => ({ el: x.cloneNode(true), s: x._s, r: x._r, f: x._f })) }; };
  function annule() { const s0 = snap; if (!s0) return; const s = S();
    if (s && s0.studio) s.remet(s0.studio);   /* en-tête, forme, écriture, fond, effets, charms : le ✕ du studio */
    setTimeout(() => {   /* puis ses couleurs et la place exacte de ses charms */
      if (s0.couleur && P.etat.couleur !== s0.couleur) P.couleur(s0.couleur, true);
      if (s0.vif && P.etat.vif !== s0.vif) P.vif(s0.vif);
      if (s0.nomc && P.etat.nomc !== s0.nomc) P.nomc(s0.nomc);
      Object.keys(s0.libre || {}).forEach(q => { if (P.libre[q] !== s0.libre[q]) P.libre[q] = s0.libre[q]; }); try { P.couleurLibre("bl", P.libre.bl); } catch (e) {}
      if (signe() !== s0.signe) { enleveCharms(); const b = boite(); s0.charms.forEach(c => { const el = c.el.cloneNode(true); el._s = c.s; el._r = c.r; el._f = c.f; b.appendChild(el); }); }
    }, 350); }
  let aAnnuler = 0;
  const annuleTard = () => { clearTimeout(aAnnuler); aAnnuler = setTimeout(() => { aAnnuler = 0; annule(); }, 900); };
  function ouvre() { if (ouvert) return; const enAttente = !!aAnnuler; if (enAttente) { clearTimeout(aAnnuler); aAnnuler = 0; annule(); } ouvert = true; fermant = false; OF = null; if (aE) { aE.stop(); aE = null; } if (!enAttente) snap = prend(); classe("gOuv", true); vis = hM(); ent = 0; rend();
    const s = S(); if (s) s.ouvre(dernier);
    requestAnimationFrame(() => { classe("gIn", true); entree(1); });
    try { boite().scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} }
  /* la carte repart TOUT DE SUITE avec l'appli (elle suit p depuis là où elle est) ; le tiroir et les ronds s'en vont en même temps */
  function ferme(ensuite) { if (!ouvert) { ensuite && ensuite(); return; } const g0 = geo(Math.min(Math.max(vis, 0), hM()));
    if (aT) { aT.stop(); aT = null; } classe("gIn", false); ouvert = false; fermant = true; OF = g0; p = 1;
    entree(0, () => { fermant = false; classe("gOuv", false); vis = 0; rend(); const s = S(); if (s && R.classList.contains("sOuv")) s.ferme(); });
    ensuite && ensuite(); }
  const enHaut = () => setTimeout(() => { try { boite().scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} }, 200);

  /* l'appli montre le haut de son site (580 px) : quand elle change son écriture, on fait venir son nom dans la carte */
  function vise(k) { try { const b = boite(); if (!b) return;
    if (k === "ecriture") { const n = P.D.querySelector(".ecran .hent h1, .ecran .hf-nom, .ecran h1"); if (!n) return;
      const r = n.getBoundingClientRect(), y = b.scrollTop + r.top; if (r.top > 60 && r.bottom < VU - 120) return;
      b.scrollTo({ top: Math.max(0, y - (VU - 230)), behavior: "smooth" }); }
    else if (b.scrollTop > 0) b.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) {} }

  addEventListener("message", m => {
    if (m.origin !== O || !m.data || typeof m.data !== "object") return;
    const d = m.data;
    if (d.loginail === "g-geo") { ["W", "H", "HAUTO", "s0", "safeB"].forEach(k => { if (typeof d[k] === "number" && isFinite(d[k])) G[k] = d[k]; }); rend(); }
    else if (d.loginail === "g-p" && typeof d.p === "number") { p = d.p; if (!ouvert) { bougeP(); rend(); } }
    if (!P.pret) return;
    if (d.loginail === "g-ouvre") ouvre();
    else if (d.loginail === "g-annule") { ferme(); enHaut(); annuleTard(); }
    else if (d.loginail === "g-ferme") ferme();
    else if (d.loginail === "g-enregistre") { const r = window.enregistrePerso ? window.enregistrePerso() : false;
      if (r === true) { let br = null; try { br = JSON.parse(localStorage.getItem("loginail-brouillon")); } catch (e) {} snap = prend(); dit({ loginail: "g-enregistre", br }); }
      else dit({ loginail: "g-enregistre", erreur: r === "plein" ? "plein" : "rate" });
      ferme(); enHaut(); }
  });

  /* prêt : son site est posé et le studio construit → on habille ses ronds et son panneau, puis on le dit à l'appli */
  const habille = () => {
    document.querySelectorAll("#sBar .sB").forEach((b, i) => { b.style.setProperty("--gi", i);
      [...b.childNodes].forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) { const sm = document.createElement("small"); sm.textContent = n.textContent.trim(); n.replaceWith(sm); } }); });
    /* « Tous les réglages › » : sous le titre du panneau (le studio réécrit le titre à chaque panneau : on le remet) */
    const tt = document.querySelector("#sPan .sH b");
    if (tt) { const met = () => { if (!tt.querySelector(".gPlus")) { const b = document.createElement("button"); b.type = "button"; b.className = "gPlus"; b.textContent = "Tous les réglages ›";
        b.onclick = e => { e.stopPropagation(); dit({ loginail: "g-plus" }); }; tt.appendChild(b); }
      const t = tt.textContent; if (/écriture/i.test(t)) setTimeout(() => vise("ecriture"), 300); else if (/en-tête|fond|effets/i.test(t)) setTimeout(() => vise("haut"), 300); };
      new MutationObserver(met).observe(tt, { childList: true }); met(); } };
  const attends = () => { if (P.pret && P.D && S() && R.classList.contains("sPret") && document.querySelector("#sBar .sB")) {
      /* son site ne se touche pas en dehors des choix : pas de rond « crayon » sur sa photo */
      try { const s2 = P.D.createElement("style"); s2.textContent = ".tpEt,.tpVide{display:none!important}"; P.D.head.appendChild(s2); } catch (e) {}
      habille(); rend();
      /* les 5 panneaux du studio se construisent MAINTENANT, cachés (c'est lourd) : quand elle tire, tout est déjà prêt et ça glisse */
      const s = S(); try { s.ouvre("entete"); } catch (e) {}
      setTimeout(() => { try { if (!ouvert) s.ferme(); } catch (e) {} setTimeout(() => dit({ loginail: "g-pret" }), 300); }, 600); return; }
    setTimeout(attends, 150); };
  rend(); attends();
})();
