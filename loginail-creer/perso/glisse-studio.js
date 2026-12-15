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
      const dt = Math.min(0.064, (t - avant) / 1000); avant = t;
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
  const LOOKS = (window.LOOKS_MARIE || []).map(L => ({ n: L.n, f: L.f, p: L.p, co: L.co, v: L.v, nc: L.nc, bl: L.bl, lb: L.lb, c: (L.c || []).slice(), pos: L.pos, et: L.et }));
  const styles = [null].concat(LOOKS);   /* styles[0] = son site tel qu'il est (rempli quand il est prêt) */
  const N = styles.length;
  const nomStyle = i => (i === 0 || styles[i] && styles[i].perso) ? "Ton style" : styles[i].n;
  let idx = 0, d = 0, anim = null, g = null, edition = null, q = 0, animQ = null, prete = false;
  const CACHE = "inset(0 0 100% 0)";

  function preparer(c, i) {
    c._i = i;
    if (i < 0 || i >= N) { c.style.visibility = "hidden"; return; }
    c.style.visibility = "";
    if (c._pour === i) return;
    c._pour = -1;
    charge(c).then(C => { if (c._i !== i || !styles[i]) return; C.applique(styles[i]).then(ok => { if (ok && c._i === i) c._pour = i; }); });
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
    if (d < 0) {
      prev.style.clipPath = CACHE;
      if (idx < N - 1) { bx = Math.max(0, W + d); next.style.clipPath = "inset(0 0 0 " + bx + "px)"; }
      else { next.style.clipPath = CACHE; cur.style.transform = "translateX(" + elastique(d, W) + "px)"; }
    } else if (d > 0) {
      next.style.clipPath = CACHE;
      if (idx > 0) { bx = Math.min(W, d); prev.style.clipPath = "inset(0 " + (W - bx) + "px 0 0)"; }
      else { prev.style.clipPath = CACHE; cur.style.transform = "translateX(" + elastique(d, W) + "px)"; }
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
    if (anime) flou(el, () => { el.textContent = txt; }); else el.textContent = txt;
    const p = $("points").children; for (let k = 0; k < p.length; k++) p[k].classList.toggle("on", k === i);
  }
  function basculer(sens) {
    let v;
    if (styles[idx] && styles[idx].perso) { const C = API(cur); if (C) try { styles[idx] = Object.assign(C.capture(), { perso: true, n: styles[idx].n }); } catch (e) {} }
    if (sens > 0) { v = prev; prev = cur; cur = next; next = v; idx++; }
    else { v = next; next = cur; cur = prev; prev = v; idx--; }
    d = 0; couches(); rendreD();
    if (moinsAnim) cur.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });   /* « Moins d'animations » : un fondu, pas de glissé */
    /* on prépare le voisin juste après l'image, pour ne jamais ralentir le geste */
    requestAnimationFrame(() => { if (sens > 0) preparer(next, idx + 1); else preparer(prev, idx - 1); });
  }
  function lacher(v, d0) {
    const W = largeur(); let cible = 0; const proj = d + projeter(v);
    if (proj < -W / 2 && idx < N - 1) cible = -W; else if (proj > W / 2 && idx > 0) cible = W;
    /* attrapé en route vers un style : on ne saute jamais par-dessus celui du milieu */
    if ((d0 < 0 && cible > 0) || (d0 > 0 && cible < 0)) cible = 0;
    if (moinsAnim) { if (cible) basculer(cible < 0 ? 1 : -1); else { d = 0; rendreD(); } return; }
    anim = Ressort({ de: d, vers: cible, v, reponse: 0.42, amort: 1, prec: 0.4,
      maj: x => { d = x; rendreD(); },
      fin: () => { anim = null; if (cible) basculer(cible < 0 ? 1 : -1); } });
  }

  /* ---------- descendre dans le site (avec l'élan du doigt) ---------- */
  let animV = null;
  function defiler(vy) {
    const C = API(cur); if (!C || moinsAnim || Math.abs(vy) < 60) return;
    const de = C.haut(), vers = Math.max(0, Math.min(C.hautMax(), de - projeter(vy)));
    if (Math.abs(vers - de) < 1) return;
    animV = Ressort({ de, vers, v: -vy, reponse: 0.6, amort: 1, prec: 0.5, maj: y => C.haut(y), fin: () => { animV = null; } });
  }
  /* au moment de glisser, les styles voisins se mettent à la même hauteur que le sien */
  function alignerVoisins() { const C = API(cur); if (!C) return; const y = C.haut(); [prev, next].forEach(c => { const V = API(c); if (V) try { V.haut(y); } catch (e) {} }); }

  /* ---------- toucher une partie ---------- */
  function versCalque(x, y) { const r = cur.getBoundingClientRect(), k = cur.offsetWidth / (r.width || 1); return [(x - r.left) * k, (y - r.top) * k, r, k]; }
  function partieSous(x, y) { const C = API(cur); if (!C) return "fond"; const [cx, cy] = versCalque(x, y); try { return C.partie(cx, cy); } catch (e) { return "fond"; } }
  function rectEcran(part) { const C = API(cur); if (!C) return null; const r = C.rect(part); if (!r) return null; const b = cur.getBoundingClientRect(), k = (b.width || 1) / cur.offsetWidth;
    return { left: b.left + r.left * k, top: b.top + r.top * k, width: r.width * k, height: r.height * k, rayon: r.rayon }; }

  scene.addEventListener("pointerdown", e => {
    cacherAide();
    if (g || !prete) return;
    /* la fenêtre est en train de se fermer : on la finit d'un coup, le geste est pour le site */
    if (edition && qVers === 0) { if (animQ) { animQ.stop(); animQ = null; } q = 0; rendreQ(); edition = null; viser(false); }
    if (edition) { g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), mode: "edit" }; return; }
    try { scene.setPointerCapture(e.pointerId); } catch (_) {}
    g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), mode: null, d0: d, suivi: Suivi() };
    g.suivi.ajoute(e.clientX, e.clientY);
    if (animV) { animV.stop(); animV = null; }   /* le défilement s'arrête sous le doigt */
    if (anim) { anim.stop(); anim = null; g.d0 = d; g.mode = "h"; }   /* attrapé en plein vol */
  });
  scene.addEventListener("pointermove", e => {
    if (!g || e.pointerId !== g.id || g.mode === "edit") return;
    g.suivi.ajoute(e.clientX, e.clientY);
    let dx = e.clientX - g.x0; const dy = e.clientY - g.y0;
    if (!g.mode) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { g.mode = "h"; g.x0 += dx > 0 ? 10 : -10; dx = e.clientX - g.x0; alignerVoisins(); }
      else if (Math.abs(dy) > 10) { g.mode = "v"; g.y0 += dy > 0 ? 10 : -10; const C = API(cur); g.s0 = C ? C.haut() : 0; }
    }
    if (g.mode === "h") { d = g.d0 + dx; rendreD(); }
    else if (g.mode === "v") { const C = API(cur); if (C) C.haut(g.s0 - (e.clientY - g.y0)); }
  });
  function fin(e, annule) {
    if (!g || e.pointerId !== g.id) return;
    const gg = g; g = null;
    const dist = Math.hypot(e.clientX - gg.x0, e.clientY - gg.y0);
    if (gg.mode === "edit") {
      /* site en petit : toucher une autre partie la change, toucher la même partie (ou le vide) referme */
      if (annule || dist > 12) return;
      const p = partieSous(e.clientX, e.clientY);
      if (p === edition) fermer(0); else ouvrir(p);
      return;
    }
    if (!gg.mode && !annule && dist < 10 && performance.now() - gg.t0 < 450) { ouvrir(partieSous(e.clientX, e.clientY)); return; }
    if (gg.mode === "h") lacher(annule ? 0 : gg.suivi.vitesse()[0], gg.d0);
    else if (gg.mode === "v") { if (!annule) defiler(gg.suivi.vitesse()[1]); }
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
  let listeFonds = null;
  function fondsProposes(C) {
    if (listeFonds) return listeFonds;
    const F = C.fonds(), ix = {}; F.forEach((f, i) => ix[f[0]] = i);
    const ok = n => n in ix && !ENLEVES.includes(n) && !((F[ix[n]][3] || []).includes("Phrases"));
    const l = []; const ajoute = n => { if (ok(n) && !l.includes(n)) l.push(n); };
    (window.VEDETTES_FONDS || []).forEach(ajoute); LOOKS.forEach(L => ajoute(L.f)); F.forEach(f => l.length < 90 && ajoute(f[0]));
    return (listeFonds = l.map(n => [n, ix[n]]));
  }
  const TITRES = { ecriture: "Ton écriture", fond: "Ton fond", couleur: "Ta couleur", photo: "Ta photo", charms: "Tes charms" };
  const AIDES = { ecriture: "", fond: "Les couleurs suivent ton fond", couleur: "Elles vont avec ton fond", photo: "", charms: "Touche pour en ajouter ou en enlever" };
  const imgCharm = n => `../loginail-site/charms-mini/${encodeURIComponent(n)}.webp`;
  function remplir(part) {
    const C = API(cur), r = $("rangee"); if (!C) return;
    $("fTitre").textContent = TITRES[part]; $("fAide").textContent = AIDES[part];
    r.className = "rangee" + (part === "charms" ? " deux" : "");
    let h = "";
    try {
      if (part === "ecriture") { const P = C.D(), cur0 = (C.capture() || {}).p; h = C.polices().map(([k, nom, fam]) => choix(k === cur0, k, ["v-ecr", `<span style="font-family:${esc(fam)}">Aa</span>`], nom)).join(""); }
      else if (part === "fond") { const f0 = C.capture().f, F = C.fonds(), i0 = F.findIndex(x => x[0] === f0), l = fondsProposes(C).filter(x => x[0] !== f0);
        if (i0 >= 0) l.unshift([f0, i0]);   /* le sien en premier */
        h = l.map(([n, i]) => choix(n === f0, n, ["v-fond", C.vignetteFond(i)])).join(""); }
      else if (part === "couleur") { const v0 = C.capture().v; h = C.couleurs().map(([k, bg]) => choix(k === v0, k, ["v-coul", "", ` style="background:${esc(bg)}"`])).join(""); }
      else if (part === "photo") { const e0 = C.entete(); const l = FORMES.slice(); if (!l.some(f => f[0] === e0)) l.unshift([e0, "La tienne", '<b style="left:14%;right:14%;top:10%;height:46%;border-radius:8px"></b><i></i>']);
        h = l.map(f => choix(f[0] === e0, f[0], ["v-forme", `<span class="mini">${f[2]}</span>`], f[1])).join(""); }
      else if (part === "charms") { const po = C.poses(); h = C.charmsChoix().map(n => choix(po.includes(n), n, ["v-charm", `<img src="${imgCharm(n)}" alt="" draggable="false" loading="lazy" onerror="this.onerror=null;this.src=this.src.replace('/charms-mini/','/charms/')">`])).join(""); }
    } catch (e) { console.warn(e); }
    r.innerHTML = h;
    $("fPlus").innerHTML = part === "photo" ? '<button class="btn-clair" id="autrePhoto">Changer de photo</button>' : "";
    r.scrollLeft = 0;
    const s = r.querySelector(".sel"); if (s && part !== "charms") montrer(r, s);
  }
  function montrer(r, el) { const x = el.getBoundingClientRect().left - r.getBoundingClientRect().left + r.scrollLeft, w = el.offsetWidth; if (x + w > r.clientWidth - 20) r.scrollLeft = x - 20; }
  function marquer(v) { $("rangee").querySelectorAll(".choix").forEach(b => b.classList.toggle("sel", Array.isArray(v) ? v.includes(b.dataset.v) : b.dataset.v === String(v))); }
  function viser(on) { cal.forEach(c => { const C = API(c); if (C) try { C.vise(on && c === cur ? edition : null); } catch (e) {} }); }
  function geoEdition() {
    const H = ecran.clientHeight, fh = feuille.offsetHeight;
    const haut = (parseFloat(getComputedStyle($("haut")).top) || 8) + 2;
    const s = Math.min(0.8, (H - fh - haut - 12) / H);
    return { s, ty: haut, fh };
  }
  function rendreQ() {
    const geo = geoEdition(), s = 1 - (1 - geo.s) * q;
    scene.style.transform = q ? "translateY(" + (geo.ty * q) + "px) scale(" + s + ")" : "";
    scene.style.borderRadius = (q ? 34 * q / s : 0) + "px";
    scene.style.boxShadow = q ? "0 20px 50px rgba(28,43,75," + (0.25 * q) + ")" : "";
    feuille.style.transform = "translateY(" + ((1 - Math.min(1, q)) * (geo.fh + 30) - Math.max(0, q - 1) * 30) + "px)";
    $("haut").style.opacity = Math.max(0, 1 - q * 1.6);
    $("haut").style.pointerEvents = q > 0.5 ? "none" : "";
  }
  let qVers = 0;
  function allerQ(vers, v) {
    if (animQ) animQ.stop(); qVers = vers;
    if (moinsAnim) { q = vers; rendreQ(); if (!vers) { edition = null; viser(false); } return; }
    animQ = Ressort({ de: q, vers, v: v || 0, reponse: 0.4, amort: 1, prec: 0.001,
      maj: x => { q = x; rendreQ(); }, fin: () => { animQ = null; if (!vers) { edition = null; viser(false); } } });
  }
  function ouvrir(part) { edition = part; remplir(part); viser(true); allerQ(1); }
  function fermer(v) { allerQ(0, v); }
  $("fFerme").addEventListener("click", () => fermer(0));
  ecran.addEventListener("pointerdown", e => { if (edition && e.target === ecran) fermer(0); });

  /* tirer la fenêtre vers le bas pour la fermer */
  let gf = null;
  $("fTete").addEventListener("pointerdown", function (e) {
    if (e.target.closest(".ferme")) return;
    gf = { id: e.pointerId, y0: e.clientY, q0: q, suivi: Suivi() }; if (animQ) { animQ.stop(); animQ = null; }
    try { this.setPointerCapture(e.pointerId); } catch (_) {}
  });
  $("fTete").addEventListener("pointermove", e => {
    if (!gf || e.pointerId !== gf.id) return; gf.suivi.ajoute(e.clientX, e.clientY);
    const fh = feuille.offsetHeight, dy = e.clientY - gf.y0; let nq = gf.q0 - dy / fh;
    if (nq > 1) nq = 1 + elastique(nq - 1, 1) * 0.6;
    q = Math.max(0, nq); rendreQ();
  });
  const finF = e => {
    if (!gf || e.pointerId !== gf.id) return;
    const fh = feuille.offsetHeight, vy = gf.suivi.vitesse()[1], proj = q - projeter(vy) / fh; gf = null;
    if (proj < 0.5) fermer(-vy / fh); else allerQ(1, -vy / fh);
  };
  $("fTete").addEventListener("pointerup", finF);
  $("fTete").addEventListener("pointercancel", finF);

  /* un choix = le site change tout de suite ; ce style garde ses retouches */
  let tCapture = 0;
  function retouche() {
    if (!styles[idx].perso) { styles[idx].perso = true; majNom(idx, true); }
    clearTimeout(tCapture); const c = cur, i = idx;
    tCapture = setTimeout(() => { const C = API(c); if (C && c === cur && i === idx) try { styles[i] = Object.assign(C.capture(), { perso: true, n: styles[i].n }); c._pour = i; } catch (e) {} }, 700);
  }
  $("rangee").addEventListener("click", e => {
    const b = e.target.closest(".choix"); if (!b) return;
    const v = b.dataset.v, C = API(cur); if (!C) return;
    if (edition === "ecriture") { C.police(v); marquer(v); retouche(); }
    else if (edition === "fond") { C.fond(v); marquer(v); retouche(); }
    else if (edition === "couleur") { C.couleur(v); marquer(v); retouche(); }
    else if (edition === "photo") { marquer(v); cal.forEach(c => { const X = API(c); if (X) try { X.forme(v); } catch (x) {} }); }
    else if (edition === "charms") {
      const avant = C.poses().length; C.charm(v); const po = C.poses();
      if (po.length === avant && !po.includes(v) && avant >= C.MAX) bulle("Tu as déjà " + C.MAX + " charms");
      marquer(po); retouche();
    }
    setTimeout(() => viser(true), 60); setTimeout(() => viser(true), 700);
  });
  $("fPlus").addEventListener("click", e => { if (e.target.closest("#autrePhoto")) $("fichier").click(); });
  $("fichier").addEventListener("change", async e => {
    const f = [...(e.target.files || [])]; e.target.value = ""; if (!f.length) return;
    const C = API(cur); if (!C) return;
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
    const r = C.enregistre();
    if (r === "plein") { bulle("Plus de place sur ce téléphone"); return; }
    if (r !== true) { bulle("Réessaie dans un instant"); return; }
    bulle(msg);
    let br = null; try { br = JSON.parse(localStorage.getItem("loginail-brouillon")); } catch (e) {}
    window.__enregistre = br;
    if (APPLI && br) { envoye = true; setTimeout(() => envoie({ loginail: "enregistre", br }), 650); }
  }
  $("fini").addEventListener("click", () => enregistrer("C'est enregistré"));
  $("retour").addEventListener("click", () => enregistrer("Tes changements sont gardés"));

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

  /* ---------- la visite de la 1re fois ---------- */
  const ETAPES = [
    { part: "photo", t: "Glisse pour changer de style", p: "Tout ton site change d’un coup. Ta photo reste.", geste: "glisse" },
    { part: "ecriture", t: "Ton écriture", p: "Touche le nom de ton salon pour changer d’écriture." },
    { part: "photo", t: "Ta photo", p: "Touche-la pour changer sa forme ou en mettre une autre." },
    { part: "couleur", t: "Ta couleur", p: "Touche le bouton pour changer de couleur." },
    { part: "charms", t: "Tes charms", p: "Touche un charm pour en ajouter ou en enlever." },
    { part: "fond", t: "Ton fond", p: "Touche le fond, n’importe où, pour le changer." }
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
    const etapes = ETAPES.filter(e => e.part === "fond" || rectEcran(e.part)); let n = -1, boucle = [];
    const vers = (el, r) => { el.style.left = r.left + "px"; el.style.top = r.top + "px"; el.style.width = r.width + "px"; el.style.height = r.height + "px"; };
    function arreter() { boucle.forEach(clearTimeout); boucle = []; doigt.getAnimations().forEach(a => a.cancel()); if (anim) { anim.stop(); anim = null; } if (d) { d = 0; rendreD(); } }
    function geste(e, r) {
      if (moinsAnim) return;
      const W = largeur(), cy = r.top + r.height / 2;
      if (e.geste === "glisse") {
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
          /* le doigt va sur du fond bien visible : sous la carte s'il y a la place, sinon à côté de la photo */
          const cb = rectEcran("carte"), pb = rectEcran("photo");
          if (cb && ecran.clientHeight - (cb.top + cb.height) > 150) { x = largeur() * 0.5; y = cb.top + cb.height + 40; }
          else if (pb) { x = Math.max(18, pb.left / 2); y = pb.top + pb.height * 0.75; }
          else { x = largeur() * 0.5; y = ecran.clientHeight * 0.85; }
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
      if (e.part === "fond") {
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
      if (e.part === "fond") { const c = rectEcran("carte"); y = c ? c.top + (c.height - bh) / 2 : H * 0.4; }
      else {
        const dessous = H - (r.top + r.height + m + 22) - bh - bas, dessus = r.top - m - 22 - bh - 12;
        y = (dessous >= 0 || dessous >= dessus) ? r.top + r.height + m + 22 : r.top - m - bh - 22;
        y = Math.max(14, Math.min(y, H - bh - bas));
      }
      bul.style.top = y + "px";
      V.querySelector(".v-bas").innerHTML = '<b style="font-weight:500;color:#fff">' + (k + 1) + " sur " + etapes.length + "</b><br>" + (k === etapes.length - 1 ? "Touche pour commencer" : "Touche pour continuer");
      geste(e, r);
    }
    function finir() { arreter(); V.classList.remove("on"); noteVue(); setTimeout(() => V.remove(), 380); }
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
  window.__etat = () => ({ d, anim: !!anim || !!animV, g: g ? g.mode : null, idx, q, edition, prete, N, nom: $("nomLook").textContent, pour: cal.map(c => c._pour), cur: cal.indexOf(cur), calme: cal.every(c => c._i == null || c._i < 0 || c._i >= N || (c._pour === c._i && c._charge)) && cal.every(c => c._charge) });
  window.__glisse = { styles, API, get cur() { return cur; }, get next() { return next; }, get prev() { return prev; } };
  $("points").innerHTML = styles.map(() => "<i></i>").join("");
  envoie({ loginail: "croix", vue: false });   /* l'appli cache son propre « ‹ » : le nôtre est en haut à gauche */
  couches(); rendreD(); rendreQ();
  prev.style.visibility = "hidden";
  const secours = setTimeout(() => { if (!prete) location.replace(URL_ANCIEN); }, 25000);   /* son site ne vient pas : le studio d'avant */
  /* Son site est lourd (le vrai pret.html) : pendant qu'un calque se charge, l'écran peut saccader. On charge donc SON site et le style d'après
     derrière l'attente (l'appli garde son animation d'ouverture jusqu'à « studio-pret »), puis le 3e calque pendant la visite ou l'aide. */
  const pretPour = (c, i) => new Promise(ok => { const t0 = Date.now(), t = () => { if (c._pour === i || Date.now() - t0 > 7000) ok(); else setTimeout(t, 80); }; t(); });
  charge(cur).then(C => {
    clearTimeout(secours);
    try { styles[0] = Object.assign(C.capture(), { n: "Ton style", perso: true }); } catch (e) { styles[0] = { n: "Ton style", perso: true }; }
    cur._i = cur._pour = 0;
    copieStyles(C);
    majNom(0, false);
    preparer(next, 1);
    return pretPour(next, 1);
  }).then(() => {
    prete = true;
    $("attente").classList.add("parti");
    envoie({ loginail: "studio-pret" });
    /* le 3e calque (il servira au style d'après le suivant) */
    setTimeout(() => { charge(prev).then(() => { if (prev._i == null || prev._i < 0) prev.style.visibility = "hidden"; }); }, 400);
    if (!dejaVue()) { aideVue = true; setTimeout(visite, 350); }
    else setTimeout(montrerAide, 900);
  });
  addEventListener("resize", () => { rendreD(); rendreQ(); });
})();
