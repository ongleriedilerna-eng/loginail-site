/* 30/11 (Produit, D135 · « mets en ligne la personnalisation », Marie : « le brancher pour de vrai ») :
   ce que la pro choisit dans le STUDIO (Personnaliser mon site) et qui n'existait pas avant dans son site :
   · la FORME de sa photo (En-tête) : BR.forme = son numéro (ex. « c27 »), BR.formeD = le dessin de la forme (chemin SVG, déjà agrandi pour le site) ;
   · les EFFETS posés sur sa photo (Effets) : BR.effets = ["xperles", "zdisco", …] (le calque d'effet de ses en-têtes décorées).
   Les Étoiles qui brillent et les charms restent dans BR.stickers (comme avant).
   Ce fichier est chargé par pret.html : il repose forme + effets sur le VRAI site de la pro (?public&s=…), téléphone ET ordinateur, tous les salons,
   et le studio s'en sert aussi pendant qu'elle choisit (LGN_DECOR.forme / .effets), pour que ce qu'elle voit soit exactement ce qui est publié.
   Sans BR.forme / BR.effets (les sites d'avant), rien ne change. */
(() => {
  const PAD = 24, W0 = 350, H0 = 426;   /* la case de la photo de « Photo encadrée » (elle et la carte du bas ne bougent jamais) */
  /* seulement un chemin de dessin (lettres M L H V Q A Z, chiffres) : rien d'autre ne peut entrer dans la page */
  const okD = d => typeof d === "string" && d.length > 10 && d.length < 8000 && /^[MLHVQAZ0-9.\s-]+$/i.test(d);
  const okK = k => typeof k === "string" && /^[a-z0-9]{2,24}$/.test(k) && k !== "etoiles";
  const cssForme = d => `.he-w-cadre .wx-cad{width:${W0}px!important;max-width:none!important;height:${H0}px!important;overflow:visible!important;box-shadow:none!important;border-radius:0!important;background:none!important;
      filter:drop-shadow(0 18px 22px rgba(60,30,40,.38))}
    .he-w-cadre .wx-cad .he-ph{inset:-${PAD}px!important;border-radius:0!important;clip-path:path("${d}")}`;
  const CSS_BIJ = `.bjW{position:absolute!important;z-index:30!important;pointer-events:none!important;background:none!important;box-shadow:none!important;border:0!important;margin:0!important;padding:0!important;min-height:0!important;height:auto!important;width:auto!important;overflow:hidden!important;animation:none!important;transform:none!important;border-radius:0!important}
      .bjW.pzh{inset:0!important}.bjW .he-txt,.bjW .he-ph{display:none!important}
      /* 29/11 (Marie : « pluie de bonbons, on le voit pas ») : le site a une autre animation du même nom (xTombe) qui les laissait collés en haut → la nôtre, qui traverse la photo */
      .bjW .x-bon{animation-name:bjTombe!important;scale:1.3}
      @keyframes bjTombe{from{transform:translateY(-70px) rotate(0)}to{transform:translateY(560px) rotate(360deg)}}
      /* (Marie : « cœur chromé, c'est mal foutu ») : 4 charms bien répartis, fils moins longs, rien ne sort de la photo */
      .bjW.he-w-xchrome .x-fx>.x-susp:nth-child(1){left:9%!important}.bjW.he-w-xchrome .x-fx>.x-susp:nth-child(2){left:31%!important}
      .bjW.he-w-xchrome .x-fx>.x-susp:nth-child(3){left:53%!important}.bjW.he-w-xchrome .x-fx>.x-susp:nth-child(4){left:75%!important}
      .bjW.he-w-xchrome .x-fx>.x-susp:nth-child(1) .x-f{height:70px!important}.bjW.he-w-xchrome .x-fx>.x-susp:nth-child(2) .x-f{height:120px!important}
      .bjW.he-w-xchrome .x-fx>.x-susp:nth-child(3) .x-f{height:90px!important}.bjW.he-w-xchrome .x-fx>.x-susp:nth-child(4) .x-f{height:135px!important}
      /* (Marie : « de toi-même, bien les centrer à chaque fois ») : chaque effet est recentré sur la photo (--cx, calculé à chaque pose) */
      .bjW .x-fx>*{margin-left:var(--cx,0px)}
      /* bulles de savon et scintillement : presque invisibles sur une photo foncée → plus grands et plus nets (ils bougent toujours) */
      .bjW.he-w-xsavon .x-sav{scale:1.6;box-shadow:0 0 8px rgba(255,255,255,.85);background:radial-gradient(circle at 30% 30%,#fff 0 9%,transparent 11%),radial-gradient(circle,rgba(255,255,255,.12) 52%,rgba(255,150,210,.8) 68%,rgba(150,210,255,.9) 84%,#fff 100%)}
      .bjW.he-w-xscint .x-sc{scale:2.2;filter:drop-shadow(0 0 10px #fff) drop-shadow(0 0 4px #fff)}`;

  let forme = "", formeD = "", effets = [], anim = true;

  /* ---- la forme de la photo ---- */
  const poseForme = () => { let st = document.getElementById("gForme");
    if (!okD(formeD)) { if (st) st.remove(); return; }
    if (!st) { st = document.createElement("style"); st.id = "gForme"; document.head.appendChild(st); }
    const css = cssForme(formeD); if (st.textContent !== css) st.textContent = css; };

  /* ---- les effets : le calque d'effet de l'en-tête décorée, posé sur la photo (et qui suit sa place et sa forme) ---- */
  const accueil = () => document.querySelector('.ecran:not([data-rideau]) [data-s="accueil"]');
  const pose = () => { const h = accueil(); if (!h) return;
    if (!effets.length && !h.querySelector(":scope>.bjW")) return;
    if (!document.getElementById("gBijCss")) { const c = document.createElement("style"); c.id = "gBijCss"; c.textContent = CSS_BIJ; document.head.appendChild(c); }
    if (getComputedStyle(h).position === "static") h.style.position = "relative";
    const on = new Set(effets);
    h.querySelectorAll(":scope>.bjW").forEach(l => { if (!on.has(l.dataset.k)) l.remove(); });
    if (typeof window.entete === "function" && window.__eT) effets.forEach(k => { if (h.querySelector(`:scope>.bjW[data-k="${k}"]`)) return;
      let html = ""; try { html = window.entete(k, ...window.__eT); } catch (e) {} if (!html) return;
      const tmp = document.createElement("div"); tmp.innerHTML = html; const n = tmp.firstElementChild; if (!n) return;
      const w = document.createElement("div"); w.dataset.k = k; const acc = h.style.getPropertyValue("--acc"); if (acc) w.style.setProperty("--acc", acc);
      const fx = n.querySelector(".x-fx"), stg = n.querySelector(".pz-st"), vx = n.querySelector(".vx-cp");
      if (fx) { w.className = `hent he-w-${k} bjW`; w.appendChild(fx); }
      else if (vx) { w.className = `hent he-v-${k} bjW`; w.appendChild(vx); }
      else if (stg) { stg.querySelectorAll(":scope>.he-ph,:scope>.pz-ph,:scope>.pz-bas,:scope>.pz-nuit,:scope>.pz-nuit2,:scope>.pz-tint").forEach(x => x.remove());   /* le ciel de nuit des feux d'artifice : enlevé, on garde sa photo */ w.className = `hent he-w-${k} pzh bjW`; w.appendChild(stg); }
      else return;
      h.appendChild(w); if (anim && w.animate) w.animate([{ opacity: 0, translate: "0 -24px" }, { opacity: 1, translate: "0 0" }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1.2)" }); });
    const ph = h.querySelector(".he-ph");
    h.querySelectorAll(":scope>.bjW:not(.pzh)").forEach(w => { const s = w.style, imp = (a, v) => { if (s.getPropertyValue(a) !== v) s.setProperty(a, v, "important"); };
      if (!ph) { ["left", "top", "right", "bottom"].forEach(a => imp(a, "0px")); return; }
      const a = h.getBoundingClientRect(), b = ph.getBoundingClientRect(), cs = getComputedStyle(ph);
      imp("left", Math.round(b.left - a.left) + "px"); imp("top", Math.round(b.top - a.top) + "px"); imp("width", Math.round(b.width) + "px"); imp("height", Math.round(b.height) + "px");
      imp("border-radius", cs.borderRadius || "0px"); if (cs.clipPath && cs.clipPath !== "none") imp("clip-path", cs.clipPath); else s.removeProperty("clip-path");
      const fx = w.querySelector(":scope>.x-fx"), lw = Math.round(b.width); if (fx && lw && w.dataset.cxW !== String(lw)) { w.dataset.cxW = lw; fx.style.setProperty("--cx", "0px"); let a1 = 1e9, a2 = -1e9;
        [...fx.children].forEach(x => { const xw = x.offsetWidth; if (!xw || xw > lw * .8) return; a1 = Math.min(a1, x.offsetLeft); a2 = Math.max(a2, x.offsetLeft + xw); });
        const cx = a2 > a1 ? Math.round((lw - a1 - a2) / 2) : 0; fx.style.setProperty("--cx", Math.abs(cx) > 3 ? cx + "px" : "0px"); } });
    suisPhoto(h, ph); };
  /* la photo change de taille (image chargée, écran tourné, ordinateur) : les effets la suivent */
  let vuH = null, vuPh = null; const ro = window.ResizeObserver ? new ResizeObserver(() => requestAnimationFrame(pose)) : null;
  const suisPhoto = (h, ph) => { if (!ro) return; if (h !== vuH) { if (vuH) ro.unobserve(vuH); vuH = h; ro.observe(h); } if (ph && ph !== vuPh) { if (vuPh) ro.unobserve(vuPh); vuPh = ph; ro.observe(ph); } };

  /* après chaque dessin du site (pret.html l'appelle juste après avoir posé l'en-tête) */
  const apres = () => { poseForme(); pose(); [120, 600, 1500].forEach(t => setTimeout(pose, t)); };

  window.LGN_DECOR = {
    /* le studio : k = numéro de la forme, d = son dessin (FORMES_PHOTO) */
    forme(k, d) { forme = okD(d) ? String(k || "") : ""; formeD = okD(d) ? d : ""; poseForme(); setTimeout(pose, 60); },
    effets(L) { effets = [...new Set((L || []).filter(okK))]; pose(); },
    pose, apres,
    /* ce qui part dans son site (perso-vrai.js → BR) */
    etat: () => ({ forme, formeD, effets: effets.slice() })
  };

  /* au départ : ce qui est enregistré dans son site */
  try { if (typeof BR !== "undefined" && BR) { if (okD(BR.formeD)) { forme = String(BR.forme || ""); formeD = BR.formeD; }
      if (Array.isArray(BR.effets)) effets = [...new Set(BR.effets.filter(okK))]; } } catch (e) {}
  anim = false; apres(); addEventListener("load", () => { apres(); setTimeout(() => { anim = true; }, 1600); });
  addEventListener("resize", () => setTimeout(pose, 80));
})();
