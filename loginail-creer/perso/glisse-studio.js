/* 15/12 · D293 — le nouvel écran Personnaliser (loginail-creer/glisse.html). Maquette qui fait foi : maquettes/perso-glisse-1412/a.html.
   Son VRAI site en plein écran (3 calques : glisse-calque.html = pret.html + le pilote du studio).
   · Glisser à gauche / à droite (après 10 px) : le style suivant se dévoile sous le doigt 1 pour 1 (découpe + fin trait lumineux) ;
     au lâcher : élan projeté (0,998) + ressort (amortissement 1, réponse 0,42 s) ; au bout : élastique ; on rattrape en plein vol,
     sans jamais sauter par-dessus le style du milieu. Les styles = SON site (« Ton style ») puis les looks de Marie (looks-marie.js) ;
     sa photo et son en-tête restent ; chaque style garde ses retouches (le nom devient « Ton style »).
   · Toucher une partie = la fenêtre du bas pour cette partie seulement (nom → écriture, photo → forme + « Changer de photo »,
     bouton Réserver → couleur, un charm → charms, ailleurs → fond) ; le site rapetisse au-dessus ; toucher la même partie ou le vide referme.
   · « J'ai fini » (coche bleu nuit) et Retour enregistrent comme le studio d'avant (perso-vrai.js) et renvoient le site à l'appli.
   · La 1re fois (par compte : l'appli passe &vu=1 quand elle l'a déjà vue) : la visite foncée en 6 étapes, comme la visite de l'appli (D176). */
