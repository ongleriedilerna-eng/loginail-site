/* 30/11 (Produit, D171 · maquette validée par Marie : maquettes/photo-entete-3011/index.html, « Oui, je la garde ») :
   dans Personnaliser (studio de l'appli ET page libre), elle TOUCHE la photo de son en-tête → l'écran noir « Ta photo » :
   · le cadre blanc a la forme exacte de la case de son en-tête (dehors assombri, grille pendant qu'elle bouge) ;
   · 1 doigt = placer ; 2 doigts ou le curseur = agrandir (×1 à ×4) ; jamais de trou (on serre toujours) ;
   · « Changer de photo » = les photos de son iPhone ; « Enlever » = une question, puis une case rose « + Ajoute ta photo » ;
   · « Annuler » = rien ne change ; « C'est bon » = c'est sur son site.
   Sur la photo : une étiquette « Touche pour modifier » qui bat 3 fois.
   02/12 (Marie : « Touche pour modifier, c'est moche » ; « qu'elle puisse agrandir OU rétrécir, là c'est bloqué ») :
   · l'étiquette devient un petit rond de verre avec un crayon (façon iPhone), qui apparaît avec un ressort ;
   · elle peut rétrécir sa photo (jusqu'à la voir entière, et au moins ×0,5) : le tour prend une couleur douce de son site ;
   · aux limites (trop grand, trop petit, trop loin) la photo résiste comme un élastique, puis revient en douceur au lâcher (apple-design).
   Le recadrage vit dans son site (loginail-creer/decor-site.js : BR.cadrage), enregistré avec le reste (perso-vrai.js),
   et posé sur toutes les en-têtes avec photo, téléphone ET ordinateur. */
