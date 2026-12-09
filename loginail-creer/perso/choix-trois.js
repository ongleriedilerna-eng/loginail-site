/* 09/12 (Marie, D253 : « le Ton site est prêt avec les 3 propositions, c'est génial ») — FIN DE LA CRÉATION : « Ton site est prêt. »
   Personnaliser s'ouvre avec ?choix=1 : plus de réglages ni d'onglets ; en haut « Ton site est prêt. », au milieu SON site (sa photo, son nom, ses avis)
   déjà habillé d'un look, en bas 3 petits sites à toucher (Sirène gothique, Kromé au milieu, Piercings marine : choix de Marie, « mets le Kromé au milieu »),
   puis « C'est mon site » = le même chemin que « J'ai fini mon site » (perso-vrai.js : enregistré, puis renvoyé à l'appli).
   Le look change charms, fond, écriture et couleurs ; la photo reste la sienne. Tout le reste se change après, dans Mon site (Personnaliser).
   Kromé (« Mon look 7 », étoiles chromées) n'est pas dans looks-marie.js : sa recette vient de docs/looks-marie-sauvegarde/roue-6-7-7-2211.json. */
(() => {
  const Q = new URLSearchParams(location.search); if (Q.get("choix") !== "1") return;
  const P = window.Pilote; if (!P) return;
  document.documentElement.classList.add("choix3");
  const KROME = {"e": "xsusp", "f": "Étoiles chromées sur noir charbon", "p": "feutre", "co": "anthracite", "v": "noirb", "nc": "blanc", "bl": "verre", "lb": {"bl": "#e3e5e8", "nm": "#151515", "bt": null}, "c": ["piercingchainette", "coeurchrome", "coeurzebre", "lunettes", "lettrergothique", "saturne", "spirale", "montredigitale", "etoilechrome", "etoilefilante", "coeurbrise"], "pos": {"piercingchainette": [15.9, 83.1, 260, 2, 1], "coeurchrome": [80.2, 36.8, 44, -24, 1], "coeurzebre": [40.6, 59.8, 74, 2, 1], "lunettes": [74.5, 71.4, 74, 18, 1], "lettrergothique": [7.6, 77.3, 74, 0, 1], "saturne": [74.3, 77.2, 74, 6, 1], "spirale": [82.2, 83.2, 74, 0, 1], "montredigitale": [16, 43.1, 97, 127, 1], "etoilechrome": [2.3, 21.3, 74, 4, 1], "etoilefilante": [58.4, 17.4, 57, 19, -1], "coeurbrise": [-2.6, 66.9, 74, 2, 1]}, "et": [[28.1, 14.7, 34], [8.9, 81.4, 20], [88.7, 57.9, 15], [5.8, 33.9, 52], [75, 32.5, 20], [66, 13.2, 15], [32, 49.1, 34], [61.8, 52.3, 20], [26.8, 53.8, 15]], "n": "Kromé"};
  const CHOIX = [{ n: "Sirène gothique", img: 11 }, { n: "Kromé", img: 12, L: KROME }, { n: "Piercings marine", img: 3 }], DEPART = 1;
  const look = c => c.L || (window.LOOKS_MARIE || []).find(x => x.n === c.n);

  const css = document.createElement("style");
  css.textContent = `
  @font-face{font-family:LgnGS;src:url(../loginail-site/polices/GeneralSans-700.woff2) format("woff2");font-weight:700;font-display:swap}
  html.choix3 .haut,html.choix3 #reglages,html.choix3 #astuces,html.choix3 #vueCliente,html.choix3 #defileIndice,html.choix3 #ambiance,html.choix3 .ouvB{display:none!important}
  html.choix3,html.choix3 body{background:#EEF6FD!important}
  html.choix3 .app{display:flex!important;flex-direction:column;height:100dvh;background:#EEF6FD}
  html.choix3 .scene{flex:1;min-height:0;padding:10px 0 6px!important}
  .c3-haut{flex:none;text-align:center;padding:calc(var(--c3sat,env(safe-area-inset-top)) + 18px) 20px 0;color:#1C2B4B}
  .c3-logo{display:inline-flex;align-items:center;gap:8px}
  .c3-logo i{width:42px;height:22px;border-radius:11px;background:#1C2B4B;position:relative}
  .c3-logo i::after{content:"";position:absolute;right:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff}
  .c3-logo b{font:700 11px LgnGS,Jost,sans-serif;letter-spacing:.04em}
  .c3-haut h1{font:700 30px/1.1 LgnGS,Jost,sans-serif;letter-spacing:-.01em;margin:12px 0 0;color:#1C2B4B}
  .c3-bas{flex:none;padding:0 22px calc(env(safe-area-inset-bottom) + 18px);text-align:center;color:#1C2B4B;font-family:Jost,sans-serif}
  .c3-bas p{margin:0;font-size:15px;color:#6B7790}
  .c3-choix{display:flex;justify-content:center;gap:12px;margin:8px 0 14px}
  .c3-choix button{width:64px;height:104px;border-radius:12px;border:3px solid transparent;padding:0;overflow:hidden;background:#fff;cursor:pointer;
    box-shadow:0 4px 12px rgba(28,43,75,.14);transition:border-color .2s,transform .12s;-webkit-tap-highlight-color:transparent}
  .c3-choix button img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
  .c3-choix button.on{border-color:#1C2B4B}
  .c3-choix button:active,.c3-go:active{transform:scale(.96)}
  .c3-choix.occupe button{pointer-events:none}
  .c3-go{display:block;width:100%;max-width:420px;margin:0 auto;height:56px;border:0;border-radius:28px;background:#1C2B4B;color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;transition:transform .12s}
  .c3-go:disabled{opacity:.55}
  .c3-bas .c3-petit{margin-top:10px}
  /* petits iPhone (SE) : son site garde la place, le reste se fait petit */
  @media (max-height:700px){.c3-haut{padding-top:calc(var(--c3sat,env(safe-area-inset-top)) + 10px)}.c3-haut h1{font-size:24px;margin-top:6px}.c3-logo{display:none}
    .c3-choix{margin:6px 0 10px}.c3-choix button{width:46px;height:74px;border-radius:9px}.c3-go{height:50px;font-size:16px}.c3-bas .c3-petit{display:none}.c3-bas p{font-size:14px}}
  @media (prefers-reduced-motion:reduce){.c3-choix button,.c3-go{transition:none}}`;
  document.head.appendChild(css);
  /* dans l'appli (cadre), l'iPhone ne donne pas la place de l'encoche : l'appli la passe (?sat=, gardé par appli-pont.html) */
  { let sat = Q.get("sat"); try { if (sat == null) sat = sessionStorage.getItem("loginail-sat"); } catch (e) {} if (sat && +sat > 0) document.documentElement.style.setProperty("--c3sat", (+sat) + "px"); }

  const app = document.getElementById("app"), scene = document.getElementById("scene");
  scene.insertAdjacentHTML("beforebegin", `<div class="c3-haut"><span class="c3-logo"><i></i><b>LOGINAIL</b></span><h1>Ton site est prêt.</h1></div>`);
  scene.insertAdjacentHTML("afterend", `<div class="c3-bas"><p>Choisis celui que tu préfères :</p>
    <div class="c3-choix" id="c3choix">${CHOIX.map((c, i) => `<button type="button" data-c="${i}" class="${i === DEPART ? "on" : ""}" aria-label="${c.n}" aria-pressed="${i === DEPART}"><img src="../loginail-site/apercus-univers/look-roue-${c.img}.webp" alt=""></button>`).join("")}</div>
    <button type="button" class="c3-go" id="c3go" disabled>C’est mon site</button><p class="c3-petit">Tu pourras tout changer après.</p></div>`);
  const retaille = () => { try { if (typeof taille === "function") taille(); } catch (e) {} };
  requestAnimationFrame(retaille); setTimeout(retaille, 300); addEventListener("resize", () => setTimeout(retaille, 50));

  const quand = (test, max = 25000) => new Promise(ok => { const t0 = Date.now(), f = () => { let v = false; try { v = test(); } catch (e) {} if (v || Date.now() - t0 > max) return ok(v); setTimeout(f, 80); }; f(); });
  const enHaut = () => [0, 200, 600, 1200].forEach(t => setTimeout(() => { try { const b = P.D.querySelector(".defile") || P.D.scrollingElement; b.scrollTop = 0; } catch (e) {} }, t));
  /* un nom long (« Les ongles de Léa ») : un charm du look peut tomber sur le nom (les lunettes de Kromé, la grande spirale de Piercings marine).
     Rien ne doit cacher son nom : un charm qui recouvre plus d'un quart des lettres est retiré (les étoiles qui brillent restent). */
  function degageNom() { try { const box = P.D.querySelector(".defile") || P.D.scrollingElement, h1 = P.D.querySelector(".he-txt h1"); if (!box || !h1) return;
    const r = P.D.createRange(); r.selectNodeContents(h1); const t = r.getBoundingClientRect(), bx = box.getBoundingClientRect();
    if (!t.width) return; const T = { l: t.left - bx.left, t: t.top - bx.top + box.scrollTop, r: t.right - bx.left, b: t.bottom - bx.top + box.scrollTop };
    P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)").forEach(x => { const l = parseFloat(x.style.left), h = parseFloat(x.style.top), s = x._s || x.offsetWidth || 74;
      const w = Math.max(0, Math.min(l + s, T.r) - Math.max(l, T.l)), v = Math.max(0, Math.min(h + s, T.b) - Math.max(h, T.t));
      if (w * v > .25 * Math.min(s * s, (T.r - T.l) * (T.b - T.t))) x.remove(); }); } catch (e) {} }
  const zone = document.getElementById("c3choix"), go = document.getElementById("c3go");
  let enCours = Promise.resolve(), voulu = DEPART;
  function pose(i) { voulu = i;
    zone.querySelectorAll("button").forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-pressed", k === i); });
    enCours = enCours.then(async () => { if (voulu !== i) return; const L = look(CHOIX[i]); if (!L) return;
      zone.classList.add("occupe"); try { await appliqueLook(L); } catch (e) { console.warn(e); } enHaut(); await new Promise(r => setTimeout(r, 450)); degageNom(); zone.classList.remove("occupe"); });
    return enCours; }
  zone.addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (!b || b.classList.contains("on")) return; pose(+b.dataset.c); });
  go.onclick = async () => { go.disabled = true; await enCours; try { window.PUBLIER(); } catch (e) { go.disabled = false; } setTimeout(() => { go.disabled = false; }, 2500); };

  /* elle REVIENT sur une création pas finie (« Bon retour ») : son site garde SES choix, aucun look n'est posé tant qu'elle n'en touche pas un */
  let deja = false; try { const b = JSON.parse(localStorage.getItem("loginail-brouillon") || "null"); deja = !!(b && b.entete); } catch (e) {}
  if (deja) zone.querySelectorAll("button").forEach(b => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); });
  (async () => { if (!(await quand(() => P.pret && typeof appliqueLook === "function" && window.LOOKS_MARIE))) { go.disabled = false; return; }
    if (!deja) await pose(DEPART); retaille(); go.disabled = false; })();
})();
