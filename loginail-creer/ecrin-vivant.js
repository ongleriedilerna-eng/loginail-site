/* 20/11 (Marie, D63) : « Écrin vivant », le nouvel habit du BAS des sites des prothésistes (tous les salons, les 3 styles ;
   sur ordinateur le site s'affiche dans un téléphone, c'est donc le même habit).
   Maquette de référence : site/idees/relief-looks.html?v=vivant (habit d'origine : idees/relief-ecrin.css/js + idees/relief-x.js).
   Rien n'est enlevé du site : on ajoute des classes et quelques petits éléments ; tous les clics restent ceux du site.
   Couleurs : celles du salon (couleur du bouton Réserver, couleur du site) ; écriture des grands titres = celle du NOM du salon.
   Branché après chaque monte() (changement de langue ou de style), comme menu-site.js. CSS : ecrin-vivant.css. */
(function () {
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SURTITRE = { presta: ["Le menu", "Mes <em>prestations</em>"], real: ["Mon travail", "Mes <em>réalisations</em>"], avis: ["Elles en parlent", null],
    moi: ["Qui suis-je", "À <em>propos</em>"], salon: ["Où me trouver", "Le <em>salon</em>"], visite: ["Comment ça marche", "Première <em>visite&nbsp;?</em>"],
    avant: ["Petit mot", "Avant votre <em>rendez&#8209;vous</em>"], savoir: ["Pratique", "Bon à <em>savoir</em>"], horaires: ["Quand venir", "Mes <em>horaires</em>"],
    acces: ["Accès", "Comment <em>venir</em>"], insta: ["Suivez-moi", "Sur <em>Instagram</em>"], faq: ["Vous vous demandez", null], offres: ["Les offres", null] };
  /* chaque rubrique est reconnue par ce qu'elle contient (pas par son titre : le site existe en 5 langues) */
  const QUOI = [["presta", ".tir,.onglets,.liste,.pk,.pc,.rowf,.pcard,.seg,.dz-p"], ["real", ".car,.unepar,.rmos,.cen,.flc,.vth,.dz-r"], ["avis", ".al,.ava,.al-tete"],
    ["moi", ".mots,.moi-q,.cit,.tape,.surphoto,.sign"], ["salon", ".cadre,.cadre2,.sal-tx,.sal-dg,.sal-rd,.salc2"], ["visite", "ol.visite"], ["avant", "ul.avant"],
    ["savoir", ".puce,.tuiles,.ronds,.tags,.flot"], ["horaires", ".infos,.hp,.planfond,.dz-i"], ["acces", "dl.acces"], ["insta", ".insta,.igprof,.ig-top,.ig3,.ig4"], ["faq", ".bul"], ["offres", ".tickets"]];

  /* 17/12 (Marie : « replacer ma photo » d'À propos) : la place choisie dans Personnaliser (BR.quiPos, « 50% 30% ») */
  const posMoi = ecran => { try { const p = typeof BR !== "undefined" && BR && BR.quiPos; if (p && /^\d{1,3}(\.\d+)?% \d{1,3}(\.\d+)?%$/.test(p)) ecran.style.setProperty("--moi-pos", p); else ecran.style.removeProperty("--moi-pos"); } catch (e) {} };
  window.ecrinPosMoi = () => document.querySelectorAll(".ecran").forEach(posMoi);
  function accent(ecran) {
    const btn = ecran.querySelector(".hent [data-res],.hent .he-btn") || ecran.querySelector("[data-res]"), h1 = ecran.querySelector(".hent h1,h1");
    /* la couleur d'accent : celle du bouton Réserver si elle est bien pleine (certains boutons sont « en verre », presque transparents),
       sinon la couleur des boutons du site (--btn), sinon la couleur du nom, sinon un brun foncé */
    const plein = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return false; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); const a = v.length > 3 ? v[3] : 1;
      const lum = (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255; return a > .6 && lum < .8; };
    const autres = [...ecran.querySelectorAll(".btns .plein,.onglets button.on,.hp .plein,.bouton,.pc-cat .on,.seg .on")].map(e => getComputedStyle(e).backgroundColor);
    const cands = [btn && getComputedStyle(btn).backgroundColor, ...autres, getComputedStyle(ecran).getPropertyValue("--btn").trim(), h1 && getComputedStyle(h1).color];
    const probe = document.createElement("i"); probe.style.cssText = "position:absolute;visibility:hidden"; ecran.appendChild(probe);
    const acc = cands.map(c => { if (!c) return ""; probe.style.color = ""; probe.style.color = c; return getComputedStyle(probe).color; }).find(plein); probe.remove();
    return acc || "#2A1B1E";
  }
  /* 23/12 (Marie : « Oui, corrige ») : la couleur du salon variait d'une ouverture à l'autre : elle était lue sur le bouton Réserver AVANT que hero-format.js
     lui donne sa couleur définitive, et jamais relue. On la relit dès que la couleur des boutons (--btn ou les classes du site) change, et une fois tout chargé. */
  const relit = ecran => { try { if (!ecran.isConnected || !ecran.classList.contains("ecrin")) return;
    const vu = ecran.style.getPropertyValue("--e-acc").trim(), b = ecran.querySelector(".hent [data-res],.hent .he-btn"); if (!vu || (b && getComputedStyle(b).backgroundColor === vu)) return;
    const a = accent(ecran); if (a === vu) return;
    ecran.style.setProperty("--e-acc", a); if (window.LGN_DESIGNS && LGN_DESIGNS.teinte) LGN_DESIGNS.teinte(ecran); if (window.LGN_CADEAU && LGN_CADEAU.reprend) LGN_CADEAU.reprend(ecran); } catch (e) {} };
  const suit = ecran => { if (ecran._eAcc) return; const cle = () => ecran.style.getPropertyValue("--btn") + "|" + ecran.className; let k = cle(), t = 0;
    ecran._eAcc = new MutationObserver(() => { const n = cle(); if (n === k) return; k = n; clearTimeout(t); t = setTimeout(() => relit(ecran), 60); });
    ecran._eAcc.observe(ecran, { attributes: true, attributeFilter: ["class", "style"] });
    const fin = () => [300, 2700].forEach(ms => setTimeout(() => relit(ecran), ms)); if (document.readyState === "complete") fin(); else addEventListener("load", fin, { once: true }); };
  function habille(ecran) {
    if (!ecran) return; posMoi(ecran); const DF = ecran.querySelector(".defile"); if (!DF) return;
    if (DF._ecrinAC) DF._ecrinAC.abort(); const AC = new AbortController(), sig = { signal: AC.signal, passive: true }; DF._ecrinAC = AC;
    (DF._ecrinIO || []).forEach(o => o.disconnect()); DF._ecrinIO = []; const IO = (f, o) => { const x = new IntersectionObserver(f, Object.assign({ root: DF }, o)); DF._ecrinIO.push(x); return x; };
    ecran.classList.add("ecrin");
    const fr = !ecran._lang || ecran._lang === "fr";
    const btn = ecran.querySelector(".hent [data-res],.hent .he-btn") || ecran.querySelector("[data-res]"), h1 = ecran.querySelector(".hent h1,h1"); ecran.style.setProperty("--e-acc", accent(ecran));
    if (h1) ecran.style.setProperty("--e-titre", getComputedStyle(h1).fontFamily);
    const secs = [...DF.querySelectorAll(":scope>.sec")];
    secs.forEach(s => { s.classList.remove(...[...s.classList].filter(c => c.startsWith("e-")));
      const q = QUOI.find(([, sel]) => s.querySelector(sel)); if (q) { s.classList.add("e-" + q[0]); s.dataset.ecrin = q[0]; } });
    /* titres : petit surtitre + grand titre dans l'écriture du nom */
    secs.forEach(s => { const t = s.querySelector(":scope>.ti,:scope>.ti3"); if (!t || t.querySelector(".e-tt")) return;
      const k = s.dataset.ecrin, sur = fr && SURTITRE[k] ? SURTITRE[k] : null;
      const brut = [...t.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim() || t.textContent.trim();
      t.classList.add("e-titre");
      t.innerHTML = `${sur ? `<small>${sur[0]}</small>` : ""}<span class="e-tt">${sur && sur[1] ? sur[1] : brut}</span>`; });
    /* prestations : une photo de ses réalisations sur chaque catégorie, le trait entre nom et prix, les lignes qui tombent à l'ouverture */
    const ph = [...ecran.querySelectorAll(".e-real img")].map(i => i.currentSrc || i.src).filter(Boolean);
    /* 19/12 nuit (Marie : « mes prestations : tes prestations et tes photos ») : elle choisit la photo de chaque famille (BR.photosFam, par nom),
       ou aucune ("") ; sinon une de ses réalisations comme avant */
    const PF = (typeof BR !== "undefined" && BR && BR.photosFam) || {};
    let FAMS = []; try { FAMS = D.presta.map(p => L.fr[p.cat] || p.cat); } catch (e) {}
    ecran.querySelectorAll(".e-presta .tir-h").forEach((h, i) => { const v = PF[FAMS[i]], src = typeof v === "string" ? v : ph.length ? ph[(i + 1) % ph.length] : ""; let im = h.querySelector(".e-vi");
      h.classList.toggle("e-sph", !src); if (!src) { if (im) im.remove(); return; }
      if (!im) { im = document.createElement("img"); im.className = "e-vi"; im.alt = ""; im.loading = "lazy"; h.prepend(im); } if (im.getAttribute("src") !== src) im.src = src; });
    ecran.querySelectorAll(".e-presta .pk-t").forEach(t => { if (t.querySelector(".x-trait")) return; const pp = t.querySelector(".pp"); if (pp) { const tr = document.createElement("i"); tr.className = "x-trait"; pp.before(tr); } });
    ecran.querySelectorAll(".e-presta .tir").forEach(tir => { if (tir._eMO) return; tir._eMO = new MutationObserver(() => { if (!tir.classList.contains("ouv")) return;
      tir.querySelectorAll(".pk-c").forEach((c, i) => { c.style.setProperty("--k", i); c.classList.remove("x-tombe"); void c.offsetWidth; c.classList.add("x-tombe"); }); }); tir._eMO.observe(tir, { attributes: true, attributeFilter: ["class"] }); });
    /* réalisations : la photo du milieu passe devant + « Je veux ces ongles » (ouvre la réservation) */
    const car = ecran.querySelector(".e-real .car");
    if (car) { car.querySelectorAll(":scope>img").forEach(im => { const w = document.createElement("span"); w.className = "x-cadre"; im.before(w); w.appendChild(im);
        const b = document.createElement("button"); b.type = "button"; b.className = "x-veux"; b.setAttribute("data-res", ""); b.innerHTML = fr ? "♡ Je veux ces ongles" : "♡ Book this look"; w.appendChild(b); });
      let at = false; const maj = () => { at = false; const c = car.scrollLeft + car.clientWidth / 2; let best = null, d = 1e9; [...car.children].forEach(p => { const m = Math.abs(p.offsetLeft + p.offsetWidth / 2 - c); if (m < d) { d = m; best = p; } }); [...car.children].forEach(p => p.classList.toggle("e-on", p === best)); };
      car.addEventListener("scroll", () => { if (!at) { at = true; requestAnimationFrame(maj); setTimeout(() => { if (at) maj(); }, 120); } }, sig); maj(); }
    /* bon à savoir : un symbole et un titre court par info */
    ecran.querySelectorAll(".e-savoir .puce").forEach(p => { if (p.querySelector(".e-sy")) return; const t = p.textContent.toLowerCase();
      const s = /parking|park/.test(t) ? "P" : /paiement|espèce|carte|pay|cash/.test(t) ? "€" : /toilette|toilet|wc/.test(t) ? "WC" : /fauteuil|accessible|wheelchair/.test(t) ? "FAUT" : /acompte|annul|retard|deposit|cancel/.test(t) ? "!" : "✦";
      const i = document.createElement("i"); i.className = "e-sy";
      /* 12/12 (D266) : plus d'étoile ✦ (symbole concurrent) : une coche */
      if (s === "✦") i.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'; else if (s === "FAUT") i.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="4" r="1.6" fill="currentColor"/><path d="M11 7v6h6l2 5"/><path d="M8.5 10.5a5.5 5.5 0 1 0 7 7"/></svg>'; else i.textContent = s;
      if (/^(pas |non |no )/.test(t.trim())) p.classList.add("e-non");
      const nodes = [...p.childNodes].filter(n => n.nodeType === 3), brut = nodes.map(n => n.textContent).join("").trim(), m = brut.match(/^([^:]+):\s*(.+)$/);
      const tit = m ? m[1].trim() : brut, det = m ? m[2].trim() : ""; nodes.forEach(n => n.remove());
      const lb = document.createElement("span"); lb.className = "e-lb"; lb.innerHTML = `<b>${tit.charAt(0).toUpperCase() + tit.slice(1)}</b>${det ? `<em>${det.charAt(0).toUpperCase() + det.slice(1)}</em>` : ""}`;
      p.prepend(lb); p.prepend(i); });
    { const ps = ecran.querySelectorAll(".e-savoir .puce"); if (ps.length) { ps[0].classList.add("e-prem"); ps[ps.length - 1].classList.add("e-der"); } }
    /* horaires : « Ouvert · encore 2 h 15 » en grand + la semaine en 7 pastilles (style avec la liste .infos) */
    const inf = ecran.querySelector(".e-horaires .infos");
    if (inf && !inf.querySelector(".e-sem")) { const H = [...inf.querySelectorAll(".h")];
      if (H.length === 7) { const J = H.map(h => { const s = h.querySelectorAll("span"); return { n: s[0].textContent.trim(), v: s[s.length - 1].textContent.trim(), auj: h.classList.contains("auj") }; });
        const fe = v => !/\d/.test(v), ia = Math.max(0, J.findIndex(j => j.auj)), ja = J[ia], hh = t => { const m = String(t).match(/(\d+)\s*h\s*(\d*)/); return m ? (+m[1]) + (+(m[2] || 0)) / 60 : null; };
        const pl = ja.v.split(/[–-]/).map(hh), now = new Date(), hn = now.getHours() + now.getMinutes() / 60, ferme = fe(ja.v), ouvert = !ferme && pl[0] != null && hn >= pl[0] && hn < pl[1];
        const debut = ja.v.split(/[–-]/)[0].trim(); let proch = ""; for (let k = 1; k <= 7; k++) { const j = J[(ia + k) % 7]; if (!fe(j.v)) { proch = `${k === 1 ? (fr ? "demain" : "tomorrow") : j.n.toLowerCase()} ${fr ? "à" : "at"} ${j.v.split(/[–-]/)[0].trim()}`; break; } }
        const reste = ouvert ? pl[1] - hn : 0, rh = Math.floor(reste), rm = Math.round((reste - rh) * 60);
        const etat = fr ? (ferme ? "Fermé aujourd'hui" : ouvert ? `Ouvert · encore ${rh ? rh + " h " + String(rm).padStart(2, "0") : rm + " min"}` : hn < pl[0] ? `Ouvre à ${debut}` : "Fermé pour aujourd'hui")
          : (ferme ? "Closed today" : ouvert ? "Open now" : hn < pl[0] ? `Opens at ${debut}` : "Closed for today");
        const sous = (ferme || (!ouvert && hn >= pl[1])) ? (fr ? "Réouverture " : "Reopens ") + proch : `${fr ? "Aujourd'hui" : "Today"} · ${ja.v}`;
        const sem = document.createElement("div"); sem.className = "e-sem";
        sem.innerHTML = `<div class="e-etat ${ouvert ? "e-ok" : ""}"><i></i><div><b>${etat}</b><span>${sous}</span></div></div><div class="e-pills">${J.map(j => `<div class="e-pi ${j.auj ? "e-auj" : ""} ${fe(j.v) ? "e-fe" : ""}"><small>${j.n.slice(0, 1)}</small><span>${fe(j.v) ? "—" : j.v.replace(/\s/g, "").replace(/[–-]/, "<br>")}</span></div>`).join("")}</div>`;
        inf.prepend(sem); inf.classList.add("e-a-sem"); } }
    /* (le voile qui se lève sur les grandes photos a été retiré : si le mouvement ne démarre pas, la photo resterait cachée) */
    /* les titres « vernis qui sèche » : chaque lettre devient nette au fil du doigt (et repart si on remonte) */
    if (!calme) { const tis = []; ecran.querySelectorAll(".e-titre .e-tt").forEach(sp => { if (sp.dataset.x) return; sp.dataset.x = 1;
        const w = document.createTreeWalker(sp, NodeFilter.SHOW_TEXT), ns = []; while (w.nextNode()) ns.push(w.currentNode); const ls = [];
        ns.forEach(n => { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(m => { if (!m) return; if (/^\s+$/.test(m)) { f.appendChild(document.createTextNode(m)); return; }
          const w = document.createElement("span"); w.className = "x-w"; [...m].forEach(c => { const i = document.createElement("i"); i.className = "x-l"; i.textContent = c; w.appendChild(i); ls.push(i); }); f.appendChild(w); }); n.replaceWith(f); });
        tis.push({ sp, ls }); });
      let at = false; const peint = () => { at = false; const h = DF.clientHeight, top = DF.getBoundingClientRect().top; tis.forEach(({ sp, ls }) => { const y = sp.getBoundingClientRect().top - top; if (y < -80 || y > h + 40) return;
          const k = Math.max(0, Math.min(1, (h * .88 - y) / (h * .33))); ls.forEach((l, i) => { const q = Math.max(0, Math.min(1, k * 1.6 - i / ls.length * .6));
            l.style.transform = q >= 1 ? "" : `translateY(${((1 - q) * 7).toFixed(1)}px) scaleY(${(1 + (1 - q) * .1).toFixed(3)})`; l.style.opacity = q >= 1 ? "" : (.35 + q * .65).toFixed(2); }); }); };
      DF.addEventListener("scroll", () => { if (!at) { at = true; requestAnimationFrame(peint); setTimeout(() => { if (at) peint(); }, 120); } }, sig); peint(); }
    /* appui : ce qu'on touche s'enfonce un peu */
    DF.addEventListener("pointerdown", e => { const c = e.target.closest(".pk-c,.tir-h,.x-veux"); if (!c) return; c.classList.add("x-appui"); const f = () => c.classList.remove("x-appui"); addEventListener("pointerup", f, { once: true }); addEventListener("pointercancel", f, { once: true }); }, sig);
    /* la pilule « Réserver » : apparaît une fois l'en-tête passé, se cache aux Horaires (qui ont leur bouton).
       17/12 (D325, Marie : « Je garde la A ») : c'est le MÊME bouton que celui du haut : même texte (« Prochain créneau : … » en entier,
       dans la langue du site), même couleur de fond et de texte (recopiées du bouton du haut, y compris les boutons pastel à texte foncé),
       centrée à la largeur de son texte ; plus de rond doré ni de flèche. */
    ecran.querySelectorAll(":scope>.x-pil").forEach(x => x.remove());
    const vraiSite = document.documentElement.classList.contains("public") || document.documentElement.classList.contains("vuappli");
    if (btn && vraiSite) {
      const p = document.createElement("button"); p.type = "button"; p.className = "x-pil"; p.setAttribute("data-res", "");
      p.innerHTML = btn.innerHTML; ecran.appendChild(p);
      const teinte = () => { const cs = getComputedStyle(btn), m = String(cs.backgroundColor).match(/rgba?\(([^)]+)\)/), v = m ? m[1].split(/[ ,\/]+/).filter(Boolean).map(Number) : [];
        if (m && (v.length < 4 || v[3] > .6)) { p.style.setProperty("--x-bg", cs.backgroundColor); p.style.setProperty("--x-c", cs.color); }
        else { p.style.removeProperty("--x-bg"); p.style.removeProperty("--x-c"); } };
      teinte();
      const hor = ecran.querySelector(".e-horaires");
      /* 21/12 soir (Marie : « quand je descends, il y a encore le bouton Réserver un créneau […] il va falloir que les téléphones s'adaptent
         pour que ce soit le carré avec marqué Réserver un créneau qui soit toujours là ») : UN SEUL « Réserver un créneau » à l'écran.
         1) À l'arrivée, l'en-tête se met à la hauteur de l'écran : si le carré dépasse en bas, ce qui est posé au-dessus de lui (la photo)
            rapetisse juste ce qu'il faut. Le carré ne change pas. Une photo seule dans son cadre est recadrée (elle garde sa largeur) ;
            une forme (cœur, médaillon, arche, téléviseur…) rapetisse en entier, sans se déformer. Si l'écran est vraiment trop petit pour
            garder une photo correcte, on ne touche à rien : la pilule prend le relais, comme avant.
         2) La pilule du bas n'apparaît qu'une fois le bouton du carré sorti par le haut (avant : dès qu'il n'était plus entier, on voyait les deux). */
      /* le calcul est dans pret.html (lgnSerre) : il passe dès le dessin du site, avant ce fichier, pour que rien ne bouge après l'arrivée */
      const ne = performance.now(), carre = [...(btn.closest(".hent") || ecran).children].find(c => c.contains(btn)), serre = () => { try { if (window.lgnSerre) window.lgnSerre(ecran); } catch (e) {} };
      serre();
      let at = false; const maj = () => { at = false; const top = DF.getBoundingClientRect().top, h = DF.clientHeight;
        const vu = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.top - top >= 0 && r.bottom - top <= h - 4; };
        /* le bouton du carré : « parti » = sorti par le haut (la cliente est descendue) ; « dessous » = encore sous l'écran, ou à peine
           entré (écran trop petit pour que l'en-tête tienne : la pilule le remplace, comme le 20/12, et s'efface dès qu'il entre pour de bon ;
           on attend la fin de son glissement d'arrivée) */
        const rb = btn.getBoundingClientRect(), parti = !(rb.height > 0) || rb.bottom - top <= 12, dessous = rb.top - top > h - 30 && (DF.scrollTop > 2 || performance.now() - ne > 1300);
        /* … et elle ne se cache aux Horaires que si LEUR bouton Réserver est vraiment à l'écran (avant : dès que le bas des horaires
           dépassait, la pilule disparaissait aussi en bas de page, Instagram, mentions légales, sans aucun bouton visible) */
        const passe = parti || dessous, auxH = hor ? [...hor.querySelectorAll("[data-res]")].some(vu) : false;
        const on = passe && !auxH && !ecran.querySelector(".resbar.on,.dock.on"); if (on) teinte(); p.classList.toggle("x-on", on); };   /* 21/12 : couleur reprise à chaque fois (le style du salon peut arriver après la 1re apparition : pilule bleue sous un bouton noir) */
      DF.addEventListener("scroll", () => { if (!at) { at = true; requestAnimationFrame(maj); setTimeout(() => { if (at) maj(); }, 120); } }, sig); maj();
      /* l'en-tête arrive en glissant et les écritures/photos finissent de charger : on revérifie un peu après, et quand l'écran change de taille
         (barre de Safari qui se replie, téléphone tourné) */
      [400, 1200, 1400, 2500].forEach(t => setTimeout(() => { serre(); maj(); }, t)); addEventListener("resize", () => requestAnimationFrame(() => { serre(); maj(); }), sig);
      /* 21/12 (essai en ligne, connexion lente) : la photo du haut arrive APRÈS ces vérifications, l'en-tête grandit et pousse le bouton
         sous l'écran sans que la page bouge → on surveille le bouton du haut (et ceux des Horaires) en continu : dès qu'il entre ou sort
         de l'écran, pour n'importe quelle raison (photo, écriture, note Google qui arrive), la pilule se met à jour. */
      try { const o = IO(() => requestAnimationFrame(maj), { threshold: [0, .5, .98, 1] }); o.observe(btn); if (hor) hor.querySelectorAll("[data-res]").forEach(x => o.observe(x)); } catch (e) {}
      try { const ro = new ResizeObserver(() => requestAnimationFrame(maj)); ro.observe(DF.firstElementChild || DF); DF._ecrinIO.push(ro); } catch (e) {}
      /* l'écriture du nom ou la note Google arrivent après coup et changent la hauteur du carré : pret.html remet l'en-tête à la bonne hauteur
         (lgnSerre, dans la même image) ; ici on met seulement la pilule à jour */
      try { if (carre) { const rc = new ResizeObserver(() => requestAnimationFrame(maj)); rc.observe(carre); DF._ecrinIO.push(rc); } } catch (e) {}
      /* le style du salon (couleur du bouton) arrive en changeant les classes de l'écran : la pilule reprend la couleur aussitôt */
      try { const mo = new MutationObserver(() => requestAnimationFrame(maj)); mo.observe(ecran, { attributes: true, attributeFilter: ["class", "style"] }); mo.observe(btn, { attributes: true, attributeFilter: ["class", "style"] }); DF._ecrinIO.push(mo); } catch (e) {} }
  }
  /* 16/12 (Marie : « l'écriture des titres est coupée » ; « quand on change l'écriture, féminine, feutre, rétro, il faut que ça change le reste ») :
     les grands titres (Mes prestations, Mes réalisations, Avis Google…) prennent TOUJOURS l'écriture du nom, même quand on la change dans
     Personnaliser (avant : seulement au 1er dessin du site, ils gardaient l'ancienne) ; et un titre trop large pour sa carte rapetisse
     juste ce qu'il faut (avant : les écritures larges coupaient le mot au bord). */
  /* 23/12 (Marie : « ça doit avoir la même écriture que mon prénom », puis « Oui, code-le ») : la réservation et les boutons « Réserver » suivent
     aussi l'écriture du nom. Posé sur l'écran ET sur le téléphone (la fenêtre de réservation, .rs, est à côté de l'écran, pas dedans).
     --e-t : la taille de cette écriture (la même que pour le nom, options-site.js). Les écritures trop fines ou trop chargées pour un bouton
     (les 118 regardées une par une) : le bouton garde l'écriture Loginail, les titres suivent quand même. */
  const BT_NON = "y2k relief contour3d artnouveau ballet chantduvent luxueuse imperiale lettredamour ruthie wanted akronim microbes doubletrait".split(" ");
  function suitNom(ecran, f) {
    const net = x => String(x).split(",")[0].replace(/["']/g, "").trim().toLowerCase();
    const p = ((window.LOGI_OPT || {}).POLICES || []).find(x => net(x[2]) === net(f)), t = p ? p[3] : 1, non = p && BT_NON.includes(p[0]);
    [ecran, ecran.closest(".tel")].forEach(z => { if (!z) return; const s = z.style, met = (n, v) => { if (s.getPropertyValue(n) !== String(v)) s.setProperty(n, v); };
      met("--e-titre", f); met("--e-t", t); met("--e-bt", non ? "LogiTitre,Jost,sans-serif" : f); met("--e-bw", non ? 700 : 400); met("--e-bs", (non ? 17 : Math.round(21 * t * 10) / 10) + "px"); });
    /* le bouton du haut et sa jumelle du bas : une seule ligne, on rapetisse juste ce qu'il faut */
    ecran.querySelectorAll(".hent .he-btn,.hbtn,.hf-res,.hc-resa,.hmg-btn,.x-pil").forEach(serreBt); }
  const serreBt = window.ecrinSerreBt = b => { b.style.removeProperty("font-size"); if (!b.clientWidth) return;
    let k = parseFloat(getComputedStyle(b).fontSize); for (let i = 0; i < 4 && b.scrollWidth > b.clientWidth + 1 && k > 13; i++) b.style.setProperty("font-size", (k = Math.max(13, k * b.clientWidth / b.scrollWidth - .3)) + "px", "important"); };
  function titres(ecran) {
    if (!ecran || ecran.hasAttribute("data-rideau")) return;
    const h1 = ecran.querySelector(".hent h1,h1"); if (h1) suitNom(ecran, getComputedStyle(h1).fontFamily);
    ecran.querySelectorAll(".e-titre .e-tt").forEach(t => { t.style.removeProperty("font-size"); const w = t.clientWidth; if (!w) return;
      const base = parseFloat(getComputedStyle(t).fontSize) || 31;
      for (let i = 0, f = base; i < 3 && t.scrollWidth > t.clientWidth + 1; i++) { f = Math.max(17, Math.floor(f * t.clientWidth / t.scrollWidth * 10) / 10 - .2); t.style.setProperty("font-size", f + "px"); } }); }
  const tousTitres = () => document.querySelectorAll(".ecran").forEach(e => { try { titres(e); } catch (err) {} });
  window.ecrinTitres = tousTitres;
  /* une écriture qui finit d'arriver change la largeur des titres : on recalcule */
  try { document.fonts.addEventListener("loadingdone", () => requestAnimationFrame(tousTitres)); } catch (e) {}
  { let tr = 0; addEventListener("resize", () => { clearTimeout(tr); tr = setTimeout(tousTitres, 120); }); }
  const habille0 = habille; habille = function (ecran) { habille0(ecran); try { titres(ecran); } catch (err) {} };
  window.ecrinVivant = habille;
  /* après chaque monte() (langue, style…) et aussi un peu plus tard (les rubriques ajoutées après coup) */
  const lance = e => { habille(e); suit(e); setTimeout(() => habille(e), 700); };
  if (typeof monte === "function") { const avant = monte; monte = function (ecran) { const r = avant.apply(this, arguments); try { lance(ecran); } catch (err) { console.warn(err); } return r; }; }
  document.querySelectorAll(".ecran").forEach(e => { if (e.querySelector(".defile .sec")) lance(e); });
})();
