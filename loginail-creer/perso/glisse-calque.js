/* 15/12 · D293 (Marie : « code le, c'est bon, et mets en ligne ») — UN calque du nouvel écran Personnaliser (loginail-creer/glisse.html).
   Son VRAI site (pret.html avec son brouillon) piloté par le pilote du studio (perso-pilote.js, inchangé) : glisse.html en pose trois
   (le style qu'elle voit, celui d'avant, celui d'après) et leur parle par window.CALQUE.
   · Au départ : SON site tel qu'elle l'a laissé (même reprise que perso-vrai.js : en-tête, écriture, fond, couleurs, couleurs exactes, charms).
   · Un style (un look de Marie, ou ses propres retouches) se pose SANS toucher à sa photo ni à son en-tête (« sa photo et sa forme restent »).
   · Rien n'est enregistré ici tout seul (pas d'enregistrement automatique comme perso-vrai.js) : seul « J'ai fini » / Retour de glisse.html
     enregistre, et seulement depuis le calque qu'elle voit (les deux autres essaient d'autres styles dans le même navigateur). */
(function () {
  const P = window.Pilote; if (!P) return;
  P.VITE = true;   /* 16/12 (Marie : « Ton site arrive, ça met grave du temps ») : le pilote ne fait plus ses petites pauses de sécurité ici */
  const evalW = code => { try { return P.W.eval(code); } catch (e) { return undefined; } };
  const boite = () => P.D && (P.D.querySelector(".defile") || P.D.scrollingElement);
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const C = window.CALQUE = { pret: null, etat: null };

  /* ---- reprise de SON site (copie de perso-vrai.js, sans l'enregistrement automatique) ---- */
  /* 24/12 (Marie : « les charms qui cachent le nom ») : la place d'un charm se compte par rapport à la carte du nom (window.lgnCharms, pret.html), quelle que soit la hauteur de l'écran.
     carte(w) = la règle du moment ; suitCarte : si la photo ou le nom change de taille, les charms suivent (celui qu'elle tient reste sous son doigt). */
  /* 25/12 (la maison de Noël posée sur le nom) : les looks tout prêts sont dessinés avec la grande photo ; avec une forme (celle de « Partir de zéro »), la photo est moins haute
     et le charm du milieu tombait sur le nom. nu = true : on compte depuis la grande photo. Sert aussi quand elle change la forme de sa photo (suitCarte). */
  const carte = (w, nu) => { try { const m = P.W.lgnCharms && P.W.lgnCharms(boite()); return m ? m(w, nu) : null; } catch (e) { return null; } };
  let regle = null, oeil = null, oeilS = null, vusO = [];
  const suitCarte = () => { try { const R = P.W.ResizeObserver, L = [...P.D.querySelectorAll(".hent,.hent .wx-cad,.hent .he-txt")]; regle = carte(390, true);
    if (!R || (oeil && L.length === vusO.length && L.every((x, i) => x === vusO[i]))) return; if (oeil) oeil.disconnect(); if (oeilS) oeilS.disconnect(); vusO = L;
    const recale = () => { const m = carte(390, true), a = regle; if (m && a) P.D.querySelectorAll(".lgn-sticker").forEach(el => { if (C._pris && C._pris.el === el) return;
        const s = parseFloat(el.style.height) || el.offsetHeight || 0, y = (parseFloat(el.style.top) || 0) + s / 2; el.style.top = m.va(a.vient(y)) - s / 2 + "px"; }); if (m) { regle = m; if (!vusO.every(x => x.isConnected)) P.W.requestAnimationFrame(suitCarte); } };
    oeil = new R(recale); L.forEach(x => oeil.observe(x));
    oeilS = new P.W.MutationObserver(recale); L.forEach(x => { if (!x.classList.contains("hent")) oeilS.observe(x, { attributes: true, attributeFilter: ["style"] }); }); }   /* 25/12 : la carte remontée (translate) ne change pas de taille : on regarde aussi son style */
     catch (e) {} };
  function remetCharms(L) { const b = boite(); if (!b) return; P.D.querySelectorAll(".lgn-st").forEach(x => x.remove());
    const w0 = L[0].w || b.clientWidth || 390, k = b.clientWidth / w0;
    L.forEach((c, i) => { const m = carte(c.w || w0), eto = c.n === "__etoile", s = c.s * k, el = P.D.createElement(eto ? "div" : "img");
      el.className = "lgn-sticker" + (eto ? " lgn-etoile" : ""); el.dataset.n = c.n;
      if (eto) { el.dataset.g = "r" + i; el.innerHTML = `<i style="animation-delay:${(-(i * .37) % 1.6).toFixed(2)}s">✦</i>`; } else { el.src = "../loginail-site/charms/" + String(c.n).replace(/[^a-z0-9-]/gi, "") + ".webp"; el.draggable = false; }
      el._s = s; el._r = c.r || 0; el._f = c.f === -1 ? -1 : 1;
      el.style.cssText = `position:absolute;z-index:9000;left:${c.x / 100 * b.clientWidth - s / 2}px;top:${(m ? m.va(c.y) : c.y * k) - s / 2}px;width:${s}px;height:${s}px;rotate:${el._r}deg;${el._f === -1 ? "scale:-1 1;" : ""}touch-action:none;cursor:grab;user-select:none;${eto ? "" : "filter:drop-shadow(0 4px 6px rgba(0,0,0,.25));"}`;
      b.appendChild(el); }); suitCarte(); }
  let charmsAttente = null;
  P.reprend = () => {
    const br = evalW(`typeof BR!=="undefined"&&BR?JSON.parse(JSON.stringify({entete:BR.entete,police:BR.police,fond:BR.fond,couleur:BR.couleur,vif:BR.vif,nomc:BR.nomc,blocs:BR.blocs,libre:BR.libre,stickers:BR.stickers})):null`);
    if (!br || !br.entete) return false;
    Object.assign(P.etat, { entete: br.entete, police: br.police || P.etat.police, fond: br.fond || "", couleur: br.couleur || P.etat.couleur, vif: br.vif || "", nomc: br.nomc || "noir", blocs: br.blocs || "verre" });
    P.entete(br.entete, true);
    if (br.police) setTimeout(() => { const b = P.D.querySelector(`#pzPol [data-p="${br.police}"]`); if (b) b.click(); }, 200);
    if (br.libre) Object.keys(P.libre).forEach(q => { if (br.libre[q]) P.couleurLibre(q, br.libre[q]); });
    /* 16/12 : ses charms posés dès que l'en-tête est redessinée (0,15 s, avant : 0,9 s), et reposés si le site les a enlevés en finissant de se dessiner */
    if (Array.isArray(br.stickers) && br.stickers.length) { charmsAttente = br.stickers;
      const pose = () => { if (charmsAttente !== br.stickers) return; try { if (!P.D.querySelector(".lgn-sticker")) remetCharms(br.stickers); } catch (e) {} };
      setTimeout(pose, 150); setTimeout(pose, 400); setTimeout(pose, 700); setTimeout(() => { pose(); charmsAttente = null; }, 1000); }
    return true; };

  /* ---- ce qu'on voit d'elle dans le site : la partie touchée est entourée, les parties « clignent » pour l'aide ---- */
  const CSS = `html,body{scrollbar-width:none}::-webkit-scrollbar{display:none}
.pzPoign{display:none!important}
.lm-btn{visibility:hidden!important}
/* 15/12 nuit (Marie : « un rond bizarre qui apparaît dans À propos ») : le bouton menu rond du site flottait en haut à droite, sous la coche */
.lm-btn{display:none!important}
/* 17/12 (Marie : « il y a le trait blanc, après un trait noir, et après mon site ; faut qu'on l'enlève […] il est tout autour ») : la partie touchée avait un trait blanc DÉCOLLÉ
   de 5 px + une ombre bleu-noir de 10 px qui remplissait l'espace entre les deux (= le trait noir, tout autour). Maintenant : trait blanc seul, à 3 px (l'espace garde la couleur du site) ; aucune ombre, aucun trait foncé. */
.glVise{outline:3px solid rgba(255,255,255,.95)!important;outline-offset:3px;box-shadow:none!important}
h1.glVise{border-radius:14px}
.lgn-sticker.glVise{outline:none!important;box-shadow:none!important;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 9px rgba(255,255,255,.95)) drop-shadow(0 6px 8px rgba(0,0,0,.22))!important}
@keyframes glClin{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,0),0 0 0 0 rgba(28,43,75,0)}35%{box-shadow:0 0 0 4px rgba(255,255,255,.95),0 0 0 4px rgba(28,43,75,0)}}
@keyframes glClinC{0%,100%{filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}35%{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 12px rgba(255,255,255,.95))}}
.glClin{animation:glClin .9s cubic-bezier(.2,.8,.2,1)!important}
h1.glClin{border-radius:14px}
.lgn-sticker.glClin{animation:glClinC .9s cubic-bezier(.2,.8,.2,1)!important}
@media (prefers-reduced-motion:reduce){.glClin,.lgn-sticker.glClin{animation-duration:1.4s!important}}
/* 16/12 soir : pendant que la fenêtre du bas monte ou descend, ce qui bouge dans son site attend (le téléphone n'a que le site à rapetisser) */
html.glPause *,html.glPause *::before,html.glPause *::after{animation-play-state:paused!important}`;

  const vu = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < (P.W.innerHeight || 9999); };
  /* les parties de son site, dans l'ordre où on les cherche sous le doigt (le plus petit d'abord) */
  C.elems = part => { const D = P.D; if (!D) return [];
    if (part === "charms") return [...D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")].filter(vu);
    if (part === "ecriture") return [D.querySelector(".hent .he-txt h1") || D.querySelector(".he-txt h1") || D.querySelector("h1")].filter(vu);
    if (part === "couleur") return [D.querySelector(".hent .he-btn") || D.querySelector(".he-btn")].filter(vu);
    if (part === "photo") { const ph = D.querySelector(".hent .he-ph") || D.querySelector(".he-ph"); const cad = ph && ph.closest(".wx-cad"); return [cad || ph].filter(vu); }
    if (part === "carte") return [D.querySelector(".hent .he-txt") || D.querySelector(".he-txt")].filter(vu);
    /* 15/12 soir (Marie) : les autres parties de son site qu'on touche pour les changer */
    const sec = c => D.querySelector(".defile > .sec." + c);
    if (part === "cadeau") return [D.querySelector(".ccs-carte")].filter(vu);
    if (part === "real") return [sec("e-real")].filter(vu);
    if (part === "presta") return [sec("e-presta")].filter(vu);
    /* 15/12 nuit (Marie : « on peut le faire pour tout ») : 3 looks aussi pour ces parties (designs-site.js, TROIS) */
    if (["avis", "visite", "horaires", "acces", "insta"].includes(part)) return [sec("e-" + part)].filter(vu);
    /* 16/12 soir (Marie : « quand je clique sur À propos, je devrais pouvoir écrire le texte » ; « dans le salon, juste modifier la photo ») :
       toute la partie se touche, et ouvre sa fenêtre en bas (plus les photos de l'iPhone d'un coup) */
    if (part === "moi") return [sec("e-moi")].filter(vu);
    if (part === "salon") return [sec("e-salon")].filter(vu);
    return []; };
  const ORDRE = ["charms", "ecriture", "couleur", "photo", "cadeau", "moi", "salon", "real", "presta", "carte", "avis", "visite", "horaires", "acces", "insta"];
  /* 15/12 nuit (Marie : « quand je clique sur Première visite, faut pas que ça me demande de changer le fond ; le fond, que quand je touche
     le fond, à gauche, à droite, en haut ») : « fond » seulement là où on voit vraiment le fond (les bords, le haut, entre deux parties) ;
     toucher une partie qui n'a pas de choix (Première visite, Le salon, un titre, un texte…) = rien (null) */
  const surLeFond = (x, y) => { const D = P.D, W = P.W; if (!D) return false;
    const el = D.elementFromPoint(x, y); if (!el) return true;
    if (el === D.documentElement || el === D.body || el.matches(".defile, .ecran, .tel, .col, .rangee")) return true;
    /* l'emballage transparent d'une partie (le haut du site) : on est entre ses morceaux, donc sur le fond */
    if (el.parentElement && el.parentElement.matches(".defile")) { const cs = W.getComputedStyle(el);
      return cs.backgroundImage === "none" && (cs.backgroundColor === "transparent" || /rgba\(.*,\s*0\)$/.test(cs.backgroundColor)); }
    return false; };
  /* 24/12 (Marie : « pour changer le fond, c'est hyper précis ») : autour de la photo et de la carte, le fond n'était qu'une bande de 12 px.
     Le bord de la photo et de la carte (12 px vers l'intérieur) compte maintenant comme le fond, seulement si l'on voit du fond à gauche ET à droite
     (pas sur une photo qui touche les bords de l'écran). Les charms, le nom et le bouton gardent leur place : ils sont cherchés avant. */
  const BORD_F = 12, bordDuFond = (r, x, y) => r.width > 120 && r.height > 90 && r.left > 6 && r.right < P.W.innerWidth - 6 &&
    (x < r.left + BORD_F || x > r.right - BORD_F || y < r.top + BORD_F || y > r.bottom - BORD_F);
  /* 24/12 (look Miami : toucher le nom du salon attrapait un charm posé au-dessus ; Marie : « Oui, corrige ») : la boîte d'un charm est un carré, ses coins sont vides, et penché
     elle est encore plus grande : elle couvrait le nom. Sur le nom ou le bouton, un charm ne compte que si l'on touche son dessin (un rond autour de son centre). Ailleurs, rien ne change. */
  const dedans = (r, x, y, m) => x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m;
  const surTexte = (x, y) => ["ecriture", "couleur"].some(o => C.elems(o).some(el => dedans(el.getBoundingClientRect(), x, y, 4)));
  const surDessin = (el, x, y) => { const r = el.getBoundingClientRect(); return Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2) < (el.offsetWidth || r.width) * .42; };
  C.partie = (x, y) => { const texte = surTexte(x, y); for (const o of ORDRE) for (const el of C.elems(o)) { if (texte && o === "charms" && !surDessin(el, x, y)) continue; const r = el.getBoundingClientRect(), m = o === "charms" ? 4 : ["avis", "visite", "horaires", "acces", "insta", "moi", "salon"].includes(o) ? -14 : 8;   /* ces grandes parties : le bord reste au fond */
    if (x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m) return (o === "photo" || o === "carte") && bordDuFond(r, x, y) ? "fond" : o; }
    return surLeFond(x, y) ? "fond" : null; };
  /* le rectangle d'une partie (pour la visite foncée), dans le calque */
  C.rect = part => { const el = C.elems(part)[0]; if (!el) return null; const r = el.getBoundingClientRect(), H = P.W.innerHeight, W = P.W.innerWidth;
    const top = Math.max(0, r.top), bottom = Math.min(H, r.bottom), left = Math.max(0, r.left), right = Math.min(W, r.right);
    return { left, top, width: right - left, height: bottom - top, rayon: P.W.getComputedStyle(el).borderRadius }; };
  C.vise = part => { const D = P.D; if (!D) return; D.querySelectorAll(".glVise").forEach(x => x.classList.remove("glVise"));
    if (part && part !== "fond") ((part === "horaires" && carteEl()) ? [carteEl()] : C.elems(part)).forEach(x => x.classList.add("glVise")); };
  /* 19/12 soir (Marie) : Infos pratiques = 3 bulles qui se changent chacune (h = Horaires, s = Bon à savoir, a = Avant votre rendez-vous) */
  C.carteH = "";
  const carteEl = () => { try { return C.carteH ? P.D.querySelector(".dz-i > .dz-c-" + C.carteH) : null; } catch (e) { return null; } };
  C.carteSous = (x, y) => { let q = "", best = 1e9;   /* par les rectangles (elementFromPoint se trompe dans un calque réduit, sous WebKit) */
    try { P.D.querySelectorAll(".dz-i > .dz-carte").forEach(cc => { const r = cc.getBoundingClientRect(), dd = y >= r.top && y <= r.bottom ? -1 : Math.min(Math.abs(y - r.top), Math.abs(y - r.bottom));
      if (dd < best) { best = dd; q = cc.classList.contains("dz-c-h") ? "h" : cc.classList.contains("dz-c-s") ? "s" : "a"; } }); } catch (e) {}
    return (C.carteH = q || "h"); };
  C.pause = on => { try { P.D.documentElement.classList.toggle("glPause", !!on); } catch (e) {} };
  C.clin = part => C.elems(part).forEach(el => { el.classList.remove("glClin"); void el.offsetWidth; el.classList.add("glClin"); setTimeout(() => el.classList.remove("glClin"), 950); });

  /* ---- un style = un look (même format que looks-marie.js : f p co v nc bl lb c pos et) ---- */
  C.capture = () => { const box = boite(), W = box.clientWidth || 390, H = box.clientHeight || 780, r1 = v => Math.round(v * 10) / 10, pos = {}, et = [];
    P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)").forEach(im => pos[im.dataset.n] = [r1(parseFloat(im.style.left) / W * 100), r1(parseFloat(im.style.top) / H * 100), Math.round(im._s || 74), Math.round(im._r || 0), im._f === -1 ? -1 : 1]);
    P.D.querySelectorAll(".lgn-etoile").forEach(x => et.push([r1(parseFloat(x.style.left) / W * 100), r1(parseFloat(x.style.top) / H * 100), Math.round(x._s || 20)]));
    return { f: P.etat.fond || "", p: P.etat.police, co: P.etat.couleur, v: P.etat.vif, nc: P.etat.nomc, bl: P.etat.blocs, lb: Object.assign({}, P.libre), c: P.poses(), pos, et }; };
  let jeton = 0;
  /* poser un style tout entier (en arrière-plan : vite, sans rideau ni charms un par un) */
  /* 17/12 (Marie : « les looks Piercings marine, Gelée rose… ça met grave du temps à ce que je les swipe ») : poser un look prenait 1,5 à 4 s
     (0,74 s de pauses fixes + l'image du fond téléchargée au dernier moment), et tant que le style d'après n'est pas prêt, le doigt ne peut pas glisser.
     Maintenant : les images (fond, charms, écriture) se téléchargent à l'avance, même pendant un glissé (ça ne ralentit rien) ;
     le travail lourd (redessiner le site) attend que le glissé soit fini (C.attendre, donné par glisse-studio.js), puis se fait sans pause fixe. */
  const image = () => new Promise(r => { requestAnimationFrame(() => r()); setTimeout(r, 60); });   /* une image d'écran (au plus 60 ms si le calque n'est pas redessiné) */
  const feu = async () => { await image(); const t0 = Date.now(); while (C.attendre && C.attendre() && Date.now() - t0 < 8000) await pause(24); };   /* feu vert : plus rien ne bouge à l'écran */
  const fondPose = async () => { const t0 = Date.now(); while (P._attente > 0 && Date.now() - t0 < 1600) await pause(16); };
  const tires = new Map();
  const tire = u => { if (!u) return Promise.resolve(); if (tires.has(u)) return tires.get(u);
    const pr = new Promise(ok => { const im = new Image(); im.decoding = "async"; im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(ok); im.onerror = ok; setTimeout(ok, 1500); im.src = u; });
    tires.set(u, pr); return pr; };
  const urlFond = n => { const x = P.fonds().find(f => f[0] === n), u = x && ((x[1] || "").match(/url\((['"]?)([^'")]+)['"]?\)/) || [])[2];
    return u && !/^data:/.test(u) ? new URL(u, P.D.baseURI).href : ""; };
  /* charger À L'AVANCE ce dont un look a besoin (image du fond, charms, écriture) : rien ne s'affiche, ça remplit seulement le cache */
  C.prechauffe = L => { try { if (!L) return Promise.resolve();
    (L.c || []).slice(0, P.MAX).forEach(n => tire(new URL("../loginail-site/charms/" + n + ".webp", P.D.baseURI).href));
    if (L.p && P.D.fonts) { const fam = P.famille(L.p); if (fam) P.D.fonts.load("32px " + fam).catch(() => {}); }
    return tire(urlFond(L.f)); } catch (e) { return Promise.resolve(); } };
  C.applique = async L => { const j = ++jeton, vieux = () => j !== jeton;
    C.pretStyle = false;
    await C.prechauffe(L); if (vieux()) return false;   /* l'image du fond arrive (déjà là si préchauffée) */
    await feu(); if (vieux()) return false;
    charmsAttente = null;   /* 22/12 : un look arrivé dans la 1re seconde gardait AUSSI les charms de son look à elle (reposés par P.reprend) : l'image de « Noël » avait ceux de Cyber disco */
    P.poses().forEach(n => P.charm(n)); while (P.nbEtoiles()) P.enleveEtoiles();
    P.fond(L.f || ""); await fondPose(); if (vieux()) return false;
    if (L.co) { P.etat.vif = L.v || P.etat.vif; P.couleur(L.co, true); if (L.v) P.vif(L.v); } else if (!L.f || !P.assortir()) { P.couleur("noir", true); P.vif("noirb"); }
    if (L.nc) P.nomc(L.nc); if (L.bl) P.blocs(L.bl);
    P.effaceLibre(); if (L.lb) Object.entries(L.lb).forEach(([q, v]) => { if (v) P.couleurLibre(q, v); });
    await feu(); if (vieux()) return false;   /* le travail est coupé en petits morceaux */
    if (L.p) P.police(L.p);
    await feu(); if (vieux()) return false;
    const ok = P.charmsTous(), box = boite(), mL = carte(390, true);   /* les looks sont dessinés sur 390 × 844 */
    for (const c of (L.c || []).filter(x => ok.includes(x)).slice(0, P.MAX)) { if (vieux()) return false; P.charm(c);
      const im = P.D.querySelector(`.lgn-sticker[data-n="${c}"]`), xy = L.pos && L.pos[c];
      if (im) { im.style.animation = "none"; if (xy) { im.style.left = box.clientWidth * xy[0] / 100 + "px"; im.style.top = (mL ? mL.va(844 * xy[1] / 100 + (xy[2] || 74) / 2) - (xy[2] || 74) / 2 : box.clientHeight * xy[1] / 100) + "px";
        if (xy[2]) { im._s = xy[2]; im._r = xy[3] || 0; im._f = xy[4] || 1; im.style.width = im.style.height = im._s + "px"; im.style.rotate = im._r + "deg"; im.style.scale = im._f === -1 ? "-1 1" : ""; } } } }
    const et = L.et || []; for (let i = 0; i < et.length; i += 3) P.etoiles();
    [...P.D.querySelectorAll(".lgn-etoile")].forEach((x, i) => { const s = et[i]; if (!s) return x.remove(); x.style.left = box.clientWidth * s[0] / 100 + "px"; x.style.top = (mL ? mL.va(844 * s[1] / 100 + s[2] / 2) - s[2] / 2 : box.clientHeight * s[1] / 100) + "px"; x._s = s[2]; x.style.width = x.style.height = s[2] + "px"; });
    suitCarte(); try { box.scrollTop = 0; } catch (e) {}
    /* l'écriture DU LOOK chargée (préchauffée : en général déjà là ; plafond 0,4 s) puis deux images : le style est dessiné quand on le dévoile */
    try { const fam = L.p && P.D.fonts && P.famille(L.p); if (fam) await Promise.race([P.D.fonts.load("32px " + fam), pause(400)]); } catch (e) {}
    await image(); await image(); if (vieux()) return false;
    try { P.ajusteBouton && P.ajusteBouton(999); } catch (e) {}
    suitBouton();   /* 17/12 : les prestations prennent la couleur du bouton de ce style */
    C.pretStyle = true; return true; };

  /* ---- les choix d'une partie ---- */
  C.ECRITURES = ["manuscrite", "chic", "pinup", "bonbon", "seventies", "y2k", "gothique", "calligraphie", "feminine", "feutre"];   /* D127, dans cet ordre */
  /* 15/12 soir (Marie : « il faut qu'on puisse voir huit écritures, 4 en haut, 4 en bas, et on swipe ») : après les 10 de D127, les 27 choisies par Marie le 28/11 (ecritures-27.html) */
  C.ECRITURES = C.ECRITURES.concat(["retro", "parisienne", "bulle", "doudou", "affiche", "guimauve", "pixel", "graffiti", "couture", "dentelle", "gourmande", "pinceau", "monstre", "litteraire", "imperiale", "ballet", "rochester", "molle", "gothiquenoir", "broderie", "griffe", "elegante"].filter(k => !C.ECRITURES.includes(k)));   /* 17/12 (D328) : + Élégante (Italiana) = 32, 4 pages pleines de 8 */
  C.polices = () => { const noms = {}; try { P.polices().forEach(([k, n]) => noms[k] = n); } catch (e) {}
    const l = C.ECRITURES.filter(k => noms[k]); if (P.etat.police && !l.includes(P.etat.police) && noms[P.etat.police]) l.unshift(P.etat.police);   /* la sienne d'avant reste proposée, en premier (D127) */
    return l.map(k => [k, noms[k], P.famille(k)]); };
  /* 17/12 (Marie : « quand je change l'écriture, ça fait un bug où ça saute ») : changer d'écriture ne reconstruit pas son site ; la copie figée
     posée par-dessus (le « rideau ») ne servait à rien ici, et c'est elle qui sautait (sa grande photo disparaissait le temps de se redessiner).
     Maintenant : l'écriture est d'abord chargée, puis posée d'un coup sur le vrai site, la taille du nom réglée dans la même image. */
  C.police = k => (P.policeDouce ? P.policeDouce(k) : P.police(k));
  C.fonds = () => P.fonds();
  C.vignetteFond = i => { try { return P.vignetteFond(i); } catch (e) { return ""; } };
  C.fond = n => { P.fond(n, true); [150, 450, 900, 1500].forEach(t => setTimeout(suitBouton, t)); };   /* les couleurs suivent le fond (D124) ; 17/12 : le bas du site suit aussi le nouveau bouton */
  /* « Ta couleur » : les couleurs du bouton qui vont avec son fond (sa couleur dominante, son accent et les couleurs de son dessin) */
  const rgb = s => { const h = (String(s).match(/#([0-9a-f]{6})/i) || [])[1]; if (h) return [0, 2, 4].map(k => parseInt(h.substr(k, 2), 16)); const m = String(s).match(/\d+/g); return m ? m.slice(0, 3).map(Number) : [0, 0, 0]; };
  const dist = (a, b) => { const x = rgb(a), y = rgb(b); return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2; };
  C.couleurs = () => { const vifs = P.vifs().filter(v => v[0] !== "blancb" && v[1]); if (!vifs.length) return [];
    const f = P.fonds().find(x => x[0] === P.etat.fond), cibles = [];
    if (f) { const dom = (window.TEINTES_FONDS || {})[f[0]]; [dom, f[4], ...((f[1] || "").match(/#[0-9a-f]{6}/gi) || []).slice(0, 8)].forEach(c => c && cibles.push(c)); }
    const l = []; const ajoute = k => { if (k && !l.includes(k) && vifs.some(v => v[0] === k)) l.push(k); };
    ajoute(P.etat.vif);
    cibles.forEach(c => { const v = vifs.reduce((m, x) => dist(x[1], c) < dist(m[1], c) ? x : m); ajoute(v[0]); });
    ["noirb", "bordeauxb", "framboiseb", "chocob", "marineb", "sapinb"].forEach(k => l.length < 6 && ajoute(k));
    return l.slice(0, 7).map(k => [k, (vifs.find(v => v[0] === k) || [k, "#1E1C1B"])[1]]); };
  /* 17/12 (Marie : « ta couleur, pour le bouton, il faut aussi que ça change la couleur de mes prestations ») : la couleur d'accent du bas du site
     (prestations, cases, numéros…) vient du bouton Réserver, mais n'était lue qu'au 1er dessin du site ; on la relit dès que le bouton a changé */
  const suitBouton = () => { try { const D = P.D, W = P.W, ec = D.querySelector(".ecran:not([data-rideau])"); if (!ec) return;
      const b = ec.querySelector(".hent [data-res],.hent .he-btn"); if (!b) return; const bg = W.getComputedStyle(b).backgroundColor, m = bg.match(/[\d.]+/g) || [];
      if (m.length < 3 || (m.length > 3 && +m[3] < .6)) return;   /* bouton « en verre » : on garde l'accent d'avant */
      if (ec.style.getPropertyValue("--e-acc") === bg) return;
      ec.style.setProperty("--e-acc", bg); if (W.LGN_DESIGNS && W.LGN_DESIGNS.teinte) W.LGN_DESIGNS.teinte(ec); } catch (e) {} };
  C.couleur = k => { P.vif(k); [16, 120, 400].forEach(t => setTimeout(suitBouton, t)); };
  C.charmsChoix = () => { const tous = P.charmsTous(), l = []; const ajoute = n => { if (tous.includes(n) && !l.includes(n)) l.push(n); };
    P.poses().forEach(ajoute); (window.LOOKS_MARIE || parent.LOOKS_MARIE || []).forEach(L => (L.c || []).forEach(ajoute)); (P.POP || []).forEach(ajoute);
    return l.slice(0, 80); };
  /* 15/12 soir (Marie : « je veux que ça ouvre tous les charms ») : les siens et ceux des looks d'abord, puis TOUS les autres */
  C.charmsTout = () => { const l = C.charmsChoix(), s = new Set(l); P.charmsTous().forEach(n => { if (!s.has(n)) { s.add(n); l.push(n); } }); return l; };
  C.poses = () => P.poses();
  /* 17/12 (Marie : trier les charms, tout effacer, les déplacer au doigt) */
  C.familles = () => window.CH_FAMS || [];
  C.cats = () => window.CH_CAT || {};   /* 18/12 : le thème de chaque charm (pour ranger « Tous » thème par thème) */
  C.charmsDe = f => P.charmsDe(f);
  C.pop = () => { const t = new Set(P.charmsTous()); return (P.POP || []).filter(n => t.has(n)); };
  C.toutEnlever = () => { P.poses().forEach(n => P.charm(n)); };
  C.charmSous = (x, y, large) => { const texte = !large && surTexte(x, y), l = /* large = « Tes charms bougent » : on prend les charms partout, comme avant */ [...P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")].filter(vu);
    for (let i = l.length - 1; i >= 0; i--) { const r = l[i].getBoundingClientRect(), m = 12;   /* 20/12 : 12 px autour (avant 6) : le pouce touche souvent juste à côté */ if (x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m) { if (texte && !surDessin(l[i], x, y)) continue; C._liste = l; return i; } }
    return -1; };
  /* appui long : le charm se soulève (un peu plus grand, ombre plus loin), suit le doigt, et se repose où on le lâche */
  C.prend = i => { const el = (C._liste || [])[i]; if (!el) return false;
    C._pris = { el, debut: { l: parseFloat(el.style.left) || 0, t: parseFloat(el.style.top) || 0, s: el._s || el.offsetWidth || 74, r: el._r || 0 }, l: parseFloat(el.style.left) || 0, t: parseFloat(el.style.top) || 0, f: el.style.filter, z: el.style.zIndex };
    el.style.transition = "transform .22s cubic-bezier(.3,1.5,.5,1),filter .22s"; el.style.transform = "scale(1.22)";
    el.style.filter = "drop-shadow(0 16px 14px rgba(0,0,0,.32))"; el.style.zIndex = 9001; C.rebase(); return true; };
  /* 18/12 (Marie : « l'agrandir, le rétrécir, le tourner, avec mes mains ») : deux doigts = pincer (taille) et tourner (penche), le charm grandit autour de son centre */
  C.rebase = () => { const p = C._pris; if (!p) return; p.l = parseFloat(p.el.style.left) || 0; p.t = parseFloat(p.el.style.top) || 0; p.s0 = p.el._s || p.el.offsetWidth || 74; p.r0 = p.el._r || 0; };
  C.pince = (k, da, dx, dy) => { const p = C._pris, b = boite(); if (!p || !b) return; const el = p.el, s = Math.max(28, Math.min(260, p.s0 * (k || 1)));
    el._s = Math.round(s); el._r = Math.round(p.r0 + (da || 0)); el.style.width = el.style.height = el._s + "px"; el.style.rotate = el._r + "deg";
    const l = p.l - (s - p.s0) / 2 + dx, t = p.t - (s - p.s0) / 2 + dy;
    el.style.left = Math.max(-s / 2, Math.min(b.clientWidth - s / 2, l)) + "px"; el.style.top = Math.max(-s / 2, Math.min(b.scrollHeight - s / 2, t)) + "px"; };
  C.bouge = (dx, dy) => { const p = C._pris, b = boite(); if (!p || !b) return; const s = p.el.offsetWidth || 60;
    p.el.style.left = Math.max(-s / 2, Math.min(b.clientWidth - s / 2, p.l + dx)) + "px";
    p.el.style.top = Math.max(-s / 2, Math.min(b.scrollHeight - s / 2, p.t + dy)) + "px"; };
  C.lache = () => { const p = C._pris; C._pris = null; if (!p) return; p.el.style.transform = ""; p.el.style.filter = p.f; p.el.style.zIndex = p.z || 9000;
    setTimeout(() => { if (!C._pris || C._pris.el !== p.el) p.el.style.transition = ""; }, 260); };
  /* 23/12 (Marie : « une poubelle en bas au milieu, elle glisse dedans pour les retirer ») : au-dessus de la corbeille, le charm tenu rétrécit ;
     lâché dedans, il y tombe (une image qui s'en va : son site n'a déjà plus le charm) ; jette() rend son nom et de quoi le remettre où il était */
  C.surJeter = on => { const p = C._pris; if (!p) return; p.el.style.transform = on ? "scale(.55)" : "scale(1.22)"; };
  C.jette = (x, y, sec) => { const p = C._pris; if (!p) return null; C._pris = null; const el = p.el, b = boite(), o = p.debut, n = el.dataset.n;
    if (!sec && el.parentNode) { const f = el.cloneNode(), r = el.getBoundingClientRect(); f.className = ""; f.removeAttribute("data-n"); f.style.transition = "none"; el.parentNode.appendChild(f);
      const a = f.animate([{ translate: "0 0", transform: "scale(.55)", opacity: 1 }, { translate: `${x - r.left - r.width / 2}px ${y - r.top - r.height / 2}px`, transform: "scale(.08)", opacity: 0 }], { duration: 220, easing: "cubic-bezier(.4,0,.7,.4)", fill: "forwards" });
      a.onfinish = a.oncancel = () => f.remove(); }
    el.remove();
    return { n, remet: () => { const bb = boite(); if (!bb || P.poses().includes(n) || P.poses().length >= P.MAX) return false;
      el._s = o.s; el._r = o.r; Object.assign(el.style, { transition: "", transform: "", filter: p.f, zIndex: p.z || 9000, left: o.l + "px", top: o.t + "px", width: o.s + "px", height: o.s + "px", rotate: o.r + "deg" });
      (b && b.isConnected ? b : bb).appendChild(el); return true; } }; };
  C.charm = n => { const ok = P.charm(n); const im = P.D.querySelector(`.lgn-sticker[data-n="${n}"]`); if (im) im.style.animation = "none"; return ok; };
  C.MAX = P.MAX;
  C.entete = () => P.etat.entete;
  /* descendre dans le site (petit téléphone : le bouton est plus bas) */
  /* 24/12 (Marie : « on dirait que la page tremblote un petit peu quand je scrolle ») : le téléphone ne sait défiler que par points entiers ; à la fin
     d'un glissé lancé, son site avançait par petits sauts (2, 1, 0, 1, 0…). Le reste (moins d'un point) est donc posé en glissant la page elle-même,
     au pixel près de l'écran (le fond, derrière, ne bouge pas). À l'arrêt, ce reste vaut toujours 0. */
  let reste = 0, resteB = null;
  C.haut = y => { const b = boite(); if (!b) return 0; if (b !== resteB) { resteB = b; reste = 0; }
    if (y != null) { b.style.scrollBehavior = "auto"; const v = Math.max(0, Math.min(y, b.scrollHeight - b.clientHeight)), e = Math.round(v), dp = P.W.devicePixelRatio || 1, n = Math.round((v - e) * dp) / dp;
      b.scrollTop = e; if (n !== reste) { reste = n; b.style.transform = "translate3d(0," + -n + "px,0)"; } }
    return b.scrollTop + reste; };
  C.hautMax = () => { const b = boite(); return b ? Math.max(0, b.scrollHeight - b.clientHeight) : 0; };
  C.forme = k => { if (P.etat.entete === k) return; P.entete(k); };
  C.photos = async fichiers => { try { return await P.litPhotos(fichiers); } catch (e) { return 0; } };
  C.nom = () => P.nomSalon();
  C.D = () => P.D; C.W = () => P.W;

  /* ======== 15/12 soir (Marie : « les effets ne sont plus là… remets-les », « remets le truc qu'on avait avant » pour la photo,
     « quand elle clique sur Mes réalisations, que ça change les photos », cartes cadeaux, prestations) ======== */
  /* ---- les effets posés sur sa photo (decor-site.js, comme le studio d'avant) + les étoiles qui brillent ---- */
  const deco = () => { try { return P.W && P.W.LGN_DECOR; } catch (e) { return null; } };
  C.EFFETS = [["xsavon", "🫧", "Bulles de savon"], ["zbulles", "🫧", "Bulles de charms"], ["xscint", "✨", "Scintillement"], ["zdisco", "🪩", "Boule disco"],
    ["xperles", "📿", "Rideau de perles"], ["xbracelet", "🔗", "Bracelet"], ["xsusp", "🎐", "Charms suspendus"], ["zpluie", "🍒", "Pluie de charms"],
    ["xcollier", "🤍", "Collier de perles"], ["xguirlande", "💡", "Guirlande"], ["xchrome", "💖", "Cœurs chromés"], ["xbokeh", "💫", "Lumières floues"],
    ["xbonbons", "🍬", "Bonbons"], ["xlustre", "🕯️", "Lustre"], ["xguirch", "🎀", "Guirlande de charms"], ["xbulch", "🔮", "Charms en bulles"],
    ["xperlecoeur", "🤍", "Perles et charms"], ["zfeu", "🎆", "Feu d'artifice"], ["zetoiles", "🌠", "Étoiles filantes"], ["coeurparticules", "💖", "Cœur d'étincelles"]];
  C.effetsOn = () => { const L = deco(); try { return L ? L.etat().effets.slice() : []; } catch (e) { return []; } };
  C.effet = (k, on) => { const L = deco(); if (!L) return; const e = new Set(C.effetsOn()); if (on) e.add(k); else e.delete(k); L.effets([...e]); };
  C.etoilesOn = () => { try { return P.nbEtoiles() > 0; } catch (e) { return false; } };
  C.etoiles = on => { try { while (P.nbEtoiles()) P.enleveEtoiles(); if (on) { P.etoiles(); P.etoiles(); } } catch (e) {} };

  /* ---- la forme de sa photo : Sans cadre, En grand, puis les formes du studio d'avant (formes-photo.js : sa photo découpée) ---- */
  C.formeOn = () => { const L = deco(); let f = ""; try { f = L ? L.etat().forme : ""; } catch (e) {} return P.etat.entete === "cadre" ? (f || "c1") : P.etat.entete; };   /* « cadre » sans forme = le Carré (n° 1), comme le studio d'avant */
  /* 15/12 nuit (Marie : « ça met grave du temps à se charger ») : une forme découpée sur la même en-tête = juste la découpe, tout de suite ;
     changer d'en-tête (Sans cadre, En grand) redessine le site sous une copie figée qu'on lève dès que c'est stable (0,15 s au lieu de 0,42 s au moins) */
  const changeEntete = (k, vite) => { if (vite) { P.rideau(150, 900); P.entete(k, true); } else P.entete(k); };
  C.formePhoto = (k, d, vite) => { const L = deco();
    if (d) { const deja = P.etat.entete === "cadre"; if (!deja) changeEntete("cadre", vite); if (L) { if (deja) L.forme(k, d); else setTimeout(() => L.forme(k, d), 60); } return; }
    if (L) try { L.forme("", ""); } catch (e) {}
    if (P.etat.entete !== k) changeEntete(k, vite); };
  C.photoSalon = () => { try { const im = P.D.querySelector(".defile > .sec.e-salon img"); return im ? (im.currentSrc || im.src || "").replace(/#salon$/, "") : ""; } catch (e) { return ""; } };
  C.photoMoi = () => evalW("BR.quiPhoto||''") || "";
  /* 17/12 (Marie : « dans À propos, il faut que je puisse replacer ma photo ») : sa photo telle qu'on la voit sur le site, et sa place (BR.quiPos) */
  C.vueMoi = () => { try { const im = P.D.querySelector(".defile > .sec.e-moi .moi-q img"); if (!im) return null;
      return { src: im.currentSrc || im.src, w: im.clientWidth, h: im.clientHeight, pos: evalW("BR.quiPos||''") || "50% 50%" }; } catch (e) { return null; } };
  C.posMoi = p => { evalW(`BR.quiPos=${JSON.stringify(p)}`); try { P.W.ecrinPosMoi && P.W.ecrinPosMoi(); } catch (e) {} };
  C.photoUne = () => { try { return (P.photoUne && P.photoUne()) || ""; } catch (e) { return ""; } };

  /* ---- ses charms gardés pendant que son site se redessine (designs, photos) ---- */
  const garde = async fn => { const L = stickers(); fn(); await pause(700);
    if (L.length && !P.D.querySelector(".lgn-sticker")) { try { remetCharms(L); } catch (e) {} } };
  const redessine = () => { try { const b = P.D.querySelector("[data-pf]"); if (b && b._maj) b._maj(1); } catch (e) {} };

  /* ---- les designs de « Mes prestations » et « Mes réalisations » (designs-site.js, D264 · D265 · D271) ---- */
  C.design = (part, q) => { const c = (P.W.LGN_DESIGNS && P.W.LGN_DESIGNS.choix()) || {}; if (part === "presta") return c.p; if (part === "real") return c.r;
    if (part === "horaires" && q) { try { const el = P.D.querySelector(".dz-i > .dz-c-" + q); if (el && el.getAttribute("data-d3h")) return el.getAttribute("data-d3h"); } catch (e) {} }
    const T = (P.W.LGN_DESIGNS && P.W.LGN_DESIGNS.TROIS) || {}, d = evalW("(typeof BR!=='undefined'&&BR&&BR.designs)||{}") || {}; const dv = P.W.LGN_DESIGNS && P.W.LGN_DESIGNS.alias ? P.W.LGN_DESIGNS.alias(part, d[part]) : d[part]; return T[part] ? (T[part].includes(dv) ? dv : T[part][0]) : ""; };
  const TROIS_SEC = { carte: ".hent .he-txt,.he-txt", avis: ".defile > .sec.e-avis", visite: ".defile > .sec.e-visite", horaires: ".defile > .sec.e-horaires", acces: ".defile > .sec.e-acces", insta: ".defile > .sec.e-insta" };
  /* 15/12 nuit (Marie : « quand on change tes prestations, faut pas que ça revienne en haut, faut que ça reste dans mes prestations ») :
     le site se redessine, et la partie reste EXACTEMENT où elle était à l'écran (même image, puis recalée pendant que les photos arrivent) */
  const resteSur = (cls, fn) => { const b = boite(), s0 = P.D.querySelector(".defile > .sec." + cls);
    const y0 = s0 ? s0.getBoundingClientRect().top : null, cale = () => { try { const s = P.D.querySelector(".defile > .sec." + cls), bx = boite(); if (!s || !bx || y0 == null) return;
      bx.style.scrollBehavior = "auto"; const dy = s.getBoundingClientRect().top - y0; if (Math.abs(dy) > 0.5) bx.scrollTop += dy; } catch (e) {} };
    fn(); try { P.calme(); } catch (e) {}
    if (y0 == null) { setTimeout(() => { try { const s = P.D.querySelector(".defile > .sec." + cls); if (s) s.scrollIntoView({ block: "center" }); } catch (e) {} }, 400); return; }   /* la partie n'existait pas encore : on y va */
    /* recalée à CHAQUE image pendant 1,4 s (le site finit de se dessiner, les photos arrivent) : elle ne saute jamais, même un instant */
    cale(); const t0 = performance.now(), boucle = () => { cale(); if (performance.now() - t0 < 1400) requestAnimationFrame(boucle); }; requestAnimationFrame(boucle);
    [60, 160, 350, 700, 1100].forEach(t => setTimeout(cale, t)); };
  const secPresta = () => P.D.querySelector(".defile > .sec.e-presta");
  const surPlace = v => { const s = secPresta(); return !!s && (v !== "photos" || !!(s.dataset.dz && s._dzOrig)); };
  let jPresta = 0;
  const prestaSurPlace = async v => { const j = ++jPresta;
    evalW(`(()=>{BR.designs=Object.assign({},BR.designs||{},${JSON.stringify({ presta: v })})})()`);
    if (v === "photos") { const im = secPresta()._dzOrig.flatMap(n => n.nodeType === 1 ? [...(n.matches("img") ? [n] : []), ...n.querySelectorAll("img")] : []); im.forEach(i => i.loading = "eager");
      await Promise.race([Promise.all(im.map(i => i.decode ? i.decode().catch(() => {}) : 0)), pause(900)]); if (j !== jPresta) return; }
    const b = boite(), s = secPresta(), y0 = s ? s.getBoundingClientRect().top : 0; try { P.W.LGN_DESIGNS.pose(P.D.querySelector(".ecran:not([data-rideau])")); } catch (e) { console.warn(e); } if (s) s.querySelectorAll(".dz-anim").forEach(x => x.classList.remove("dz-anim"));
    if (s && b) { b.style.scrollBehavior = "auto"; b.scrollTop += s.getBoundingClientRect().top - y0; } try { P.calme(); } catch (e) {} };
  C.metDesign = (part, v, q) => TROIS_SEC[part] ? Promise.resolve().then(() => {   /* ces looks-là : un attribut + des règles, rien à refabriquer (pas d'attente) */
    evalW(`(()=>{BR.designs=Object.assign({},BR.designs||{},${JSON.stringify({ [part === "horaires" && q ? "horaires_" + q : part]: v })})})()`);
    try { P.W.LGN_DESIGNS.trois(); } catch (e) {} })
    /* 26/12 : « Tes prestations » change sur place (designs-site.js), le reste du site ne bouge pas ; ses photos arrivent avant qu'on les montre */
    : part === "presta" && P.W.LGN_DESIGNS && surPlace(v) ? prestaSurPlace(v)
    : garde(() => resteSur(part === "presta" ? "e-presta" : "e-real", () => {
    evalW(`(()=>{BR.designs=Object.assign({},BR.designs||{},${JSON.stringify(part === "presta" ? { presta: v } : { real: v })})})()`); redessine(); }));

  /* ---- 20/12 (D350) : la couleur des cartes d'avis (BR.designs.avis_c ; "" = d'origine, blanc) ---- */
  C.avisCouleurs = () => { try { return (P.W.LGN_DESIGNS && P.W.LGN_DESIGNS.avisCouleurs && P.W.LGN_DESIGNS.avisCouleurs()) || []; } catch (e) { return []; } };
  C.avisCouleur = () => { const h = String(evalW("(BR.designs&&BR.designs.avis_c)||''") || "").toLowerCase(); return /^#[0-9a-f]{6}$/.test(h) ? h : ""; };
  C.metAvisCouleur = h => { evalW(`(()=>{const d=Object.assign({},BR.designs||{});const h=${JSON.stringify(h || "")};if(h)d.avis_c=h;else delete d.avis_c;BR.designs=d})()`);
    try { P.W.LGN_DESIGNS.trois(); } catch (e) {} };

  /* ---- ses photos de l'iPhone : réalisations (plusieurs, juste après la photo du haut), sa photo d'« À propos », la photo du salon (comme photos-site.js) ---- */
  const enImage = fi => new Promise(ok => { const r = new FileReader(); r.onerror = () => ok(null); r.onload = () => { const im = new Image(); im.onerror = () => ok(null);
    im.onload = () => { const m = 1200, k = Math.min(1, m / Math.max(im.width, im.height)), cv = document.createElement("canvas"); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
      cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL("image/jpeg", .82)); }; im.src = r.result; }; r.readAsDataURL(fi); });
  C.ajoute = async (quoi, fichiers) => {
    const L = (await Promise.all([...fichiers].slice(0, quoi === "real" ? 12 : 1).map(enImage))).filter(Boolean); if (!L.length) return 0;
    const j = JSON.stringify(L);
    if (quoi === "real") evalW(`(()=>{const L=${j};BR.photos=BR.photos||[];BR.photos.unshift(...L.map(u=>({url:u,auteurs:[]})));BR.principale=(BR.principale||0)+L.length;if(BR.salon!=null)BR.salon+=L.length})()`);
    else if (quoi === "moi") evalW(`BR.quiPhoto=${j}[0]`);
    else if (quoi === "salon") evalW(`(()=>{const u=${j}[0];BR.photos=BR.photos||[];if(BR.salon!=null&&BR.photos[BR.salon])BR.photos[BR.salon]={url:u,auteurs:[]};else{BR.photos.push({url:u,auteurs:[]});BR.salon=BR.photos.length-1}})()`);
    const cls = ({ real: "e-real", moi: "e-moi", salon: "e-salon" })[quoi];
    await garde(() => resteSur(cls, () => { if (window.PHOTOS_SITE) window.PHOTOS_SITE.redessine(); else redessine(); }));
    return L.length; };

  /* ---- 17/12 (D328) : « Tes photos » de la fenêtre Tes réalisations en grand : la liste, en enlever une, la remettre (« Annuler ») ----
     la photo du haut (BR.principale) et celle du salon (BR.salon) ne sont pas proposées : on ne les enlève jamais par erreur */
  const redessinePhotos = () => garde(() => resteSur("e-real", () => { if (window.PHOTOS_SITE) window.PHOTOS_SITE.redessine(); else redessine(); }));
  /* 19/12 nuit (Marie : « mes prestations : tes prestations et tes photos ») : la photo de chaque famille de son menu (Ongles, Options…),
     rangée par nom dans BR.photosFam (ecrin-vivant.js la pose) ; "" = pas de photo, rien = une de ses réalisations (comme avant) */
  C.famillesPhotos = () => { try { const noms = JSON.parse(evalW("JSON.stringify((D.presta||[]).map(p=>L.fr[p.cat]||p.cat))") || "[]");
      const hs = [...P.D.querySelectorAll(".defile .e-presta .tir-h")]; return noms.map((nom, i) => { const im = hs[i] && hs[i].querySelector(".e-vi"); return { nom, ph: im ? im.getAttribute("src") || "" : "" }; }); } catch (e) { return []; } };
  C.photoFamilleBrute = nom => { try { return JSON.parse(evalW(`JSON.stringify(((BR.photosFam||{})[${JSON.stringify(String(nom))}]))`) || "null"); } catch (e) { return null; } };
  C.photoFamille = async (nom, val) => { const u = val && typeof val !== "string" ? await enImage(val[0]) : val; if (val && typeof val !== "string" && !u) return 0;
    evalW(`(()=>{const f=Object.assign({},BR.photosFam||{}),n=${JSON.stringify(String(nom))},u=${JSON.stringify(u == null ? null : u)};if(u===null)delete f[n];else f[n]=u;BR.photosFam=f})()`);
    await garde(() => resteSur("e-presta", () => redessine())); return 1; };
  /* 19/12 nuit (Marie : « quand tu cliques sur Sur rendez-vous, Marseille, qu'elle puisse changer son adresse ») */
  C.surAdresse = (x, y) => { try { const e = P.D.querySelector(".defile > .sec.e-salon .leg, .defile > .sec.e-salon .leg2"); if (!e) return false;
      const r = e.getBoundingClientRect(); return r.width > 0 && x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 16 && y <= r.bottom + 16; } catch (e) { return false; } };
  C.adresse = () => { try { return JSON.parse(evalW("JSON.stringify({rue:BR.rue||'',cp:BR.cp||'',ville:BR.ville||'',cache:!!BR.adresseCachee,pos:BR.position||null})")); } catch (e) { return { rue: "", cp: "", ville: "", cache: false, pos: null }; } };
  /* même calcul que pret.html au chargement (rue, ville, plan ; « Sur rendez-vous » = seulement la ville et un quartier) */
  C.metAdresse = async o => { evalW(`(()=>{const o=${JSON.stringify(o)};BR.rue=o.rue;BR.cp=o.cp;BR.ville=o.ville;if(o.pos)BR.position=o.pos;BR.adresseCachee=!!o.cache;
      const T=DPLEIN;T.ville=BR.ville;T.rue=BR.rue;T.cp=(BR.cp+" "+BR.ville).trim();T.gps=BR.position?BR.position.latitude+","+BR.position.longitude:"";delete T.cache;
      if(BR.adresseCachee){T.rue="Sur rendez-vous";T.cp=BR.ville||"";T.cache=true;const P0=BR.position;
        if(P0&&P0.latitude&&!P0.zone){let h=0;for(const c of String(window.LOGI_SLUG||BR.nom||"x"))h=(h*31+c.charCodeAt(0))>>>0;
          const an=(h%360)*Math.PI/180,m=200+(h>>>9)%150,r3=x=>Math.round(x*1000)/1000,la=+P0.latitude,lo=+P0.longitude;
          T.gps=r3(la+m*Math.cos(an)/111320)+","+r3(lo+m*Math.sin(an)/(111320*Math.cos(la*Math.PI/180)))}}
      D=DPLEIN})()`);
    await garde(() => resteSur("e-salon", () => redessine())); return 1; };
  /* 19/12 nuit : Première visite (ses étapes en plus) et Comment venir (ses infos, chacune allumée ou non) */
  C.visitePlus = () => { try { return JSON.parse(evalW("JSON.stringify((BR.visite&&Array.isArray(BR.visite.plus))?BR.visite.plus:[])") || "[]"); } catch (e) { return []; } };
  C.metVisitePlus = async l => { evalW(`(()=>{BR.visite=Object.assign({},BR.visite||{},{plus:${JSON.stringify(l)}})})()`); await garde(() => resteSur("e-visite", () => redessine())); return 1; };
  C.acces = () => { try { return JSON.parse(evalW("JSON.stringify({a:BR.acces||{},nom:BR.nom||''})") || "{}"); } catch (e) { return { a: {}, nom: "" }; } };
  C.metAcces = async a => { evalW(`(()=>{BR.acces=${JSON.stringify(a)}})()`); await garde(() => resteSur("e-horaires", () => redessine())); return 1; };
  C.photosReal = () => { try { return JSON.parse(evalW("JSON.stringify((BR.photos||[]).map((p,i)=>({i,url:p&&p.url})).filter(x=>x.url&&x.i!==(BR.principale||0)&&x.i!==BR.salon))") || "[]"); } catch (e) { return []; } };
  C.enlevePhoto = async i => { const ok = evalW(`(()=>{const i=${+i},p=(BR.photos||[])[i];if(!p||i===(BR.principale||0)||i===BR.salon)return 0;window.__photoEnlevee={i,p,pr:BR.principale,sa:BR.salon};BR.photos.splice(i,1);if(BR.principale>i)BR.principale--;if(BR.salon!=null&&BR.salon>i)BR.salon--;return 1})()`);
    if (ok) await redessinePhotos(); return !!ok; };
  C.remetPhoto = async () => { const ok = evalW("(()=>{const t=window.__photoEnlevee;if(!t)return 0;BR.photos.splice(t.i,0,t.p);BR.principale=t.pr;BR.salon=t.sa;window.__photoEnlevee=null;return 1})()");
    if (ok) await redessinePhotos(); return !!ok; };

  /* ---- 16/12 soir : son texte « À propos » (BR.presentation, le même que « À propos de moi » dans l'appli), changé sous ses yeux ---- */
  C.texteMoi = () => evalW("BR.presentation||''") || "";
  C.metTexte = txt => { const tx = String(txt || "").replace(/\s+/g, " ").trim();
    evalW(`BR.presentation=${JSON.stringify(String(txt || "").trim())}`);
    /* la même coupe que le site (pret.html) : ce qui tient en 220 signes, phrase par phrase ; le reste dans « Lire la suite » */
    let c = tx; if (tx.length > 220) { c = ""; for (const ph of tx.match(/[^.!?…]+[.!?…]+["»”)]*\s*|[^.!?…]+$/g) || [tx]) { if (c && (c + ph).length > 220) break; c += ph; } c = c.trim(); }
    const suite = tx.slice(c.length).trim(), vide = "Ici, votre présentation en quelques mots.";
    try { const L = P.W.L; ["fr", "en", "it", "es", "de"].forEach(l => { if (L && L[l]) { L[l].bio = c || vide; L[l].bioSuite = suite; } }); } catch (e) {}
    const s = P.D && P.D.querySelector(".defile > .sec.e-moi"); if (!s) return;
    /* 20/12 : le prénom (ou « Léa et Inès ») écrit sur sa photo suit son nouveau texte */
    try { const q = s.querySelector(".moi-q > div"); if (q && P.W.etiquetteMoi) q.innerHTML = P.W.etiquetteMoi(String(txt || "").trim()); } catch (e) {}
    const tape = s.querySelector(".tape");
    if (tape) { tape.dataset.txt = c || vide; const sp = tape.querySelector("span"); if (sp) sp.textContent = c || vide; }
    else { const p = [...s.querySelectorAll("p")].find(x => !x.closest(".moi-q,.suite-bio,details")); if (p) p.textContent = c || vide; }
    let d = s.querySelector(".suite-bio");
    if (d) { const p = d.querySelector("p"); if (p) p.textContent = suite; d.style.display = suite ? "" : "none"; } };

  /* ---- la couleur de la carte cadeau (BR.cadeauCouleur, carte + boutons, texte clair ou foncé) ---- */
  C.cadeauOn = () => evalW("BR.cadeauCouleur||''") || "";
  C.cadeau = h => { if (window.PHOTOS_SITE) window.PHOTOS_SITE.peintCarte(h); };
  /* 16/12 soir (Marie : « par rapport à toutes les couleurs qu'il y a dans le salon ») : les couleurs de SON site (carte-cadeau-site.js), la 1re = celle de la carte sans choix */
  C.cadeauCouleurs = () => { try { return (P.W.LGN_CADEAU && P.W.LGN_CADEAU.palette()) || []; } catch (e) { return []; } };

  /* 19/12 soir (idée de Marie : « Ton écriture » = écriture ET couleur) : la couleur de son nom ; "" = celle de son site */
  C.nomLibre = () => (P.libre && P.libre.nm) || "";
  C.nomCouleur = h => { if (!P.libre.nm) C._nomDefaut = C.nomDefaut(); if (h) P.couleurLibre("nm", h); else P.effaceLibre("nm"); };
  C.nomDefaut = () => { try { const D = P.D, n = D.querySelector(".ecran .hent h1, .ecran .hf-nom, .ecran h1"); if (!n) return "#1E1C1B";
      if (!P.libre.nm) return (C._nomDefaut = P.W.getComputedStyle(n).color); } catch (e) {} return C._nomDefaut || "#1E1C1B"; };
  C.nomCouleurs = () => { const l = [];
    const ajoute = h => { h = String(h || "").toLowerCase(); if (/^#[0-9a-f]{6}$/.test(h) && !l.includes(h)) l.push(h); };
    try { C.cadeauCouleurs().forEach(ajoute); } catch (e) {}
    try { C.vingt().slice(0, 6).forEach(x => ajoute(x[2])); } catch (e) {}   /* les couleurs de son site d'abord */
    ["#1e1c1b", "#ffffff", "#5a3a2e", "#7a1f2b", "#c9a24b", "#d9467a", "#e8a0b4", "#b9a7d6", "#2e3a5c", "#6f8a6a", "#c8643c", "#a3a3a3"].forEach(ajoute);
    /* 19/12 soir (Marie : « autant de couleurs que d'écritures ») : encore des teintes d'ongles, jusqu'au même nombre que les écritures */
    ["#4a4a4a", "#8c6e5d", "#c9a98e", "#b3122e", "#e0315a", "#f28c8c", "#f5b8c4", "#9c2a6b", "#6b3fa0", "#8e7cc3", "#1f4e8c", "#5b8fd9", "#9cc3e6", "#2f8f83", "#8fc9a8", "#3d5a3a", "#b5a642", "#e7c35a", "#e98a3f", "#a0522d", "#d4af37", "#c0c0c0"].forEach(ajoute);
    let n = 32; try { n = Math.max(15, C.polices().length - 1); } catch (e) {}
    return l.slice(0, n); };

  /* ---- 20 couleurs (les leurs d'abord), en hexadécimal pour la carte cadeau ---- */
  const hex = s => { const x = rgb(s); return "#" + x.map(v => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, "0")).join(""); };
  C.vingt = () => { const l = C.couleurs().map(x => x[0]); P.vifs().forEach(v => { if (v[0] !== "blancb" && v[1] && !l.includes(v[0]) && l.length < 20) l.push(v[0]); });
    return l.slice(0, 20).map(k => { const v = P.vifs().find(x => x[0] === k); return [k, v ? v[1] : "#1E1C1B", hex(v ? v[1] : "#1E1C1B")]; }); };

  /* ---- enregistrer (même méthode que perso-vrai.js : la boîte [data-pf] du site + __pzEtat, puis son brouillon) ---- */
  function stickers() { const b = boite(); if (!b) return []; const m = carte(390), w = m ? 390 : b.clientWidth || 390, k = (b.clientWidth || 390) / w;   /* 24/12 : enregistré comme sur un iPhone de 390 (la même page partout) */
    return [...P.D.querySelectorAll(".lgn-sticker")].filter(x => x.dataset.n).map(x => { const s = x._s || x.offsetWidth || 74;
      const o = { n: x.dataset.n, x: +((parseFloat(x.style.left) + s / 2) / (w * k) * 100).toFixed(2), y: m ? +m.vient(parseFloat(x.style.top) + s / 2).toFixed(1) : Math.round(parseFloat(x.style.top) + s / 2), s: +(s / k).toFixed(1), r: Math.round(x._r || 0), w };
      if (x._f === -1) o.f = -1; return o; }); }
  C.enregistre = () => { if (!P.W) return false;
    const plus = { entete: P.etat.entete, nomc: P.etat.nomc || "noir", blocs: P.etat.blocs || "verre", vif: P.etat.vif || "", libre: Object.assign({}, P.libre), stickers: charmsAttente || stickers(), charms: [] };
    try { const dc = P.W.LGN_DECOR && P.W.LGN_DECOR.etat(); if (dc) Object.assign(plus, { forme: dc.forme, formeD: dc.formeD, effets: dc.effets, cadrage: dc.cadrage || null }); } catch (e) {}
    return evalW(`(()=>{if(typeof BR==="undefined"||!BR)return false;const box=document.querySelector("[data-pf]");
      if(box)Object.assign(BR,{style:box._st>3?1:box._st,epure:box._st===4,coffin:box._st===5,arrondi:box._st===6,couleur:box._c,mode:box._m});
      Object.assign(BR,window.__pzEtat?__pzEtat():{},${JSON.stringify(plus)});
      try{localStorage.setItem("loginail-brouillon",JSON.stringify(BR));return true}catch(e){return "plein"}})()`); };
  /* 17/12 (Marie : « plus de place sur ce téléphone ») : la mémoire de la page est pleine (trop de photos écrites en texte) →
     son site, tel qu'il est à l'écran, part QUAND MÊME à l'appli, qui range ses photos dans le coffre (photos-coffre.js de l'appli) */
  /* 22/12 : la couleur moyenne du fond choisi (chaque fond la porte déjà, sous son image) : l'appli en remplit l'écran quand son site devient une carte */
  C.teinte = () => { try { const t = P.D.querySelector(".f100 .tuile"), s = t && P.W.getComputedStyle(t); return s ? { c: s.backgroundColor, g: /url\(/.test(s.backgroundImage) ? "" : s.backgroundImage.slice(0, 600) } : null; } catch (e) { return null; } };
  C.brouillon = () => { try { const t = evalW("JSON.stringify(BR)"); return t ? JSON.parse(t) : null; } catch (e) { return null; } };

  /* ---- départ ---- */
  const fr = document.getElementById("site");
  C.pret = P.branche(fr).then(async () => {
    try { const st = P.D.createElement("style"); st.textContent = CSS; P.D.head.appendChild(st); } catch (e) {}
    try { P.modeCliente(true); } catch (e) {}
    /* 16/12 (Marie : « Ton site arrive, ça met grave du temps ») : avant, 1,15 s d'attente fixe (0,35 s sans charms) ; maintenant on montre son site
       dès qu'il est vraiment prêt : son écriture posée, ses charms posés, rien qui bouge encore (au plus 1,1 s, comme avant) */
    { const t0 = performance.now(), premiere = x => String(x || "").split(",")[0].replace(/["']/g, "").trim().toLowerCase();
      const ecritureOk = () => { try { const k = P.etat.police, h = P.D.querySelector(".ecran h1"), b = k && P.D.querySelector(`#pzPol [data-p="${k}"]`); if (!h || !b) return true;
        return premiere(P.W.getComputedStyle(h).fontFamily) === premiere(b.style.fontFamily); } catch (e) { return true; } };
      const charmsOk = () => !charmsAttente || !!P.D.querySelector(".lgn-sticker");
      const calme = () => { try { return !P.D.getAnimations().some(a => a.playState === "running" && a.effect && a.effect.getTiming().iterations !== Infinity && !(a.effect.target && a.effect.target.closest && a.effect.target.closest(".lgn-sticker"))); } catch (e) { return true; } };
      let bon = 0;
      while (performance.now() - t0 < 1100) { await pause(40); if (performance.now() - t0 < 180) continue;
        if (ecritureOk() && charmsOk() && calme()) { if (++bon >= 2) break; } else bon = 0; }
      C.attente = { ms: Math.round(performance.now() - t0), ecriture: ecritureOk(), charms: charmsOk(), calme: calme() };   /* pour les essais */
      if (charmsAttente) { try { if (!P.D.querySelector(".lgn-sticker")) remetCharms(charmsAttente); } catch (e) {} } }
    /* 19/12 : le pilote part avant la fin du chargement (perso-pilote.js, P.VITE) : on montre son site quand ses images sont là (0,9 s au plus) */
    try { if (P.D.readyState !== "complete") await Promise.race([new Promise(r => P.W.addEventListener("load", r, { once: true })), pause(900)]); } catch (e) {}
    try { const b = boite(); if (b) b.scrollTop = 0; } catch (e) {}
    C.pretStyle = true;
    return C; });
})();
