/* 19/12 (Produit · Marie : « quand elle change la photo sur son site, il faut que ça lui propose de bouger la photo, de l'agrandir » ;
   « je parle de "Ta photo" quand on est dans la personnalisation de site, la première photo de l'en-tête ») :
   dans Personnaliser de l'appli (glisse.html, « Ton style »), la fenêtre « Ta photo » n'avait que la forme, les effets et « Changer de photo » :
   la nouvelle photo se posait toute seule au milieu, sans pouvoir la bouger ni l'agrandir.
   · « Changer de photo » → dès que la photo est sur son site, l'écran noir « Ta photo » s'ouvre tout seul (le même que l'ancien studio, D171,
     perso/photo-entete.js) : le cadre a la forme de la case de son en-tête ; 1 doigt = placer ; 2 doigts ou le curseur = agrandir ou rétrécir ;
     aux limites ça résiste comme un élastique puis revient en douceur (ressort sans rebond 0,35 s, apple-design) ;
   · « Placer ta photo » (à côté de « Changer de photo ») rouvre cet écran avec le cadrage d'avant ;
   · « Annuler » = rien ne change ; « C'est bon » = le cadrage (BR.cadrage, decor-site.js) est posé sur son site, dans les 3 styles chargés,
     et part avec le reste quand elle touche ✓ (glisse-calque.js : C.enregistre garde déjà « cadrage »).
   Fichier à part (pas dans glisse-studio.js) : il ne fait que regarder les boutons de la fenêtre et lire les calques par window.__glisse. */