(function () {
  "use strict";
  /* ---------- ressort façon Apple (amortissement + réponse), interruptible, qui garde la vitesse ---------- */
  const moinsAnim = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Ressort(o) {
    const reponse = o.reponse || 0.38, amort = o.amort == null ? 1 : o.amort;
    const k = Math.pow(2 * Math.PI / reponse, 2), c = 4 * Math.PI * amort / reponse;
    let x = o.de, v = o.v || 0, raf = 0, avant = 0, fini = false; const cible = o.vers, prec = o.prec || 0.5;
    const h = { stop() { cancelAnimationFrame(raf); fini = true; }, get fini() { return fini; } };
    function pas(t) {
      const dt = Math.min(0.25, (t - avant) / 1000); avant = t;   /* 15/12 nuit : une image en retard = le ressort rattrape (avant : bloqué à 64 ms, il ralentissait quand l'iPhone était occupé) */
      const n = Math.max(1, Math.ceil(dt / 0.004)), p = dt / n;
      for (let i = 0; i < n; i++) { const a = -k * (x - cible) - c * v; v += a * p; x += v * p; }
      if (Math.abs(x - cible) < prec && Math.abs(v) < prec * 6) { x = cible; v = 0; o.maj(x); fini = true; if (o.fin) o.fin(); return; }
      o.maj(x); raf = requestAnimationFrame(pas);
    }
    raf = requestAnimationFrame(t => { avant = t; pas(t + 1); });
    return h;
  }
  const projeter = v => (v / 1000) * 0.998 / (1 - 0.998);
  const elastique = (d, taille) => { const c = 0.55, s = d < 0 ? -1 : 1, a = Math.abs(d); return s * (a * taille * c) / (taille + c * a); };
  function Suivi() { const pts = [];
    return { ajoute(x, y) { const t = performance.now(); pts.push([x, y, t]); while (pts.length > 2 && t - pts[0][2] > 100) pts.shift(); },
      vitesse() { if (pts.length < 2) return [0, 0]; const a = pts[0], b = pts[pts.length - 1], dt = (b[2] - a[2]) / 1000;
        if (dt <= 0 || performance.now() - b[2] > 80) return [0, 0]; return [(b[0] - a[0]) / dt, (b[1] - a[1]) / dt]; } }; }
  const flou = (el, fn) => { if (moinsAnim) { fn(); return; }
    const a = el.animate([{ filter: "blur(0)", opacity: 1 }, { filter: "blur(6px)", opacity: 0.2 }], { duration: 110, easing: "ease-in" });
    a.onfinish = () => { fn(); el.animate([{ filter: "blur(6px)", opacity: 0.2 }, { filter: "blur(0)", opacity: 1 }], { duration: 170, easing: "cubic-bezier(.2,.8,.2,1)" }); }; };

  /* ---------- l'appli autour ---------- */
  const Q = new URLSearchParams(location.search);
  const APPLI = Q.has("appli") && parent !== window;
  const ORIGINES = location.hostname === "loginail.fr" ? ["https://app.loginail.fr", "capacitor://localhost"] : [location.origin];
  const envoie = o => { if (parent === window) return; ORIGINES.forEach(org => { try { parent.postMessage(o, org); } catch (e) {} }); };
  const SRC = Q.get("src") || "";
  const URL_CALQUE = "glisse-calque.html?vrai=1&appli=1" + (SRC ? "&src=" + encodeURIComponent(SRC) : "");
  const URL_ANCIEN = "personnaliser.html?v=1511s&vrai=1&appli=1&ouverture=0&studio=1" + (SRC ? "&src=" + encodeURIComponent(SRC) : "");

  const $ = id => document.getElementById(id);
  const ecran = $("ecran"), scene = $("scene"), bord = $("bord"), feuille = $("feuille");
  const cal = [$("c0"), $("c1"), $("c2")]; let cur = cal[0], prev = cal[1], next = cal[2];
  const API = c => { try { return c && c.contentWindow && c.contentWindow.CALQUE; } catch (e) { return null; } };
  const attends = c => new Promise(ok => { const t = () => { const C = API(c); if (C && C.pret) C.pret.then(() => ok(C)); else setTimeout(t, 60); }; t(); });
  const charge = c => { if (!c._charge) { c._charge = true; c.src = URL_CALQUE; } return attends(c); };

  /* ---------- les styles : SON site d'abord (« Ton style »), puis les looks de Marie ---------- */
  const LOOKS = (window.LOOKS_MARIE || []).filter(L => !L.hors).map(L => ({ n: L.n, f: L.f, p: L.p, co: L.co, v: L.v, nc: L.nc, bl: L.bl, lb: L.lb, c: (L.c || []).slice(), pos: L.pos, et: L.et }));
  const styles = [null].concat(LOOKS);   /* styles[0] = son site tel qu'il est (rempli quand il est prêt) */
  const N = styles.length;
  const nomStyle = i => (i === 0 || styles[i] && styles[i].perso) ? "Ton style" : styles[i].n;
  let idx = 0, d = 0, anim = null, g = null, edition = null, q = 0, animQ = null, prete = false;
  const CACHE = "inset(0 0 100% 0)";

  function preparer(c, i) {
    c._i = i;
    if (i < 0 || i >= N) { c.style.visibility = "hidden"; return; }
    c.style.visibility = "";
    if (c._pour === i || c._enCours === i) return;   /* déjà prêt, ou déjà en train de se poser : on ne recommence pas */
    c._pour = -1; c._enCours = i;
    charge(c).then(C => { if (c._i !== i || !styles[i]) { if (c._enCours === i) c._enCours = null; return; }
      C.attendre = bouge;   /* 17/12 : le calque attend que plus rien ne bouge pour redessiner le site (jamais d'à-coup pendant un glissé) */
      C.applique(styles[i]).then(ok => { if (c._enCours === i) c._enCours = null; if (ok && c._i === i) c._pour = i; }); });
  }
  function couches() {
    cur.style.zIndex = 1; prev.style.zIndex = 2; next.style.zIndex = 2;
    cur.style.clipPath = "none"; prev.style.clipPath = CACHE; next.style.clipPath = CACHE;
    cur.style.opacity = ""; cur.style.transform = prev.style.transform = next.style.transform = "";
  }
  const largeur = () => ecran.clientWidth;

  /* ---------- le volet qui suit le doigt ---------- */
  let nomAffiche = -1;
  function rendreD() {
    const W = largeur(); let bx = null;
    cur.style.transform = prev.style.transform = next.style.transform = "";
    /* 15/12 nuit (Marie : « faut pas que le site il bouge à droite et à gauche ») : son site ne glisse JAMAIS de côté ;
       au premier ou au dernier style, plus d'élastique : rien ne bouge (d est bloqué à 0 dans le geste, voir borne()) */
    if (d < 0) {
      prev.style.clipPath = CACHE;
      if (idx < N - 1) { bx = Math.max(0, W + d); next.style.clipPath = "inset(0 0 0 " + bx + "px)"; } else next.style.clipPath = CACHE;
    } else if (d > 0) {
      next.style.clipPath = CACHE;
      if (idx > 0) { bx = Math.min(W, d); prev.style.clipPath = "inset(0 " + (W - bx) + "px 0 0)"; } else prev.style.clipPath = CACHE;
    } else { prev.style.clipPath = CACHE; next.style.clipPath = CACHE; }
    if (bx === null || bx <= 0 || bx >= W) bord.style.opacity = 0; else { bord.style.opacity = 1; bord.style.left = bx + "px"; }
    /* le nom et les points passent au style suivant dès la moitié */
    let vise = idx;
    if (d < -W / 2 && idx < N - 1) vise = idx + 1; else if (d > W / 2 && idx > 0) vise = idx - 1;
    if (vise !== nomAffiche) majNom(vise, nomAffiche !== -1);
  }
  function majNom(i, anime) {
    nomAffiche = i;
    const el = $("nomLook"), txt = nomStyle(i);
    if (el.textContent === txt) anime = false;
    if (anime) flou(el, () => { el.textContent = nomStyle(nomAffiche); }); else el.textContent = txt;   /* 24/12 : le nom du moment, pas celui d'il y a un instant (sur un téléphone lent, l'ancien nom revenait) */
    /* 23/12 : 35 styles : la rangée de points débordait sous la flèche et sous « ✓ » ; au-delà de 12, 7 points qui suivent (D328, comme les fonds et les charms) */
    const p = $("points").children, L7 = N > 12, d = L7 ? Math.max(0, Math.min(N - 7, i - 3)) : 0;
    for (let k = 0; k < p.length; k++) { const on = d + k === i; p[k].classList.toggle("on", on);
      p[k].classList.toggle("petit", L7 && !on && ((k === 0 && d > 0) || (k === 6 && d + 7 < N))); p[k].classList.toggle("moyen", L7 && !on && ((k === 1 && d > 0) || (k === 5 && d + 7 < N))); }
  }
  function basculer(sens) {
    let v;
    if (styles[idx] && styles[idx].perso) { const C = API(cur); if (C) try { styles[idx] = Object.assign(C.capture(), { perso: true, n: styles[idx].n }); } catch (e) {} }
    if (animO) { animO.stop(); animO = null; } ov = 0;   /* 19/12 : plus de rebond en cours sur l'ancien style */
    sortirCh();
    if (sens > 0) { v = prev; prev = cur; cur = next; next = v; idx++; }
    else { v = next; next = cur; cur = prev; prev = v; idx--; }
    d = 0; couches(); rendreD(); setTimeout(majPlus, 50);
    if (moinsAnim) cur.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });   /* « Moins d'animations » : un fondu, pas de glissé */
    /* on prépare le voisin juste après l'image, pour ne jamais ralentir le geste */
    requestAnimationFrame(() => { if (sens > 0) preparer(next, idx + 1); else preparer(prev, idx - 1); prechauffer(sens); });
  }
  /* 17/12 (Marie : « ça met grave du temps à ce que je les swipe ») : les images des 2 styles suivants (fond, charms, écriture) se chargent
     à l'avance ; le style d'après se pose alors en un clin d'œil et le doigt peut glisser encore tout de suite */
  function prechauffer(sens) { const C = API(cur); if (!C || !C.prechauffe) return;
    [2, 3].forEach(k => { const i = idx + (sens < 0 ? -k : k); if (i > 0 && i < N && styles[i]) C.prechauffe(styles[i]); }); }
  let animCible = 0;
  /* 24/12 (Marie : « la page tremblote quand je scrolle ») : descendre dans son site compte aussi (le doigt posé, l'élan, et un tiers de seconde après) :
     avant, les styles d'à côté se redessinaient en cachette pendant qu'elle descendait, et la page se figeait par à-coups. */
  let dernierV = -1e9;
  const descend = () => !!animV || !!(g && g.mode === "v") || (!attenteG && !(g && g.mode === "h") && performance.now() - dernierV < 350);
  const bouge = () => !!(anim || animQ || animH || animO) || descend();
  /* pas de style avant le 1er ni après le dernier, ni de style d'à côté pas encore prêt (il serait vide) : le doigt ne dévoile rien */
  const pretA = (c, i) => i >= 0 && i < N && c._pour === i;
  const borne = x => (x < 0 && !pretA(next, idx + 1)) || (x > 0 && !pretA(prev, idx - 1)) ? 0 : Math.max(-largeur(), Math.min(largeur(), x));
  function lacher(v, d0, force) {
    if (!d && !anim) { remettreVoisins(); return; }
    const W = largeur(); let cible = 0; const proj = d + projeter(v);
    if (proj < -W / 2 && d < 0) cible = -W; else if (proj > W / 2 && d > 0) cible = W;
    if (force != null) cible = force;   /* 25/12 : le geste n'était pas « de côté » : on ne change pas de style (ou on finit celui qui arrivait) */
    /* attrapé en route vers un style : on ne saute jamais par-dessus celui du milieu */
    if ((d0 < 0 && cible > 0) || (d0 > 0 && cible < 0)) cible = 0;
    if (moinsAnim) { if (cible) basculer(cible < 0 ? 1 : -1); else { d = 0; rendreD(); } return; }
    animCible = cible;
    anim = Ressort({ de: d, vers: cible, v, reponse: 0.42, amort: 1, prec: 0.4,
      maj: x => { d = x; rendreD(); },
      fin: () => { anim = null; if (cible) basculer(cible < 0 ? 1 : -1); else remettreVoisins(); } });
    /* 17/12 (Marie : « ça met grave du temps à ce que je les swipe ») : dès qu'elle lâche, le style d'APRÈS le suivant se prépare dans le calque
       caché qui va devenir le voisin (ses images se téléchargent pendant le glissé ; le site se redessine juste après l'arrêt, voir C.attendre).
       Avant : rien ne commençait avant l'arrêt complet, et le doigt restait bloqué 1,2 à 3,5 s. */
    if (cible) { if (cible < 0) preparer(prev, idx + 2); else preparer(next, idx - 2); }
  }
  /* rattrapé en plein vol et revenu sur place : les deux voisins reprennent leur style (rien à faire s'ils l'ont déjà) */
  function remettreVoisins() { if (anim) return; preparer(prev, idx - 1); preparer(next, idx + 1); }
  /* 19/12 (Marie : « quand je change de style, des fois ça bouge, des fois ça bouge pas ») : avant, si le style d'à côté n'était pas encore posé,
     le doigt ne dévoilait rien et le geste était perdu. Maintenant le geste compte TOUJOURS : pendant le glissé, le trait lumineux sort du bord
     et suit le doigt (avec résistance) ; au lâcher, le nom du style suivant s'affiche et respire, et le style arrive tout seul dès qu'il est prêt.
     (Le site, lui, ne glisse toujours pas de côté : Marie, 15/12.) */
  const existe = i => i >= 0 && i < N;
  function bordAttente(voulu) { if (!voulu || !existe(idx + (voulu < 0 ? 1 : -1)) || moinsAnim) return;
    const W = largeur(), e = elastique(Math.abs(voulu), W) * 0.32; bord.style.opacity = Math.min(1, e / 14); bord.style.left = (voulu < 0 ? W - e : e) + "px"; }
  let attenteG = null;
  function finAttente(garde) { if (!attenteG) return; clearInterval(attenteG.t); attenteG = null; $("milieu").classList.remove("arrive"); if (!garde && !anim) { majNom(idx, true); bord.style.opacity = 0; } }
  function enAttente(sens) { const i = idx + sens; if (!existe(i)) return; finAttente(true);
    majNom(i, true); $("milieu").classList.add("arrive");
    const W = largeur(), t0 = performance.now(); bord.style.opacity = moinsAnim ? 0 : 0.9; bord.style.left = (sens > 0 ? W - 3 : 3) + "px";
    attenteG = { sens, t: setInterval(() => { const c = sens > 0 ? next : prev;
      if (g || anim || edition || performance.now() - t0 > 14000) { finAttente(false); return; }   /* un nouveau geste, ou trop long : on laisse tomber */
      if (!pretA(c, i)) return;
      finAttente(true); const cible = sens > 0 ? -W : W;
      if (moinsAnim) { basculer(sens); return; }
      animCible = cible;
      anim = Ressort({ de: 0, vers: cible, v: 0, reponse: 0.42, amort: 1, prec: 0.4, maj: x => { d = x; rendreD(); },
        fin: () => { anim = null; basculer(sens); } });
      preparer(sens > 0 ? prev : next, idx + 2 * sens); }, 50) }; }

  /* ---------- descendre dans le site (avec l'élan du doigt) ---------- */
  let animV = null;
  /* 19/12 (Marie : « je veux quand même l'effet rebond […] là ça coupe d'un coup ») : en haut et en bas de son site, ça rebondit comme sur l'iPhone.
     Tiré au doigt au-delà du bord = le site suit avec résistance (élastique) puis revient en ressort ; lancé avec élan = il ralentit comme iOS
     (0,998 par ms) et, s'il touche le bord encore lancé, il dépasse un peu et revient. Seul le calque glisse (transform) : rien n'est redessiné. */
  let ov = 0, animO = null;
  /* derrière le site qui rebondit : la couleur de SON fond (pas une bande beige au-dessus d'un site violet) */
  let fondOv = false;   /* lue une fois par rebond (son fond a pu changer entre deux) */
  const couleurDerriere = () => { if (fondOv) return; fondOv = true; let c = "";
    try { const f = API(cur).capture().f; c = (window.TEINTES_FONDS || {})[f] || ""; } catch (e) {}
    scene.style.backgroundColor = c || ""; };
  const poseOv = () => { if (ov) couleurDerriere(); else fondOv = false; cur.style.transform = ov ? "translate3d(0," + ov.toFixed(2) + "px,0)" : ""; };
  const ovVers0 = v => { if (animO) { animO.stop(); animO = null; } if (!ov && !v) return;
    animO = Ressort({ de: ov, vers: 0, v: v || 0, reponse: 0.4, amort: 1, prec: 0.3, maj: x => { ov = x; poseOv(); }, fin: () => { animO = null; ov = 0; poseOv(); } }); };
  const rebond = v => { if (moinsAnim || !v) return; ov = 0; ovVers0(Math.max(-3200, Math.min(3200, v))); };   /* v : vitesse du site à l'écran (px/s) */
  /* l'élastique à l'envers (pour reprendre le geste là où le rebond en est) */
  const sansElastique = (x, T) => { const c = 0.55, a = Math.min(Math.abs(x), T * 0.98); return Math.sign(x) * a * T / (c * (T - a)); };
  function defiler(vy) {
    const C = API(cur); if (!C || moinsAnim || Math.abs(vy) < 60) return;
    const max = C.hautMax(), L = -1000 * Math.log(0.998); let y = C.haut(), v = -vy, avant = 0, raf = 0;
    /* 24/12 : l'élan est réglé d'un cheveu pour finir pile sur un point entier (rien ne se recale à l'arrêt) */
    { const s = Math.sign(v), f = y + (v - 6 * s) / L; if (f > 0 && f < max) v = (Math.round(f) - y) * L + 6 * s; }
    const pas = t => { const dt = avant ? Math.min(0.05, (t - avant) / 1000) : 1 / 60; avant = t;
      const v0 = v; v *= Math.pow(0.998, dt * 1000); y += (v0 - v) / L; dernierV = performance.now();
      if (y < 0 || y > max) { C.haut(y < 0 ? 0 : max); animV = null; rebond(-v); return; }   /* au bord, encore lancé : il rebondit */
      if (Math.abs(v) < 6) { C.haut(Math.round(y)); animV = null; return; }
      C.haut(y);
      raf = requestAnimationFrame(pas); };
    animV = { stop() { cancelAnimationFrame(raf); C.haut(Math.round(C.haut())); } }; raf = requestAnimationFrame(pas);
  }
  /* au moment de glisser, les styles voisins se mettent à la même hauteur que le sien */
  function alignerVoisins() { const C = API(cur); if (!C) return; const y = C.haut(); [prev, next].forEach(c => { const V = API(c); if (V) try { V.haut(y); } catch (e) {} }); }

  /* ---------- toucher une partie ---------- */
  function versCalque(x, y) { const r = cur.getBoundingClientRect(), k = cur.offsetWidth / (r.width || 1); return [(x - r.left) * k, (y - r.top) * k, r, k]; }
  function rectEcran(part) { if (part === "charms") { const o = $("rondCh"), e2 = ecran.getBoundingClientRect(); if (o && o.offsetWidth) { const b = o.getBoundingClientRect(); return { left: b.left - e2.left, top: b.top - e2.top, width: b.width, height: b.height, rayon: "50%" }; } }
    const C = API(cur); if (!C) return null; const r = C.rect(part); if (!r) return null; const b = cur.getBoundingClientRect(), k = (b.width || 1) / cur.offsetWidth;
    return { left: b.left + r.left * k, top: b.top + r.top * k, width: r.width * k, height: r.height * k, rayon: r.rayon }; }
  function partieSous(x, y) { const C = API(cur); if (!C) return null; const [cx, cy] = versCalque(x, y);
    try { const p = C.partie(cx, cy); if (p === "horaires" && C.carteSous) carteQ = C.carteSous(cx, cy);
      if (p === "salon" && C.surAdresse) ongletSalon = C.surAdresse(cx, cy) ? "adresse" : "photo"; return p; } catch (e) { return null; } }
  /* 19/12 soir (Marie : « quand elle clique sur Horaires, il n'y a que Horaires qui change ») : la bulle touchée d'Infos pratiques */
  let carteQ = "h";
  const TITRES_H = { h: "Tes horaires", s: "Bon à savoir", a: "Avant le rendez-vous" };
  const NOMS_H = [["bulles", "Les bulles"], ["couleurs", "La liste"], ["blocs", "En grand"]];
  const DESSINS_H = { couleurs: "<b style=\"left:10%;right:10%;top:7%;bottom:7%;border-radius:9px;opacity:.32\"></b><b style=\"left:20%;width:26%;top:17%;height:5%;border-radius:3px;opacity:.35\"></b><b style=\"right:20%;width:22%;top:17%;height:5%;border-radius:3px;opacity:.35\"></b><b style=\"left:20%;width:26%;top:29%;height:5%;border-radius:3px;background:var(--a-fonce);opacity:.9\"></b><b style=\"right:20%;width:22%;top:29%;height:5%;border-radius:3px;background:var(--a-fonce);opacity:.9\"></b><b style=\"left:20%;width:26%;top:41%;height:5%;border-radius:3px;opacity:.75\"></b><b style=\"right:20%;width:22%;top:41%;height:5%;border-radius:3px;opacity:.75\"></b><b style=\"left:20%;width:26%;top:53%;height:5%;border-radius:3px;opacity:.75\"></b><b style=\"right:20%;width:22%;top:53%;height:5%;border-radius:3px;opacity:.75\"></b><b style=\"left:20%;width:26%;top:65%;height:5%;border-radius:3px;opacity:.75\"></b><b style=\"right:20%;width:22%;top:65%;height:5%;border-radius:3px;opacity:.75\"></b><b style=\"left:20%;width:26%;top:77%;height:5%;border-radius:3px;opacity:.35\"></b><b style=\"right:20%;width:22%;top:77%;height:5%;border-radius:3px;opacity:.35\"></b>", blocs: "<b style=\"left:10%;right:10%;top:7%;bottom:7%;border-radius:9px;background:var(--a-fonce)\"></b><b style=\"left:19%;width:5%;top:17%;height:5%;border-radius:50%;background:#3FD18A\"></b><b style=\"left:27%;width:20%;top:17%;height:5%;border-radius:3px;background:#fff;opacity:.85\"></b><b style=\"left:19%;width:62%;top:31%;height:12%;border-radius:4px;background:#fff\"></b><b style=\"left:19%;width:40%;top:47%;height:12%;border-radius:4px;background:#fff\"></b><b style=\"left:19%;width:58%;top:64%;height:5%;border-radius:3px;background:#fff;opacity:.6\"></b><b style=\"left:19%;width:29%;top:76%;height:9%;border-radius:9px;box-shadow:0 0 0 1.5px #fff inset;background:transparent\"></b><b style=\"right:19%;width:29%;top:76%;height:9%;border-radius:9px;background:#fff\"></b>" };

  /* 17/12 (Marie : « quand je reste appuyée sur un charm, normalement on doit pouvoir les bouger ») : appui long (0,32 s sans bouger)
     sur un charm de son site = il se soulève et suit le doigt, site en grand comme site en petit ; un toucher court reste « ouvrir les charms » */
  /* 18/12 (Marie : « quand je prends le charm, faut que je puisse le bouger, l'agrandir, le rétrécir, le tourner, avec mes mains ») :
     la fenêtre des charms ouverte, le charm se prend presque tout de suite (0,12 s) ; ailleurs, toujours l'appui long.
     Charm pris : un 2e doigt posé n'importe où (comme les autocollants des stories) = pincer pour agrandir ou rétrécir, tourner les deux doigts pour le pencher ;
     deux doigts posés tout de suite sur un charm le prennent aussi. */
  function armeCharm(e) { const C = API(cur); if (!C || !C.charmSous || moinsAnimCharm()) return; const [cx, cy, , k] = versCalque(e.clientX, e.clientY);
    const i = C.charmSous(cx, cy, selCh || edition === "charms"); if (i < 0) return; g.ch = { i, k }; g.lx = e.clientX; g.ly = e.clientY;
    if (selCh) { prendCharm(); return; }   /* 19/12 : « Tes charms bougent » : il se prend tout de suite */
    g.tLong = setTimeout(() => { g && (g.tLong = 0); prendCharm(); }, edition === "charms" ? 120 : 320); }
  function prendCharm() { if (!g || g.ch == null || g.mode === "charm" || (g.mode && g.mode !== "edit")) return false; if (g.tLong) { clearTimeout(g.tLong); g.tLong = 0; }
    const C = API(cur); if (!C || !C.prend(g.ch.i)) return false; tientCorb(true); g.mode0 = g.mode; g.mode = "charm"; g.bx = g.lx; g.by = g.ly; try { scene.setPointerCapture(g.id); } catch (_) {} return true; }
  const moinsAnimCharm = () => false;   /* le déplacement marche aussi avec « Moins d'animations » (rien n'y est animé à part le soulèvement) */
  const finLong = gg => { if (gg && gg.tLong) { clearTimeout(gg.tLong); gg.tLong = 0; } };
  const pinceDepart = () => { const C = API(cur); if (C && C.rebase) C.rebase(); const p = g.p2, a = Math.atan2(p.y - g.ly, p.x - g.lx) * 180 / Math.PI;
    g.pz = { d: Math.hypot(p.x - g.lx, p.y - g.ly) || 1, a, tot: 0, mx: (p.x + g.lx) / 2, my: (p.y + g.ly) / 2 }; };
  const unDoigt = () => { g.p2 = null; g.pz = null; g.bx = g.lx; g.by = g.ly; const C = API(cur); if (C && C.rebase) C.rebase(); };

  /* 19/12 (Marie : « quand j'appuie sur les charms, faut pas que ça m'affiche les charms, faut juste que ça puisse bouger en grand, en petit » ;
     « si j'appuie dessus, faut qu'ils puissent tous bouger » ; « faut le démontrer, faut le montrer ») :
     toucher un charm de son site = « Tes charms bougent » : ils brillent tous, se prennent DIRECTEMENT au doigt (plus d'appui long),
     2 doigts = agrandir, rétrécir, tourner ; et une petite démonstration joue sur le charm touché (un doigt le déplace, puis deux doigts l'agrandissent).
     Toucher ailleurs ou « OK » = c'est fini. La liste des charms reste dans le rond Charms. */
  let selCh = false, demo = null;
  /* 23/12 (Marie : « une poubelle quand on appuie sur un charm, en bas au milieu du tel, elle glisse dans la poubelle pour les retirer ») :
     un charm touché ou tenu = la corbeille arrive en bas au milieu (au-dessus de la fenêtre si elle est ouverte) ; le doigt dessus, elle s'ouvre
     et grossit, le charm rétrécit ; lâché = enlevé, avec « Annuler » 4 s. Un geste interrompu par l'iPhone n'enlève jamais rien. */
  const corb = $("corbeille"); let tCorb = 0, corbOn = false;
  const montreCorb = () => { clearTimeout(tCorb); corb.style.bottom = edition ? feuille.offsetHeight + 12 + "px" : ""; corb.classList.add("on"); };
  const tientCorb = on => { clearTimeout(tCorb); surCorb(false); ecran.classList.toggle("tientCh", on);
    if (on) { const a = $("annule"); if (a) a.classList.remove("on"); tCorb = setTimeout(montreCorb, edition && !selCh ? 120 : 0); } else if (!selCh) corb.classList.remove("on"); };
  const surCorb = on => { if (on === corbOn) return; corbOn = on; corb.classList.toggle("sur", on); const C = API(cur); if (C && C.surJeter) C.surJeter(on); };
  const centreCorb = () => { const r = corb.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const dansCorb = (x, y) => { if (!corb.classList.contains("on")) return false; const [cx, cy] = centreCorb(); return Math.hypot(x - cx, y - cy) < (corbOn ? 62 : 50); };   /* un peu plus large une fois dedans : elle ne clignote pas au bord */
  function jeteCharm() { const C = API(cur), i0 = idx, [x, y] = versCalque(...centreCorb()); const j = C && C.jette ? C.jette(x, y, moinsAnim) : null; if (!j) return false;
    noteMes([j.n]); change = true; retouche(); majCharms(C);
    annulable("Charm enlevé", () => { if (idx !== i0 || API(cur) !== C || !j.remet()) return; change = true; retouche(); majCharms(C); if (selCh || edition === "charms") C.vise("charms"); });
    if (selCh && !C.poses().length) sortirCh();   /* plus un seul charm : il n'y a plus rien à bouger */
    return true; }
  const majCharms = C => { if (edition !== "charms") return; marquer(C.poses()); aideCharms(C); };
  corb.addEventListener("click", () => bulle("Glisse un charm ici pour l'enlever"));
  const DOIGT = (x, y) => { const p = document.createElement("i"); p.className = "doigtDemo"; p.style.transform = `translate3d(${x - 22}px,${y - 22}px,0)`; $("demoCh").appendChild(p); return p; };
  function arreteDemo() { if (!demo) return; demo.fini = true; demo.anims.forEach(a => { try { a.cancel(); } catch (e) {} }); $("demoCh").innerHTML = ""; demo = null; }
  function centreCharm(el) { const cr = cur.getBoundingClientRect(), s = cr.width / (cur.offsetWidth || 1), r = el.getBoundingClientRect();
    return [cr.left + (r.left + r.width / 2) * s, cr.top + (r.top + r.height / 2) * s, s]; }
  async function montreCharm(el) { arreteDemo(); if (!el || moinsAnim) return;
    const D = demo = { anims: [], fini: false }, [x, y] = centreCharm(el), E = "cubic-bezier(.45,0,.25,1)";
    const joue = (cible, k, o) => { const a = cible.animate(k, Object.assign({ fill: "forwards" }, o)); D.anims.push(a); return a.finished.catch(() => {}); };
    const pause = ms => new Promise(r => setTimeout(r, ms));
    /* 1) un doigt se pose, le charm se soulève et suit le doigt, puis revient */
    const a = DOIGT(x, y), dx = x > innerWidth / 2 ? -54 : 54, dy = -22;
    await joue(a, [{ opacity: 0, scale: "1.5" }, { opacity: 1, scale: "1" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" }); if (D.fini) return;
    await joue(el, [{ transform: "scale(1)" }, { transform: "scale(1.18)" }], { duration: 160, easing: "ease-out" }); if (D.fini) return;
    const s = centreCharm(el)[2] || 1, loin = `translate(${(dx / s).toFixed(1)}px,${(dy / s).toFixed(1)}px) scale(1.18)`;   /* dans son site, en px du site */
    await Promise.all([joue(a, [{ translate: "0 0" }, { translate: `${dx}px ${dy}px` }], { duration: 620, easing: E }),
      joue(el, [{ transform: "scale(1.18)" }, { transform: loin }], { duration: 620, easing: E })]); if (D.fini) return;
    await pause(140); if (D.fini) return;
    await Promise.all([joue(a, [{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: 480, easing: E }),
      joue(el, [{ transform: loin }, { transform: "scale(1)" }], { duration: 480, easing: E })]); if (D.fini) return;
    await joue(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 160 }); if (D.fini) return; a.remove();
    /* 2) deux doigts s'écartent en tournant : le charm grandit et penche, puis revient */
    const b1 = DOIGT(x, y), b2 = DOIGT(x, y);
    await Promise.all([joue(b1, [{ opacity: 0, translate: "-14px 10px" }, { opacity: 1, translate: "-16px 12px" }], { duration: 220 }), joue(b2, [{ opacity: 0, translate: "14px -10px" }, { opacity: 1, translate: "16px -12px" }], { duration: 220 })]); if (D.fini) return;
    await Promise.all([joue(b1, [{ translate: "-16px 12px" }, { translate: "-46px 26px" }], { duration: 640, easing: E }), joue(b2, [{ translate: "16px -12px" }, { translate: "46px -26px" }], { duration: 640, easing: E }),
      joue(el, [{ transform: "scale(1)" }, { transform: "scale(1.5) rotate(14deg)" }], { duration: 640, easing: E })]); if (D.fini) return;
    await pause(160); if (D.fini) return;
    await Promise.all([joue(b1, [{ translate: "-46px 26px" }, { translate: "-16px 12px" }], { duration: 520, easing: E }), joue(b2, [{ translate: "46px -26px" }, { translate: "16px -12px" }], { duration: 520, easing: E }),
      joue(el, [{ transform: "scale(1.5) rotate(14deg)" }, { transform: "scale(1)" }], { duration: 520, easing: E })]); if (D.fini) return;
    await Promise.all([joue(b1, [{ opacity: 1 }, { opacity: 0 }], { duration: 180 }), joue(b2, [{ opacity: 1 }, { opacity: 0 }], { duration: 180 })]);
    if (demo === D) arreteDemo(); }
  function entrerCh(el) { selCh = true; const C = API(cur); if (C) try { C.vise("charms"); } catch (e) {}
    $("aideCh").classList.add("on"); montreCorb(); rond.classList.add("cache"); montreCharm(el); }
  function sortirCh() { if (!selCh) return; selCh = false; arreteDemo(); const C = API(cur); if (C) try { C.vise(null); } catch (e) {}
    $("aideCh").classList.remove("on"); corb.classList.remove("on"); rond.classList.remove("cache"); }
  $("aideOk").addEventListener("click", () => sortirCh());
  /* 25/12 (Marie : « c'est trop sensible, ça me change souvent de truc quand je glisse en bas […] on dirait je veux voir les autres styles alors que non ») :
     un pouce qui descend part toujours un peu de travers. Avant : 10 px de côté suffisaient, le geste restait bloqué « de côté » même si le pouce
     descendait ensuite, et un tout petit élan changeait le style. Maintenant, dans le doute, c'est descendre : il faut un geste franchement de côté
     (PENTE = au moins 1,7 fois plus de côté que de haut en bas), qui avance vraiment (AVANCE) ; il se corrige en route si le pouce descend. */
  const PENTE = 1.7, AVANCE = 40;
  function versLeBas(y) { rappel(); g.mode = "v"; g.y0 = y; const C = API(cur); g.s0 = C ? C.haut() : 0;
    if (ov) g.s0 -= sansElastique(ov, ecran.clientHeight); }   /* 19/12 : attrapé pendant un rebond */
  scene.addEventListener("pointerdown", e => {
    /* le 2e doigt : pincer et tourner le charm tenu */
    if (g && e.pointerId !== g.id && g.ch != null && !g.p2) { if (g.mode !== "charm" && !prendCharm()) return;
      g.p2 = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { scene.setPointerCapture(e.pointerId); } catch (_) {} pinceDepart(); return; }
    if (g || !prete) return;
    arreteDemo();   /* 19/12 : un doigt posé arrête la démonstration */
    /* la fenêtre est en train de se fermer : on la finit d'un coup, le geste est pour le site */
    if (edition && qVers === 0) { if (animQ) { animQ.stop(); animQ = null; } q = 0; rendreQ(); edition = null; viser(false); }
    if (edition) { g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), mode: "edit" }; armeCharm(e); return; }
    try { scene.setPointerCapture(e.pointerId); } catch (_) {}
    g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY, t0: performance.now(), mode: null, d0: d, suivi: Suivi() };
    g.suivi.ajoute(e.clientX, e.clientY);
    if (animV) { animV.stop(); animV = null; }   /* le défilement s'arrête sous le doigt */
    if (animO) { animO.stop(); animO = null; }   /* 19/12 : le rebond aussi (on le reprend là où il en est) */
    if (anim) { anim.stop(); anim = null;
      /* 17/12 (Marie : « ça met grave du temps à ce que je les swipe ») : le style est presque arrivé (moins d'un sixième) : il arrive d'un coup
         et ce nouveau geste est pour le style SUIVANT (avant : ce geste était « mangé », il finissait seulement le glissé d'avant) */
      if (animCible && Math.abs(d - animCible) < largeur() / 6) { basculer(animCible < 0 ? 1 : -1); g.d0 = 0; }
      else { g.d0 = d; g.mode = "h"; g.pris = true; g.allait = animCible; } }   /* attrapé en plein vol */
    else armeCharm(e);
  });
  scene.addEventListener("pointermove", e => {
    if (g && g.mode === "charm") { const C = API(cur); if (!C) return;
      if (e.pointerId === g.id) { g.lx = e.clientX; g.ly = e.clientY; } else if (g.p2 && e.pointerId === g.p2.id) { g.p2.x = e.clientX; g.p2.y = e.clientY; } else return;
      if (!g.aBouge && (g.p2 || Math.hypot(g.lx - g.bx, g.ly - g.by) > 2)) g.aBouge = true;   /* 19/12 : pris puis lâché sans bouger = rien n'a changé */
      if (g.p2 && g.pz && C.pince) { const p = g.p2, a = Math.atan2(p.y - g.ly, p.x - g.lx) * 180 / Math.PI; let da = a - g.pz.a; if (da > 180) da -= 360; else if (da < -180) da += 360; g.pz.tot += da; g.pz.a = a;
        C.pince(Math.hypot(p.x - g.lx, p.y - g.ly) / g.pz.d, g.pz.tot, ((p.x + g.lx) / 2 - g.pz.mx) * g.ch.k, ((p.y + g.ly) / 2 - g.pz.my) * g.ch.k); }
      else C.bouge((g.lx - g.bx) * g.ch.k, (g.ly - g.by) * g.ch.k);
      surCorb(!g.p2 && !!g.aBouge && dansCorb(g.lx, g.ly));
      return; }
    if (!g || e.pointerId !== g.id) return;
    g.lx = e.clientX; g.ly = e.clientY;
    /* 20/12 (Marie : « les charms bougent pas avec mon doigt quand je veux les déplacer avec mon pouce ») : le doigt posé sur un charm
       qui glisse tout de suite le prend (avant : il fallait 0,32 s sans bouger, sinon c'était le site qui défilait). Le charm rattrape le doigt. */
    if (g.ch != null && (!g.mode || g.mode === "edit") && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) > 6 && prendCharm()) {
      g.bx = g.x0; g.by = g.y0; g.aBouge = true; const C = API(cur); if (C) C.bouge((g.lx - g.bx) * g.ch.k, (g.ly - g.by) * g.ch.k); return; }
    if (g.tLong && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) > 9) finLong(g);
    if (g.mode === "edit") return;
    g.suivi.ajoute(e.clientX, e.clientY);
    let dx = e.clientX - g.x0; const dy = e.clientY - g.y0;
    if (!g.mode) {
      if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * PENTE) { g.mode = "h"; g.x0 += dx > 0 ? 16 : -16; dx = e.clientX - g.x0; alignerVoisins(); }
      else if (Math.abs(dy) > 10) versLeBas(g.y0 + (dy > 0 ? 10 : -10));
    }
    /* parti de travers, mais le pouce descend : elle voulait descendre, le style revient tout seul à sa place */
    else if (g.mode === "h" && !g.pris && Math.abs(e.clientY - g.y1) > 24 && Math.abs(e.clientY - g.y1) > Math.abs(e.clientX - g.x1)) {
      bord.style.opacity = 0; if (d) lacher(0, g.d0, 0); versLeBas(e.clientY); }
    if (g.mode === "h") { if (ov) { if (animO) animO.stop(); animO = null; ov = 0; poseOv(); } const voulu = g.d0 + dx; d = borne(voulu); rendreD(); if (!d && !anim) bordAttente(voulu); g.voulu = voulu; }
    else if (g.mode === "v") { const C = API(cur); if (C) { const H = ecran.clientHeight, y = g.s0 - (e.clientY - g.y0), max = C.hautMax();
      /* 19/12 : au-delà du bord, le site suit le doigt avec résistance (comme l'iPhone) */
      if (y < 0 && !moinsAnim) { C.haut(0); ov = elastique(-y, H); } else if (y > max && !moinsAnim) { C.haut(max); ov = -elastique(y - max, H); } else { C.haut(y); ov = 0; }
      poseOv(); } }
  });
  function fin(e, annule) {
    /* un des deux doigts se lève : l'autre garde le charm et continue de le déplacer */
    if (g && g.p2 && e.pointerId === g.p2.id) { unDoigt(); return; }
    if (g && g.p2 && e.pointerId === g.id) { g.id = g.p2.id; g.lx = g.p2.x; g.ly = g.p2.y; unDoigt(); return; }
    if (!g || e.pointerId !== g.id) return;
    const gg = g; g = null; finLong(gg);
    if (gg.mode === "charm") { const C = API(cur), jeter = corbOn && !annule && jeteCharm(); tientCorb(false); if (C && !jeter) C.lache(); if (gg.aBouge) { change = true; retouche(); } if (edition) setTimeout(() => viser(true), 280);
      if (selCh) setTimeout(() => { if (selCh) { const X = API(cur); if (X) try { X.vise("charms"); } catch (e) {} } }, 280); return; }
    const dist = Math.hypot(e.clientX - gg.x0, e.clientY - gg.y0);
    if (gg.mode === "edit") {
      /* site en petit : toucher une autre partie la change, toucher la même partie (ou le vide) referme */
      if (annule || dist > 12) return;
      const q0 = carteQ, s0 = ongletSalon, p = partieSous(e.clientX, e.clientY);
      if (p === "salon" && edition === "salon" && ongletSalon !== s0) { ouvrir("salon"); return; }   /* l'adresse touchée : son onglet */
      if (p === "horaires" && edition === "horaires" && carteQ !== q0) { remplir("horaires"); viser(true); return; }   /* une autre bulle : sa fenêtre à elle */
      if (!p || p === edition) fermer(0); else ouvrir(p);
      return;
    }
    if (!gg.mode && !annule && dist < 10 && performance.now() - gg.t0 < 450) { const p = partieSous(e.clientX, e.clientY);
      /* 19/12 (Marie) : toucher un charm = ils bougent (plus la liste) ; « Tes charms bougent » ouvert, toucher ailleurs = c'est fini */
      if (selCh) { sortirCh(); return; }
      if (p === "charms" && gg.ch) { const C = API(cur); entrerCh(C && C._liste ? C._liste[gg.ch.i] : null); return; }
      if (p) ouvrir(p); return; }
    if (gg.mode === "h") { const [vx, vy] = annule ? [0, 0] : gg.suivi.vitesse(), fait = Math.abs(e.clientX - gg.x1), cote = fait > Math.abs(e.clientY - gg.y1) * 1.2;
      /* 19/12 : le style d'à côté n'était pas prêt : le geste est gardé (il arrive dès qu'il est prêt) */
      if (!d && !anim) { bord.style.opacity = 0; const s = cote && fait > AVANCE + 16 && Math.abs(gg.voulu || 0) > AVANCE ? gg.voulu : 0;
        if (s && !annule) { enAttente(s < 0 ? 1 : -1); return; } }
      /* 25/12 : attrapé en plein vol puis glissé vers le bas (ou à peine bougé) : le style qui arrivait finit d'arriver */
      if (gg.pris) { lacher(vx, gg.d0, cote && fait > 16 ? null : gg.allait); return; }
      lacher(Math.abs(vx) > Math.abs(vy) * 1.2 ? vx : 0, gg.d0, cote && fait > AVANCE + 16 ? null : 0); }
    else if (gg.mode === "v") { dernierV = performance.now(); if (!ov) { const C = API(cur); if (C) C.haut(Math.round(C.haut())); } const vy = annule ? 0 : gg.suivi.vitesse()[1]; if (ov) ovVers0(vy); else if (!annule) defiler(vy); }
    else if (d !== 0) lacher(0, gg.d0);
  }
  scene.addEventListener("pointerup", e => fin(e, false));
  scene.addEventListener("pointercancel", e => fin(e, true));

  /* ---------- la fenêtre du bas ---------- */
  const COCHE = '<i class="coche"><svg viewBox="0 0 12 12"><path d="M2.5 6.3 5 8.6 9.6 3.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const choix = (sel, v, vis, lib) => `<button class="choix${sel ? " sel" : ""}" data-v="${esc(v)}"><span class="vis ${vis[0]}"${vis[2] || ""}>${vis[1] || ""}</span>${COCHE}${lib ? `<span class="lib">${esc(lib)}</span>` : ""}</button>`;
  /* les 6 formes de photo = les 6 en-têtes de D127 (rangées comme dans la maquette) */
  const FORMES = [["cadre", "Encadrée", '<b style="left:18%;right:18%;top:12%;height:42%;border-radius:6px"></b><i></i>'],
    ["harche", "Arche", '<b style="left:21%;right:21%;top:10%;height:45%;border-radius:999px 999px 5px 5px"></b><i></i>'],
    ["medaillon", "Médaillon", '<b style="left:22%;width:56%;top:14%;height:32%;border-radius:50%"></b><i></i>'],
    ["wfeuille", "En grand", '<b style="left:0;right:0;top:0;height:64%"></b><i style="left:0;right:0;bottom:0;height:38%;border-radius:7px 7px 0 0;background:#DCE6F3"></i>'],
    ["bandeau", "Bandeau", '<b style="left:0;right:0;top:16%;height:28%"></b><i></i>'],
    ["hsans", "Sans cadre", '<b style="left:0;right:0;top:0;height:56%;-webkit-mask:linear-gradient(#000 60%,transparent);mask:linear-gradient(#000 60%,transparent)"></b><i></i>']];
  let ENLEVES = [];
  fetch("perso/d127.js?v=2611a").then(r => r.text()).then(t => { const m = t.match(/FONDS_ENLEVES_NOMS\s*=\s*(\[[\s\S]*?\]);/); if (m) ENLEVES = JSON.parse(m[1]); }).catch(() => {});
  /* 17/12 (D328, Marie : « le temps de chercher un fond, c'est trop long […] simple, rapide, efficace ») : « Ton fond » s'ouvre directement sur
     « Par thème | Par couleur » + une rangée de pastilles ; on touche, les fonds se trient tout de suite ; carrés arrondis, 4 × 2 par page, à glisser */
  const THEMES_F = ["Qui bougent", "Élégants", "Tout rose", "Mignons", "Douceur", "Y2K", "Dark", "Bohème", "Vintage", "Mer", "Animaux", "Fêtes", "Rock", "Couleur simple", "Nouveaux"];
  const COULS_F = [["rose", "Rose", "#F4AFC8"], ["rouge", "Rouge", "#C9403F"], ["nude", "Nude", "#E6CDB7"], ["marron", "Marron", "#8A5A3B"], ["jaune", "Jaune", "#F5D36E"],
    ["vert", "Vert", "#9CC596"], ["bleu", "Bleu", "#8DBDEB"], ["violet", "Violet", "#B49CEB"], ["blanc", "Blanc", "#FFFFFF"], ["noir", "Noir", "#1E1C1B"]];
  const RANG_F = Object.fromEntries(COULS_F.map((c, i) => [c[0], i]));
  /* ceux que la couleur moyenne range mal (un zèbre noir et blanc n'est pas « nude », un vichy bleu pâle n'est pas « blanc ») */
  const CORR_F = { "Vichy bleu et fleurs": "bleu", "Vichy bleu et cœurs": "bleu", "Zèbre": "noir", "Zèbre peint": "noir", "Vache noire et blanche": "noir",
    "Zèbre chocolat": "marron", "Vache marron peluche": "marron", "Cerises vichy": "rouge", "Cerises qui tombent sur vichy": "rouge", "Vichy rouge": "rouge", "Fraises sur vichy rouge": "rouge" };
  function hslF(hex) { const n = parseInt(String(hex || "#888888").replace("#", ""), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, sa = 0;
    if (d) { sa = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; }
    return [h, sa, l]; }
  function familleF(n) { if (CORR_F[n]) return CORR_F[n]; const hex = (window.TEINTES_FONDS || {})[n]; if (!hex) return null; const [h, sa, l] = hslF(hex);
    if (l < 0.2) return "noir"; if (sa < 0.16) return l > 0.86 ? "blanc" : l < 0.32 ? "noir" : "nude"; if (l > 0.93) return "blanc";
    if (h >= 345 || h < 12) return l > 0.62 ? "rose" : l < 0.3 ? "marron" : "rouge";
    if (h < 40) return l < 0.42 ? "marron" : (sa > 0.75 && l < 0.6) ? "rouge" : "nude";
    if (h < 68) return l < 0.38 ? "marron" : "jaune"; if (h < 170) return "vert"; if (h < 252) return "bleu"; if (h < 295) return "violet"; return l < 0.3 ? "violet" : "rose"; }
  const triF = { par: "theme", theme: null, coul: null };
  let listesF = null, fondsListe = [];
  function listesFonds(C) { if (listesF) return listesF;
    const F = C.fonds(), ix = {}; F.forEach((f, i) => ix[f[0]] = i);
    const ok = n => n in ix && !ENLEVES.includes(n) && !((F[ix[n]][3] || []).includes("Phrases"));
    const l = [], vu = new Set(), ajoute = n => { if (ok(n) && !vu.has(n)) { vu.add(n); l.push(n); } };
    (window.VEDETTES_FONDS || []).forEach(ajoute); LOOKS.forEach(L => ajoute(L.f));
    const te = n => hslF((window.TEINTES_FONDS || {})[n]);
    F.map(f => f[0]).filter(n => ok(n) && !vu.has(n)).sort((a, b) => te(a)[0] - te(b)[0] || te(b)[2] - te(a)[2]).forEach(ajoute);
    const theme = l.map(n => ({ n, i: ix[n], th: F[ix[n]][3] || [], c: familleF(n) }));
    const coul = theme.slice().sort((a, b) => (RANG_F[a.c] ?? 99) - (RANG_F[b.c] ?? 99) || te(b.n)[2] - te(a.n)[2]);
    const presents = new Set(); theme.forEach(x => x.th.forEach(t => presents.add(t)));
    /* une liste faite avant que tout soit chargé (d127, teintes) n'est pas gardée */
    const complet = ENLEVES.length && window.TEINTES_FONDS;
    const r = { theme, coul, themes: THEMES_F.filter(t => presents.has(t)) }; if (complet) listesF = r; return r; }
  const barreFonds = C => { const L = listesFonds(C);
    /* chaque thème montre un fond à lui (jamais deux fois le même petit rond) */
    const pris = new Set(), icoT = {};
    L.themes.forEach(t => { const x = L.theme.find(y => y.th.includes(t) && !pris.has(y.i)) || L.theme.find(y => y.th.includes(t)); if (x) { pris.add(x.i); icoT[t] = x; } });
    const icoTous = L.theme.find(y => !pris.has(y.i)) || L.theme[0];
    const pas = triF.par === "theme"
      ? [`<button class="pas${!triF.theme ? " on" : ""}" data-f=""><span class="ico">${icoTous ? C.vignetteFond(icoTous.i) : ""}</span>Tous</button>`].concat(L.themes.map(t => { const x = icoT[t];
          return `<button class="pas${triF.theme === t ? " on" : ""}" data-f="${esc(t)}"><span class="ico">${x ? C.vignetteFond(x.i) : ""}</span>${esc(t)}</button>`; }))
      : [`<button class="pas${!triF.coul ? " on" : ""}" data-f=""><i style="background:conic-gradient(#F4AFC8,#C9403F,#F5D36E,#9CC596,#8DBDEB,#B49CEB,#F4AFC8)"></i>Toutes</button>`]
        .concat(COULS_F.map(([k, nom, c]) => `<button class="pas${triF.coul === k ? " on" : ""}" data-f="${k}"><i style="background:${c}"></i>${nom}</button>`));
    return `<div class="seg${triF.par === "coul" ? " droite" : ""}" role="tablist"><button class="${triF.par === "theme" ? "on" : ""}" data-pf="theme">Par thème</button><button class="${triF.par === "coul" ? "on" : ""}" data-pf="coul">Par couleur</button><i></i></div><div class="pastilles" id="pastF">${pas.join("")}</div>`; };
  function remplirFonds(C, anime, versSel) { const r = $("rangee"), L = listesFonds(C), f0 = C.capture().f;
    fondsListe = (triF.par === "theme" ? L.theme : L.coul).filter(x => triF.par === "theme" ? (!triF.theme || x.th.includes(triF.theme)) : (!triF.coul || x.c === triF.coul));
    const nb = Math.max(1, Math.ceil(fondsListe.length / NF));
    r.innerHTML = fondsListe.length ? `<div class="pistes">${'<div class="page"></div>'.repeat(nb)}</div>` : `<div class="pistes"><div class="page vide">Aucun fond ici</div></div>`;
    let k0 = 0; if (versSel) { const i = fondsListe.findIndex(x => x.n === f0); if (i > 0) k0 = Math.floor(i / NF); }
    pk = k0; if (animP) { animP.stop(); animP = null; } poseP(-k0 * largP()); points(); pagesFonds();
    if (anime && !moinsAnim) r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" }); }
  /* les carrés se dessinent page par page, juste avant d'arriver (des centaines de fonds animés d'un coup = trop lourd) */
  function pagesFonds() { const r = $("rangee"); if (edition !== "fond" || !r.classList.contains("f8")) return; const C = API(cur); if (!C) return;
    const f0 = C.capture().f, pg = r.querySelectorAll(".page");
    for (let i = Math.max(0, pk - 1); i <= Math.min(pg.length - 1, pk + 1); i++) { const p = pg[i]; if (p.dataset.ok || p.classList.contains("vide")) continue; p.dataset.ok = 1;
      p.innerHTML = fondsListe.slice(i * NF, (i + 1) * NF).map(x => choix(x.n === f0, x.n, ["v-fond", C.vignetteFond(x.i)])).join(""); } }
  /* 17/12 soir : la fenêtre du fond à la taille des carrés (en petit téléphone, plus de vide en bas) */
  /* 19/12 (Marie : « 3 par 5, les carrés plus petits ») : des pages de 15 fonds, 5 par ligne sur 3 lignes */
  const NF = 15;
  /* 20/12 (Marie : « pour toutes les couleurs, faudrait qu'on fasse le même carré que ton écriture ») : Ta couleur et Ta carte cadeau
     = les mêmes carrés que la couleur de « Ton écriture » (plus de ronds) */
  const hautFond = () => { const W = feuille.clientWidth || innerWidth, cel = (W - 40 - 32) / 5; return Math.round(162 + cel * 3 + 8); };
  const pagesAvance = () => { pagesCharms(); pagesFonds(); aaAvance(); };
  const TITRES = { ecriture: "Ton écriture", fond: "Ton fond", couleur: "Ta couleur", photo: "Ta photo", charms: "Tes charms", real: "Tes réalisations", presta: "Tes prestations", cadeau: "Ta carte cadeau",
    carte: "Ton carré Réserver", avis: "Tes avis", visite: "Première visite", horaires: "Infos pratiques", acces: "Comment venir", insta: "Ton Instagram",
    moi: "À propos", salon: "Ton salon" };
  const AIDES = { ecriture: "Glisse pour en voir d'autres", fond: "Les couleurs suivent ton fond", couleur: "Les premières vont avec ton fond", photo: "", charms: "Touche pour en ajouter ou en enlever",
    real: "Comment tes photos s'affichent", presta: "Comment tes prestations s'affichent", cadeau: "Les premières vont avec ton site",
    carte: "Comment il s'affiche", avis: "Comment tes avis s'affichent", visite: "Comment ça s'affiche", horaires: "Comment ça s'affiche", acces: "Comment ça s'affiche", insta: "Comment tes photos s'affichent", moi: "Quelques mots sur toi", salon: "La photo de ton salon" };
  /* 15/12 soir : chaque fenêtre a la hauteur de ce qu'elle montre (le site rapetisse d'autant au-dessus) */
  const HAUTEURS = { ecriture: 300, couleur: 300, fond: 362, photo: 432, charms: 450, real: 316, presta: 256, cadeau: 300, carte: 256, avis: 256, visite: 256, horaires: 256, acces: 256, insta: 256, moi: 400, salon: 336 };
  const imgCharm = n => `../loginail-site/charms-mini/${encodeURIComponent(n)}.webp`;
  /* 15/12 soir (Marie : « 8 écritures, 4 en haut, 4 en bas, on swipe à gauche, à droite » ; « pour les couleurs, le même délire ») : des PAGES de 8 */
  /* 15/12 nuit (Marie : « quand je swipe, ça me mette directement les 4 autres ; là je vois encore les autres carrés ») : les pages ne défilent
     plus « à la main » du navigateur (sur l'iPhone, elles s'arrêtaient entre deux pages). Elles suivent le doigt 1 pour 1 ; au lâcher, UNE page
     de plus ou de moins au maximum, d'un ressort, toujours posée pile (jamais deux moitiés de pages) ; aux bouts, un petit élastique. */
  const enPages = (items, n) => { let h = ""; for (let i = 0; i < items.length; i += n) h += `<div class="page">${items.slice(i, i + n).join("")}</div>`; return `<div class="pistes">${h}</div>`; };
  let pk = 0, px = 0, animP = null, gp = null, glisseP = 0;
  const pages = () => $("rangee").querySelectorAll(".page").length;
  const largP = () => $("rangee").clientWidth || 1;
  function poseP(x) { px = x; const p = $("rangee").querySelector(".pistes"); if (p) p.style.transform = "translate3d(" + x + "px,0,0)"; }
  function allerP(k, v) { const n = pages(); k = Math.max(0, Math.min(n - 1, k)); pk = k; majPoints();
    if (animP) { animP.stop(); animP = null; } const vers = -k * largP();
    if (moinsAnim || v === null) { poseP(vers); pagesAvance(); return; }
    /* 17/12 (D328, « hyper fluide pour le fond ») : la page d'après se prépare quand la page est arrivée, jamais pendant qu'elle glisse */
    animP = Ressort({ de: px, vers, v: v || 0, reponse: 0.34, amort: 1, prec: 0.4, maj: poseP, fin: () => { animP = null; pagesAvance(); } }); }
  /* 17/12 : plus de 9 pages (les charms) = « 3 / 78 » au lieu d'une rangée de points */
  /* 17/12 soir (Marie : « un tiret avec plein de points, pour voir ce qu'il y a après ») : toujours le tiret et les points ;
     au-delà de 7 pages, 7 points qui suivent (ceux du bord plus petits = il y en a encore après), comme sur l'iPhone */
  function points() { const pd = $("pdots"), nb = $("rangee").classList.contains("pg") ? pages() : 0;
    pd.innerHTML = nb > 1 ? Array.from({ length: Math.min(nb, 7) }, () => "<i></i>").join("") : ""; majPoints(); }
  function majPoints() { const pd = $("pdots"), n = pages(), l = [...pd.children];
    const d = n > 7 ? Math.max(0, Math.min(n - 7, pk - 3)) : 0;   /* D328 : 7 points qui glissent */
    l.forEach((x, i) => { const p = d + i; x.classList.toggle("on", p === pk);
      x.classList.toggle("petit", n > 7 && p !== pk && ((i === 0 && d > 0) || (i === 6 && d + 7 < n)));
      x.classList.toggle("moyen", n > 7 && p !== pk && ((i === 1 && d > 0) || (i === 5 && d + 7 < n))); }); }
  $("rangee").addEventListener("scroll", () => { if ($("rangee").classList.contains("grille")) encoreCharms(); }, { passive: true });
  $("rangee").addEventListener("pointerdown", e => {
    if (!$("rangee").classList.contains("pg") || gp) return;
    gp = { id: e.pointerId, x0: e.clientX, y0: e.clientY, p0: px, mode: null, suivi: Suivi(), el: e.currentTarget };
    gp.suivi.ajoute(e.clientX, e.clientY);
    if (animP) { animP.stop(); animP = null; gp.p0 = px; gp.mode = "h"; try { gp.el.setPointerCapture(e.pointerId); } catch (_) {} }   /* rattrapée en plein vol */
  });
  $("rangee").addEventListener("pointermove", e => {
    if (!gp || e.pointerId !== gp.id) return; gp.suivi.ajoute(e.clientX, e.clientY);
    const dx = e.clientX - gp.x0, dy = e.clientY - gp.y0;
    if (!gp.mode) { if (Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy)) { gp.mode = "h"; gp.x0 += dx > 0 ? 7 : -7; try { gp.el.setPointerCapture(e.pointerId); } catch (_) {} }
      else if (Math.abs(dy) > 10) { gp = null; return; } }
    if (gp.mode !== "h") return;
    const W = largP(), mini = -(pages() - 1) * W; let x = gp.p0 + (e.clientX - gp.x0);
    if (x > 0) x = elastique(x, W); else if (x < mini) x = mini + elastique(x - mini, W);
    poseP(x); if (!gp.vu) { gp.vu = 1; pagesAvance(); }
  });
  const finP = (e, annule) => {
    if (!gp || e.pointerId !== gp.id) return; const g0 = gp; gp = null; if (g0.mode !== "h") return;
    glisseP = performance.now();   /* ce n'était pas un toucher : la case sous le doigt ne se choisit pas */
    /* la page change dès qu'on la pousse un peu (un cinquième de la largeur) ou d'un petit coup rapide ; jamais plus d'une page */
    const W = largP(), v = annule ? 0 : g0.suivi.vitesse()[0], depart = Math.round(-g0.p0 / W), bouge = px + depart * W;
    let sens = 0; if (Math.abs(v) > 250) sens = v < 0 ? 1 : -1; else if (Math.abs(bouge) > W * 0.2) sens = bouge < 0 ? 1 : -1;
    if (sens && (depart + sens < 0 || depart + sens > pages() - 1) && ongletVoisin(sens)) return;
    allerP(depart + sens, v);
  };
  /* 19/12 nuit (Marie : « dans Forme, si on reswipe, il faut que ça aille dans Effets ; dans Effets, si on reswipe à gauche, ça va dans Forme. Pareil pour les autres ») :
     au bout des pages, glisser encore = l'onglet d'à côté (Écriture | Couleur, Forme | Effets, Par thème | Par couleur…) */
  function ongletVoisin(sens) { const sg = feuille.querySelector(".seg"); if (!sg) return false;
    const bs = [...sg.querySelectorAll(":scope > button")], i = bs.findIndex(b => b.classList.contains("on")), b = bs[i + sens]; if (i < 0 || !b) return false;
    b.click(); const r = $("rangee");
    if (sens < 0 && r.classList.contains("pg")) { const n = pages(); if (n > 1) { if (animP) { animP.stop(); animP = null; } allerP(n - 1, null); if (edition === "ecriture") montreAa(r.querySelectorAll(".page")[pk]); } }
    return true;
  };
  $("rangee").addEventListener("pointerup", e => finP(e, false));
  $("rangee").addEventListener("pointercancel", e => finP(e, true));
  $("rangee").addEventListener("click", e => { if (performance.now() - glisseP < 350) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  let ongletAvis = "style", ongletPhoto = "forme", ongletMoi = "texte", ongletReal = "style", ongletPresta = "style", ongletSalon = "photo", ongletVisite = "style", ongletAcces = "style", adrChoix = null, tAdr = 0, charmsListe = [], charmsVus = 0;
  /* 19/12 soir (idée de Marie, « Je garde ») : « Ton écriture » en deux onglets, Écriture | Couleur (comme Forme | Effets), pour toutes */
  const NOM_COULEUR = true; let ongletEcr = "ecriture";
  const effetVis = (k, ic) => { const EB = window.EMOJI_BIJOUX; let x = ""; try { x = EB && EB.ic(k, ic); } catch (e) {} return x || `<span style="font-size:30px">${ic}</span>`; };
  /* la forme de sa photo : SA photo découpée, comme le studio d'avant */
  function vignetteForme(k, PH) { const FP = window.FORMES_PHOTO, CE = window.CENT_ENTETES;
    if (k === "hsans") return `<span class="ph-mini" style="background-image:url('${esc(PH)}');-webkit-mask:linear-gradient(#000 62%,transparent);mask:linear-gradient(#000 62%,transparent)"></span>`;
    if (k === "wfeuille") return `<span class="ph-mini" style="background-image:url('${esc(PH)}');bottom:30%"></span><i class="ph-carte"></i>`;
    const e = CE && CE.liste[+String(k).slice(1) - 1]; if (!e) return ""; const id = "gf" + k;
    return `<svg viewBox="5 8 50 60" width="42" height="50"><defs><clipPath id="${id}"><path d="${e.d}"${e.rot ? ` transform="rotate(${e.rot} 30 38)"` : ""}/></clipPath></defs><image href="${esc(PH)}" x="0" y="4" width="60" height="66" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/></svg>`; }
  const DESSINS = {
    photos: '<b style="left:10%;right:10%;top:12%;height:22%;border-radius:5px"></b><b style="left:10%;right:10%;top:40%;height:22%;border-radius:5px"></b><b style="left:10%;right:10%;top:68%;height:22%;border-radius:5px"></b>',
    couleur: '<b style="left:8%;right:8%;top:8%;height:84%;border-radius:8px;opacity:.45"></b><b style="left:16%;right:16%;top:18%;height:16%;border-radius:4px;background:#fff"></b><b style="left:16%;right:16%;top:42%;height:16%;border-radius:4px;background:#fff"></b><b style="left:16%;right:16%;top:66%;height:16%;border-radius:4px;background:#fff"></b><b style="right:20%;width:14%;top:22%;height:8%;border-radius:4px"></b><b style="right:20%;width:14%;top:46%;height:8%;border-radius:4px"></b><b style="right:20%;width:14%;top:70%;height:8%;border-radius:4px"></b>',
    /* 20/12 (D351) : Les familles qui s'ouvrent : 3 bandes, la 2e ouverte (2 lignes blanches) */
    familles: '<b style="left:8%;right:8%;top:8%;height:16%;border-radius:6px;opacity:.45"></b><b style="right:12%;width:10%;top:12%;height:8%;border-radius:50%;background:#fff"></b><b style="left:8%;right:8%;top:28%;height:42%;border-radius:6px;opacity:.3"></b><b style="left:14%;right:14%;top:44%;height:10%;border-radius:3px;background:#fff"></b><b style="left:14%;right:14%;top:57%;height:10%;border-radius:3px;background:#fff"></b><b style="left:8%;right:8%;top:74%;height:16%;border-radius:6px;opacity:.6"></b><b style="right:12%;width:10%;top:78%;height:8%;border-radius:50%;background:#fff"></b>',
    carrousel: '<b style="left:-14%;width:30%;top:24%;height:52%;border-radius:6px;opacity:.6"></b><b style="left:24%;width:52%;top:16%;height:68%;border-radius:7px"></b><b style="right:-14%;width:30%;top:24%;height:52%;border-radius:6px;opacity:.6"></b>',
    mur: '<b style="left:-6%;width:20%;top:14%;height:34%;border-radius:4px"></b><b style="left:18%;width:20%;top:14%;height:34%;border-radius:4px"></b><b style="left:42%;width:20%;top:14%;height:34%;border-radius:4px"></b><b style="left:66%;width:20%;top:14%;height:34%;border-radius:4px"></b><b style="left:90%;width:20%;top:14%;height:34%;border-radius:4px"></b><b style="left:-16%;width:20%;top:54%;height:34%;border-radius:4px"></b><b style="left:8%;width:20%;top:54%;height:34%;border-radius:4px"></b><b style="left:32%;width:20%;top:54%;height:34%;border-radius:4px"></b><b style="left:56%;width:20%;top:54%;height:34%;border-radius:4px"></b><b style="left:80%;width:20%;top:54%;height:34%;border-radius:4px"></b>',
    stories: '<b style="left:14%;right:14%;top:8%;height:84%;border-radius:8px"></b><b style="left:20%;width:18%;top:13%;height:2px;background:#fff"></b><b style="left:41%;width:18%;top:13%;height:2px;background:#fff;opacity:.6"></b><b style="left:62%;width:18%;top:13%;height:2px;background:#fff;opacity:.6"></b>' };
  const NOMS_DESIGNS = { presta: [["photos", "Avec photos"], ["couleur", "Le menu en couleur"], ["familles", "Les familles"]], real: [["carrousel", "Le carrousel"], ["mur", "Le mur"], ["stories", "Les stories"]] };
  /* 15/12 nuit (Marie : « on peut le faire pour tout […] on lui en proposera 3 à chaque fois ») : 6 parties de plus, 3 looks chacune (le 1er = son site d'aujourd'hui) */
  const TROIS = {"carte": [["carte", "La carte"], ["sans", "Sans fond"], ["cadre", "Le cadre"]], "avis": [["defile", "Le défilé"], ["pile", "La pile"], ["eventail", "L’éventail"]], "visite": [["cartes", "Les cases"], ["frise", "Côte à côte"], ["nus", "Sans cases"]], "horaires": [["bulles", "Les bulles"], ["couleurs", "Les couleurs"], ["blocs", "Les blocs"]], "acces": [["cartes", "Les bandes"], ["carres", "Les carrés"], ["sans", "Sans fond"]], "insta": [["defile", "Le défilé"], ["grille", "La grille"], ["profil", "Le profil"]]};
  Object.assign(NOMS_DESIGNS, TROIS);
  Object.assign(DESSINS, { "horaires:mot": "<b style=\"left:14%;right:12%;top:14%;height:74%;border-radius:3px;background:#fffdf7;box-shadow:0 0 0 1.5px #B7C6DE inset;transform:rotate(-4deg)\"></b><b style=\"left:40%;width:22%;top:8%;height:12%;border-radius:2px;background:var(--a-fonce);opacity:.35;transform:rotate(5deg)\"></b><b style=\"left:24%;right:24%;top:36%;height:3%;border-radius:2px;background:var(--a-fonce);opacity:.55;transform:rotate(-4deg)\"></b><b style=\"left:24%;right:30%;top:52%;height:3%;border-radius:2px;background:var(--a-fonce);opacity:.55;transform:rotate(-4deg)\"></b><b style=\"left:24%;right:36%;top:68%;height:3%;border-radius:2px;background:var(--a-fonce);opacity:.55;transform:rotate(-4deg)\"></b>" });
  Object.assign(DESSINS, {"carte:carte": "<b style=\"left:10%;right:10%;top:22%;height:56%;border-radius:9px\"></b><b style=\"left:28%;right:28%;top:58%;height:12%;border-radius:6px;background:var(--a-fonce);opacity:.5;\"></b>", "carte:sans": "<b style=\"left:22%;right:22%;top:30%;height:6%;border-radius:3px\"></b><b style=\"left:30%;right:30%;top:42%;height:5%;border-radius:3px;opacity:.6\"></b><b style=\"left:28%;right:28%;top:58%;height:12%;border-radius:6px;background:var(--a-fonce);opacity:.5;\"></b>", "carte:cadre": "<b style=\"left:10%;right:10%;top:22%;height:56%;border-radius:3px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:14%;right:14%;top:26%;height:48%;border-radius:2px;background:none;box-shadow:0 0 0 1px #B7C6DE inset\"></b><b style=\"left:28%;right:28%;top:56%;height:10%;border-radius:6px;background:var(--a-fonce);opacity:.5;\"></b>", "avis:defile": "<b style=\"left:10%;width:58%;top:22%;height:56%;border-radius:8px\"></b><b style=\"left:74%;width:40%;top:22%;height:56%;border-radius:8px;opacity:.55\"></b>", "avis:pile": "<b style=\"left:20%;right:20%;top:26%;height:52%;border-radius:8px;opacity:.45;rotate:6deg\"></b><b style=\"left:16%;right:16%;top:20%;height:56%;border-radius:8px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;rotate:-4deg\"></b><b style=\"left:26%;right:30%;top:38%;height:3px\"></b><b style=\"left:26%;right:40%;top:50%;height:3px\"></b>", "avis:eventail": "<b style=\"left:2%;width:44%;top:22%;height:56%;border-radius:6px;opacity:.55;transform:rotate(-10deg)\"></b><b style=\"right:2%;width:44%;top:22%;height:56%;border-radius:6px;opacity:.55;transform:rotate(10deg)\"></b><b style=\"left:26%;width:48%;top:14%;height:68%;border-radius:7px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset\"></b><b style=\"left:34%;width:32%;top:30%;height:3px\"></b><b style=\"left:34%;width:24%;top:42%;height:3px\"></b>", "visite:cartes": "<b style=\"left:10%;right:10%;top:12%;height:22%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:15%;width:12%;top:17%;height:12%;border-radius:50%;background:var(--a-fonce);opacity:.5;\"></b><b style=\"left:10%;right:10%;top:39%;height:22%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:15%;width:12%;top:44%;height:12%;border-radius:50%;background:var(--a-fonce);opacity:.5;\"></b><b style=\"left:10%;right:10%;top:66%;height:22%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:15%;width:12%;top:71%;height:12%;border-radius:50%;background:var(--a-fonce);opacity:.5;\"></b>", "visite:frise": "<b style=\"left:8%;width:26%;top:20%;height:60%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:15%;width:12%;top:28%;height:12%;border-radius:50%;background:var(--a-fonce);opacity:.5;\"></b><b style=\"left:37%;width:26%;top:20%;height:60%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:44%;width:12%;top:28%;height:12%;border-radius:50%;background:var(--a-fonce);opacity:.5;\"></b><b style=\"left:66%;width:26%;top:20%;height:60%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:73%;width:12%;top:28%;height:12%;border-radius:50%;background:var(--a-fonce);opacity:.5;\"></b>", "visite:nus": "<b style=\"left:10%;width:10%;top:15%;height:14%;border-radius:2px;background:var(--a-fonce);opacity:.45\"></b><b style=\"left:26%;right:10%;top:20%;height:4%;border-radius:2px\"></b><b style=\"left:10%;width:10%;top:45%;height:14%;border-radius:2px;background:var(--a-fonce);opacity:.45\"></b><b style=\"left:26%;right:10%;top:50%;height:4%;border-radius:2px\"></b><b style=\"left:10%;width:10%;top:75%;height:14%;border-radius:2px;background:var(--a-fonce);opacity:.45\"></b><b style=\"left:26%;right:10%;top:80%;height:4%;border-radius:2px\"></b><b style=\"left:10%;right:10%;top:36%;height:1.5px\"></b><b style=\"left:10%;right:10%;top:66%;height:1.5px\"></b>", "horaires:bulles": "<b style=\"left:10%;right:10%;top:10%;height:24%;border-radius:8px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:10%;right:10%;top:38%;height:24%;border-radius:8px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:10%;right:10%;top:66%;height:24%;border-radius:8px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b>", "horaires:couleurs": "<b style=\"left:10%;right:10%;top:8%;height:26%;border-radius:7px;opacity:.45\"></b><b style=\"left:10%;right:10%;top:38%;height:26%;border-radius:7px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset\"></b><b style=\"left:10%;right:10%;top:68%;height:24%;border-radius:7px;background:var(--a-fonce);opacity:.75\"></b>", "horaires:blocs": "<b style=\"left:10%;right:10%;top:8%;height:26%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset\"></b><b style=\"left:10%;width:38%;top:40%;height:22%;border-radius:6px;opacity:.5\"></b><b style=\"right:10%;width:38%;top:40%;height:22%;border-radius:6px;opacity:.5\"></b><b style=\"left:10%;width:52%;top:68%;height:24%;border-radius:6px;opacity:.5\"></b><b style=\"left:66%;width:40%;top:68%;height:24%;border-radius:6px;opacity:.3\"></b>", "acces:cartes": "<b style=\"left:10%;right:10%;top:14%;height:20%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:10%;right:10%;top:40%;height:20%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:10%;right:10%;top:66%;height:20%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b>", "acces:carres": "<b style=\"left:10%;width:38%;top:14%;height:34%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"right:10%;width:38%;top:14%;height:34%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b><b style=\"left:10%;right:10%;top:54%;height:32%;border-radius:6px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset;\"></b>", "acces:sans": "<b style=\"left:10%;width:30%;top:20%;height:4%;border-radius:2px;opacity:.6\"></b><b style=\"left:10%;right:20%;top:28%;height:4%;border-radius:2px\"></b><b style=\"left:10%;width:30%;top:50%;height:4%;border-radius:2px;opacity:.6\"></b><b style=\"left:10%;right:20%;top:58%;height:4%;border-radius:2px\"></b><b style=\"left:10%;right:10%;top:41%;height:1.5px\"></b><b style=\"left:10%;right:10%;top:71%;height:1.5px\"></b>", "insta:defile": "<b style=\"left:-6%;width:34%;top:30%;height:40%;border-radius:6px\"></b><b style=\"left:33%;width:34%;top:30%;height:40%;border-radius:6px\"></b><b style=\"left:72%;width:34%;top:30%;height:40%;border-radius:6px\"></b>", "insta:grille": "<b style=\"left:11%;width:24%;top:24%;height:22%;border-radius:3px\"></b><b style=\"left:38%;width:24%;top:24%;height:22%;border-radius:3px\"></b><b style=\"left:65%;width:24%;top:24%;height:22%;border-radius:3px\"></b><b style=\"left:11%;width:24%;top:52%;height:22%;border-radius:3px\"></b><b style=\"left:38%;width:24%;top:52%;height:22%;border-radius:3px\"></b><b style=\"left:65%;width:24%;top:52%;height:22%;border-radius:3px\"></b>", "insta:profil": "<b style=\"left:12%;right:12%;top:8%;height:84%;border-radius:8px;background:#fff;box-shadow:0 0 0 1.5px #B7C6DE inset\"></b><b style=\"left:18%;width:16%;top:15%;height:16%;border-radius:50%;background:#EE2A7B\"></b><b style=\"left:38%;width:24%;top:19%;height:3px\"></b><b style=\"right:18%;width:18%;top:17%;height:9%;border-radius:3px;background:#0095F6\"></b><b style=\"left:18%;width:20%;top:40%;height:20%;border-radius:2px\"></b><b style=\"left:40%;width:20%;top:40%;height:20%;border-radius:2px\"></b><b style=\"left:62%;width:20%;top:40%;height:20%;border-radius:2px\"></b><b style=\"left:18%;width:20%;top:63%;height:20%;border-radius:2px\"></b><b style=\"left:40%;width:20%;top:63%;height:20%;border-radius:2px\"></b><b style=\"left:62%;width:20%;top:63%;height:20%;border-radius:2px\"></b>"});
  /* 17/12 (Marie : « il faut qu'on puisse trier les charms, une ligne avec les thèmes ; 7 sur 5 au lieu de 6 sur 4 ; aller de gauche à droite
     comme pour la photo ») : une rangée de thèmes en haut, puis des PAGES de charms (6 × 4 depuis le 17/12 soir) qu'on glisse ;
     les pages se remplissent juste avant d'arriver (des milliers de charms : jamais tous d'un coup) */
  const PAR_PAGE = 18;   /* 17/12 soir (Marie : « encore descendu d'au moins un bon centimètre ») : 6 par ligne, 3 lignes ; avant 24 */   /* 17/12 soir (Marie : « 4 sur 6, sinon ils sont trop petits ») : 6 par ligne, 4 lignes */
  let catCh = "tous";
  /* 17/12 soir (Marie : « tu les tries exactement comme pour ta photo […] un où il y a les par thème et un où c'est trié par couleur ») :
     en haut, « Thèmes | Couleurs » (comme « Forme | Effets ») ; Couleurs = une rangée de ronds de couleur (couleurs calculées sur les images : idees/charms-couleurs.js) */
  let ongletCh = "theme", coulCh = 0;
  /* 18/12 (Marie : « par couleur, tu peux le faire encore mieux ») : couleurs recalculées (outils/couleurs-charms.py : doré, nude, blanc et nacré à part,
     du plus clair au plus foncé) ; [nom, pastille, groupe de CH_COUL] */
  const COULS_CH = [["Rose", "#F29BC0", 0], ["Rouge", "#D3243A", 1], ["Orange", "#F28A3A", 2], ["Jaune", "#F5D33F", 3], ["Vert", "#5DB36A", 4], ["Bleu", "#4A8FE0", 5], ["Violet", "#9B6BD6", 6],
    ["Nude", "#E9CFBA", 13], ["Marron", "#8A5A34", 7], ["Doré", "linear-gradient(135deg,#F7E08A,#C9962E)", 8], ["Argent", "linear-gradient(135deg,#FFFFFF,#AEB4BE)", 10],
    ["Blanc", "radial-gradient(circle at 35% 30%,#FFFFFF,#EEE8F2)", 12], ["Noir", "#1E1C1B", 9], ["Multicolore", "conic-gradient(#F29BC0,#F5D33F,#5DB36A,#4A8FE0,#9B6BD6,#F29BC0)", 11]];
  const coulDe = n => { const c = (window.CH_COUL || {})[n]; return c == null ? 99999 : c; };
  const parCouleur = l => l.slice().sort((a, b) => coulDe(a) - coulDe(b));
  /* 18/12 (Marie : « dans Tous, un drapeau du Brésil à côté d'un poisson, c'est bizarre ; faut que ce soit trié ») : Tous = les thèmes l'un après l'autre
     (dans l'ordre des pastilles), et dans chaque thème du rose au multicolore, du clair au foncé ; avant : les charms des looks d'abord, puis le reste en vrac */
  let rangT = null;
  const tousTries = C => { if (!rangT) { rangT = {}; (C.familles ? C.familles() : []).forEach(([f], i) => { if (!(f in rangT)) rangT[f] = i; }); }
    const CAT = (C.cats && C.cats()) || {}, r = n => { const k = rangT[CAT[n]]; return k == null ? 9999 : k; };
    return C.charmsTout().slice().sort((a, b) => r(a) - r(b) || coulDe(a) - coulDe(b)); };
  /* 18/12 (Marie : « si je reste appuyée sur un charm, faut que ça le mette dans favoris ») : ses favoris, gardés sur ce téléphone (le plus récent d'abord) */
  const CLE_FAV = "loginail-charms-favoris";
  const favoris = () => { try { const l = JSON.parse(localStorage.getItem(CLE_FAV) || "[]"); return Array.isArray(l) ? l.filter(x => typeof x === "string") : []; } catch (e) { return []; } };
  const estFavori = n => favoris().includes(n);
  const basculeFavori = n => { const l = favoris(), i = l.indexOf(n); if (i < 0) l.unshift(n); else l.splice(i, 1); try { localStorage.setItem(CLE_FAV, JSON.stringify(l.slice(0, 300))); } catch (e) {} return i < 0; };
  const COEUR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17.2S2.6 12.6 2.6 7.4A3.9 3.9 0 0 1 10 5.2a3.9 3.9 0 0 1 7.4 2.2c0 5.2-7.4 9.8-7.4 9.8Z" fill="currentColor"/></svg>';
  /* 23/12 (Marie : « rajoute une catégorie où c'est mes charms ») : « Mes charms » (avant : « Sur ton site ») = ceux posés sur son site d'abord (cochés),
     puis ceux qu'elle a déjà mis ou enlevés, le plus récent d'abord : un toucher les remet. Gardés sur ce téléphone, comme les favoris. */
  const CLE_MES = "loginail-mes-charms";
  const lisMes = () => { try { const l = JSON.parse(localStorage.getItem(CLE_MES) || "[]"); return Array.isArray(l) ? l.filter(x => typeof x === "string") : []; } catch (e) { return []; } };
  const noteMes = noms => { try { localStorage.setItem(CLE_MES, JSON.stringify([...new Set([...noms, ...lisMes()])].slice(0, 200))); } catch (e) {} };
  const mesCharms = C => { const t = new Set(C.charmsTout()); return [...new Set([...C.poses().slice().reverse(), ...lisMes()])].filter(n => t.has(n)); };
  function themesCharms(C) { const l = [["tous", "Tous", "etoileopale"], ["poses", "Mes charms", mesCharms(C)[0] || (C.charmsTout().find(n => n !== "etoileopale") || "")], ["fav", "Favoris", "♥"]];
    const pop = C.pop ? C.pop() : []; if (pop.length) l.push(["pop", "Pour toi", pop[0]]);
    (C.familles ? C.familles() : []).forEach(([f, ic]) => { if (!String(ic).startsWith("*")) l.push(["f:" + f, f, ic]); });
    return l; }
  function listeCharms(C) { if (ongletCh === "coul") { const gr = (COULS_CH[coulCh] || [])[2]; return parCouleur(C.charmsTout().filter(n => Math.floor(coulDe(n) / 1000) === gr)); }
    if (catCh === "poses") return mesCharms(C); if (catCh === "pop") return C.pop();
    if (catCh === "fav") { const t = new Set(C.charmsTout()); return favoris().filter(n => t.has(n)); }
    if (catCh.startsWith("f:")) return parCouleur(C.charmsDe(catCh.slice(2))); return tousTries(C); }   /* dans un thème : rangés par couleur (rose, rouge… argent), du clair au foncé */
  /* 17/12 soir (Marie : « fais tout simplement comme tu as fait pour le fond ») : des pastilles, comme « Ton fond » ; les couleurs avec leur petit rond */
  const rangeeCouleurs = () => `<div class="pastilles" id="themes">${COULS_CH.map(([nom, bg], i) => `<button class="pas${i === coulCh ? " on" : ""}" data-c="${i}"><i style="background:${bg}"></i>${nom}</button>`).join("")}</div>`;
  const ongletsCharms = C => `<div class="seg${ongletCh === "coul" ? " droite" : ""}" role="tablist"><button class="${ongletCh === "theme" ? "on" : ""}" data-k="theme">Par thème</button><button class="${ongletCh === "coul" ? "on" : ""}" data-k="coul">Par couleur</button><i></i></div>` + (ongletCh === "coul" ? rangeeCouleurs() : rangeeThemes(C));
  /* 17/12 soir (Marie : « par thème, il faut que ce soit joli, un peu comme par couleur ») : chaque thème avec son petit charm */
  const rangeeThemes = C => `<div class="pastilles" id="themes">${themesCharms(C).map(([k, nom, ic]) => `<button class="pas${k === catCh ? " on" : ""}" data-t="${esc(k)}">${ic === "♥" ? `<span class="ico coeur">${COEUR}</span>` : `<img class="ico" src="${imgCharm(ic || "etoileopale")}" alt="" draggable="false">`}${esc(nom)}</button>`).join("")}</div>`;
  function pagesCharms() { const r = $("rangee"); if (edition !== "charms" || !r.classList.contains("ch7")) return; const C = API(cur); if (!C) return;
    const po = C.poses(), fv = new Set(favoris()), pg = r.querySelectorAll(".page");
    for (let i = Math.max(0, pk - 1); i <= Math.min(pg.length - 1, pk + 1); i++) { const p = pg[i]; if (p.dataset.ok) continue; p.dataset.ok = 1;
      p.innerHTML = charmsListe.slice(i * PAR_PAGE, (i + 1) * PAR_PAGE).map(n => choix(po.includes(n), n, ["v-charm", `<img src="${imgCharm(n)}" alt="" draggable="false" decoding="async" onerror="this.onerror=null;this.src=this.src.replace('/charms-mini/','/charms/')">`]).replace('class="choix', fv.has(n) ? 'class="choix fav' : 'class="choix')).join(""); } }
  function remplirCharms(C) { const r = $("rangee"); charmsListe = listeCharms(C);
    const nb = Math.max(1, Math.ceil(charmsListe.length / PAR_PAGE));
    const vide = ongletCh === "theme" && catCh === "poses" ? "Les charms que tu poses se rangent ici" : ongletCh === "theme" && catCh === "fav" ? "Reste appuyée sur un charm pour le mettre ici" : "Aucun charm ici";
    r.innerHTML = charmsListe.length ? `<div class="pistes">${'<div class="page"></div>'.repeat(nb)}</div>` : `<div class="pistes"><div class="page vide">${vide}</div></div>`;
    pk = 0; px = 0; if (animP) { animP.stop(); animP = null; } poseP(0); points(); pagesCharms(); }
  /* hauteur de la fenêtre des charms : 5 rangées de 7, quelle que soit la largeur du téléphone */
  const hautCharms = () => { const W = feuille.clientWidth || innerWidth, cel = (W - 36 - 5 * 8) / 6; return Math.round(161 + cel * 3 + 2 * 8); };   /* 6 × 4 ; 17/12 soir (Marie : « l'ouverture est trop grande, on voit l'écran trop petit ») : le compte et « Tout effacer » sur la ligne des points */
  function encoreCharms() { const r = $("rangee"); if (!r.classList.contains("grille") || charmsVus >= charmsListe.length) return;
    if (r.scrollTop + r.clientHeight < r.scrollHeight - 260 && charmsVus) return;
    const C = API(cur); const po = C ? C.poses() : [], l = charmsListe.slice(charmsVus, charmsVus + (charmsVus ? 150 : 90)); charmsVus += l.length;
    r.insertAdjacentHTML("beforeend", l.map(n => choix(po.includes(n), n, ["v-charm", `<img src="${imgCharm(n)}" alt="" draggable="false" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=this.src.replace('/charms-mini/','/charms/')">`])).join("")); }
  const aideCharms = C => { const n = C.poses().length, el = $("chCompte"); if (el) el.textContent = n ? `${n} sur ${C.MAX}` : `Jusqu'à ${C.MAX}`;
    const ef = $("toutEffacer"); if (ef) ef.disabled = !n; };
  /* 19/12 soir (Marie : « quand je change ton écriture, ça bug, ça bouge, ça fait grand, petit, ça saute ») : les « Aa » de la fenêtre
     s'affichaient d'abord dans une écriture de secours, puis la vraie arrivait (jusqu'à 1 s plus tard sur l'iPhone) et chaque « Aa » changeait
     de taille. Maintenant un « Aa » ne se montre qu'avec SA vraie écriture (petit fondu), celles de la page vue d'abord, puis les autres. */
  const aaPretes = new Set();
  const chargeAa = fam => aaPretes.has(fam) ? Promise.resolve() : Promise.race([document.fonts.load("31px " + fam, "Aa"), new Promise(ok => setTimeout(ok, 4000))])
    .catch(() => {}).then(() => { aaPretes.add(fam); });
  /* seules les écritures de la page vue (et de ses voisines) se dessinent : les 32 d'un coup accrochaient l'ouverture de la fenêtre */
  let aaApres = 0;
  function montreAa(p) { if (!p) return; p.querySelectorAll(".v-ecr span.att").forEach(s => { const f = s.dataset.f;
    if (aaPretes.has(f)) { s.classList.remove("att"); return; }
    chargeAa(f).then(() => { s.classList.remove("att"); s.classList.add("vient"); }); }); }
  function aaAvance() { if (edition !== "ecriture" || performance.now() < aaApres) return; const pg = $("rangee").querySelectorAll(".page");
    for (let i = Math.max(0, pk - 1); i <= Math.min(pg.length - 1, pk + 1); i++) montreAa(pg[i]); }
  function reveleAa(r) { montreAa(r.querySelectorAll(".page")[pk]); setTimeout(() => { if (r.isConnected) aaAvance(); }, 720); }
  function remplir(part) {
    const C = API(cur), r = $("rangee"); if (!C) return;
    $("fTitre").textContent = TITRES[part]; $("fAide").textContent = AIDES[part];
    feuille.style.height = (part === "real" && ongletReal === "photos") || (part === "presta" && ongletPresta === "photos") ? `calc(${Math.round(Math.min(560, ecran.clientHeight * 0.6))}px + var(--sb))`
      : (part === "visite" && ongletVisite === "etapes") || (part === "acces" && ongletAcces === "infos") ? `calc(${Math.round(Math.min(600, ecran.clientHeight * 0.7))}px + var(--sb))`
      : part === "salon" && ongletSalon === "adresse" ? `calc(420px + var(--sb))`
      : `calc(${(HAUTEURS[part] || 296) + (part === "ecriture" && NOM_COULEUR ? 44 : 0) + (part === "real" ? -12 : part === "presta" || part === "avis" ? 44 : 0)}px + var(--sb))`;
    feuille.dataset.part = part;
    r.className = "rangee";
    $("fSeg").innerHTML = part === "photo" ? `<div class="seg" role="tablist"><button class="${ongletPhoto === "forme" ? "on" : ""}" data-o="forme">Forme</button><button class="${ongletPhoto === "effets" ? "on" : ""}" data-o="effets">Effets</button><i></i></div>` : "";
    if (part === "photo") $("fSeg").firstChild.classList.toggle("droite", ongletPhoto === "effets");
    if (part === "visite") $("fSeg").innerHTML = `<div class="seg${ongletVisite === "etapes" ? " droite" : ""}" role="tablist"><button class="${ongletVisite === "style" ? "on" : ""}" data-vi="style">Le style</button><button class="${ongletVisite === "etapes" ? "on" : ""}" data-vi="etapes">Tes étapes</button><i></i></div>`;
    if (part === "acces") $("fSeg").innerHTML = `<div class="seg${ongletAcces === "infos" ? " droite" : ""}" role="tablist"><button class="${ongletAcces === "style" ? "on" : ""}" data-ac="style">Le style</button><button class="${ongletAcces === "infos" ? "on" : ""}" data-ac="infos">Tes infos</button><i></i></div>`;
    if (part === "salon") $("fSeg").innerHTML = `<div class="seg${ongletSalon === "adresse" ? " droite" : ""}" role="tablist"><button class="${ongletSalon === "photo" ? "on" : ""}" data-sa="photo">Ta photo</button><button class="${ongletSalon === "adresse" ? "on" : ""}" data-sa="adresse">Ton adresse</button><i></i></div>`;
    /* 20/12 (D350, Marie : « pour l'avis Google, c'est bon ») : Avis = « Le style | La couleur », comme « Forme | Effets » */
    if (part === "avis") $("fSeg").innerHTML = `<div class="seg${ongletAvis === "couleur" ? " droite" : ""}" role="tablist"><button class="${ongletAvis === "style" ? "on" : ""}" data-av="style">Le style</button><button class="${ongletAvis === "couleur" ? "on" : ""}" data-av="couleur">La couleur</button><i></i></div>`;
    if (part === "presta") $("fSeg").innerHTML = `<div class="seg${ongletPresta === "photos" ? " droite" : ""}" role="tablist"><button class="${ongletPresta === "style" ? "on" : ""}" data-pr="style">Tes prestations</button><button class="${ongletPresta === "photos" ? "on" : ""}" data-pr="photos">Tes photos</button><i></i></div>`;
    if (part === "real") $("fSeg").innerHTML = `<div class="seg${ongletReal === "photos" ? " droite" : ""}" role="tablist"><button class="${ongletReal === "style" ? "on" : ""}" data-r="style">Tes réalisations</button><button class="${ongletReal === "photos" ? "on" : ""}" data-r="photos">Tes photos</button><i></i></div>`;
    if (part === "ecriture" && NOM_COULEUR) { $("fSeg").innerHTML = `<div class="seg${ongletEcr === "couleur" ? " droite" : ""}" role="tablist"><button class="${ongletEcr === "ecriture" ? "on" : ""}" data-e="ecriture">Écriture</button><button class="${ongletEcr === "couleur" ? "on" : ""}" data-e="couleur">Couleur</button><i></i></div>`;
      if (ongletEcr === "couleur") $("fAide").textContent = "Les premières vont avec ton site"; }
    let h = "", fPlus = "";
    try {
      if (part === "ecriture" && NOM_COULEUR && ongletEcr === "couleur") { r.classList.add("pg"); const h0 = C.nomLibre().toLowerCase(), d0 = C.nomDefaut();
        /* 19/12 nuit (Marie : « exactement comme l'écriture, sauf que les ronds, ça soit des carrés » ; les points des pages à la même hauteur) */
        h = enPages([choix(!h0, "", ["v-ecr v-nomauto", `<span style="color:${esc(d0)}">Aa</span>`], "D'origine")].concat(C.nomCouleurs().map(hx => choix(hx === h0, hx, ["v-ecr v-carre", "", ` style="background:${esc(hx)}"`], "\u00a0"))), 8); }
      else if (part === "ecriture") { r.classList.add("pg"); const cur0 = (C.capture() || {}).p;
        aaApres = performance.now() + 700;
        h = enPages(C.polices().map(([k, nom, fam]) => choix(k === cur0, k, ["v-ecr", `<span class="att" data-f="${esc(fam)}" style="font-family:${esc(fam)}">Aa</span>`], nom)), 8); }
      else if (part === "couleur") { r.classList.add("pg"); const v0 = C.capture().v;
        h = enPages(C.vingt().map(([k, bg]) => choix(k === v0, k, ["v-ecr v-carre", "", ` style="background:${esc(bg)}"`], "\u00a0")), 8); }
      else if (part === "cadeau") { r.classList.add("pg"); let l = C.cadeauCouleurs ? C.cadeauCouleurs() : [];
        if (!l.length) l = C.vingt().map(x => x[2]);   /* site d'avant (sans la palette) : les 20 couleurs d'avant */
        const h0 = String(C.cadeauOn() || l[0] || "").toLowerCase(); if (h0 && !l.includes(h0)) l.unshift(h0);
        /* 20/12 (Marie : « ta carte cadeau, on pourrait y mettre plus de couleur que ça ») : après les couleurs de SON site (8 au plus),
           des couleurs vives de vernis, sur 3 pages de 8 */
        l = l.map(x => String(x).toLowerCase()).filter((x, i, t) => t.indexOf(x) === i).slice(0, 8);
        ["#d6246e", "#f27fb2", "#c8102e", "#ff6f5e", "#f28c28", "#f2c230", "#3fbf9a", "#1f6b4f", "#1fb5c4", "#2f5bd3",
         "#1c2b4b", "#a98bd8", "#6b3fa0", "#7a1f2b", "#c9a24b", "#1e1c1b"].forEach(x => { if (!l.includes(x)) l.push(x); });
        h = enPages(l.slice(0, 24).map(hx => choix(hx.toLowerCase() === h0, hx, ["v-ecr v-carre", "", ` style="background:${esc(hx)}"`], "\u00a0")), 8); }
      else if (part === "photo" && ongletPhoto === "effets") { r.classList.add("pg");
        const on = C.effetsOn(), et = C.etoilesOn();
        /* 20/12 (Marie : « ça fait pas joli quand on passe ») : l'interrupteur va EN BAS, à la place de « Changer de photo » :
           les vignettes restent pile au même endroit entre Forme et Effets (avant : elles descendaient de 52 px) */
        fPlus = `<button class="interr${et ? " on" : ""}" id="etoiles" role="switch" aria-checked="${et}"><span>Étoiles qui brillent</span><i></i></button>`;
        h = enPages(C.EFFETS.map(([k, ic, nom]) => choix(on.includes(k), k, ["v-eff", effetVis(k, ic)], nom)), 8); }
      else if (part === "photo") { r.classList.add("pg"); const f0 = C.formeOn(), PH = C.photoUne(), FP = window.FORMES_PHOTO;
        /* 16/12 soir (Marie : « en grand, ça bug, ça se met sur le côté […] En grand et sans cadre, tu peux les enlever ») : seulement les formes découpées */
        const l = FP ? FP.liste.map(f => [f.k, f.nom.replace(/^\d+ · /, "")]) : [];
        h = enPages(l.map(([k, nom]) => choix(k === f0, k, ["v-forme2", vignetteForme(k, PH)], nom)), 8);
        fPlus = '<button class="btn-plein" id="autrePhoto"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="10.3" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 4.5 8.2 2.8h3.6L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Changer de photo</button>'; }   /* 17/12 (Marie : « le bouton changer de photo, il se voit pas assez ») */
      /* 19/12 nuit (Marie : « tes réalisations et tes photos, comme écriture couleur et forme effet ») : 2 onglets ; Tes photos = en ajouter, en enlever */
      else if (part === "presta" && ongletPresta === "photos") { r.classList.add("texte"); $("fAide").textContent = C.design("presta") === "photos" ? "Touche une photo pour la changer" : "Tes photos se voient avec le style « Avec photos »";
        h = `<div id="rpTab" class="pp">${grillePresta(C)}</div>`; }
      else if (part === "real" && ongletReal === "photos") { r.classList.add("texte"); $("fAide").textContent = "Touche la croix pour enlever une photo";
        h = `<div id="rpTab">${grilleReal(C)}</div>`; }
      /* 19/12 nuit (Marie : « on met le 1, le 2, le 3… des trucs en plus si elle a besoin ») : des étapes toutes prêtes qu'elle allume, et la sienne */
      else if (part === "visite" && ongletVisite === "etapes") { r.classList.add("texte"); $("fAide").textContent = "Les 3 premières restent ; allume celles que tu veux en plus";
        const l = C.visitePlus ? C.visitePlus() : [], tous = ETAPES.concat(l.filter(x => !ETAPES.includes(x)));
        h = `<div id="etTab" class="tab-defile">${tous.map(x => interr(x, l.includes(x), `data-et="${esc(x)}"`)).join("")}
          <div class="et-ajout"><input id="etNouv" type="text" maxlength="110" autocomplete="off" placeholder="Écris ta propre étape" aria-label="Ta propre étape"><button type="button" id="etPlus">Ajouter</button></div></div>`;
        fPlus = '<button class="btn-plein" id="okVisite">Enregistrer</button>'; }
      /* 19/12 nuit (Marie : « on ou off pour chaque truc, genre pour le parking ») : chaque info s'allume, avec un texte proposé qu'elle peut changer */
      else if (part === "acces" && ongletAcces === "infos") { r.classList.add("texte"); $("fAide").textContent = "Allume ce que tes clientes doivent savoir";
        const o = C.acces ? C.acces() : { a: {} }, A = o.a || {};
        h = `<div id="etTab" class="tab-defile">${INFOS_ACCES.map(([k, t, ex]) => `<div class="ac-l${A[k] ? " on" : ""}" data-k="${k}">${interr(t, !!A[k], `data-ack="${k}"`)}<input type="text" maxlength="120" autocomplete="off" data-acv="${k}" value="${esc(A[k] || "")}" placeholder="${esc(typeof ex === "function" ? ex(o.nom) : ex)}" aria-label="${esc(t)}"></div>`).join("")}</div>`;
        fPlus = '<button class="btn-plein" id="okAcces">Enregistrer</button>'; }
      /* La couleur des cartes : le blanc d'origine, les pastels de son site, puis les foncées ; coche + contour sur la sienne */
      else if (part === "avis" && ongletAvis === "couleur") { r.classList.add("pg", "av10"); $("fAide").textContent = "La couleur de tes cartes d'avis";
        const h0 = C.avisCouleur ? C.avisCouleur() : "", l = C.avisCouleurs ? C.avisCouleurs() : [""];
        if (h0 && !l.includes(h0)) l.splice(1, 0, h0);
        h = enPages(l.slice(0, 10).map(hx => choix(hx === h0, hx, ["v-carre v-avc", "", ` style="background:${esc(hx || "#fff")}"`], "")), 10); }
      else if (NOMS_DESIGNS[part]) { r.classList.add("trois"); const d0 = C.design(part, part === "horaires" ? carteQ : "");
        if (part === "horaires") $("fTitre").textContent = TITRES_H[carteQ] || TITRES.horaires;
        /* 20/12 (D355, Marie : « les trois sont trop similaires ») : pour la bulle Horaires, « La liste » et « En grand » (Bon à savoir et Avant le rdv gardent les leurs) */
        const hH = part === "horaires" && carteQ === "h";
        /* 20/12 (Marie) : pour la bulle « Avant votre rendez-vous », le 2e style est « Le petit mot » (feuille écrite à la main) */
        const mot = (k, nom) => part === "horaires" && carteQ === "a" && k === "couleurs" ? ["mot", "Le petit mot"] : [k, nom];
        h = (hH ? NOMS_H : NOMS_DESIGNS[part]).map(([k, nom]) => { const [kd, nm] = hH ? [k, nom] : mot(k, nom);
          return choix(k === d0, k, ["v-design", `<span class="mini">${(hH && DESSINS_H[k]) || DESSINS[TROIS[part] ? part + ":" + kd : kd]}</span>`], nm); }).join("");
        if (part === "real") { $("fAide").textContent = "Comment tes photos s'affichent"; }
        if (part === "real" && false) fPlus = '<button class="btn-clair" id="ajoutReal"><svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Ajouter des photos</button>'; }
      /* 16/12 soir (Marie) : À propos = écrire son texte (+ sa photo) ; Le salon = la photo et « Modifier la photo », rien d'autre */
      else if (part === "moi") { r.classList.add("texte"); const vm = C.vueMoi ? C.vueMoi() : null;
        /* 17/12 (Marie : « il faut que je puisse replacer ma photo ») : « Ton texte » | « Ta photo » ; Ta photo = elle se glisse dans son cadre */
        /* 20/12 (Marie : « pourquoi pas une photo de nous ? ») : les 2 onglets sont toujours là, même sans photo : « Ta photo » sert alors à l'ajouter */
        $("fSeg").innerHTML = `<div class="seg${ongletMoi === "photo" ? " droite" : ""}" role="tablist"><button class="${ongletMoi === "texte" ? "on" : ""}" data-m="texte">Ton texte</button><button class="${ongletMoi === "photo" ? "on" : ""}" data-m="photo">Ta photo</button><i></i></div>`;
        if (!vm && ongletMoi === "photo") { $("fAide").textContent = "Une photo de toi, ou de vous si vous êtes plusieurs";
          h = `<button class="cadreMoi videMoi" id="videMoi" aria-label="Ajouter ta photo"><svg viewBox="0 0 20 20" width="34" height="34" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10.3" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7 4.5 8.2 2.8h3.6L13 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button>`;
          fPlus = `<button class="btn-plein" id="photoMoi"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Ajouter ta photo</button>`; }
        else if (vm && ongletMoi === "photo") { $("fAide").textContent = "Glisse ta photo pour la placer";
          const hh = 176, ww = Math.round(hh * (vm.w / (vm.h || 1) || 1));
          h = `<div class="cadreMoi" id="cadreMoi" style="width:${Math.min(ww, 330)}px;height:${hh}px"><img src="${esc(vm.src)}" alt="" draggable="false" style="object-position:${esc(vm.pos)}"></div>`;
          fPlus = `<button class="btn-plein" id="photoMoi"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="10.3" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 4.5 8.2 2.8h3.6L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Changer ta photo</button>`; }
        else { h = `<textarea id="texteMoi" rows="5" maxlength="900" placeholder="Par exemple : Passionnée par les ongles, je vous accueille dans mon salon…" aria-label="Ton texte À propos">${esc(C.texteMoi ? C.texteMoi() : "")}</textarea>`;
          fPlus = '<button class="btn-plein" id="okMoi">Enregistrer</button>'; } }   /* 19/12 soir (Marie : « un petit bouton en bas, bleu, pour enregistrer À propos ») */
      else if (part === "salon" && ongletSalon === "adresse") { r.classList.add("texte"); const A = C.adresse ? C.adresse() : {}; adrChoix = null;
        $("fAide").textContent = "Tape ta rue, puis choisis-la dans la liste";
        h = `<input id="adrRue" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="N° et rue, ville" aria-label="Ton adresse" value="${esc([A.rue, [A.cp, A.ville].filter(Boolean).join(" ")].filter(Boolean).join(", "))}">
          <div id="adrSug" role="listbox"></div>
          <button class="adr-sw${A.cache ? " on" : ""}" id="adrCache" type="button" aria-pressed="${A.cache ? "true" : "false"}"><span><b>Sur rendez-vous</b>Je reçois chez moi : le site montre seulement la ville et le quartier</span><i></i></button>`;
        fPlus = '<button class="btn-plein" id="okAdr">Enregistrer</button>'; }
      else if (part === "salon") { r.classList.add("texte"); const ph = C.photoSalon ? C.photoSalon() : "";
        h = ph ? `<div class="ph-salon" style="background-image:url('${esc(ph)}')"></div>` : `<div class="ph-salon vide">Pas encore de photo</div>`;
        fPlus = `<button class="btn-plein" id="photoSalon"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="10" cy="10.3" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 4.5 8.2 2.8h3.6L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Modifier la photo</button>`; }
      else if (part === "charms") { r.classList.add("pg", "ch7"); if (catCh === "poses" && !mesCharms(C).length) catCh = "tous";
        $("fSeg").innerHTML = ongletsCharms(C); $("fAide").textContent = "";
        fPlus = `<div class="ch-bas"><span id="chCompte"></span><button class="btn-lien" id="toutEffacer">Tout effacer</button></div>`; }
      else if (part === "fond") { r.classList.add("pg", "f8"); $("fSeg").innerHTML = barreFonds(C); $("fAide").textContent = ""; }   /* D328 : plus de « Ajouter des charms » ici (le rond Charms est toujours là) */
    } catch (e) { console.warn(e); }
    r.innerHTML = h;
    $("fPlus").innerHTML = fPlus;
    { const t = r.querySelector(".tab-defile, #rpTab"); if (t) { const fp = $("fPlus"), bas = feuille.getBoundingClientRect().bottom - (fp.firstElementChild ? fp.offsetHeight + (parseFloat(getComputedStyle(feuille).paddingBottom) || 0) + 6 : 0);
      t.style.maxHeight = Math.max(160, bas - t.getBoundingClientRect().top - 14) + "px"; } }
    /* D328 : Tes réalisations, en grand ou non */
    if (part === "real") { realBase = feuille.offsetHeight; if (realG) { feuille.classList.add("real-flex", "real-grand"); feuille.style.height = realHautG() + "px"; $("fAide").textContent = "Comment tes photos s'affichent"; realPhotos(); } }
    else { realG = false; feuille.classList.remove("real-flex", "real-grand"); }
    if (part === "charms") { feuille.style.height = `calc(${hautCharms()}px + var(--sb))`; aideCharms(C); remplirCharms(C);
      const t = $("themes"), on = t && t.querySelector(".on"); if (on) t.scrollLeft = Math.max(0, on.offsetLeft - 20); return; }
    if (part === "fond") { feuille.style.height = `calc(${hautFond()}px + var(--sb))`; remplirFonds(C, false, true); const pf = $("pastF"), on = pf && pf.querySelector(".on"); if (on) pf.scrollLeft = Math.max(0, on.offsetLeft - 20); return; }
    r.scrollLeft = 0; r.scrollTop = 0;
    /* on arrive sur la page de ce qui est choisi (posée d'un coup, sans glisser) */
    const s = r.querySelector(".sel");
    pk = 0; px = 0; if (animP) { animP.stop(); animP = null; }
    points();
    if (s && r.classList.contains("pg")) allerP([...r.querySelectorAll(".page")].indexOf(s.closest(".page")), null);
    else if (s && part === "fond") montrer(r, s);
    if (part === "ecriture" && !(NOM_COULEUR && ongletEcr === "couleur")) reveleAa(r);   /* 19/12 soir : après allerP, pour connaître la page vue */
  }
  const clicSeg = e => {
    const th = e.target.closest("#themes .pas"); if (th) { if (th.dataset.c != null) { if (+th.dataset.c === coulCh) return; coulCh = +th.dataset.c; }
      else { if (th.dataset.t === catCh) return; catCh = th.dataset.t; }
      $("themes").querySelectorAll(".pas").forEach(b => b.classList.toggle("on", b === th));
      const tp = $("themes"), x = th.offsetLeft - (tp.clientWidth - th.offsetWidth) / 2; tp.scrollTo({ left: Math.max(0, x), behavior: moinsAnim ? "auto" : "smooth" }); const C = API(cur); if (C) remplirCharms(C); return; }
    const sf = e.target.closest(".seg button[data-pf]"); if (sf) { if (sf.dataset.pf === triF.par) return; triF.par = sf.dataset.pf; const C = API(cur); if (!C) return;
      $("fSeg").innerHTML = barreFonds(C); remplirFonds(C, true, false); return; }
    const pf = e.target.closest("#pastF .pas"); if (pf) { const k = pf.dataset.f || null; if (triF.par === "theme") triF.theme = k; else triF.coul = k;
      $("pastF").querySelectorAll(".pas").forEach(x => x.classList.toggle("on", x === pf));
      const p = $("pastF"), x = pf.offsetLeft - (p.clientWidth - pf.offsetWidth) / 2; p.scrollTo({ left: Math.max(0, x), behavior: moinsAnim ? "auto" : "smooth" });
      const C = API(cur); if (C) remplirFonds(C, true, false); return; }
    const ok = e.target.closest(".seg button[data-k]"); if (ok) { if (ok.dataset.k === ongletCh) return; ongletCh = ok.dataset.k; const C = API(cur); if (!C) return;
      if (ongletCh === "theme" && catCh === "poses" && !mesCharms(C).length) catCh = "tous";
      $("fSeg").innerHTML = ongletsCharms(C); remplirCharms(C); const t = $("themes"), on = t && t.querySelector(".on"); if (on) t.scrollLeft = Math.max(0, on.offsetLeft - 20); return; }
    const o = e.target.closest(".seg button"); if (o && o.dataset.o && o.dataset.o !== ongletPhoto) { ongletPhoto = o.dataset.o; remplir("photo"); rendreQ(); return; }
    if (o && o.dataset.e && o.dataset.e !== ongletEcr) { ongletEcr = o.dataset.e; remplir("ecriture"); rendreQ(); return; }
    if (o && o.dataset.m && o.dataset.m !== ongletMoi) { ongletMoi = o.dataset.m; remplir("moi"); rendreQ(); return; }
    if (o && o.dataset.vi && o.dataset.vi !== ongletVisite) { ongletVisite = o.dataset.vi; ouvrir("visite"); return; }
    if (o && o.dataset.ac && o.dataset.ac !== ongletAcces) { ongletAcces = o.dataset.ac; ouvrir("acces"); return; }
    if (o && o.dataset.sa && o.dataset.sa !== ongletSalon) { ongletSalon = o.dataset.sa; ouvrir("salon"); return; }
    if (o && o.dataset.av && o.dataset.av !== ongletAvis) { ongletAvis = o.dataset.av; remplir("avis"); rendreQ(); return; }
    if (o && o.dataset.pr && o.dataset.pr !== ongletPresta) { ongletPresta = o.dataset.pr; ouvrir("presta"); return; }
    if (o && o.dataset.r && o.dataset.r !== ongletReal) { ongletReal = o.dataset.r; ouvrir("real"); return; }   /* la fenêtre prend sa hauteur en glissant */
    const sw = e.target.closest("#etoiles"); if (sw) { const C = API(cur); if (!C) return; const on = !sw.classList.contains("on"); C.etoiles(on); sw.classList.toggle("on", on); sw.setAttribute("aria-checked", on); retouche(); }
  };
  /* 20/12 (Marie : « quand je vais de Forme à Effets (et les autres), faut comme fait Apple, car là ça fait pas joli quand on passe ») :
     pour TOUS les onglets (Forme | Effets, Écriture | Couleur, Par thème | Par couleur, Tes prestations | Tes photos…) :
     le rond blanc GLISSE sous le mot touché (il part d'où il est : on peut retoucher pendant qu'il glisse), les deux mots changent de couleur
     en même temps, et le contenu arrive en fondu, un peu du côté du mot touché. « Réduire les animations » : fondu seulement. */
  const xRond = el => { try { return new DOMMatrixReadOnly(getComputedStyle(el).transform).m41; } catch (e) { return 0; } };
  function avantOnglet(bt) { const sg = bt && bt.closest(".seg"); if (!sg || bt.classList.contains("on")) return null;
    const bs = [...sg.querySelectorAll(":scope > button")], i = bs.indexOf(bt), j = bs.findIndex(b => b.classList.contains("on")); if (i < 0 || j < 0) return null;
    const pi = sg.querySelector(":scope > i");
    return { sens: i > j ? 1 : -1, x: pi ? xRond(pi) : null, cOn: getComputedStyle(bs[j]).color, cOff: getComputedStyle(bt).color, aide: $("fAide").textContent }; }
  function apresOnglet(a) { const sg = [...feuille.querySelectorAll(".seg")].find(x => x.offsetParent);
    if (sg) { const pi = sg.querySelector(":scope > i"), bs = [...sg.querySelectorAll(":scope > button")], on = bs.find(b => b.classList.contains("on"));
      if (pi && a.x != null && !moinsAnim) { const x1 = xRond(pi); if (Math.abs(x1 - a.x) > 1) pi.animate([{ transform: `translateX(${a.x}px)` }, { transform: `translateX(${x1}px)` }], { duration: 360, easing: "cubic-bezier(.25,1,.5,1)" }); }
      bs.forEach(b => b.animate([{ color: b === on ? a.cOff : a.cOn }, { color: getComputedStyle(b).color }], { duration: 240, easing: "ease-out" })); }
    const els = [$("rangee"), $("fPlus"), $("realPhotos"), ...[...$("fSeg").children].filter(c => !c.classList.contains("seg"))];
    if ($("fAide").textContent !== a.aide) els.push($("fAide"));
    els.forEach(el => { if (!el || !el.offsetHeight) return;
      el.animate(moinsAnim ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateX(${a.sens * 16}px)` }, { opacity: 1, transform: "none" }],
        { duration: moinsAnim ? 180 : 260, easing: "cubic-bezier(.2,.8,.2,1)" }); }); }
  /* après segEnHaut (Par thème | Par couleur remonte à côté de la croix) : on mesure le rond à sa vraie place */
  const clicOnglet = e => { const a = avantOnglet(e.target.closest && e.target.closest(".seg button")); clicSeg(e); if (a) Promise.resolve().then(() => apresOnglet(a)); };
  $("fSeg").addEventListener("click", clicOnglet);
  /* 17/12 soir (Marie : « c'est encore trop haut, on voit pas assez ») : pour les charms et le fond, « Par thème | Par couleur »
     prend la place du titre, à côté de la croix (comme Apple dans Photos) : une ligne de moins */
  $("fTete").addEventListener("click", clicOnglet);
  const segEnHaut = () => { const haut = feuille.dataset.part === "charms" || feuille.dataset.part === "fond", sg = $("fSeg").querySelector(":scope > .seg"), t = $("fSegTete");
    if (haut && sg) t.replaceChildren(sg); else if (!haut && t.firstChild) t.replaceChildren(); };
  new MutationObserver(segEnHaut).observe($("fSeg"), { childList: true });
  /* 20/12 (Marie : « Ton salon, faut aussi qu'elle puisse glisser son pouce et que ça fasse ta photo et ton adresse ») :
     dans toute fenêtre à DEUX onglets (Ta photo | Ton adresse, Le style | Tes infos…), le pouce qui glisse de côté change d'onglet,
     comme si on touchait l'autre (même mouvement). Vers la gauche = l'onglet de droite. Pas sur les fenêtres à pages (elles glissent déjà),
     ni sur une case à remplir ou une rangée qui défile de côté. */
  (() => { let g = null, sansClic = 0;
    feuille.addEventListener("click", e => { if (performance.now() < sansClic) { e.stopPropagation(); e.preventDefault(); } }, true);
    const deuxOnglets = () => { const s = $("fSeg").querySelector(":scope > .seg") || $("fSegTete").querySelector(".seg");
      const b = s ? [...s.querySelectorAll(":scope > button")] : []; return b.length === 2 ? b : null; };
    const defileCote = el => { for (let n = el; n && n !== feuille; n = n.parentElement) {
      if (n.scrollWidth > n.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return true; } return false; };
    feuille.addEventListener("pointerdown", e => { g = null; if (e.button) return;
      if ($("rangee").classList.contains("pg") || e.target.closest("input, textarea, select, [contenteditable], #adrSug, #fTete")) return;
      if (defileCote(e.target) || !deuxOnglets()) return;
      g = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
    feuille.addEventListener("pointercancel", () => { g = null; });
    feuille.addEventListener("pointerup", e => { if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y, dt = performance.now() - g.t; g = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5 || dt > 900) return;
      const b = deuxOnglets(); if (!b) return; const vise = dx < 0 ? b[1] : b[0]; if (vise.classList.contains("on")) return;
      vise.click(); sansClic = performance.now() + 400;   /* le doigt levé sur un bouton (« Sur rendez-vous ») ne doit pas aussi le toucher */
      /* le contenu arrive déjà de côté (changement d'onglet « comme Apple », 20/12) : pas de 2e mouvement ici */
    });
  })();
  new MutationObserver(segEnHaut).observe(feuille, { attributes: true, attributeFilter: ["data-part"] });
  function montrer(r, el) { const x = el.getBoundingClientRect().left - r.getBoundingClientRect().left + r.scrollLeft, w = el.offsetWidth; if (x + w > r.clientWidth - 20) r.scrollLeft = x - 20; }
  function marquer(v) { $("rangee").querySelectorAll(".choix").forEach(b => b.classList.toggle("sel", Array.isArray(v) ? v.includes(b.dataset.v) : b.dataset.v === String(v))); }
  function viser(on) { cal.forEach(c => { const C = API(c); if (C) try { C.vise(on && c === cur ? edition : null); } catch (e) {} }); }
  /* 16/12 soir : la place se mesure UNE fois au départ de l'animation (avant : à chaque image = le téléphone recalculait toute la page) */
  let geoQ = null;
  function geoEdition() {
    if (geoQ) return geoQ;
    const H = ecran.clientHeight, fh = edition === "real" && realBase && feuille.offsetHeight > realBase ? realBase : feuille.offsetHeight;
    const haut = (parseFloat(getComputedStyle($("haut")).top) || 8) + 2;
    const s = Math.min(0.8, (H - fh - haut - 12) / H);
    return { s, ty: haut, fh };
  }
  const ombre = $("ombre");
  function rendreQ() {
    const geo = geoEdition(), s = 1 - (1 - geo.s) * q, tr = q ? "translate3d(0," + (geo.ty * q) + "px,0) scale(" + s + ")" : "";
    /* 16/12 soir : seuls transform et opacité changent à chaque image (le téléphone les fait sans rien redessiner) */
    ecran.classList.toggle("edite", q > 0.001);
    cal.forEach(c => c.classList.toggle("vu", c === cur));
    scene.style.transform = tr; ombre.style.transform = tr; ombre.style.opacity = Math.min(1, q);
    feuille.style.transform = "translate3d(0," + ((1 - Math.min(1, q)) * (geo.fh + 30) - Math.max(0, q - 1) * 30 + (geo.dec || 0)) + "px,0)";
    $("haut").style.opacity = Math.max(0, 1 - q * 1.6);
    $("haut").style.pointerEvents = q > 0.5 ? "none" : "";
  }
  let qVers = 0;
  function allerQ(vers, v) {
    if (animQ) animQ.stop(); if (animH) { animH.stop(); animH = null; } qVers = vers; geoQ = null; geoQ = geoEdition();
    const pause = on => { const C = API(cur); if (C && C.pause) C.pause(on); };
    const fini = () => { geoQ = null; pause(false); if (!vers) { edition = null; realG = false; viser(false); } else viser(true); };
    pause(true);
    if (moinsAnim) { q = vers; rendreQ(); fini(); return; }
    /* 16/12 soir : la partie touchée s'entoure quand la fenêtre est arrivée (avant : pendant, ça redessinait son site à chaque image) */
    animQ = Ressort({ de: q, vers, v: v || 0, reponse: 0.36, amort: 1, prec: 0.002,
      maj: x => { q = x; rendreQ(); }, fin: () => { animQ = null; fini(); } });
  }
  let quoiPhoto = "";
  function ouvrir(part) {
    /* 16/12 soir (Marie : « ça me met une bulle bizarre, Photothèque, Prendre une photo ») : À propos et Le salon ouvrent leur fenêtre en bas,
       comme les autres parties ; les photos de l'iPhone seulement quand elle touche « Changer ta photo » / « Modifier la photo » */
    sortirCh();   /* 19/12 : une fenêtre s'ouvre (ex. le rond Charms) : « Tes charms bougent » se range */
    const deja = !!edition && qVers === 1 && !animQ;
    if (!deja) { edition = part; remplir(part); viser(false); allerQ(1); return; }
    /* 16/12 soir : d'une partie à l'autre, la fenêtre prend sa nouvelle hauteur en glissant (avant : elle sautait d'un coup, le site aussi) */
    if (animH) { animH.stop(); animH = null; }
    geoQ = null; const g0 = geoEdition(), h0 = feuille.style.height; edition = part; remplir(part); viser(false); geoQ = null; const g1 = geoEdition(), h1 = feuille.style.height;
    if (moinsAnim || Math.abs(g1.fh - g0.fh) < 2) { geoQ = null; rendreQ(); viser(true); return; }
    /* plus petite : elle garde sa hauteur le temps de descendre (jamais de trou en bas) ; plus grande : elle monte */
    const baisse = g1.fh < g0.fh; if (baisse) feuille.style.height = h0;
    animH = Ressort({ de: 0, vers: 1, reponse: 0.34, amort: 1, prec: 0.002,
      maj: t => { geoQ = { s: g0.s + (g1.s - g0.s) * t, ty: g1.ty, fh: g1.fh, dec: baisse ? (g0.fh - g1.fh) * t : (g1.fh - g0.fh) * (1 - t) }; rendreQ(); },
      fin: () => { animH = null; if (baisse) feuille.style.height = h1; geoQ = null; rendreQ(); viser(true); } }); }
  let animH = null;
  /* ---------- 17/12 (D328) : Tes réalisations en grand ----------
     Marie : tirer la fenêtre vers le haut avec le pouce = elle s'ouvre en grand ; en bas « Tes photos » (une croix pour enlever, un carré « + Ajouter ») ;
     enlever = bulle « Photo enlevée » avec « Annuler » 4 s (ne jamais faire perdre une photo par erreur) */
  let realG = false, realBase = 0, animRe = null;
  const realHautG = () => Math.round(ecran.clientHeight * 0.86);
  function realHauteur(h) { feuille.style.height = Math.round(h) + "px"; const grand = h > realBase + 4;
    if (grand && !feuille.classList.contains("real-flex")) { feuille.classList.add("real-flex", "real-grand"); realPhotos(); }
    else if (!grand && feuille.classList.contains("real-flex")) feuille.classList.remove("real-flex", "real-grand"); }
  function realVers(h, v) { if (animRe) { animRe.stop(); animRe = null; }
    const fini = () => { animRe = null; realG = h > realBase + 4; if (!realG) feuille.style.height = `calc(${HAUTEURS.real}px + var(--sb))`; else realHauteur(h);
      $("fAide").textContent = realG ? "Comment tes photos s'affichent" : "Monte la fenêtre pour voir tes photos"; };
    if (moinsAnim) { realHauteur(h); return fini(); }
    animRe = Ressort({ de: feuille.offsetHeight, vers: h, v: v || 0, reponse: 0.36, amort: 1, prec: 0.5, maj: realHauteur, fin: fini }); }
  const ICX = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
  const grilleReal = C => { const l = C && C.photosReal ? C.photosReal() : [];
    return `<div class="rp-grille"><button class="rp plus" id="rpPlus"><svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Ajouter</button>`
      + l.map(x => `<div class="rp" data-i="${x.i}"><img src="${esc(x.url)}" alt="" draggable="false" decoding="async"><button class="x" aria-label="Enlever cette photo">${ICX}</button></div>`).join("") + `</div>`; };
  const ICPH = '<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const grillePresta = C => { const l = C && C.famillesPhotos ? C.famillesPhotos() : [];
    return `<div class="rp-grille">` + l.map(x => `<div class="ppc"><div class="rp${x.ph ? "" : " plus"}" data-f="${esc(x.nom)}">${x.ph ? `<img src="${esc(x.ph)}" alt="" draggable="false" decoding="async"><button class="x" aria-label="Enlever cette photo">${ICX}</button>` : ICPH + "Photo"}</div><span class="lib">${esc(x.nom)}</span></div>`).join("") + `</div>`; };
  const majPhotosReal = () => { const t = $("rpTab"); if (t && edition === "real") { const C = API(cur); t.innerHTML = grilleReal(C); } else realPhotos(); };
  function realPhotos() { let b = $("realPhotos"); if (!b) { b = document.createElement("div"); b.id = "realPhotos"; $("fPlus").insertAdjacentElement("beforebegin", b); }
    const C = API(cur), l = C && C.photosReal ? C.photosReal() : [];
    b.innerHTML = `<h5>Tes photos<span>${l.length}</span></h5><div class="rp-grille"><button class="rp plus" id="rpPlus"><svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Ajouter</button>`
      + l.map(x => `<div class="rp" data-i="${x.i}"><img src="${esc(x.url)}" alt="" draggable="false" decoding="async"><button class="x" aria-label="Enlever cette photo">${ICX}</button></div>`).join("") + `</div>`; }
  let annuleT = 0;
  function annulable(txt, fn) { let a = $("annule"); if (!a) { a = document.createElement("div"); a.id = "annule"; a.className = "annule verre"; a.innerHTML = '<span id="annuleTxt"></span><button id="annuleBtn">Annuler</button>'; ecran.appendChild(a); }
    $("annuleTxt").textContent = txt; a._fn = fn; a.classList.add("on"); clearTimeout(annuleT); annuleT = setTimeout(() => { a.classList.remove("on"); a._fn = null; }, 4000); }
  ecran.addEventListener("click", async e => {
    if (e.target.closest("#annuleBtn")) { const a = $("annule"), fn = a._fn; a._fn = null; a.classList.remove("on"); clearTimeout(annuleT); if (fn) await fn(); return; }
    const pp = e.target.closest("#rpTab.pp .rp"); if (pp) { const nom = pp.dataset.f, C = API(cur); if (!C || pp._part) return;
      if (e.target.closest(".x")) { pp._part = 1; const avant = C.photoFamilleBrute(nom); await C.photoFamille(nom, ""); change = true; if (edition === "presta") remplir("presta"); retouche(); ailleurs(X => X.photoFamille && X.photoFamille(nom, ""), 600);
        annulable("Photo enlevée", async () => { const C2 = API(cur); if (!C2) return; await C2.photoFamille(nom, avant); change = true; if (edition === "presta") remplir("presta"); retouche(); ailleurs(X => X.photoFamille && X.photoFamille(nom, avant), 600); });
        return; }
      quoiPhoto = "fam:" + nom; $("fichier").multiple = false; $("fichier").click(); return; }
    const x = e.target.closest("#realPhotos .x, #rpTab .x"); if (x) { const c = x.closest(".rp"), i = +c.dataset.i, C = API(cur); if (!C || c._part) return; c._part = 1;
      const part = () => new Promise(ok => { if (moinsAnim) return ok(); c.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.6)" }], { duration: 200, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }).onfinish = ok; });
      await part(); const ok = await C.enlevePhoto(i); if (!ok) { c._part = 0; majPhotosReal(); return; }
      change = true; majPhotosReal(); retouche(); ailleurs(X => X.enlevePhoto && X.enlevePhoto(i), 600);
      annulable("Photo enlevée", async () => { const C2 = API(cur); if (!C2) return; await C2.remetPhoto(); change = true; if (edition === "real") majPhotosReal(); retouche(); ailleurs(X => X.remetPhoto && X.remetPhoto(), 600); });
      return; }
    if (e.target.closest("#rpPlus")) { quoiPhoto = "real"; $("fichier").multiple = true; $("fichier").click(); } });
  function fermer(v) { allerQ(0, v); }
  /* 19/12 nuit : Première visite et Comment venir */
  const ETAPES = ["J’arrive 5 minutes en avance.", "Je viens les ongles propres, sans vernis.", "J’apporte une photo des ongles que je veux.", "Je préviens au moins 48 h avant si je ne peux pas venir.", "Je règle sur place, en carte ou en espèces."];
  const INFOS_ACCES = [["garer", "Se garer", "Parking gratuit devant le salon."], ["etage", "Étage", "Rez-de-chaussée, porte de droite."], ["sonner", "Sonner", n => `Sonnez à « ${n || "mon nom"} ».`], ["repere", "Repère", "En face de la pharmacie."]];
  const interr = (txt, on, att) => `<button type="button" class="adr-sw it-sw${on ? " on" : ""}" ${att} aria-pressed="${on ? "true" : "false"}"><span><b>${esc(txt)}</b></span><i></i></button>`;
  function ajouteEtape() { const i = $("etNouv"), v = i && i.value.trim().replace(/\s+/g, " "); if (!v) return; const t = $("etTab");
    const deja = [...t.querySelectorAll("[data-et]")].find(b => b.dataset.et === v);
    if (deja) { deja.classList.add("on"); deja.setAttribute("aria-pressed", "true"); }
    else t.querySelector(".et-ajout").insertAdjacentHTML("beforebegin", interr(v, true, `data-et="${esc(v)}"`));
    i.value = ""; }
  /* 19/12 nuit : son adresse (la même recherche gratuite de l'État que la création du site) */
  const GEO = "https://data.geopf.fr/geocodage/search?index=address&autocomplete=1&limit=5&q=";
  const enAdr = f => { const p = f.properties || {}, c = (f.geometry || {}).coordinates || []; return { rue: p.name || "", cp: p.postcode || "", ville: p.city || "", pos: c.length > 1 ? { latitude: +c[1], longitude: +c[0] } : null }; };
  const chercheAdr = async (q, n) => { if (q.trim().length < 4) return []; try { const r = await fetch(GEO.replace("limit=5", "limit=" + (n || 5)) + encodeURIComponent(q.trim())); const j = await r.json(); return (j.features || []).map(enAdr).filter(a => a.rue && a.ville); } catch (e) { return []; } };
  $("rangee").addEventListener("click", e => {   /* dans la fenêtre (pas dans le bas) : l'interrupteur et la liste des adresses */
    if (e.target.closest("#adrCache")) { e.stopPropagation(); const b = $("adrCache"), on = !b.classList.contains("on"); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); return; }
    const it = e.target.closest(".it-sw"); if (it) { e.stopPropagation(); const on = !it.classList.contains("on"); it.classList.toggle("on", on); it.setAttribute("aria-pressed", on);
      const l = it.closest(".ac-l"); if (l) { l.classList.toggle("on", on); const i = l.querySelector("input"); if (on && i) { if (!i.value.trim()) i.value = i.placeholder; } } return; }
    if (e.target.closest("#etPlus")) { e.stopPropagation(); ajouteEtape(); return; }
    const sg = e.target.closest("#adrSug button"); if (sg) { e.stopPropagation(); adrChoix = JSON.parse(sg.dataset.o); $("adrRue").value = sg.textContent; $("adrSug").innerHTML = ""; } }, true);
  feuille.addEventListener("input", e => { if (e.target.id !== "adrRue") return; adrChoix = null; clearTimeout(tAdr); const q = e.target.value;
    tAdr = setTimeout(async () => { const l = await chercheAdr(q), s = $("adrSug"); if (!s || $("adrRue").value !== q) return;
      s.innerHTML = l.slice(0, 4).map(a => `<button type="button" role="option" data-o="${esc(JSON.stringify(a))}">${esc(a.rue + ", " + a.cp + " " + a.ville)}</button>`).join(""); }, 260); });
  async function okAdresse() { const C = API(cur), i = $("adrRue"); if (!C || !i) return; const A = C.adresse(), cache = $("adrCache").classList.contains("on");
    const avant = [A.rue, [A.cp, A.ville].filter(Boolean).join(" ")].filter(Boolean).join(", "); let o = adrChoix;
    if (!o && i.value.trim() === avant) o = { rue: A.rue, cp: A.cp, ville: A.ville, pos: null };   /* seulement « Sur rendez-vous » qui change */
    if (!o) { const l = await chercheAdr(i.value, 1); o = l[0]; }
    if (!o) { bulle("Je ne trouve pas cette adresse : choisis-la dans la liste"); return; }
    o = Object.assign({}, o, { cache }); i.blur(); await C.metAdresse(o); ailleurs(X => X.metAdresse && X.metAdresse(o), 400);
    change = true; retouche(); bulle("C'est enregistré"); setTimeout(() => fermer(0), 250); }
  /* 17/12 (Marie : « quand on enlève tous les charms, comment je fais si je veux en rajouter ? ») : son site sans aucun charm = un bouton en bas */
  /* 17/12 (D328, Marie : « un rond qui peut se déplacer […] comme le panier que tu peux déplacer sur les menus ») : le rond Charms.
     Touché = « Tes charms » ; tenu et glissé = il suit le doigt (là où on l'a attrapé) ; lâché = il file vers le bord le plus proche avec l'élan, et y reste (même la fois d'après).
     Toujours là, même sans aucun charm ; caché quand une fenêtre du bas est ouverte (#ecran.edite). Remplace « + Charms ». */
  const rond = $("rondCh"), RT = 56, RM = 12, CLE_ROND = "loginail-rond-charms";
  let rx = 0, ry = 0, rondPos = null, rondAnim = null, gr0 = null;
  try { rondPos = JSON.parse(localStorage.getItem(CLE_ROND)); } catch (e) {}
  if (!rondPos || typeof rondPos.y !== "number") rondPos = { cote: 1, y: 0.62 };
  const rondHaut = () => { const h = $("haut"); return Math.round((h ? h.getBoundingClientRect().bottom : 60) + 10); };
  const rondBas = () => { const p = document.createElement("div"); p.style.cssText = "position:absolute;height:var(--sb);width:1px;visibility:hidden"; ecran.appendChild(p); const sb = p.offsetHeight; p.remove();
    return ecran.clientHeight - RT - 24 - sb; };
  const rondPose = () => { rond.style.transform = `translate3d(${rx}px,${ry}px,0)`; };
  function rondPlace() { const H = rondHaut(), B = Math.max(H, rondBas()); rx = rondPos.cote ? ecran.clientWidth - RT - RM : RM; ry = H + rondPos.y * (B - H); rondPose(); }
  function majPlus() { const on = !!prete; if (on && !rond.classList.contains("on")) { rondPlace(); rond.classList.add("on");
      if (!moinsAnim) rond.animate([{ opacity: 0, scale: ".5" }, { opacity: 1, scale: "1" }], { duration: 420, easing: "cubic-bezier(.3,1.4,.5,1)" }); } }
  addEventListener("resize", () => { if (rond.classList.contains("on") && !gr0) rondPlace(); });
  function rondVers(tx, ty, vx, vy) { if (rondAnim) { rondAnim.forEach(a => a.stop()); rondAnim = null; }
    if (moinsAnim) { rx = tx; ry = ty; rondPose(); return; }
    rondAnim = [Ressort({ de: rx, vers: tx, v: vx, reponse: 0.35, amort: 0.8, prec: 0.4, maj: v => { rx = v; rondPose(); } }),
      Ressort({ de: ry, vers: ty, v: vy, reponse: 0.35, amort: 0.8, prec: 0.4, maj: v => { ry = v; rondPose(); } })]; }
  rond.addEventListener("pointerdown", e => { e.stopPropagation(); if (!prete || edition) return;
    if (rondAnim) { rondAnim.forEach(a => a.stop()); rondAnim = null; }
    gr0 = { id: e.pointerId, dx: e.clientX - rx, dy: e.clientY - ry, x0: e.clientX, y0: e.clientY, bouge: false, suivi: Suivi() }; gr0.suivi.ajoute(e.clientX, e.clientY);
    rond.classList.add("appui"); try { rond.setPointerCapture(e.pointerId); } catch (_) {} });
  rond.addEventListener("pointermove", e => { if (!gr0 || e.pointerId !== gr0.id) return; gr0.suivi.ajoute(e.clientX, e.clientY);
    if (!gr0.bouge && Math.hypot(e.clientX - gr0.x0, e.clientY - gr0.y0) < 8) return; gr0.bouge = true;
    rx = e.clientX - gr0.dx; ry = e.clientY - gr0.dy; rondPose(); });
  const rondFin = (e, annule) => { if (!gr0 || e.pointerId !== gr0.id) return; rond.classList.remove("appui"); const g = gr0; gr0 = null;
    if (!g.bouge) { if (!annule && prete && !edition) ouvrir("charms"); return; }
    const [vx, vy] = g.suivi.vitesse(), fx = rx + projeter(vx), fy = ry + projeter(vy), cote = fx + RT / 2 > ecran.clientWidth / 2 ? 1 : 0;
    const H = rondHaut(), B = Math.max(H, rondBas()), tx = cote ? ecran.clientWidth - RT - RM : RM, ty = Math.max(H, Math.min(B, fy));
    rondPos = { cote, y: B > H ? (ty - H) / (B - H) : 0 }; try { localStorage.setItem(CLE_ROND, JSON.stringify(rondPos)); } catch (_) {}
    rondVers(tx, ty, vx, vy); };
  rond.addEventListener("pointerup", e => rondFin(e, false)); rond.addEventListener("pointercancel", e => rondFin(e, true));
  rond.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && prete && !edition) { e.preventDefault(); ouvrir("charms"); } });
  $("fFerme").addEventListener("click", () => fermer(0));
  ecran.addEventListener("pointerdown", e => { if (edition && e.target === ecran) fermer(0); });

  /* tirer la fenêtre vers le bas pour la fermer */
  let gf = null;
  $("fTete").addEventListener("pointerdown", function (e) {
    if (e.target.closest(".ferme, .seg")) return;
    gf = { id: e.pointerId, y0: e.clientY, q0: q, suivi: Suivi(), h0: feuille.offsetHeight, real: false }; if (animQ) { animQ.stop(); animQ = null; } geoQ = null; geoQ = geoEdition();
    if (animRe) { animRe.stop(); animRe = null; gf.h0 = feuille.offsetHeight; }
    try { this.setPointerCapture(e.pointerId); } catch (_) {}
  });
  $("fTete").addEventListener("pointermove", e => {
    if (!gf || e.pointerId !== gf.id) return; gf.suivi.ajoute(e.clientX, e.clientY);
    /* D328 (Marie) : « Tes réalisations » se tire vers le haut avec le pouce, elle suit le doigt 1 pour 1 */
    if (gf.real) { let h = gf.h0 - (e.clientY - gf.y0); const max = realHautG();
      if (h >= realBase) { if (h > max) h = max + elastique(h - max, max) * 0.5; realHauteur(h); if (q !== 1) { q = 1; rendreQ(); } return; }
      if (feuille.offsetHeight !== realBase) realHauteur(realBase); gf.y0 -= gf.h0 - realBase; gf.h0 = realBase; gf.real = "bas"; }
    const fh = feuille.offsetHeight, dy = e.clientY - gf.y0; let nq = gf.q0 - dy / fh;
    if (nq > 1) nq = 1 + elastique(nq - 1, 1) * 0.6;
    q = Math.max(0, nq); rendreQ();
  });
  const finF = e => {
    if (!gf || e.pointerId !== gf.id) return;
    if (gf.real === true) { const vy = gf.suivi.vitesse()[1], h = feuille.offsetHeight, proj = h - projeter(vy); gf = null;
      realVers(Math.abs(proj - realHautG()) < Math.abs(proj - realBase) ? realHautG() : realBase, -vy); return; }
    const fh = feuille.offsetHeight, vy = gf.suivi.vitesse()[1], proj = q - projeter(vy) / fh; gf = null;
    if (proj < 0.5) fermer(-vy / fh); else allerQ(1, -vy / fh);
  };
  $("fTete").addEventListener("pointerup", finF);
  $("fTete").addEventListener("pointercancel", finF);

  /* les deux autres calques reçoivent le même changement plus tard, un par un, quand son doigt ne bouge pas */
  function ailleurs(fn, delai = 900) {
    cal.filter(c => c !== cur && c._charge).forEach((c, i) => setTimeout(() => auCalme(() => { const X = API(c); if (X) try { fn(X); } catch (e) {} }), delai + i * 700));
  }
  /* un choix = le site change tout de suite ; ce style garde ses retouches */
  let tCapture = 0;
  function retouche() {
    if (!styles[idx].perso) { styles[idx].perso = true; majNom(idx, true); }
    clearTimeout(tCapture); const c = cur, i = idx;
    tCapture = setTimeout(() => { const C = API(c); if (C && c === cur && i === idx) try { styles[i] = Object.assign(C.capture(), { perso: true, n: styles[i].n }); c._pour = i; } catch (e) {} }, 700);
  }
  $("rangee").addEventListener("click", e => {
    const b = e.target.closest(".choix"); if (!b) return;
    const v = b.dataset.v, C = API(cur); if (!C) return; change = true;
    if (edition === "ecriture" && NOM_COULEUR && ongletEcr === "couleur") { C.nomCouleur(v); marquer(v); retouche(); }
    else if (edition === "ecriture") { C.police(v); marquer(v); retouche(); }
    else if (edition === "fond") { C.fond(v); marquer(v); retouche(); }
    else if (edition === "couleur") { C.couleur(v); marquer(v); retouche(); }
    /* 15/12 nuit (Marie : « quand on clique sur arche, en grand, carré… ça met grave du temps ») : le choix se pose d'abord sur SON site,
       tout seul ; les deux styles d'à côté le reçoivent après, quand plus rien ne bouge (avant : les trois en même temps = trois fois plus long) */
    else if (edition === "cadeau") { marquer(v); C.cadeau(v); ailleurs(X => X.cadeau(v)); }
    else if (edition === "photo" && ongletPhoto === "effets") { const on = !b.classList.contains("sel"); b.classList.toggle("sel", on);
      C.effet(v, on); ailleurs(X => X.effet(v, on)); }
    else if (edition === "photo") { if (b.classList.contains("sel")) return; marquer(v); const FP = window.FORMES_PHOTO, d = /^c\d+$/.test(v) && FP ? FP.clip(v) : "";
      C.formePhoto(v, d, true); ailleurs(X => X.formePhoto(v, d)); }
    else if (edition === "avis" && ongletAvis === "couleur") { if (b.classList.contains("sel")) return; marquer(v); C.metAvisCouleur(v); ailleurs(X => X.metAvisCouleur && X.metAvisCouleur(v)); }
    else if (NOMS_DESIGNS[edition]) { if (b.classList.contains("sel")) return; marquer(v); const part = edition;
      const q = part === "horaires" ? carteQ : ""; C.metDesign(part, v, q).then(() => { viser(true); ailleurs(X => X.metDesign(part, v, q).catch(() => {})); }); }   /* 17/12 (Marie) : plus de bulle « C'est changé sur ton site » : « C'est enregistré » en sortant suffit */
    else if (edition === "charms") {
      const avant = C.poses().length; C.charm(v); const po = C.poses(); if (po.length !== avant) noteMes([v]);
      if (po.length === avant && !po.includes(v) && avant >= C.MAX) bulle("Tu as déjà " + C.MAX + " charms");
      marquer(po); aideCharms(C); retouche();
    }
    setTimeout(() => viser(true), 60); setTimeout(() => viser(true), 700);
  });
  /* 18/12 (Marie : « si je reste appuyée sur un charm, faut que ça le mette dans favoris ») : appui long (0,45 s sans bouger) sur un charm de la fenêtre
     = favori (petit cœur en bas à gauche, et dans la pastille « Favoris ») ; encore un appui long = plus favori. Le toucher court pose ou enlève, comme avant. */
  let favL = null, favMange = 0;
  function metFavori(b) { const n = b.dataset.v, on = basculeFavori(n); b.classList.toggle("fav", on);
    if (!moinsAnim) b.animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], { duration: 340, easing: "cubic-bezier(.3,1.4,.5,1)" });
    bulle(on ? "Ajouté à tes favoris" : "Enlevé de tes favoris"); }
  $("rangee").addEventListener("pointerdown", e => { favMange = 0; if (edition !== "charms") return; const b = e.target.closest(".choix"); if (!b || !b.dataset.v) return;
    if (favL) clearTimeout(favL.t);
    favL = { id: e.pointerId, x: e.clientX, y: e.clientY, b, t: setTimeout(() => { const f = favL; favL = null; if (!f || !f.b.isConnected) return; favMange = performance.now(); metFavori(f.b); }, 450) }; });
  $("rangee").addEventListener("pointermove", e => { if (favL && e.pointerId === favL.id && Math.hypot(e.clientX - favL.x, e.clientY - favL.y) > 8) { clearTimeout(favL.t); favL = null; } });
  const finFav = e => { if (favL && e.pointerId === favL.id) { clearTimeout(favL.t); favL = null; } };
  $("rangee").addEventListener("pointerup", finFav); $("rangee").addEventListener("pointercancel", finFav);
  $("rangee").addEventListener("click", e => { if (favMange && performance.now() - favMange < 5000) { favMange = 0; e.stopImmediatePropagation(); e.preventDefault(); } }, true);   /* le doigt qui se lève après l'appui long ne pose pas le charm */
  $("rangee").addEventListener("contextmenu", e => { if (edition === "charms") e.preventDefault(); });
  /* 17/12 : replacer sa photo d'À propos : elle suit le doigt 1 pour 1 dans le cadre (la partie qui dépasse), son site suit en direct */
  let gm = null;
  $("rangee").addEventListener("pointerdown", e => { const cad = e.target.closest("#cadreMoi"); if (!cad) return; const im = cad.querySelector("img"); if (!im || !im.naturalWidth) return;
    const k = Math.max(cad.clientWidth / im.naturalWidth, cad.clientHeight / im.naturalHeight), ox = im.naturalWidth * k - cad.clientWidth, oy = im.naturalHeight * k - cad.clientHeight;
    const p = (im.style.objectPosition || "50% 50%").split(" ").map(parseFloat);
    gm = { id: e.pointerId, x0: e.clientX, y0: e.clientY, px: isNaN(p[0]) ? 50 : p[0], py: isNaN(p[1]) ? 50 : p[1], ox, oy, im, raf: 0 }; try { cad.setPointerCapture(e.pointerId); } catch (_) {} });
  $("rangee").addEventListener("pointermove", e => { if (!gm || e.pointerId !== gm.id) return;
    const x = gm.ox > 1 ? Math.max(0, Math.min(100, gm.px - (e.clientX - gm.x0) / gm.ox * 100)) : 50, y = gm.oy > 1 ? Math.max(0, Math.min(100, gm.py - (e.clientY - gm.y0) / gm.oy * 100)) : 50;
    gm.v = x.toFixed(1) + "% " + y.toFixed(1) + "%"; gm.im.style.objectPosition = gm.v;
    if (!gm.raf) gm.raf = requestAnimationFrame(() => { if (!gm) return; gm.raf = 0; const C = API(cur); if (C && C.posMoi) C.posMoi(gm.v); }); });
  const finM = e => { if (!gm || e.pointerId !== gm.id) return; const v = gm.v; gm = null; if (!v) return; change = true;
    const C = API(cur); if (C && C.posMoi) C.posMoi(v); ailleurs(X => X.posMoi && X.posMoi(v), 400); };
  $("rangee").addEventListener("pointerup", finM); $("rangee").addEventListener("pointercancel", finM);
  /* son texte change sur son site pendant qu'elle écrit */
  let tTexte = 0;
  $("rangee").addEventListener("input", e => { if (e.target.id !== "texteMoi") return; change = true; const v = e.target.value;
    clearTimeout(tTexte); tTexte = setTimeout(() => { const C = API(cur); if (C && C.metTexte) C.metTexte(v); ailleurs(X => X.metTexte && X.metTexte(v), 400); }, 180); });
  /* 20/12 : toucher le cadre vide de « Ta photo » (À propos) = ajouter sa photo, comme le bouton */
  $("rangee").addEventListener("click", e => { if (e.target.closest("#videMoi")) { quoiPhoto = "moi"; $("fichier").multiple = false; $("fichier").click(); } });
  $("fPlus").addEventListener("click", e => {
    if (e.target.closest("#etoiles")) { clicSeg(e); return; }   /* 20/12 : « Étoiles qui brillent » est en bas */
    if (e.target.closest("#autrePhoto")) { quoiPhoto = ""; $("fichier").multiple = false; $("fichier").click(); }
    if (e.target.closest("#versCharms")) { ouvrir("charms"); return; }
    /* 17/12 (Marie : « un endroit pour effacer tous les charms d'un coup ») ; « Ne pas garder » en sortant les remet */
    /* 25/12 (Marie : « Tout effacer dans charms, que ça dise vous êtes sûre ») : la question d'abord, comme pour « Abandonner » */
    if (e.target.closest("#toutEffacer")) { const C = API(cur), n = C ? C.poses().length : 0; if (!n) return;
      demander({ t: "Effacer tous tes charms ?", p: n > 1 ? "Tes " + n + " charms partent de ton site." : "Ton charm part de ton site.", oui: "Tout effacer", non: "Les garder", fn: toutEffacer }); return; }
    if (e.target.closest("#okMoi")) { const t = $("texteMoi"); if (t) { clearTimeout(tTexte); const v = t.value, C = API(cur); if (C && C.metTexte) C.metTexte(v); ailleurs(X => X.metTexte && X.metTexte(v), 400); t.blur(); }
      bulle("C'est enregistré"); setTimeout(() => fermer(0), 250); return; }
    if (e.target.closest("#photoMoi")) { quoiPhoto = "moi"; $("fichier").multiple = false; $("fichier").click(); return; }
    if (e.target.closest("#okAdr")) { okAdresse(); return; }
    if (e.target.closest("#okVisite")) { const C = API(cur); if (!C) return; const ni = $("etNouv"); if (ni && ni.value.trim()) ajouteEtape();
      const l = [...feuille.querySelectorAll("[data-et].on")].map(b => b.dataset.et); C.metVisitePlus(l); ailleurs(X => X.metVisitePlus && X.metVisitePlus(l), 400);
      change = true; retouche(); bulle("C'est enregistré"); setTimeout(() => fermer(0), 250); return; }
    if (e.target.closest("#okAcces")) { const C = API(cur); if (!C) return; const o = C.acces(), A = Object.assign({}, o.a || {});
      INFOS_ACCES.forEach(([k]) => { const b = feuille.querySelector(`[data-ack="${k}"]`), v = (feuille.querySelector(`[data-acv="${k}"]`) || {}).value || ""; if (b && b.classList.contains("on") && v.trim()) A[k] = v.trim(); else delete A[k]; });
      C.metAcces(A); ailleurs(X => X.metAcces && X.metAcces(A), 400); change = true; retouche();
      bulle(Object.keys(A).length ? "C'est enregistré" : "Comment venir est caché"); setTimeout(() => fermer(0), 250); return; }
    if (e.target.closest("#photoSalon")) { quoiPhoto = "salon"; $("fichier").multiple = false; $("fichier").click(); return; }
    if (e.target.closest("#ajoutReal")) { quoiPhoto = "real"; $("fichier").multiple = true; $("fichier").click(); } });
  $("fichier").addEventListener("change", async e => {
    const f = [...(e.target.files || [])]; e.target.value = ""; if (!f.length) return; change = true;
    const C = API(cur); if (!C) return;
    /* 15/12 soir : ses réalisations, sa photo d'À propos, la photo du salon (son site se redessine, ses charms restent) */
    if (quoiPhoto.startsWith("fam:")) { const nom = quoiPhoto.slice(4); quoiPhoto = "";
      if (!(await C.photoFamille(nom, f))) { bulle("Cette photo ne s'ouvre pas"); return; }
      bulle("Photo changée"); retouche(); if (edition === "presta") remplir("presta");
      cal.forEach((c, k) => { if (c !== cur) setTimeout(() => { const X = API(c); if (X && X.photoFamille) X.photoFamille(nom, f).catch(() => {}); }, 600 + k * 600); });
      setTimeout(() => viser(true), 300); return; }
    if (quoiPhoto) { const quoi = quoiPhoto; quoiPhoto = "";
      const n = await C.ajoute(quoi, f); if (!n) { bulle("Cette photo ne s'ouvre pas"); return; }
      bulle(quoi === "real" ? (n > 1 ? n + " photos ajoutées" : "Photo ajoutée") : quoi === "moi" ? "Ta photo est changée" : "La photo du salon est changée");
      if (edition === quoi) setTimeout(() => { if (edition === quoi) remplir(quoi); }, 750);   /* la fenêtre montre la nouvelle photo */
      cal.forEach((c, i) => { if (c !== cur) setTimeout(() => { const X = API(c); if (X) X.ajoute(quoi, f).catch(() => {}); }, 600 + i * 600); });
      setTimeout(() => viser(true), 300); return; }
    const n = await C.photos(f); if (!n) { bulle("Cette photo ne s'ouvre pas"); return; }
    cal.forEach(c => { if (c !== cur) { const X = API(c); if (X) X.photos(f).catch(() => {}); } });
    setTimeout(() => viser(true), 700);
  });

  /* ---------- en haut : retour et « J'ai fini » ---------- */
  function bulle(txt) {
    $("bulleTxt").textContent = txt;
    $("bulle").animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(.6)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1.04)", offset: .55 }, { opacity: 1, transform: "translate(-50%,-50%) scale(1)", offset: .7 }, { opacity: 1, transform: "translate(-50%,-50%) scale(1)", offset: .9 }, { opacity: 0, transform: "translate(-50%,-50%) scale(.96)" }],
      { duration: moinsAnim ? 1400 : 1700, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
  let envoye = false;
  function enregistrer(msg) {
    if (!prete || envoye) return;
    const C = API(cur); if (!C) return;
    const r = C.enregistre(), plein = r === "plein" && APPLI && C.brouillon && C.brouillon();
    if (r === "plein" && !plein) { bulle("Plus de place sur ce téléphone"); return; }
    if (r !== true && !plein) { bulle("Réessaie dans un instant"); return; }
    bulle(msg);
    let br = plein || null; if (!br) try { br = JSON.parse(localStorage.getItem("loginail-brouillon")); } catch (e) {}
    window.__enregistre = br;
    /* 22/12 (Marie, retour de Lylian : « on n'a pas d'effet waouh, son site, il y est plus ») : l'appli garde ce cadre à l'écran et le fait rétrécir en une carte
       (loginail-app : site-a-toi.js). On efface donc nos boutons au même moment : il ne reste que SON site. */
    /* 25/12 (Marie : « au lieu de directement avoir son site, elle a ça », une carte vide sur « Mon site ») : l'image de SON site, telle qu'elle le voit, part avec :
       l'appli la montre tout de suite (choisir-look.js) au lieu d'attendre d'en refaire une */
    let image = ""; if (APPLI && br) setTimeout(() => { try { const w = cur.contentWindow; if (w.__lgnFige && !w.Pilote.D.querySelector(".ecran>.fond-attend")) image = w.__lgnFige(w.Pilote.D); } catch (e) { image = ""; } }, 420);
    if (APPLI && br) { envoye = true; setTimeout(() => { document.documentElement.classList.add("net"); envoie({ loginail: "enregistre", br, image, teinte: C.teinte ? C.teinte() : null }); }, 650); }
  }
  /* 15/12 nuit (Marie : « le retour […] ça met trop de temps » ; « proposer si oui ou non on veut sauvegarder, parce que ça se trouve je voulais pas ») :
     rien changé = on ferme tout de suite ; sinon « Garder tes changements ? » en bas ; puis on ferme TOUT DE SUITE (plus de bulle ni d'attente).
     « Ne pas garder » renvoie à l'appli son brouillon de départ (+ rien:1) : l'appli d'avant (TestFlight) ferme aussi, sans rien perdre. */
  let change = false, depart = null;
  try { depart = JSON.parse(localStorage.getItem("loginail-brouillon")); } catch (e) {}
  const aChange = () => change || idx !== 0;
  /* 17/12 (Marie : « pour garder ses changements, elle doit appuyer sur la flèche ») : la question du retour n'a plus que
     « Abandonner » et « Continuer à modifier » ; pour garder, c'est le rond ✓ en haut (« J'ai fini »). */
  const sortir = () => { envoye = true; if (APPLI) envoie({ loginail: "enregistre", br: depart || {}, rien: 1 }); };
  let animQu = null, qu = 0;
  /* 25/12 : la même feuille sert à deux questions (« Abandonner tes changements ? » et « Effacer tous tes charms ? ») */
  const QUITTER = { t: $("qTitre").textContent, p: $("question").querySelector("p").textContent, oui: $("qJeter").textContent, non: $("qReste").textContent, fn: () => sortir() };
  let laQ = QUITTER;
  function demander(q) { laQ = q; $("qTitre").textContent = q.t; $("question").querySelector("p").textContent = q.p; $("qJeter").textContent = q.oui; $("qReste").textContent = q.non; question(true); }
  function toutEffacer() { const C = API(cur); if (!C || !C.poses().length) return; noteMes(C.poses().slice().reverse()); C.toutEnlever(); change = true;
    marquer([]); aideCharms(C); retouche(); bulle("Charms effacés"); if (catCh === "poses") remplirCharms(C); setTimeout(() => viser(true), 60); }
  function question(on) {
    $("voile").classList.toggle("on", on);
    const el = $("question"); if (animQu) animQu.stop();
    if (moinsAnim) { qu = on ? 1 : 0; el.style.transform = on ? "none" : "translateY(130%)"; return; }
    animQu = Ressort({ de: qu, vers: on ? 1 : 0, reponse: 0.32, amort: on ? 0.86 : 1, prec: 0.002,
      maj: x => { qu = x; el.style.transform = "translateY(" + ((1 - x) * 130) + "%)"; }, fin: () => { animQu = null; } });
  }
  $("fini").addEventListener("click", () => enregistrer("C'est enregistré"));
  $("retour").addEventListener("click", () => { if (envoye) return; if (!prete || !aChange()) return sortir(); demander(QUITTER); });
  $("qJeter").addEventListener("click", () => { if (!qu) return; const fn = laQ.fn; question(false); fn(); });
  $("qReste").addEventListener("click", () => question(false));
  $("voile").addEventListener("click", () => question(false));

  /* ---------- aide, les fois d'après : on montre le geste ---------- */
  let aideVue = false; const minuteur = [];
  function cacherAide() { aideVue = true; minuteur.forEach(clearTimeout); $("aide").style.opacity = 0; }
  function clignoter() { ["ecriture", "photo", "couleur", "charms"].forEach((p, i) => minuteur.push(setTimeout(() => { if (aideVue || edition) return; const C = API(cur); if (C) try { C.clin(p); } catch (e) {} }, i * 420))); }
  function montrerAide() {
    if (aideVue) return;
    $("aide").style.opacity = 1;
    if (!moinsAnim) minuteur.push(setTimeout(() => {
      if (aideVue || next._pour !== idx + 1) return;
      anim = Ressort({ de: 0, vers: -largeur() * 0.24, reponse: 0.55, amort: 1, prec: 0.5, maj: x => { d = x; rendreD(); },
        fin: () => { anim = null; if (aideVue) return; anim = Ressort({ de: d, vers: 0, reponse: 0.5, amort: 1, prec: 0.4, maj: x => { d = x; rendreD(); }, fin: () => { anim = null; } }); } });
    }, 600));
    minuteur.push(setTimeout(() => { if (aideVue) return; flou($("aide"), () => { $("aide").textContent = "Touche une partie pour la changer"; }); clignoter(); }, 3200));
    minuteur.push(setTimeout(() => { if (!aideVue) $("aide").style.opacity = 0; }, 6800));
  }

  /* 19/12 nuit (Marie : « quand elle scrolle […] réécris en mode n'oublie pas, touche partout, tout se change ») :
     après la visite, la 1re fois qu'elle fait défiler son site, la phrase revient en haut, 3 s, une seule fois */
  let rappelA = false;
  function rappel() { if (!rappelA) return; rappelA = false; const a = $("aide"); if (!a) return;
    a.style.whiteSpace = "normal"; a.style.textAlign = "center"; a.style.width = "max-content"; a.style.maxWidth = "calc(100% - 40px)";
    a.innerHTML = "N’oublie pas : touche partout,<br>tout se change"; a.style.opacity = 1;
    setTimeout(() => { a.style.opacity = 0; }, 3200); }

  /* ---------- la visite de la 1re fois ---------- */
  const VISITE_ETAPES = [
    { part: "photo", t: "Glisse pour changer de style", p: "Tout ton site change d’un coup. Ta photo reste.", geste: "glisse" },
    { part: "ecriture", t: "Ton écriture", p: "Touche le nom de ton salon pour changer d’écriture." },
    { part: "photo", t: "Ta photo", p: "Touche-la pour changer sa forme ou en mettre une autre." },
    { part: "couleur", t: "Ta couleur", p: "Touche le bouton pour changer de couleur." },
    /* 19/12 nuit (Marie : « tes charms, t'as pas besoin de le mettre, elle va cliquer dessus quoi qu'il en soit ») : plus d'étape des charms */
    { part: "fond", t: "Ton fond", p: "Touche le fond, n’importe où, pour le changer." },
    /* 19/12 nuit (Marie : « qu'elle peut changer ses prestations, qu'elle peut tout changer en cliquant dessus […] n'hésite pas à cliquer de partout ») */
    { part: "tout", t: "Touche partout, tout se change", p: "Tes prestations, tes avis, tes horaires… Fais défiler ton site et touche ce que tu veux changer." }
  ];
  const CLE_VUE = "lgnPersoVisiteVue";
  const dejaVue = () => { if (Q.has("premiere")) return false; if (Q.get("vu") === "1") return true; try { return !!localStorage.getItem(CLE_VUE); } catch (e) { return false; } };
  const noteVue = () => { try { localStorage.setItem(CLE_VUE, "1"); } catch (e) {} envoie({ loginail: "visite-perso-vue" }); };
  function visite() {
    const V = document.createElement("div"); V.id = "visite";
    V.innerHTML = '<div class="v-trou"></div><div class="v-cache"></div><div class="v-cache"></div><div class="v-doigt"></div>' +
      '<div class="v-bulle"><h2></h2><p></p></div><div class="v-bas"></div><button class="v-passer">Passer</button>';
    ecran.appendChild(V);
    const trou = V.querySelector(".v-trou"), caches = V.querySelectorAll(".v-cache"), doigt = V.querySelector(".v-doigt"), bul = V.querySelector(".v-bulle");
    const etapes = VISITE_ETAPES.filter(e => e.part === "fond" || e.part === "tout" || rectEcran(e.part)); let n = -1, boucle = [];
    const vers = (el, r) => { el.style.left = r.left + "px"; el.style.top = r.top + "px"; el.style.width = r.width + "px"; el.style.height = r.height + "px"; };
    function arreter() { boucle.forEach(clearTimeout); boucle = []; doigt.getAnimations().forEach(a => a.cancel()); if (anim) { anim.stop(); anim = null; } if (d) { d = 0; rendreD(); setTimeout(() => majNom(idx, false), 450); } }   /* le nom revient à « Ton style » même si son fondu était en route */
    /* « Ton fond » : le doigt se pose là où un toucher ouvre VRAIMENT le fond (un look plein de charms, un petit téléphone : le milieu est pris par un charm ou par la phrase).
       Le point voulu s'il est libre ; sinon, l'endroit le plus dégagé, au plus près. */
    function placeLibre(x0, y0) {
      const W = largeur(), H = ecran.clientHeight, bt = parseFloat(bul.style.top) || 0, bb = bt + bul.offsetHeight;
      const ok = (x, y) => y > 110 && y < H - 92 && !(y > bt - 22 && y < bb + 22) && partieSous(x, y) === "fond";
      const autour = (x, y) => { let n = 0; for (let i = 0; i < 8; i++) if (partieSous(x + 14 * Math.cos(i * Math.PI / 4), y + 14 * Math.sin(i * Math.PI / 4)) === "fond") n++; return n; };
      if (ok(x0, y0) && autour(x0, y0) >= 6) return [x0, y0];
      let mieux = null; for (let y = 112; y < H - 92; y += 10) for (let x = 24; x <= W - 24; x += 10) if (ok(x, y)) { const p = autour(x, y) * 60 - Math.hypot(x - x0, y - y0); if (!mieux || p > mieux[2]) mieux = [x, y, p]; }
      return mieux || [x0, y0]; }
    function geste(e, r) {
      if (moinsAnim) return;
      const W = largeur(), cy = r.top + r.height / 2;
      if (e.part === "tout") {
        /* le doigt touche ici, là, puis fait défiler vers le haut : partout, ça se change */
        const W2 = largeur(), H2 = ecran.clientHeight, pts = [[W2 * .3, H2 * .22], [W2 * .72, H2 * .34], [W2 * .5, H2 * .82]];
        const un3 = k => {
          if (k < 2) { const [x, y] = pts[k];
            doigt.animate([{ left: x + "px", top: y + "px", opacity: 0, transform: "scale(1.4)" }, { left: x + "px", top: y + "px", opacity: 1, transform: "scale(1)", offset: .3 },
              { left: x + "px", top: y + "px", opacity: 1, transform: "scale(.78)", offset: .45 }, { left: x + "px", top: y + "px", opacity: 1, transform: "scale(1)", offset: .6 },
              { left: x + "px", top: y + "px", opacity: 0, transform: "scale(1)" }], { duration: 1100, easing: "ease-out", fill: "forwards" });
            boucle.push(setTimeout(() => un3(k + 1), 1200)); }
          else { const [x, y] = pts[2];
            doigt.animate([{ left: x + "px", top: y + "px", opacity: 0 }, { left: x + "px", top: y + "px", opacity: 1, offset: .15 },
              { left: x + "px", top: (y - H2 * .3) + "px", opacity: 1, offset: .7 }, { left: x + "px", top: (y - H2 * .3) + "px", opacity: 0 }], { duration: 1300, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
            boucle.push(setTimeout(() => un3(0), 1900)); } };
        boucle.push(setTimeout(() => un3(0), 400));
      } else if (e.geste === "glisse") {
        /* le doigt glisse et le site change vraiment sous lui, puis revient */
        const un = () => {
          doigt.animate([{ left: (W - 50) + "px", top: cy + "px", opacity: 0 }, { left: (W - 50) + "px", top: cy + "px", opacity: 1, offset: .12 },
            { left: (W * 0.45) + "px", top: cy + "px", opacity: 1, offset: .62 }, { left: (W * 0.45) + "px", top: cy + "px", opacity: 0 }], { duration: 1500, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
          boucle.push(setTimeout(() => {
            anim = Ressort({ de: 0, vers: -W * 0.55, reponse: 0.5, amort: 1, prec: 0.5, maj: x => { d = x; rendreD(); },
              fin: () => { anim = null; boucle.push(setTimeout(() => { anim = Ressort({ de: d, vers: 0, reponse: 0.45, amort: 1, prec: 0.4, maj: x => { d = x; rendreD(); }, fin: () => { anim = null; } }); }, 350)); } });
          }, 200));
          boucle.push(setTimeout(un, 2700));
        };
        un();
      } else {
        /* le doigt vient toucher la partie */
        let x = r.left + r.width / 2, y = Math.min(cy, r.top + 60);
        if (e.part === "fond") {
          /* le doigt va sur du fond bien visible : sous la carte s'il y a la place, sinon au milieu, entre la photo et la carte
             (24/12, Marie : « c'est vraiment trop précis, le pouce » : il était sur la bande de 20 px à gauche, à moitié hors de l'écran), sinon à côté de la photo */
          const cb = rectEcran("carte"), pb = rectEcran("photo"), entre = cb && pb ? cb.top - (pb.top + pb.height) : 0;
          if (cb && ecran.clientHeight - (cb.top + cb.height) > 150) { x = largeur() * 0.5; y = cb.top + cb.height + 40; }
          else if (entre >= 14 && entre < 120) { x = largeur() * 0.5; y = pb.top + pb.height + entre / 2; }
          else if (pb) { x = Math.max(24, pb.left / 2); y = pb.top + pb.height * 0.75; }
          else { x = largeur() * 0.5; y = ecran.clientHeight * 0.85; }
          [x, y] = placeLibre(x, y);
        }
        const un2 = () => {
          doigt.animate([{ left: x + "px", top: y + "px", opacity: 0, transform: "scale(1.4)" }, { left: x + "px", top: y + "px", opacity: 1, transform: "scale(1)", offset: .3 },
            { left: x + "px", top: y + "px", opacity: 1, transform: "scale(.78)", offset: .45 }, { left: x + "px", top: y + "px", opacity: 1, transform: "scale(1)", offset: .6 },
            { left: x + "px", top: y + "px", opacity: 0, transform: "scale(1)" }], { duration: 1400, easing: "ease-out", fill: "forwards" });
          boucle.push(setTimeout(un2, 2000));
        };
        boucle.push(setTimeout(un2, 350));
      }
    }
    function etape(k) {
      arreter(); n = k;
      const e = etapes[k], H = ecran.clientHeight, W = largeur(), m = 8; let r;
      if (e.part === "tout") {
        /* tout s'éclaire : tout son site se touche */
        r = { left: 0, top: 0, width: W, height: H }; vers(trou, r); trou.style.borderRadius = "0px"; caches.forEach(c => { c.style.opacity = 0; });
      } else if (e.part === "fond") {
        /* le fond : tout s'éclaire, sauf la photo et la carte */
        r = { left: 0, top: 0, width: W, height: H };
        vers(trou, r); trou.style.borderRadius = "0px";
        ["photo", "carte"].forEach((p, i) => { const b = rectEcran(p); if (!b) { caches[i].style.opacity = 0; return; } vers(caches[i], b); caches[i].style.borderRadius = b.rayon || "0px"; caches[i].style.opacity = 1; });
      } else {
        caches.forEach(c => { c.style.opacity = 0; });
        r = rectEcran(e.part) || { left: W * .2, top: H * .3, width: W * .6, height: 60 };
        vers(trou, { left: r.left - m, top: r.top - m, width: r.width + 2 * m, height: r.height + 2 * m });
        trou.style.borderRadius = e.part === "charms" ? "50%" : "24px";
      }
      bul.querySelector("h2").textContent = e.t; bul.querySelector("p").textContent = e.p;
      bul.classList.remove("entre"); void bul.offsetWidth; bul.classList.add("entre");
      /* la phrase sous la partie, ou au-dessus s'il n'y a pas la place */
      const bh = bul.offsetHeight, bas = 70; let y;
      if (e.part === "tout") { const rc = rectEcran("charms"); y = H * 0.56 - bh / 2; if (rc) y = Math.min(y, rc.top - bh - 18); }   /* au-dessus du rond des charms */
      else if (e.part === "fond") { const c = rectEcran("carte"); y = c ? c.top + (c.height - bh) / 2 : H * 0.4; }
      else {
        const dessous = H - (r.top + r.height + m + 22) - bh - bas, dessus = r.top - m - 22 - bh - 12;
        y = (dessous >= 0 || dessous >= dessus) ? r.top + r.height + m + 22 : r.top - m - bh - 22;
        /* 19/12 nuit : petit iPhone, ni dessus ni dessous n'ont la place = la phrase se pose dans le bas de la partie (son ombre la rend lisible) */
        if (dessous < 0 && dessus < 0) y = r.top + r.height - bh - 34;
      }
      y = Math.max(64, Math.min(y, H - bh - bas));   /* jamais sous « Passer », jamais sur « 1 sur 6 » */
      bul.style.top = y + "px";
      V.querySelector(".v-bas").innerHTML = '<b style="font-weight:500;color:#fff">' + (k + 1) + " sur " + etapes.length + "</b><br>" + (k === etapes.length - 1 ? "Touche pour commencer" : "Touche pour continuer");
      geste(e, r);
    }
    function finir() { arreter(); V.classList.remove("on"); noteVue(); rappelA = true; setTimeout(() => V.remove(), 380); }
    V.addEventListener("click", ev => {
      if (ev.target.closest(".v-passer") || n >= etapes.length - 1) { finir(); return; }
      etape(n + 1);
    });
    V.addEventListener("pointerdown", ev => ev.stopPropagation());
    requestAnimationFrame(() => { V.classList.add("on"); etape(0); });
  }

  /* ---------- les écritures et les vignettes de fond du site, recopiées une fois ici ---------- */
  function copieStyles(C) {
    const D = C.D(); if (!D || document.getElementById("glStyles")) return; let t = "";
    for (const sh of D.styleSheets) { let rs; try { rs = sh.cssRules; } catch (e) { continue; } const base = sh.href || D.baseURI;
      const abs = s => s.replace(/url\((['"]?)(?!data:|https?:|blob:|#)([^'")]+)\1\)/g, (m, q2, u) => `url("${new URL(u, base).href}")`);
      for (const r of rs) { if (r.type === 5) t += abs(r.cssText) + "\n"; else if (r.type === 7 || (r.selectorText && /\.f100|\.tuile|rond-f/.test(r.selectorText))) t += abs(r.cssText) + "\n"; } }
    const s = document.createElement("style"); s.id = "glStyles"; s.textContent = t; document.head.appendChild(s);
  }

  /* ---------- départ ---------- */
  window.__etat = () => ({ d, ov, attente: !!attenteG, selCh: !!selCh, anim: !!anim || !!animV || !!animO,g: g ? g.mode : null, gch: g ? !!g.ch : null, gl: g ? !!g.tLong : null, idx, q, edition, prete, N, nom: $("nomLook").textContent, pour: cal.map(c => c._pour), cur: cal.indexOf(cur), calme: cal.every(c => c._i == null || c._i < 0 || c._i >= N || (c._pour === c._i && c._charge)) && cal.every(c => c._charge) });
  window.__glisse = { styles, API, get cur() { return cur; }, get next() { return next; }, get prev() { return prev; } };
  window.__glisse.retouche = () => { change = true; };   /* 19/12 : perso/glisse-photo.js (placer sa photo) compte comme un changement */
  $("points").innerHTML = "<i></i>".repeat(N > 12 ? 7 : N);
  envoie({ loginail: "croix", vue: false });   /* l'appli cache son propre « ‹ » : le nôtre est en haut à gauche */
  couches(); rendreD(); rendreQ();
  prev.style.visibility = "hidden";
  const secours = setTimeout(() => { if (!prete) location.replace(URL_ANCIEN); }, 25000);   /* son site ne vient pas : le studio d'avant */
  /* Son site est lourd (le vrai pret.html) : pendant qu'un calque se charge, l'écran peut saccader. On charge donc SON site et le style d'après
     derrière l'attente (l'appli garde son animation d'ouverture jusqu'à « studio-pret »), puis le 3e calque. */
  /* 15/12 nuit (Marie : « quand on clique sur le bouton, on va directement sur l'aperçu ») : SON site se montre dès qu'il est prêt ;
     le style d'après ne se prépare qu'ensuite, quand son doigt ne bouge pas (sinon le geste saccaderait), puis le 3e calque. */
  window.__temps = { debut: performance.now() };
  /* 24/12 (Marie : « une fois dedans, quand je scrolle, ça bouge bizarre ») : préparer un style d'à côté = fabriquer un site entier, et la page se figeait
     3 fois 0,3 s, pile quand elle commençait à descendre. On attend donc un vrai petit calme (ms) avant de s'y mettre. Si elle glisse vers un autre style
     (attenteG), on s'y met tout de suite. */
  const auCalme = (fn, ms) => { const t0 = performance.now(), t = () => { if (g || gp || gf || anim || animV || animO || animQ || animP || (!attenteG && performance.now() - Math.max(t0, dernierV) < ms)) setTimeout(t, 80); else fn(); }; t(); };
  const pretPour = (c, i) => new Promise(ok => { const t0 = Date.now(), t = () => { if (c._pour === i || Date.now() - t0 > 7000) ok(); else setTimeout(t, 80); }; t(); });
  charge(cur).then(C => {
    clearTimeout(secours);
    try { styles[0] = Object.assign(C.capture(), { n: "Ton style", perso: true }); } catch (e) { styles[0] = { n: "Ton style", perso: true }; }
    cur._i = cur._pour = 0;
    copieStyles(C);
    majNom(0, false);
    prete = true; window.__temps.site = performance.now();
    $("attente").classList.add("parti"); setTimeout(majPlus, 300);
    envoie({ loginail: "studio-pret" });
    /* 19/12 (Marie : « des fois ça bouge, des fois ça bouge pas ») : le style d'après se prépare dès que son doigt ne bouge pas (plus de 0,7 s
       d'attente en plus) ; le 3e calque suit aussitôt. (Essayé : les deux sites en même temps = son site apparaissait 4 s plus tard, refusé.)
       Pendant ce temps, un glissé n'est plus perdu : il attend le style (enAttente). */
    auCalme(() => { preparer(next, 1); prechauffer(1); pretPour(next, 1).then(() => {
      window.__temps.voisin = performance.now();
      /* le 3e calque (il servira au style d'après le suivant) */
      auCalme(() => charge(prev).then(() => { window.__temps.trois = performance.now(); if (prev._i == null || prev._i < 0) prev.style.visibility = "hidden"; }), 900); }); }, 700);
    /* 19/12 nuit (Marie : « on avait fait un truc, de base, avec un fond noir ») : la visite foncée de la 1re fois revient */
    if (!dejaVue()) { aideVue = true; setTimeout(visite, 350); }
  });
  addEventListener("resize", () => { rendreD(); rendreQ(); if ($("rangee").classList.contains("pg")) allerP(pk, null); });
})();