(() => {
  const P = window.Pilote; if (!P) return;
  const D = document, R = D.documentElement;
  const deco = () => { try { return (P.W && P.W.LGN_DECOR) || null; } catch (e) { return null; } };
  const $ = s => D.querySelector(s);

  const CSS = `
@font-face{font-family:Titre;font-style:normal;font-weight:100 900;src:url(../loginail-site/polices/GeneralSans-700.woff2) format("woff2");font-display:swap}
#tpEdit{position:fixed;inset:0;z-index:2147483000;background:#121722;color:#fff;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .2s ease;font-family:Jost,sans-serif;-webkit-user-select:none;user-select:none}
#tpEdit.ouvert{opacity:1;pointer-events:auto}
#tpEdit .tpCol{flex:1;display:flex;flex-direction:column;width:100%;max-width:520px;margin:0 auto;min-height:0}
#tpEdit .tpHaut{height:calc(58px + env(safe-area-inset-top));display:flex;align-items:center;justify-content:space-between;padding:env(safe-area-inset-top) 16px 0;flex:none}
#tpEdit .tpHaut button{background:none;border:0;color:#CFD8E3;font:400 16px Jost,sans-serif;padding:10px 4px;min-width:70px;min-height:44px;text-align:left;cursor:pointer}
#tpEdit .tpHaut b{font:700 17px Titre,Jost,sans-serif}
#tpEdit .tpHaut span{min-width:70px}
#tpEdit .tpScene{flex:1;position:relative;overflow:hidden;touch-action:none;min-height:0;cursor:grab}
#tpEdit .tpFondS{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#tpEdit .tpScene img{position:absolute;max-width:none;max-height:none;user-select:none;-webkit-user-drag:none;pointer-events:none}
#tpEdit .tpCadre{position:absolute;pointer-events:none;transform:scale(.94);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
#tpEdit.ouvert .tpCadre{transform:none}
#tpEdit .tpVoile{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#tpEdit .tpCadre::before{content:"";position:absolute;inset:0;opacity:0;transition:opacity .15s;
  background:linear-gradient(90deg,transparent calc(33.33% - .5px),rgba(255,255,255,.35) 0 calc(33.33% + .5px),transparent 0 calc(66.66% - .5px),rgba(255,255,255,.35) 0 calc(66.66% + .5px),transparent 0),
             linear-gradient(180deg,transparent calc(33.33% - .5px),rgba(255,255,255,.35) 0 calc(33.33% + .5px),transparent 0 calc(66.66% - .5px),rgba(255,255,255,.35) 0 calc(66.66% + .5px),transparent 0)}
#tpEdit .tpScene.bouge .tpCadre::before{opacity:1}
#tpEdit .tpAide{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:13.5px;color:#CFD8E3;transition:opacity .3s;pointer-events:none;padding:0 16px}
#tpEdit .tpAide.cache{opacity:0}
#tpEdit .tpReg{display:flex;align-items:center;gap:12px;padding:16px 28px 6px;flex:none}
#tpEdit .tpReg svg{flex:none;fill:none;stroke:#CFD8E3;stroke-width:1.6}
#tpEdit input[type=range]{flex:1;border:0;outline:none;margin:0;-webkit-appearance:none;appearance:none;height:28px;background:transparent}
#tpEdit input[type=range]::-webkit-slider-runnable-track{height:3px;border-radius:3px;background:#4A5266}
#tpEdit input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;margin-top:-10.5px;box-shadow:0 2px 6px rgba(0,0,0,.4)}
#tpEdit input[type=range]::-moz-range-track{height:3px;border-radius:3px;background:#4A5266}
#tpEdit input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:0}
#tpEdit .tpActions{display:flex;justify-content:center;gap:10px;padding:10px 18px 6px;flex:none}
#tpEdit .tpActions button{flex:1;max-width:170px;height:46px;border-radius:99px;border:1px solid #3E4658;background:#1C2232;color:#fff;font:400 14.5px Jost,sans-serif;display:flex;align-items:center;justify-content:center;gap:7px;cursor:pointer}
#tpEdit .tpActions button svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7}
#tpEdit .tpActions button.rouge{color:#FF8A8A}
#tpEdit .tpFin{padding:8px 18px calc(16px + env(safe-area-inset-bottom));display:flex;justify-content:center;flex:none}
#tpEdit .tpOk{width:100%;max-width:340px;height:52px;border:0;border-radius:99px;font:500 16px Jost,sans-serif;color:#1C2B4B;background:#fff;cursor:pointer}
#tpConf{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .18s;font-family:Jost,sans-serif}
#tpConf.ouvert{opacity:1;pointer-events:auto}
#tpConf .tpFeuille{width:100%;max-width:520px;background:#fff;color:#1C2B4B;border-radius:22px 22px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));text-align:center;transform:translateY(30px);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
#tpConf.ouvert .tpFeuille{transform:none}
#tpConf b{font:700 18px Titre,Jost,sans-serif;display:block;margin-bottom:6px}
#tpConf p{margin:0 0 16px;font-size:13.5px;color:#5A6B85}
#tpConf button{display:block;width:100%;height:50px;border-radius:99px;border:0;font:500 15.5px Jost,sans-serif;margin-top:8px;cursor:pointer}
#tpConf .tpOui{background:#1C2B4B;color:#fff}#tpConf .tpNon{background:#EEF3F9;color:#1C2B4B}
#tpPop{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top));z-index:2147483002;transform:translate(-50%,-10px);background:#1C2B4B;color:#fff;font:400 13.5px Jost,sans-serif;padding:9px 16px;border-radius:99px;opacity:0;transition:all .25s;pointer-events:none;white-space:nowrap}
#tpPop.vu{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){#tpEdit,#tpEdit .tpCadre,#tpConf,#tpConf .tpFeuille,#tpPop{transition:none}}`;

  /* ce qui se pose DANS son site (l'étiquette et la case rose) — jamais sur le site publié : seulement ici, dans Personnaliser */
  const CSS_SITE = `
.tpEt{position:absolute;z-index:40;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;box-sizing:border-box;
  background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 6px 16px -6px rgba(0,0,0,.4);pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent;
  animation:tpArrive .5s cubic-bezier(.34,1.56,.64,1) both;transition:transform .12s ease-out}
.tpEt:active{transform:scale(.88)}
.tpEt svg{width:17px;height:17px;flex:none}
.tpEt::after{content:"";position:absolute;inset:-1px;border-radius:50%;box-shadow:0 0 0 0 rgba(255,255,255,.75);animation:tpHalo 1.4s ease-out .5s 2;pointer-events:none}
@keyframes tpArrive{from{opacity:0;transform:scale(.4)}}
@keyframes tpHalo{to{box-shadow:0 0 0 12px rgba(255,255,255,0)}}
@media (prefers-reduced-transparency:reduce){.tpEt{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}}
.tpVide{position:absolute;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#2F4C7A;font:400 14px Jost,sans-serif;
  border:2px dashed #8EC5EE;border-radius:16px;background:rgba(255,255,255,.35);cursor:pointer;pointer-events:auto;box-sizing:border-box}
.tpVide i{width:44px;height:44px;border-radius:50%;background:#8EC5EE;color:#fff;font:400 30px/42px Jost,sans-serif;text-align:center;font-style:normal}
@media (prefers-reduced-motion:reduce){.tpEt,.tpEt::after{animation:none}}`;

  { const st = D.createElement("style"); st.id = "tpCss"; st.textContent = CSS; D.head.appendChild(st); }
  const ed = D.createElement("div"); ed.id = "tpEdit"; ed.setAttribute("aria-hidden", "true"); ed.setAttribute("role", "dialog"); ed.setAttribute("aria-label", "Ta photo");
  ed.innerHTML = `<div class="tpCol">
    <div class="tpHaut"><button type="button" class="tpAnnuler">Annuler</button><b>Ta photo</b><span></span></div>
    <div class="tpScene"><svg class="tpFondS" aria-hidden="true"></svg><img class="tpImg" alt=""><svg class="tpVoile" aria-hidden="true"></svg><div class="tpCadre"></div><div class="tpAide">Glisse pour la placer · pince pour l'agrandir ou la rétrécir</div></div>
    <div class="tpReg">
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>
      <input type="range" class="tpZoom" min="0.5" max="4" step="0.01" value="1" aria-label="Agrandir ou rétrécir">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3"/></svg>
    </div>
    <div class="tpActions">
      <button type="button" class="tpChanger"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>Changer de photo</button>
      <button type="button" class="tpEnlever rouge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>Enlever</button>
    </div>
    <div class="tpFin"><button type="button" class="tpOk">C'est bon</button></div>
    <input type="file" class="tpFichier" accept="image/*" hidden>
  </div>`;
  const conf = D.createElement("div"); conf.id = "tpConf";
  conf.innerHTML = `<div class="tpFeuille" role="dialog" aria-label="Enlever ta photo ?"><b>Enlever ta photo ?</b><p>Ton en-tête restera joli sans photo. Tu pourras en remettre une quand tu veux.</p>
    <button type="button" class="tpOui">Oui, enlever</button><button type="button" class="tpNon">Non, la garder</button></div>`;
  const pop = D.createElement("div"); pop.id = "tpPop";
  D.body.append(ed, conf, pop);
  const q = s => ed.querySelector(s), sc = q(".tpScene"), fondS = q(".tpFondS"), img = q(".tpImg"), cad = q(".tpCadre"), voile = q(".tpVoile"), aide = q(".tpAide"), zoom = q(".tpZoom");
  const dit = t => { pop.textContent = t; pop.classList.add("vu"); clearTimeout(dit.t); dit.t = setTimeout(() => pop.classList.remove("vu"), 1600); };

  /* même calcul que le site (decor-site.js) : l'image couvre toujours tout le cadre */
  const borne = (v, a, b) => Math.min(Math.max(a, b), Math.max(Math.min(a, b), v));
  const place = (nw, nh, fw, fh, c) => { const k = Math.max(fw / nw, fh / nh) * c.s, w = nw * k, h = nh * k;
    const cx = borne(c.cx, fw / 2 / w, 1 - fw / 2 / w), cy = borne(c.cy, fh / 2 / h, 1 - fh / 2 / h);
    return { w, h, x: fw / 2 - cx * w, y: fh / 2 - cy * h, cx, cy, k }; };
  /* l'élastique d'Apple : plus on dépasse, moins ça suit */
  const elast = (o, dim) => (o * dim * .55) / (dim + .55 * Math.abs(o));
  /* le plus petit : la photo entière dans la case, et au moins ×0,5 */
  const sMin = () => { if (!br || !br.w) return .5; const a = F.w / br.w, b = F.h / br.h; return Math.max(.1, Math.min(.5, Math.min(a, b) / Math.max(a, b))); };
  const doux = () => { let c = ""; try { c = P.W.getComputedStyle(P.D.documentElement).getPropertyValue("--acc").trim(); } catch (e) {}
    return `color-mix(in srgb,${c || "#B5475E"} 16%,#F7F0EC)`; };
  const charge = src => new Promise(ok => { const i = new Image(); i.onload = () => ok([i.naturalWidth, i.naturalHeight]); i.onerror = () => ok(null); i.src = src; });
  /* une photo de l'iPhone → une image légère (comme les autres photos de Personnaliser : 1400 px, JPEG) */
  const enImage = fi => new Promise(ok => { const r = new FileReader(); r.onerror = () => ok(null); r.onload = () => { const im = new Image(); im.onerror = () => ok(null);
    im.onload = () => { const m = 1400, k = Math.min(1, m / Math.max(im.width, im.height)), cv = D.createElement("canvas");
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL("image/jpeg", .85)); }; im.src = r.result; }; r.readAsDataURL(fi); });

  /* ---- la case de la photo dans son site : la plus grande case de l'en-tête qui montre sa photo du haut ---- */
  const accueil = () => P.D && P.D.querySelector('.ecran:not([data-rideau]) [data-s="accueil"]');
  const cible = () => { const L = deco(), h = accueil(); if (!h) return null;
    let liste = []; try { liste = L ? L.cases().filter(el => h.contains(el)) : []; } catch (e) {}
    /* pas encore de photo du tout (« Votre photo apparaîtra ici ») → la case rose. Une en-tête qui montre une AUTRE de ses photos
       (Cachet, Notification, Feu d'artifice… : 15 en-têtes d'avant le studio) n'a ni étiquette ni « Ta photo » : ce n'est pas sa photo du haut. */
    let vide = false; if (!liste.length) { let u = "x"; try { u = L ? L.une() : "x"; } catch (e) {} if (u) return null;
      liste = [...h.querySelectorAll(".he-ph")].filter(el => !el.closest(".bjW")); vide = true; }
    let best = null, aire = 0; liste.forEach(el => { const r = el.getBoundingClientRect(), a = r.width * r.height; if (a > aire) { aire = a; best = el; } });
    return best && aire > 400 ? { el: best, h, vide } : null; };
  /* la partie qu'on voit vraiment (la case « Photo encadrée » montre la photo dans un cadre plus petit) */
  const vu = (el, h) => { const b = (el.closest(".wx-cad") || el).getBoundingClientRect(), a = h.getBoundingClientRect();
    const l = Math.max(b.left, a.left), t = Math.max(b.top, a.top), r = Math.min(b.right, a.right), bo = Math.min(b.bottom, a.bottom);
    return { x: l - a.left, y: t - a.top, w: r - l, h: bo - t }; };
  /* la forme exacte de la case : un dessin (chemin SVG) dans les mesures de la case */
  const forme = (el, fw, fh) => { const cs = (P.W || window).getComputedStyle(el), cp = cs.clipPath || "";
    let m = /^path\(\s*(?:[a-z-]+\s*,\s*)?["'](.+)["']\s*\)$/i.exec(cp); if (m) return m[1];
    m = /^polygon\((.+)\)$/i.exec(cp); if (m) { const v = (x, t) => /%$/.test(x) ? parseFloat(x) / 100 * t : parseFloat(x) || 0;
      const pts = m[1].replace(/^(nonzero|evenodd)\s*,/, "").split(",").map(p => p.trim().split(/\s+/)); if (pts.length > 2) return "M" + pts.map(([x, y]) => v(x, fw).toFixed(1) + " " + v(y, fh).toFixed(1)).join("L") + "Z"; }
    const r = Math.min(fw / 2, fh / 2, parseFloat(cs.borderTopLeftRadius) || 0);
    return r ? `M${r} 0H${fw - r}A${r} ${r} 0 0 1 ${fw} ${r}V${fh - r}A${r} ${r} 0 0 1 ${fw - r} ${fh}H${r}A${r} ${r} 0 0 1 0 ${fh - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z` : `M0 0H${fw}V${fh}H0Z`; };

  /* ---- l'éditeur ---- */
  let br = null, F = {}, Fs = { w: 1, h: 1, d: "" }, gardeSrc = null;
  const ouvert = () => ed.classList.contains("ouvert");
  const placeCadre = () => { const W = sc.clientWidth, H = sc.clientHeight, ratio = Fs.w / Fs.h;
    let fw = W - 32, fh = fw / ratio; if (fh > H - 90) { fh = H - 90; fw = fh * ratio; }
    F = { w: fw, h: fh, x: (W - fw) / 2, y: (H - fh) / 2 - 14 };
    Object.assign(cad.style, { width: fw + "px", height: fh + "px", left: F.x + "px", top: F.y + "px" });
    /* tout le dehors de la forme est assombri d'un seul calque sur toute la scène (pas de raccord) ; le trait blanc suit la forme */
    const W2 = sc.clientWidth, H2 = sc.clientHeight, t = `translate(${F.x} ${F.y}) scale(${F.w / Fs.w} ${F.h / Fs.h})`;
    voile.setAttribute("viewBox", `0 0 ${W2} ${H2}`); fondS.setAttribute("viewBox", `0 0 ${W2} ${H2}`);
    fondS.innerHTML = `<path transform="${t}" d="${Fs.d}" fill="${doux()}"/>`;
    voile.innerHTML = `<defs><mask id="tpMasque" maskUnits="userSpaceOnUse" x="0" y="0" width="${W2}" height="${H2}"><rect width="${W2}" height="${H2}" fill="#fff"/><path transform="${t}" d="${Fs.d}" fill="#000"/></mask></defs>
      <rect width="${W2}" height="${H2}" fill="rgba(20,18,18,.62)" mask="url(#tpMasque)"/>
      <path class="tpTrait" transform="${t}" d="${Fs.d}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
    /* la grille (pendant qu'elle bouge) : juste sur la forme */
    try { const bb = voile.querySelector(".tpTrait").getBBox(), kx = F.w / Fs.w, ky = F.h / Fs.h;
      if (bb.width > 4 && bb.height > 4) Object.assign(cad.style, { left: F.x + bb.x * kx + "px", top: F.y + bb.y * ky + "px", width: bb.width * kx + "px", height: bb.height * ky + "px" }); } catch (e) {} };
  const dessine = libre => { if (!br || !br.w) return; const p = place(br.w, br.h, F.w, F.h, br);
    let x = p.x, y = p.y;
    if (libre) { x += elast(F.w / 2 - br.cx * p.w - p.x, F.w); y += elast(F.h / 2 - br.cy * p.h - p.y, F.h); }   /* pendant le geste : elle peut dépasser un peu, ça résiste */
    else { br.cx = p.cx; br.cy = p.cy; }
    Object.assign(img.style, { width: p.w + "px", height: p.h + "px", left: F.x + x + "px", top: F.y + y + "px" }); zoom.min = sMin().toFixed(2); zoom.value = br.s; };
  /* au lâcher : retour en douceur à une place permise (ressort sans rebond, réponse 0,35 s) */
  let ressort = 0;
  const revient = () => { if (!br || !br.w) return; cancelAnimationFrame(ressort);
    const s1 = Math.min(4, Math.max(sMin(), br.s)), p1 = place(br.w, br.h, F.w, F.h, { s: s1, cx: br.cx, cy: br.cy }), a = { s: br.s, cx: br.cx, cy: br.cy }, b = { s: s1, cx: p1.cx, cy: p1.cy };
    if (Math.abs(a.s - b.s) < 1e-3 && Math.abs(a.cx - b.cx) < 1e-4 && Math.abs(a.cy - b.cy) < 1e-4) return dessine();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { Object.assign(br, b); return dessine(); }
    const w = 2 * Math.PI / .35, t0 = performance.now();
    const pas = now => { const t = (now - t0) / 1000, f = (1 + w * t) * Math.exp(-w * t);   /* amortissement critique */
      br.s = b.s + (a.s - b.s) * f; br.cx = b.cx + (a.cx - b.cx) * f; br.cy = b.cy + (a.cy - b.cy) * f;
      if (f < .002) { Object.assign(br, b); dessine(); return; } dessine(true); ressort = requestAnimationFrame(pas); };
    ressort = requestAnimationFrame(pas); };

  /* 19/12 (Marie : « quand elle met la photo, il faut que ça lui propose de bouger la photo, de l'agrandir ») :
     ouvre(neuve, apres) dit si l'écran s'est ouvert (false = son en-tête n'a pas de case photo) ;
     « apres » est appelé quand sa photo a changé (« C'est bon » ou « Enlever »), pour redessiner la rangée « Ta photo » de Personnaliser. */
  let apres = null;
  const ouvre = async (neuve, fin) => { const L = deco(), c = cible(); if (!L || !c || ouvert()) return false;
    const e = L.etat(), cd = e.cadrage;
    const fw = c.el.clientWidth || 1, fh = c.el.clientHeight || 1; Fs = { w: fw, h: fh, d: forme(c.el, fw, fh) };
    let src = neuve || "";
    if (!src) { if (c.vide || (cd && cd.sans)) { fichierSite(); return true; } src = L.une(); }
    const t = await charge(src); if (!t) { dit("Oups, cette photo n'a pas marché : essaie une autre"); return true; }
    br = neuve ? { src, s: 1, cx: .5, cy: .5, neuve: true } : Object.assign({ src, s: 1, cx: .5, cy: .5 }, cd && !cd.sans ? cd : {});
    br.w = t[0]; br.h = t[1]; img.src = src; apres = typeof fin === "function" ? fin : null;
    ed.classList.add("ouvert"); ed.setAttribute("aria-hidden", "false"); aide.classList.remove("cache");
    croix(false);
    placeCadre(); dessine(); return true; };
  /* 02/12 : dans l'appli, la croix (qui ferme Personnaliser) est en haut à gauche, sur « Annuler » : elle s'efface tant que « Ta photo » est ouvert */
  const croix = vue => { try { if (parent !== window) parent.postMessage({ loginail: "croix", vue }, "*"); } catch (e) {} };
  const ferme = () => { ed.classList.remove("ouvert"); ed.setAttribute("aria-hidden", "true"); conf.classList.remove("ouvert"); croix(true); };
  const fini = () => { const f = apres; apres = null; if (f) try { f(); } catch (e) {} };

  q(".tpAnnuler").onclick = () => { apres = null; ferme(); };
  q(".tpOk").onclick = () => { const L = deco(); if (!L || !br) return ferme();
    const c = { s: br.s, cx: br.cx, cy: br.cy };
    if (br.neuve) { gardeSrc = br.src; try { P.choisitPhoto(br.src); } catch (e) {} }   /* la nouvelle photo devient sa photo du haut (et rejoint ses photos) */
    L.cadrage(c); try { P.signale && P.signale("photo"); } catch (e) {}
    ferme(); dit("Ta photo est sur ton site"); fini(); };
  zoom.oninput = () => { if (!br) return; cancelAnimationFrame(ressort); br.s = Math.max(sMin(), +zoom.value); dessine(); aide.classList.add("cache"); };

  /* glisser (1 doigt) et agrandir (2 doigts) — comme la maquette */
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
  /* Safari (iPhone) : pas de zoom de toute la page pendant qu'elle écarte deux doigts */
  ["gesturestart", "gesturechange"].forEach(t => ed.addEventListener(t, e => e.preventDefault()));

  /* changer : les photos de son téléphone ; enlever : la petite question */
  const fi = q(".tpFichier");
  q(".tpChanger").onclick = () => fi.click();
  fi.onchange = async () => { const f = fi.files[0]; fi.value = ""; if (!f) return; const u = await enImage(f); if (!u) return dit("Oups, cette photo n'a pas marché : essaie une autre");
    const t = await charge(u); if (!t) return; br = { src: u, s: 1, cx: .5, cy: .5, w: t[0], h: t[1], neuve: true }; img.src = u; dessine(); };
  q(".tpEnlever").onclick = () => conf.classList.add("ouvert");
  conf.querySelector(".tpNon").onclick = () => conf.classList.remove("ouvert");
  conf.onclick = e => { if (e.target === conf) conf.classList.remove("ouvert"); };
  conf.querySelector(".tpOui").onclick = () => { const L = deco(); if (L) L.cadrage({ sans: 1 }); try { P.signale && P.signale("photo"); } catch (e) {}
    ferme(); dit("Photo enlevée"); setTimeout(marque, 50); fini(); };
  addEventListener("resize", () => { if (ouvert()) { placeCadre(); dessine(); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && ouvert()) { conf.classList.contains("ouvert") ? conf.classList.remove("ouvert") : ferme(); } });

  /* sans photo : la case rose « + Ajoute ta photo » ouvre ses photos (le choix se fait dans SON site, là où elle a touché) */
  let fiSite = null;
  const fichierSite = () => { const S = P.D; if (!S) return;
    if (!fiSite || fiSite.ownerDocument !== S) { fiSite = S.createElement("input"); fiSite.type = "file"; fiSite.accept = "image/*"; fiSite.hidden = true; S.body.appendChild(fiSite);
      fiSite.onchange = async () => { const f = fiSite.files[0]; fiSite.value = ""; if (!f) return; const u = await enImage(f); if (!u) return dit("Oups, cette photo n'a pas marché : essaie une autre"); ouvre(u); }; }
    fiSite.click(); };

  /* une autre façon de changer sa photo (la case « + Ta photo » des en-têtes, annuler…) : on repart d'un cadrage neuf */
  { const orig = P._choisitPhoto; if (orig) P._choisitPhoto = u => { const r = orig(u);
      if (u !== gardeSrc) { const L = deco(); try { const e = L && L.etat(); if (e && e.cadrage) L.cadrage(null); } catch (x) {} }
      gardeSrc = null; return r; }; }

  /* ---- dans son site : l'étiquette « Touche pour modifier », la case rose, et le toucher ---- */
  const PINCEAU = `<svg viewBox="0 0 24 24" fill="none" stroke="#1C2B4B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 5.5l3 3M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>`;
  function marque() { const S = P.D; if (!S || !S.body) return;
    if (!S.getElementById("tpCssSite")) { const st = S.createElement("style"); st.id = "tpCssSite"; st.textContent = CSS_SITE; S.head.appendChild(st); }
    const c = cible(), L = deco(), cd = L && L.etat().cadrage, sans = !!(c && (c.vide || (cd && cd.sans)));
    S.querySelectorAll(".tpEt,.tpVide").forEach(x => { if (!c || x.parentNode !== c.h || x.classList.contains("tpVide") !== sans) x.remove(); });
    if (!c) return;
    if (P.W.getComputedStyle(c.h).position === "static") c.h.style.position = "relative";
    const v = vu(c.el, c.h); if (v.w < 40 || v.h < 40) return;
    let x = c.h.querySelector(":scope>" + (sans ? ".tpVide" : ".tpEt"));
    if (!x) { x = S.createElement("div"); x.setAttribute("role", "button");
      if (sans) { x.className = "tpVide"; x.setAttribute("aria-label", "Ajoute ta photo"); x.innerHTML = "<i>+</i>Ajoute ta photo"; }
      else { x.className = "tpEt"; x.setAttribute("aria-label", "Modifier ta photo"); x.innerHTML = PINCEAU; }
      c.h.appendChild(x); }
    if (sans) Object.assign(x.style, { left: v.x + 10 + "px", top: v.y + 10 + "px", width: v.w - 20 + "px", height: v.h - 20 + "px" });
    else { const w = x.offsetWidth, hh = x.offsetHeight; Object.assign(x.style, { left: Math.max(v.x + 8, v.x + v.w - w - 10) + "px", top: v.y + v.h - hh - 10 + "px" }); } }
  setInterval(marque, 700);

  /* le toucher : un appui court, sans glisser (sinon c'est qu'elle fait défiler son site) */
  const PAS_ICI = "a,button,input,label,select,textarea,.lgn-sticker,.pzPoign,.burger,.menu,.cta,.he-btn,.hbtn";
  const branche = () => { const S = P.D, SW = S && S.defaultView; if (!SW || S._tpPhoto) return; S._tpPhoto = true;
    let t0 = null;
    const defile = () => { const b = S.querySelector(".defile"); return b ? b.scrollTop : 0; };
    SW.addEventListener("pointerdown", e => { t0 = e.isPrimary ? { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId, s: defile() } : null; }, true);
    SW.addEventListener("pointercancel", () => { t0 = null; }, true);
    SW.addEventListener("pointerup", e => { const a = t0; t0 = null; if (!a || e.pointerId !== a.id || ouvert()) return;
      if (Math.hypot(e.clientX - a.x, e.clientY - a.y) > 10 || Date.now() - a.t > 700 || Math.abs(defile() - a.s) > 2) return;
      if (R.classList.contains("sCh") && R.classList.contains("sOuv")) return;   /* studio : elle pose ses charms */
      if (S.querySelector(".lgn-sticker.choisiC")) return;
      const tg = e.target, sur = tg && tg.closest && tg.closest(".tpEt,.tpVide");
      if (!sur && tg && tg.closest && tg.closest(PAS_ICI)) return;
      const c = cible(); if (!c) return;
      if (!sur) { const v = vu(c.el, c.h), a2 = c.h.getBoundingClientRect(), x = e.clientX - a2.left, y = e.clientY - a2.top;
        if (x < v.x || y < v.y || x > v.x + v.w || y > v.y + v.h) return; }
      e.preventDefault(); e.stopPropagation(); ouvre(); }, true); };
  setInterval(branche, 700);

  window.TA_PHOTO = { ouvre, ferme, marque };
})();