(() => {
  const D = document;
  const G = () => window.__glisse || null;
  const ici = () => { const g = G(); try { return g ? g.API(g.cur) : null; } catch (e) { return null; } };
  const tous = () => { const g = G(); if (!g) return []; const l = []; try { [g.cur, g.prev, g.next].forEach(c => { const X = g.API(c); if (X && !l.includes(X)) l.push(X); }); } catch (e) {} return l; };
  const deco = X => { try { return (X && X.W && X.W() && X.W().LGN_DECOR) || null; } catch (e) { return null; } };
  const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CSS = `
#gpEd{position:fixed;inset:0;z-index:2147483000;background:#121722;color:#fff;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .2s ease;font-family:Jost,system-ui,sans-serif;-webkit-user-select:none;user-select:none}
#gpEd.ouvert{opacity:1;pointer-events:auto}
#gpEd .gpCol{flex:1;display:flex;flex-direction:column;width:100%;max-width:520px;margin:0 auto;min-height:0}
#gpEd .gpHaut{height:calc(58px + var(--sa,env(safe-area-inset-top,0px)));display:flex;align-items:center;justify-content:space-between;padding:var(--sa,env(safe-area-inset-top,0px)) 16px 0;flex:none;box-sizing:border-box}
#gpEd .gpHaut button{background:none;border:0;color:#CFD8E3;font:400 16px Jost,system-ui,sans-serif;padding:10px 4px;min-width:70px;min-height:44px;text-align:left;cursor:pointer}
#gpEd .gpHaut b{font:700 17px "General Sans",Jost,system-ui,sans-serif}
#gpEd .gpHaut span{min-width:70px}
#gpEd .gpScene{flex:1;position:relative;overflow:hidden;touch-action:none;min-height:0;cursor:grab}
#gpEd .gpScene img{position:absolute;max-width:none;max-height:none;user-select:none;-webkit-user-drag:none;pointer-events:none}
#gpEd svg.gpFond,#gpEd svg.gpVoile{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#gpEd .gpCadre{position:absolute;pointer-events:none;opacity:0;transition:opacity .15s;
  background:linear-gradient(90deg,transparent calc(33.33% - .5px),rgba(255,255,255,.35) 0 calc(33.33% + .5px),transparent 0 calc(66.66% - .5px),rgba(255,255,255,.35) 0 calc(66.66% + .5px),transparent 0),
             linear-gradient(180deg,transparent calc(33.33% - .5px),rgba(255,255,255,.35) 0 calc(33.33% + .5px),transparent 0 calc(66.66% - .5px),rgba(255,255,255,.35) 0 calc(66.66% + .5px),transparent 0)}
#gpEd .gpScene.bouge .gpCadre{opacity:1}
#gpEd .gpAide{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:13.5px;color:#CFD8E3;transition:opacity .3s;pointer-events:none;padding:0 16px}
#gpEd .gpAide.cache{opacity:0}
#gpEd .gpReg{display:flex;align-items:center;gap:12px;padding:16px 28px 6px;flex:none}
#gpEd .gpReg svg{flex:none;fill:none;stroke:#CFD8E3;stroke-width:1.6}
#gpEd input[type=range]{flex:1;border:0;outline:none;margin:0;-webkit-appearance:none;appearance:none;height:28px;background:transparent}
#gpEd input[type=range]::-webkit-slider-runnable-track{height:3px;border-radius:3px;background:#4A5266}
#gpEd input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;margin-top:-10.5px;box-shadow:0 2px 6px rgba(0,0,0,.4)}
#gpEd input[type=range]::-moz-range-track{height:3px;border-radius:3px;background:#4A5266}
#gpEd input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:0}
#gpEd .gpFin{padding:14px 20px calc(18px + env(safe-area-inset-bottom,0px));flex:none}
#gpEd .gpOk{display:block;width:100%;height:50px;border:0;border-radius:25px;background:#fff;color:#121722;font:600 16px Jost,system-ui,sans-serif;cursor:pointer;transition:transform .12s}
#gpEd .gpOk:active{transform:scale(.97)}
/* dans la fenêtre « Ta photo » : « Changer de photo » et « Placer ta photo » côte à côte */
#fPlus:has(#gpPlacer){display:flex;gap:10px;padding:0 20px 4px}
#fPlus:has(#gpPlacer)>button{flex:1 1 0;min-width:0;width:auto;margin:4px 0 0;padding:0 10px;font-size:15px;white-space:nowrap}
#fPlus:has(#gpPlacer)>button svg{flex:none}
#gpPlacer{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:24px;background:#fff;color:var(--a-fonce,#1C2B4B);font-weight:500;box-shadow:0 1px 3px rgba(28,43,75,.12)}
#gpPlacer:active{transform:scale(.97)}
@media (max-width:359px){#fPlus:has(#gpPlacer)>button{font-size:14px;gap:6px;padding:0 6px}#fPlus:has(#gpPlacer){gap:8px;padding:0 14px 4px}}
@media (prefers-reduced-motion:reduce){#gpEd{transition:none}}`;
  { const st = D.createElement("style"); st.id = "gpCss"; st.textContent = CSS; D.head.appendChild(st); }

  const ed = D.createElement("div"); ed.id = "gpEd"; ed.setAttribute("aria-hidden", "true"); ed.setAttribute("role", "dialog"); ed.setAttribute("aria-label", "Ta photo");
  ed.innerHTML = `<div class="gpCol">
    <div class="gpHaut"><button type="button" class="gpAnnuler">Annuler</button><b>Ta photo</b><span></span></div>
    <div class="gpScene"><svg class="gpFond" aria-hidden="true"></svg><img class="gpImg" alt=""><svg class="gpVoile" aria-hidden="true"></svg><div class="gpCadre"></div><div class="gpAide">Glisse pour la placer · pince pour l'agrandir</div></div>
    <div class="gpReg">
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>
      <input type="range" class="gpZoom" min="0.5" max="4" step="0.01" value="1" aria-label="Agrandir ou rétrécir">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3"/></svg>
    </div>
    <div class="gpFin"><button type="button" class="gpOk">C'est bon</button></div>
  </div>`;
  D.body.appendChild(ed);
  const q = s => ed.querySelector(s), sc = q(".gpScene"), fondS = q(".gpFond"), img = q(".gpImg"), cad = q(".gpCadre"), voile = q(".gpVoile"), aide = q(".gpAide"), zoom = q(".gpZoom");

  /* ---- la case de sa photo dans son site : la plus grande case de l'en-tête qui montre sa photo du haut (comme photo-entete.js) ---- */
  const cible = X => { const L = deco(X); let S = null; try { S = X.D(); } catch (e) {} if (!L || !S) return null;
    const h = S.querySelector('.ecran:not([data-rideau]) [data-s="accueil"]') || S.querySelector('[data-s="accueil"]'); if (!h) return null;
    let liste = []; try { liste = L.cases().filter(el => h.contains(el)); } catch (e) {}
    let best = null, aire = 0; liste.forEach(el => { const r = el.getBoundingClientRect(), a = r.width * r.height; if (a > aire) { aire = a; best = el; } });
    return best && aire > 400 ? best : null; };
  const forme = (X, el, fw, fh) => { let cs; try { cs = X.W().getComputedStyle(el); } catch (e) { cs = getComputedStyle(el); } const cp = cs.clipPath || "";
    let m = /^path\(\s*(?:[a-z-]+\s*,\s*)?["'](.+)["']\s*\)$/i.exec(cp); if (m) return m[1];
    m = /^polygon\((.+)\)$/i.exec(cp); if (m) { const v = (x, t) => /%$/.test(x) ? parseFloat(x) / 100 * t : parseFloat(x) || 0;
      const pts = m[1].replace(/^(nonzero|evenodd)\s*,/, "").split(",").map(p => p.trim().split(/\s+/)); if (pts.length > 2) return "M" + pts.map(([x, y]) => v(x, fw).toFixed(1) + " " + v(y, fh).toFixed(1)).join("L") + "Z"; }
    const r = Math.min(fw / 2, fh / 2, parseFloat(cs.borderTopLeftRadius) || 0);
    return r ? `M${r} 0H${fw - r}A${r} ${r} 0 0 1 ${fw} ${r}V${fh - r}A${r} ${r} 0 0 1 ${fw - r} ${fh}H${r}A${r} ${r} 0 0 1 0 ${fh - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z` : `M0 0H${fw}V${fh}H0Z`; };
  const doux = X => { let c = ""; try { c = X.W().getComputedStyle(X.D().documentElement).getPropertyValue("--acc").trim(); } catch (e) {} return `color-mix(in srgb,${c || "#B5475E"} 16%,#F7F0EC)`; };

  /* ---- les calculs du site (decor-site.js) : l'image couvre toujours tout le cadre ---- */
  const borne = (v, a, b) => Math.min(Math.max(a, b), Math.max(Math.min(a, b), v));
  const place = (nw, nh, fw, fh, c) => { const k = Math.max(fw / nw, fh / nh) * c.s, w = nw * k, h = nh * k;
    const cx = borne(c.cx, fw / 2 / w, 1 - fw / 2 / w), cy = borne(c.cy, fh / 2 / h, 1 - fh / 2 / h);
    return { w, h, x: fw / 2 - cx * w, y: fh / 2 - cy * h, cx, cy }; };
  const elast = (o, dim) => (o * dim * .55) / (dim + .55 * Math.abs(o));   /* l'élastique d'Apple : plus on dépasse, moins ça suit */
  const charge = src => new Promise(ok => { const i = new Image(); i.onload = () => ok([i.naturalWidth, i.naturalHeight]); i.onerror = () => ok(null); i.src = src; });

  let br = null, F = {}, Fs = { w: 1, h: 1, d: "", doux: "" }, ressort = 0;
  const ouvert = () => ed.classList.contains("ouvert");
  const sMin = () => { if (!br || !br.w) return .5; const a = F.w / br.w, b = F.h / br.h; return Math.max(.1, Math.min(.5, Math.min(a, b) / Math.max(a, b))); };
  const placeCadre = () => { const W = sc.clientWidth, H = sc.clientHeight, ratio = Fs.w / Fs.h;
    let fw = W - 32, fh = fw / ratio; if (fh > H - 90) { fh = H - 90; fw = fh * ratio; }
    F = { w: fw, h: fh, x: (W - fw) / 2, y: (H - fh) / 2 - 14 };
    Object.assign(cad.style, { width: fw + "px", height: fh + "px", left: F.x + "px", top: F.y + "px" });
    const t = `translate(${F.x} ${F.y}) scale(${F.w / Fs.w} ${F.h / Fs.h})`;
    voile.setAttribute("viewBox", `0 0 ${W} ${H}`); fondS.setAttribute("viewBox", `0 0 ${W} ${H}`);
    fondS.innerHTML = `<path transform="${t}" d="${Fs.d}" fill="${Fs.doux}"/>`;
    voile.innerHTML = `<defs><mask id="gpMasque" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><path transform="${t}" d="${Fs.d}" fill="#000"/></mask></defs>
      <rect width="${W}" height="${H}" fill="rgba(20,18,18,.62)" mask="url(#gpMasque)"/>
      <path class="gpTrait" transform="${t}" d="${Fs.d}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
    try { const bb = voile.querySelector(".gpTrait").getBBox(), kx = F.w / Fs.w, ky = F.h / Fs.h;
      if (bb.width > 4 && bb.height > 4) Object.assign(cad.style, { left: F.x + bb.x * kx + "px", top: F.y + bb.y * ky + "px", width: bb.width * kx + "px", height: bb.height * ky + "px" }); } catch (e) {} };
  const dessine = libre => { if (!br || !br.w) return; const p = place(br.w, br.h, F.w, F.h, br);
    let x = p.x, y = p.y;
    if (libre) { x += elast(F.w / 2 - br.cx * p.w - p.x, F.w); y += elast(F.h / 2 - br.cy * p.h - p.y, F.h); }   /* pendant le geste : elle peut dépasser un peu, ça résiste */
    else { br.cx = p.cx; br.cy = p.cy; }
    Object.assign(img.style, { width: p.w + "px", height: p.h + "px", left: F.x + x + "px", top: F.y + y + "px" }); zoom.min = sMin().toFixed(2); zoom.value = br.s; };
  /* au lâcher : retour en douceur à une place permise (ressort sans rebond, réponse 0,35 s) */
  const revient = () => { if (!br || !br.w) return; cancelAnimationFrame(ressort);
    const s1 = Math.min(4, Math.max(sMin(), br.s)), p1 = place(br.w, br.h, F.w, F.h, { s: s1, cx: br.cx, cy: br.cy }), a = { s: br.s, cx: br.cx, cy: br.cy }, b = { s: s1, cx: p1.cx, cy: p1.cy };
    if (Math.abs(a.s - b.s) < 1e-3 && Math.abs(a.cx - b.cx) < 1e-4 && Math.abs(a.cy - b.cy) < 1e-4) return dessine();
    if (reduit()) { Object.assign(br, b); return dessine(); }
    const w = 2 * Math.PI / .35, t0 = performance.now();
    const pas = now => { const t = (now - t0) / 1000, f = (1 + w * t) * Math.exp(-w * t);
      br.s = b.s + (a.s - b.s) * f; br.cx = b.cx + (a.cx - b.cx) * f; br.cy = b.cy + (a.cy - b.cy) * f;
      if (f < .002) { Object.assign(br, b); dessine(); return; } dessine(true); ressort = requestAnimationFrame(pas); };
    ressort = requestAnimationFrame(pas); };

  /* neuve = sa photo vient d'arriver : on part du milieu, sans agrandir */
  const ouvre = async neuve => { if (ouvert()) return false; const X = ici(), L = deco(X), c = X && cible(X); if (!L || !c) return false;
    let src = ""; try { src = L.une(); } catch (e) {} if (!src) return false;
    const fw = c.clientWidth || 1, fh = c.clientHeight || 1; Fs = { w: fw, h: fh, d: forme(X, c, fw, fh), doux: doux(X) };
    const t = await charge(src); if (!t) return false;
    const cd = neuve ? null : (L.etat() || {}).cadrage;
    br = Object.assign({ s: 1, cx: .5, cy: .5 }, cd && !cd.sans ? { s: cd.s, cx: cd.cx, cy: cd.cy } : {}); br.w = t[0]; br.h = t[1]; img.src = src;
    const sa = getComputedStyle(D.documentElement).getPropertyValue("--sa"); if (sa) ed.style.setProperty("--sa", sa.trim());   /* l'appli donne la hauteur de l'heure et de la batterie */
    ed.classList.add("ouvert"); ed.setAttribute("aria-hidden", "false"); aide.classList.remove("cache");
    placeCadre(); dessine(); return true; };
  const ferme = () => { cancelAnimationFrame(ressort); ed.classList.remove("ouvert"); ed.setAttribute("aria-hidden", "true"); sc.classList.remove("bouge"); doigts.clear(); dep = null; };

  q(".gpAnnuler").onclick = ferme;
  q(".gpOk").onclick = () => { if (!br) return ferme(); cancelAnimationFrame(ressort);
    const s = Math.min(4, Math.max(sMin(), br.s)), p = place(br.w, br.h, F.w, F.h, { s, cx: br.cx, cy: br.cy });
    const c = { s: +s.toFixed(4), cx: +p.cx.toFixed(4), cy: +p.cy.toFixed(4) };
    tous().forEach(X => { const L = deco(X); if (L) try { L.cadrage(c); } catch (e) {} });   /* les 3 styles chargés : en glissant, elle la retrouve pareille */
    try { G().retouche && G().retouche(); } catch (e) {}
    ferme(); };
  zoom.oninput = () => { if (!br) return; cancelAnimationFrame(ressort); br.s = Math.max(sMin(), +zoom.value); dessine(); aide.classList.add("cache"); };

  /* glisser (1 doigt) et agrandir (2 doigts) */
  const doigts = new Map(); let dep = null;
  const etat = () => { const p = [...doigts.values()];
    const c = p.length >= 2 ? { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 } : p[0];
    const d = p.length >= 2 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0;
    return { c, d, s: br.s, cx: br.cx, cy: br.cy }; };
  sc.addEventListener("pointerdown", e => { if (!br) return; cancelAnimationFrame(ressort); try { sc.setPointerCapture(e.pointerId); } catch (x) {} doigts.set(e.pointerId, { x: e.clientX, y: e.clientY }); dep = etat(); sc.classList.add("bouge"); aide.classList.add("cache"); });
  sc.addEventListener("pointermove", e => { if (!doigts.has(e.pointerId) || !dep) return; e.preventDefault();
    doigts.set(e.pointerId, { x: e.clientX, y: e.clientY }); const now = etat();
    if (dep.d && now.d) { const brut = Math.log(dep.s * now.d / dep.d), lo = Math.log(sMin()), hi = Math.log(4);   /* en « log » : rétrécir et agrandir se sentent pareil */
      br.s = Math.exp(brut > hi ? hi + elast(brut - hi, 1) : brut < lo ? lo + elast(brut - lo, 1) : brut); }
    const k = Math.max(F.w / br.w, F.h / br.h) * br.s;
    br.cx = dep.cx - (now.c.x - dep.c.x) / (br.w * k); br.cy = dep.cy - (now.c.y - dep.c.y) / (br.h * k); dessine(true); });
  const leve = e => { doigts.delete(e.pointerId); dep = doigts.size ? etat() : null; if (!doigts.size) { sc.classList.remove("bouge"); revient(); } };
  sc.addEventListener("pointerup", leve); sc.addEventListener("pointercancel", leve);
  sc.addEventListener("wheel", e => { if (!br) return; e.preventDefault(); br.s = Math.min(4, Math.max(sMin(), br.s * (e.deltaY < 0 ? 1.08 : 1 / 1.08))); dessine(); aide.classList.add("cache"); }, { passive: false });
  ["gesturestart", "gesturechange"].forEach(t => ed.addEventListener(t, e => e.preventDefault()));   /* Safari : pas de zoom de toute la page */
  addEventListener("resize", () => { if (ouvert()) { placeCadre(); dessine(); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && ouvert()) ferme(); });

  /* les formes de la fenêtre « Ta photo » montrent SA photo découpée : la nouvelle, tout de suite (avant : l'ancienne restait jusqu'à la prochaine ouverture) */
  const vignettes = X => { let u = ""; try { u = X.photoUne() || deco(X).une(); } catch (e) {} if (!u) return; const r = D.getElementById("rangee"); if (!r) return;
    r.querySelectorAll(".v-forme2 image").forEach(i => i.setAttribute("href", u));
    r.querySelectorAll(".v-forme2 .ph-mini").forEach(s => { s.style.backgroundImage = `url("${u.replace(/"/g, "%22")}")`; }); };

  /* ---- « Changer de photo » : dès que la nouvelle photo est sur son site, l'écran s'ouvre tout seul ---- */
  let attend = false;
  D.addEventListener("click", e => { const t = e.target; if (!t || !t.closest || t.id === "fichier") return; attend = !!t.closest("#autrePhoto"); }, true);
  D.addEventListener("change", e => { const t = e.target; if (!t || t.id !== "fichier" || !attend) return; attend = false;
    if (!t.files || !t.files.length) return;
    const X0 = ici(), L0 = deco(X0); let avant = ""; try { avant = L0 ? L0.une() : ""; } catch (x) {}
    const t0 = Date.now();
    const guette = () => { const X = ici(), L = deco(X); let u = ""; try { u = L ? L.une() : ""; } catch (x) {}
      if (u && u !== avant && X && cible(X)) {
        tous().forEach(Y => { const LY = deco(Y); if (LY) try { LY.cadrage(null); } catch (x) {} });   /* une nouvelle photo part du milieu (pas le cadrage de l'ancienne) */
        vignettes(X);
        setTimeout(() => ouvre(true), 200); return; }
      if (Date.now() - t0 < 9000) setTimeout(guette, 120); };
    setTimeout(guette, 150); }, true);

  /* ---- « Placer ta photo » à côté de « Changer de photo » ---- */
  const ICONE = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4"/><circle cx="10" cy="10" r="2.6"/></svg>';
  const ajouteBouton = () => { const fp = D.getElementById("fPlus"); if (!fp) return; const ch = fp.querySelector("#autrePhoto");
    if (!ch || fp.querySelector("#gpPlacer")) return;
    const X = ici(); if (!X || !cible(X)) return;   /* une en-tête sans case photo : rien à placer */
    const b = D.createElement("button"); b.type = "button"; b.id = "gpPlacer"; b.innerHTML = ICONE + "Placer ta photo";
    b.onclick = () => ouvre(false); ch.after(b); };
  const surveille = () => { const fp = D.getElementById("fPlus"); if (!fp) return setTimeout(surveille, 300);
    new MutationObserver(ajouteBouton).observe(fp, { childList: true }); ajouteBouton(); };
  surveille();

  window.GLISSE_PHOTO = { ouvre, ferme, ouvert };
})();
