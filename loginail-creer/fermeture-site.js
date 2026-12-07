/* ===== 07/12 · « Fermer et prévenir » (Marie : « On la garde ») =====
   Quand la pro ferme des jours dans l'appli (Planning › cadenas) et garde « Un message sur mon site »,
   l'appli range la fermeture dans les données du site : donnees.fermetures = [{ jours: ["2026-12-14", …], m: "" | "ma" | "ap" }].
   Ici : une bande en haut du site, pour les 6 styles et toutes les en-têtes, téléphone et ordinateur ;
   elle s'affiche jusqu'au dernier jour fermé, puis plus rien (rien à enlever à la main).
   Les clientes sont vouvoyées (D67). Même phrase que dans l'appli (modules/fermer-prevenir.js, texteSite). */
(function () {
  if (typeof BR === "undefined" || !BR || !Array.isArray(BR.fermetures)) return;
  const MO = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const p2 = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const deIso = s => { const [a, m, j] = String(s).split("-").map(Number); return new Date(a, m - 1, j); };
  const auj = new Date(); auj.setHours(0, 0, 0, 0); const a0 = iso(auj);
  const n1 = d => d.getDate() === 1 ? "1er" : d.getDate();
  const j = d => `${n1(d)} ${MO[d.getMonth()]}`;
  const quand = L => { if (L.length === 1) return "le " + j(L[0]);
    const suite = L.every((d, i) => !i || (d - L[i - 1]) <= 864e5 * 2.5), a = L[0], b = L[L.length - 1];
    if (suite) return a.getMonth() === b.getMonth() ? `du ${n1(a)} au ${j(b)}` : `du ${j(a)} au ${j(b)}`;
    if (L.length <= 4 && L.every(d => d.getMonth() === a.getMonth())) return "les " + L.slice(0, -1).map(n1).join(", ") + " et " + j(b);
    return `du ${j(a)} au ${j(b)}`; };
  const H = Array.isArray(BR.horaires) ? BR.horaires : [];
  const reprise = L => { const r = new Date(L[L.length - 1]); r.setDate(r.getDate() + 1);
    for (let k = 0; k < 7 && H[(r.getDay() + 6) % 7] === null; k++) r.setDate(r.getDate() + 1); return r; };
  const texte = (L, m) => { const dem = m === "ma" ? "le matin" : m === "ap" ? "l’après-midi" : "", enCours = L[0] <= auj;
    if (dem) return `Le salon ${enCours ? "est" : "sera"} fermé ${quand(L)}, ${dem}.`;
    if (enCours) return `Le salon est fermé ${L.length === 1 ? "aujourd’hui" : "jusqu’au " + j(L[L.length - 1])}. Réouverture le ${j(reprise(L))}.`;
    return `Le salon sera fermé ${quand(L)}. Pensez à réserver avant.`; };
  /* la fermeture qui vient en premier, pas encore finie */
  const F = BR.fermetures.map(f => ({ m: f && f.m, jours: ((f && f.jours) || []).filter(x => /^\d{4}-\d\d-\d\d$/.test(x) && x >= a0).sort() }))
    .filter(f => f.jours.length).sort((x, y) => x.jours[0].localeCompare(y.jours[0]))[0];
  if (!F) return;
  const MSG = texte(F.jours.map(deIso), F.m);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const css = document.createElement("style");
  css.textContent = `
.ecran>.fermeban{position:absolute;left:0;right:0;top:0;z-index:60;background:#1C2B4B;color:#fff;font:400 13.5px/1.4 Jost,sans-serif;letter-spacing:.01em;text-align:center;
  padding:calc(env(safe-area-inset-top,0px) + 10px) 18px 10px;text-wrap:balance;pointer-events:none}
html.iph .ecran>.fermeban{padding-top:46px}
.ecran.a-ferme>.defile{top:var(--fb-h,0px)}
.ecran.a-ferme>.fb-bas{translate:0 var(--fb-h,0px)}`;
  document.head.appendChild(css);

  /* les boutons posés en haut de l'écran (menu, langue, « Prendre rendez-vous »…) descendent sous la bande */
  const HORS = /^(defile|fermeban|voile|voileM|menu|feuille|grand|fiche|cookies|act|dk-panel|fab-menu|resbar|dock|dispo2|cta|mot|barre-nav|f100|fond-site|lm-voile|lm-pan|ile)$/;
  const pose = e => {
    let b = e.querySelector(":scope>.fermeban");
    if (!b) { b = document.createElement("div"); b.className = "fermeban"; b.setAttribute("role", "status"); b.innerHTML = esc(MSG); e.prepend(b); }
    /* la couleur de SES boutons (« Réserver un créneau ») : la bande va avec son site, quel que soit le style */
    const r = [...e.querySelectorAll("[data-res]")].find(x => x.offsetWidth && !/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(x).backgroundColor));
    if (r) { const c = getComputedStyle(r).backgroundColor, m = c.match(/[\d.]+/g) || [], l = m.length >= 3 ? (.299 * m[0] + .587 * m[1] + .114 * m[2]) : 0;
      if (!/^rgba\(.*,\s*0\.[0-8]\d*\)$/.test(c)) { b.style.background = c; b.style.color = l > 170 ? "#1E1C1B" : "#fff"; } }
    const h = b.offsetHeight; if (!h) return;
    if (e.style.getPropertyValue("--fb-h") !== h + "px") e.style.setProperty("--fb-h", h + "px");
    e.classList.add("a-ferme");
    [...e.children].forEach(x => { if (x === b || x.classList.contains("fb-bas") || [...x.classList].some(c => HORS.test(c))) return;
      const cs = getComputedStyle(x); if (cs.position !== "absolute" && cs.position !== "fixed") return;
      const t = parseFloat(cs.top); if (isFinite(t) && t < 140) x.classList.add("fb-bas"); });
  };
  const tout = () => document.querySelectorAll(".ecran").forEach(pose);
  /* monte() refait l'écran (langue, en-tête…) et le bouton menu arrive après : on repose la bande et on redescend les boutons du haut */
  new MutationObserver(() => { clearTimeout(tout.t); tout.t = setTimeout(tout, 60); }).observe(document.body, { childList: true, subtree: false });
  document.querySelectorAll(".ecran").forEach(e => new MutationObserver(() => { clearTimeout(tout.t); tout.t = setTimeout(tout, 30); }).observe(e, { childList: true }));
  tout(); setTimeout(tout, 400); setTimeout(tout, 1500);
  addEventListener("resize", () => { clearTimeout(tout.t); tout.t = setTimeout(tout, 100); });
  if (document.fonts) document.fonts.ready.then(tout);
})();
