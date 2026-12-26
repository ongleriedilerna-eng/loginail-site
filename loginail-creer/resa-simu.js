/* Simulation : la cliente réserve sur le site de sa prothésiste (pret.html?public, page « Simulation de A à Z »).
   1 la prestation → 2 le jour et l'heure (selon ses horaires) → 3 ses coordonnées → 4 l'acompte (faux paiement) → 5 c'est réservé.
   La vraie réservation en ligne viendra après ; ici rien n'est enregistré ni payé. */
(() => {
  let simu = false; try { simu = localStorage.getItem("loginail-simu") === "1"; } catch (e) {}
  /* 05/11 : depuis l'appli (« Voir mon site »), on peut réserver comme une cliente et le rendez-vous arrive dans l'agenda */
  if (/[?&]appli=2(&|$)/.test(location.search)) simu = true;
  /* 05/11 : le VRAI site (?s=…) : la réservation va dans le coffre de la prothésiste */
  const ONGLES = ["Naturels, rien dessus", "Rongés", "Une pose à retirer", "Abîmés ou cassants"];
  { const st = document.createElement("style"); st.textContent = `
    .rs .og{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
    .rs .og-c{position:relative;display:flex;align-items:center;min-height:54px;box-sizing:border-box;margin:0;padding:10px 36px 10px 14px;border:1px solid rgba(30,28,27,.14);border-radius:18px;background:#fff;color:#1E1C1B;font:400 14.5px/1.25 Jost;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;transition:background .18s,color .18s,border-color .18s,transform .12s}
    .rs .og-c:active{transform:scale(.96)}
    .rs .og-c.on{background:var(--rs);border-color:var(--rs);color:#F6F3EF}
    .rs .og-c .ac-ok{top:50%;bottom:auto;margin-top:-10px}
    .rs textarea.champ{display:block;border-radius:18px;resize:none;font:400 16px/1.4 Jost;min-height:58px}
    @media (prefers-reduced-motion:reduce){.rs .og-c{transition:none}.rs .og-c.on .ac-ok{animation:none}.rs .og-c.on .ac-ok path{animation:none;stroke-dashoffset:0}}`; document.head.appendChild(st); }
  const REEL = !!window.LOGI_SLUG; if (REEL) simu = true;
  const COFFRE = "https://scfhaombuptmrlkdhcsl.supabase.co/rest/v1/rpc/", CLE = "sb_publishable_lYx1ZH0k3EFrUhZ3v0W8gw_yhGPOhbq";
  const rpc = (f, corps) => fetch(COFFRE + f, { method: "POST", headers: { apikey: CLE, "Content-Type": "application/json" }, body: JSON.stringify(corps) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.message) || "erreur"); return j; });
  let OCC = {};
  /* 20/12 (D353) : les heures que la pro a mises « En prio » dans son Planning (table heures_prio, sql/81) ; [Date, …] */
  let PRIO = [];
  /* 22/11 (D97) : l'acompte payé par carte. CARTE = ce salon encaisse en ligne ; sinon, tout reste comme avant. */
  let CARTE = false, carteLue = null;
  /* 22/12 (D402, sql/86) : la carte en garantie. GARANTIE = ce salon la demande (réglage + Stripe prêt) : 0 € en réservant, prélevée seulement
     si elle ne vient pas ou annule trop tard, et seulement si la prothésiste le décide. Même calcul que le serveur (garantie_cents). */
  let GARANTIE = false;
  const garantieDe = p => { const g = BR.regles || {}; if (dispensee() || g.acompte !== false || g.protege !== "garantie" || !(+p > 0)) return 0;
    const m = String(g.garantie || "50 %"), n = parseFloat(m.replace(/[^\d.,]/g, "").replace(",", ".")); if (!(n > 0)) return 0;
    return (/%/.test(m) ? Math.round(p * Math.min(n, 100)) : Math.round(Math.min(n, p) * 100)) / 100; };
  const garantie = () => { const e = !REEL || GARANTIE ? garantieDe(R.prix) : 0; return e >= .5 ? e : 0; };
  const FONCTION = COFFRE.replace("/rest/v1/rpc/", "/functions/v1/acompte");
  const argent = corps => fetch(FONCTION, { method: "POST", headers: { apikey: CLE, "Content-Type": "application/json" }, body: JSON.stringify(corps) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.erreur) || "erreur"); return j; });
  if (!simu || !location.search.includes("public") || typeof BR === "undefined" || !BR) return;
  if (BR.resaCoupee && BR.resaCoupee.on) return;   /* 24/11 (sql/41) : réservation coupée par la pro : pas de réservation, « Prendre rendez-vous » ouvre ses moyens de contact (pret.html) */
  const tel = document.querySelector(".tel"); if (!tel) return;
  const encre = (typeof INKJ !== "undefined" && INKJ[BR.couleur]) || "#1E1C1B";
  /* 19/12 (Marie) : le fond de la réservation = la couleur claire de son site (avant : beige pour tous) */
  const nuance = (typeof INKN !== "undefined" && INKN[BR.couleur]) || "#F6F3EF";
  const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  /* 22/11 (sql/31) : le serveur reçoit ce que la cliente a VU (nom, prix, durée), pas seulement une place dans la liste */
  const vue = i => { const p = BR.prestations[i], brut = window.LOGI_NOMS_BRUTS && window.LOGI_NOMS_BRUTS[i]; const px = window.LOGI_PRIX_BRUTS;
    return { nom: (typeof brut === "string" ? brut : p.nom) ?? null, prix: (px && i in px ? px[i] : p.prix) ?? null, duree: p.duree ?? null, prixVu: prixDe(p, R.jour) == null ? null : +prixDe(p, R.jour) }; };   /* 23/12 (sql/87) : prixVu = le prix montré pour le jour choisi ; pas le bon = rien n'est réservé */
  /* 22/11 : sans prix = « Sur devis », comme sur le site (avant : « 0 € ») */
  const euros = n => n == null || n === "" ? "Sur devis" : `${(Number.isInteger(Math.round(n * 100) / 100) ? String(Math.round(n)) : (Math.round(n * 100) / 100).toFixed(2).replace(".", ","))} €`;
  /* 23/12 (Marie : les tarifs de janvier) : le prix suit la DATE DU RENDEZ-VOUS, comme le serveur (sql/87). Sans jour : le prix d'aujourd'hui. */
  const prixDe = (p, jour) => p.prix == null || p.prix === "" ? null : p.prixLe && jour && jour >= p.prixLe.le ? +p.prixLe.prix : p.prix;
  const K = window.LOGI_PRESTA;   /* 22/11 (D80) : texte, « à partir de », photos (prestations-detail.js) */
  /* 23/11 (D109-D110) : après la prestation, « Et avec ça ? » (les petits plus, même règle que l'appli : LOGI_PRESTA.estPlus).
     R.plus = { place: nombre d'ongles }, R.ordre = l'ordre où elle les a touchés. Le titre, la durée et le prix s'additionnent :
     « Pose + Chrome + Strass et bijoux ×3 » ; par ongle : prix × n, durée × arrondi supérieur(n / 2) (comme le serveur, sql/37). */
  const estPlus = p => !!(K && K.estPlus && K.estPlus(p));
  /* 17/12 (Marie) : une prestation « Pas sur mon site » (cachee: true, interrupteur de l'appli) n'est jamais montrée ni réservable ; les places (i) ne bougent pas */
  const vis = p => !!p && p.cachee !== true;
  /* 20/12 (Marie, D356) : « Par taille ». Chaque taille est une VRAIE prestation de la liste (tailleDe = le nom de la prestation, taille = « M »),
     avec son prix et sa durée : le serveur la vérifie comme les autres (sql/31). Les listes n'en montrent jamais ; la prestation touchée
     ouvre « Quelle longueur ? » (étape 1.2), puis la taille choisie est réservée comme une prestation normale. */
  const enfant = p => !!(p && p.tailleDe);
  const tailles = i => { const m = BR.prestations[i]; if (!m || enfant(m)) return [];
    const ordre = Array.isArray(m.tailles) ? m.tailles.map(t => t && t.n) : [], o = p => { const k = ordre.indexOf(p.taille); return k < 0 ? 99 : k; };
    return BR.prestations.map((p, k) => [p, k]).filter(([p]) => enfant(p) && vis(p) && p.tailleDe === m.nom).sort((a, b) => o(a[0]) - o(b[0]) || a[1] - b[1]).map(([, k]) => k); };
  /* 20/12 (Marie : « dans "Votre prestation", mets en premier les prestations que la prothésiste fait le plus ») : l'appli de la pro range
     dans le site l'ORDRE de ses prestations les plus faites ces 3 derniers mois (BR.populaires : des noms, jamais de chiffres) ;
     « Votre prestation » et « Une option avec ça ? » suivent cet ordre ; une prestation pas encore demandée garde sa place de la liste, après. */
  const parPop = I => { const m = new Map(); (Array.isArray(BR.populaires) ? BR.populaires : []).forEach((n, k) => { if (typeof n === "string" && !m.has(n)) m.set(n, k); });
    const r = i => { const n = BR.prestations[i] && BR.prestations[i].nom; return m.has(n) ? m.get(n) : 1e4 + i; };
    return I.slice().sort((a, b) => r(a) - r(b)); };
  const aBase = () => BR.prestations.some(p => vis(p) && !estPlus(p));
  const parOngle = p => !!(K && K.parOngle && K.parOngle(p));
  const offre = p => aBase() && !estPlus(p) && !(K.estDepose && K.estDepose(p)) && BR.prestations.some(p => vis(p) && estPlus(p));
  const dureePlus = (p, n) => (+p.duree || 10) * Math.ceil((n || 1) / 2);
  function calcule() {
    const b = R.p, l = [[b, 1]].concat((R.ordre || []).map(i => [BR.prestations[i], R.plus[i]]));
    R.nom = l.map(([p, n]) => p.nom + (n > 1 ? " ×" + n : "")).join(" + ");
    R.duree = (+b.duree || 60) + l.slice(1).reduce((s, [p, n]) => s + dureePlus(p, n), 0);
    const total = jour => l.every(([p]) => prixDe(p) == null) ? null : l.reduce((s, [p, n]) => s + (+prixDe(p, jour) || 0) * n, 0);
    R.prix = total(R.jour);
    const dates = l.map(([p]) => p.prixLe && p.prixLe.le).filter(Boolean).sort(); R.tarif = dates.length ? { le: dates[0], avant: total(), apres: total(dates[0]) } : null;
    R.acompte = acompteDe(R.prix);
    /* « à partir de » si une partie l'est (ou est sur devis) : le prix final peut monter */
    R.pv = { prix: R.prix, duree: R.duree, typePrix: l.some(([p]) => K.type(p) !== "fixe") ? "des" : "fixe" };
    return R;
  }
  const choisir = (p, i) => { nouv = { n: "", r: "" }; R = { i, p, plus: {}, ordre: [], offre: offre(p) }; return calcule(); };
  const duree = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}`;
  /* l'acompte choisi par la prothésiste (appli → « Bon à savoir ») */
  const acompteDe = prix => { const g = Object.assign({ acompte: true, montant: "15 €" }, BR.regles || {}); if (!g.acompte || !prix || dispensee()) return 0;
    const n = parseFloat(g.montant); return /%/.test(g.montant) ? Math.ceil(prix * n / 100) : Math.min(n, prix); };
  const cle = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const lis = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  /* les moments déjà pris : l'agenda de l'appli + les réservations déjà faites */
  const pris = date => { const k = cle(date); if (REEL) return OCC[k] || []; const o = (lis("loginail-occupe") || {})[k] || []; return o.concat((lis("loginail-resas") || []).filter(r => r.date === k).map(r => [r.heure, r.heure + (r.duree || 60)])); };
  const minutes = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const hm = n => `${Math.floor(n / 60)}h${String(n % 60).padStart(2, "0")}`;
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const css = document.createElement("style");
  css.textContent = `
  /* 14/12 (Marie : « c'est pas l'écriture Loginail ») : écriture de Loginail (D202) dans toute la réservation : titres en General Sans 700, texte en Jost normal (avant : Jost très fin) */
  @font-face{font-family:LogiTitre;font-style:normal;font-weight:700;src:url(../loginail-site/polices/GeneralSans-700.woff2) format("woff2");font-display:swap}
  .rs{position:absolute;left:11px;right:11px;top:11px;bottom:11px;border-radius:53px;overflow:hidden;z-index:95;pointer-events:none;font-family:Jost,sans-serif;color:#1E1C1B}
  html.public .rs,html:not(.iph) .rs{inset:0;border-radius:0}
  .rs .rv{position:absolute;inset:0;background:rgba(20,18,17,.42);opacity:0;transition:opacity .4s}
  .rs .rf{position:absolute;left:0;right:0;bottom:0;max-height:90%;overflow-y:auto;scrollbar-width:none;background:var(--rs-fond,#F6F3EF);border-radius:30px 30px 0 0;padding:12px 22px 28px;transform:translateY(105%);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .rs.on{pointer-events:auto}.rs.on .rv{opacity:1}.rs.on .rf{transform:none}
  /* 17/12 (Apple Design, Marie : « montre-moi avant, après ») : la fenêtre ne fait pas rebondir la page derrière quand on la tire */
  .rs .rf{overscroll-behavior:contain}
  .rs .poi{width:40px;height:5px;border-radius:3px;background:rgba(30,28,27,.2);margin:0 auto 10px}
  /* 17/12 : croix et « ‹ Retour » à 44 px de toucher (règle Apple), le rond gris reste de la même taille à l'œil */
  .rs .x{position:absolute;top:10px;right:12px;width:44px;height:44px;border:0;border-radius:50%;background:none;font:400 22px/1 Jost;cursor:pointer;color:#1E1C1B;isolation:isolate}
  .rs .x::before{content:"";position:absolute;inset:4px;border-radius:50%;background:rgba(30,28,27,.06);z-index:-1}
  .rs .ret{position:absolute;top:10px;left:8px;height:44px;padding:0 8px;border:0;background:none;font:400 14px Jost;cursor:pointer;color:#6B625C}
  /* 17/12 : à « Une option avec ça ? », « FACULTATIF » (un peu transparent) passait PAR-DESSUS « ‹ Retour » : le toucher ne marchait pas toujours */
  .rs .x,.rs .ret{z-index:3}
  /* 17/12 : chaque bouton répond SOUS le doigt (il s'enfonce un peu), plus de flash gris de l'iPhone */
  .rs button,.rs a,.rs label{-webkit-tap-highlight-color:transparent}
  .rs .pr,.rs .h button,.rs .go,.rs .apay,.rs .x,.rs .ret,.rs .att{transition:transform .1s ease-out,opacity .1s ease-out}
  .rs .pr:active,.rs .h button:active,.rs .go:active:not(:disabled),.rs .apay:active{transform:scale(.97)}
  .rs .x:active,.rs .ret:active{transform:scale(.9)}
  .rs .att:active{opacity:.55}
  .rs .simu{margin:4px auto 6px;width:max-content;font:400 10px Jost;letter-spacing:.2em;color:#6B625C;border:1px dashed rgba(30,28,27,.35);border-radius:999px;padding:6px 12px}
  .rs .kick{font:400 11px Jost;letter-spacing:.26em;color:#6B625C;margin-top:10px;text-align:center}
  .rs .nq{margin:7px 8px 14px;font-size:14.5px;line-height:1.4;text-align:left}.rs .nq b{font-weight:600}.rs .nq[hidden],.rs .rs-frais[hidden]{display:none!important}
  .rs .rs-frais b{font-weight:600}.rs .rs-frais2{display:block;margin-top:2px;color:#5D554E}   /* 21/12 (D381) : la 2e ligne de la phrase d'annulation, en gris */
  .rs h2{margin:6px 0 14px;letter-spacing:0;font:400 calc(31px*var(--e-t,.8))/1.15 var(--e-titre,LogiTitre,Jost);text-align:center;overflow-wrap:anywhere}   /* 23/12 (Marie) : l'écriture du nom du salon (posée par ecrin-vivant.js) ; prix, heures et champs restent en Jost */
  .rs .pr{width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;border:0;background:#fff;border-radius:18px;padding:16px 18px;margin-top:8px;cursor:pointer;font:400 15.5px Jost;color:#1E1C1B}
  .rs .pr small{display:block;font:400 12.5px Jost;color:#6B625C;margin-top:3px}
  .rs .pr b{font-weight:400;white-space:nowrap}
  /* 17/12 (D327) : « Le jour et l'heure » = les prochaines places (prochaines-places.js) ; la couleur du salon et le fond de la feuille */
  .rs{--pp:var(--rs);--pp-fond:var(--rs-fond,#F6F3EF)}
  .rs .pp-contact{margin-top:12px}
  .rs .h button.pp-on{background:var(--rs);border-color:var(--rs);color:#F6F3EF}
  .rs .mo{display:flex;align-items:center;justify-content:space-between;margin:0 -8px 4px}
  .rs .mo b{font:700 16px LogiTitre,Jost;color:#1E1C1B;letter-spacing:.02em;text-align:center}
  .rs .mo button{width:44px;height:44px;border:0;background:none;border-radius:50%;font:400 26px/1 Jost;color:#1E1C1B;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .2s,transform .12s}
  .rs .mo button:active{transform:scale(.9)}
  .rs .mo button:disabled{opacity:.2;cursor:default}
  .rs .h{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}
  .rs .h button{border:1px solid rgba(30,28,27,.18);background:#fff;border-radius:999px;padding:11px 0;font:400 14px Jost;cursor:pointer;color:#1E1C1B}
  @media (hover:hover) and (pointer:fine){.rs .h button:hover{border-color:var(--rs)}}   /* 17/12 : sur iPhone, le survol restait collé après le toucher */
  .rs .rien{font:400 14px Jost;color:#6B625C;text-align:center;padding:18px 0}
  .rs .pr.prd-r{display:block}
  .rs .prd-r .prd-n{display:block;font-weight:400;overflow-wrap:anywhere}
  .rs .prd-r>b{display:block;margin-top:3px;white-space:normal}
  .rs .prd-r .prd-m{font-weight:400}
  .rs .prd-r .prd-x{color:#5d554e;opacity:1}
  /* 22/11 (Marie, D80) : à la place de « Simulation », le rendez-vous qu'elle est en train de prendre */
  .rs .rdv{margin:50px 0 0;padding:12px 16px;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--rs);text-align:center;color:#1E1C1B;overflow-wrap:anywhere}
  .rs .rdv em{display:block;margin-bottom:5px;font:normal 400 10.5px Jost;letter-spacing:.2em;color:var(--rs)}
  .rs .rdv b{display:block;font:400 calc(23px*var(--e-t,.7))/1.2 var(--e-titre,LogiTitre,Jost);overflow-wrap:anywhere}
  .rs .rdv span{display:block;margin-top:3px;font:400 13px/1.35 Jost;color:#5d554e}
  .rs .rdv-ta{margin:54px 8px 0;font:500 19px/1.3 Jost;letter-spacing:0;text-align:center;text-wrap:balance;color:inherit;opacity:1}.rs .rdv-ta b{font-weight:600;white-space:nowrap}.rs .rdv-ta+.rdv{margin-top:12px}   /* 23/12 (Marie : « trop petit, hors cadre, en haut ») : le tarif de janvier */
  .rs .rdv .rdv-q{font-size:14.5px;color:#1E1C1B}
  .rs .rdv+.kick{margin-top:14px}
  .rs .petit.prix-note{margin:0 4px 4px;font-weight:400;color:#5d554e}
  .rs .recap+.petit.prix-note{margin-top:10px}
  .rs .champ{width:100%;margin-top:10px;border:1px solid rgba(30,28,27,.25);border-radius:999px;padding:14px 18px;background:#fff;font:400 16px Jost;color:#1E1C1B;outline:none}
  .rs .deux{display:flex;gap:10px}
  /* 14/12 (idées des vidéos, Marie : « Oui, la réservation ») : le nom AU-DESSUS du champ ; bouton jamais grisé : il dit ce qui manque */
  .rs .deux>div{flex:1;min-width:0}
  .rs .rs-lab{display:block;margin:12px 8px -4px;font:400 13px/1.3 Jost;color:#5d554e}
  .rs .rs-lab small{font-size:12px;font-weight:400;color:#8a8076}
  .rs .champ.faux{border-color:#B4474F;box-shadow:0 0 0 1px #B4474F}
  .rs label.faux input{border-color:#B4474F;box-shadow:0 0 0 1px #B4474F}
  .rs .rs-err{margin:8px 8px 0;font:400 13.5px/1.4 Jost;color:#A03A44}
  @keyframes rsTremble{0%,100%{transform:none}20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
  .rs .tremble{animation:rsTremble .32s ease-out}
  @media (prefers-reduced-motion:reduce){.rs .tremble{animation:none}}
  .rs .recap{background:#FBF9F6;border-radius:20px;padding:6px 18px;margin-top:4px}
  .rs .recap div{display:flex;justify-content:space-between;gap:12px;padding:11px 0;font:400 14.5px Jost}.rs .recap div+div{border-top:1px solid rgba(30,28,27,.1)}
  .rs .recap b{font-weight:400;text-align:right}
  .rs label{display:flex;gap:12px;align-items:flex-start;margin-top:14px;font:400 13.5px/1.5 Jost;color:#5d554e;cursor:pointer}
  .rs label input{appearance:none;-webkit-appearance:none;flex:none;width:22px;height:22px;border:1.4px solid #1E1C1B;border-radius:7px;margin:0;display:grid;place-items:center;cursor:pointer}
  .rs label input:checked{background:#1E1C1B}
  .rs label input:checked::after{content:"";width:9px;height:5px;border-left:1.6px solid #F6F3EF;border-bottom:1.6px solid #F6F3EF;transform:rotate(-45deg) translate(1px,-1px)}
  .rs .go{width:100%;margin-top:16px;border:0;border-radius:999px;padding:13px;min-height:54px;background:var(--rs);color:#F6F3EF;font:var(--e-bw,700) var(--e-bs,17px)/1.2 var(--e-bt,LogiTitre,Jost);white-space:nowrap;cursor:pointer}
  .rs .go:disabled{opacity:.35;cursor:default}
  .rs .pp-go{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:14px;border:0;border-radius:999px;padding:15px;background:#FFC439;color:#111;font:500 16px Jost;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
  .rs .pp-go:active{transform:scale(.97)}
  .rs .pp-mot{font:italic 700 17px/1 Verdana,Arial,sans-serif;color:#003087}.rs .pp-mot em{font-style:italic;color:#009CDE}
  .rs .pp-etape{margin:14px 0 4px;padding:16px;border-radius:18px;background:#FAF7F2;text-align:left}
  .rs .pp-etape b{display:block;font:500 16px/1.3 Jost;color:#1e1c1b}
  .rs .pp-etape p{margin:6px 0 0;font:400 13.5px/1.45 Jost;color:#5d554e}
  @media (prefers-reduced-motion:reduce){.rs .pp-go{transition:none}}
  .rs .apay{width:100%;margin-top:16px;border:0;border-radius:999px;padding:15px;background:#000;color:#fff;font:500 19px -apple-system,system-ui,sans-serif;cursor:pointer}
  .rs .ou{display:flex;align-items:center;gap:12px;margin:14px 0 0;font:400 12.5px Jost;color:#8a8076}.rs .ou::before,.rs .ou::after{content:"";flex:1;height:1px;background:rgba(30,28,27,.15)}
  .rs .chg{margin:0 0 6px;padding:14px 16px;border-radius:18px;background:#F6E4E2;color:#7E2F2F;text-align:center;font:400 14px/1.45 Jost;overflow-wrap:anywhere}
  .rs .chg b{display:block;margin-bottom:3px;font:500 15.5px/1.35 Jost}
  .rs .petit{margin:12px 4px 0;text-align:center;font:400 12.5px/1.5 Jost;color:#8a8076}
  /* 07/12 (Marie : « il faut leur vrai e-mail ») : faute de frappe proposée sous l'e-mail, et l'adresse relue sur « On confirme ? » */
  .rs .rs-sugg{margin:8px 6px 0;font:400 13.5px/1.4 Jost;color:#3d3631}
  .rs .rs-sugg button{all:unset;cursor:pointer;font-weight:600;color:#1f1a17;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
  /* 11/12 (Marie : « revoir la prise de rdv après Continuer », « pas en ticket », « c'est bien d'avoir la maps exacte ») :
     plus d'étape « On confirme ? » ; « C'est réservé » = le jour, l'heure en grand, puis le plan exact et l'adresse */
  .rs .fin-map{height:150px;margin:18px 0 0;border-radius:18px;overflow:hidden;background:#e9e5df;position:relative}
  .rs .fin-map .maplibregl-ctrl-attrib{font-size:8.5px}
  /* 11/12 (Marie : « Je garde F ») : « C’est réservé, Léa ! On vous attend <date> pour votre … » */
  .rs .ff{text-align:center;margin-top:4px;font:400 17px/1.5 Jost;color:#1E1C1B;padding:0 6px}
  .rs .ff b{display:block;font:700 22px/1.3 LogiTitre,Jost;color:var(--rs);margin:4px 0}.rs .ff small{display:block;font:400 13.5px Jost;color:#6B625C;margin-top:4px}
  .rs .fin-map{touch-action:none}.rs .fin-map .lpoint{cursor:pointer;transition:transform .15s ease-out}.rs .fin-map .lpoint:active{transform:scale(.88)}
  .rs .fin-go{display:inline-block;margin-top:8px;padding:7px 16px;border-radius:99px;box-shadow:inset 0 0 0 1.5px var(--rs);color:var(--rs);font:500 12px Jost;letter-spacing:.14em;text-transform:uppercase;text-decoration:none}
  .rs .fin-go:active{transform:scale(.96)}
  .rs .fin-a{text-align:center;margin-top:10px;font:400 14px/1.45 Jost}.rs .fin-a b{display:block;font-weight:500}.rs .fin-a small{display:block;font-weight:400;color:#6B625C}
  /* 14/12 (Marie : « les filles vont screen leurs rdv », « pour pas avoir de ah je savais pas ») : le règlement du salon juste sous le rendez-vous, dans la même capture d'écran */
  .rs .fin-r{margin:14px 2px 0;padding:12px 16px 8px;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 1px rgba(30,28,27,.12);text-align:left}
  .rs .fin-r h3{margin:0 0 4px;font:700 15px/1.3 LogiTitre,Jost;color:#1E1C1B}
  .rs .fin-r p{display:flex;gap:10px;align-items:flex-start;margin:0;padding:5px 0;font:400 14px/1.35 Jost;color:#1E1C1B;border-top:1px solid rgba(30,28,27,.07)}
  .rs .fin-r p:first-of-type{border-top:0}
  .rs .fin-r i{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:600 10px Jost;font-style:normal;color:var(--rs);box-shadow:inset 0 0 0 1.3px var(--rs);margin-top:-1px}
  .rs .rs-mail{margin:14px 4px 0;text-align:center;font:400 14px/1.5 Jost;color:#3d3631}
  .rs .rs-mail b{font-weight:600;color:#1f1a17;overflow-wrap:anywhere}
  .rs .rs-mail button{all:unset;cursor:pointer;margin-left:8px;font-weight:500;color:#1f1a17;text-decoration:underline;text-underline-offset:3px;padding:6px 2px}
  /* 07/12 (Marie) : la phrase de l'e-mail de confirmation plus foncée, l'adresse en gras, pour qu'elle pense à regarder ses mails */
  .rs .petit.pmail{font-size:14px;font-weight:400;color:#3d3631}
  .rs .petit.pmail b{font-weight:600;color:#1f1a17;overflow-wrap:anywhere}
  /* 22/12 (Marie : « il faut que ça tape à l'œil », puis « en plus fin, tout en bas ») : Gmail range souvent ce mail dans « Promotions »,
     et c'est le seul endroit où la cliente a son lien pour annuler. Un carré plein, dans la couleur du salon (à peine foncée : les couleurs claires restent lisibles) */
  .rs .mel{--m:var(--rs);margin:14px 0 2px;padding:15px 16px 17px;border-radius:20px;background:var(--m);color:#fff;text-align:center}
  @supports (color:color-mix(in srgb,red,red)){.rs .mel{--m:color-mix(in srgb,var(--rs) 91%,#000)}}
  .rs .mel p{margin:0;font:400 14.5px/1.4 Jost;overflow-wrap:anywhere}
  .rs .mel .mel-q{margin:8px 0 1px;font:500 23px/1.25 Jost}
  .rs .mel .mel-o{margin-bottom:9px;font-size:17px;line-height:1.6}.rs .mel-o span{white-space:nowrap}
  .rs .mel b{padding:0 8px 1px;border-radius:8px;background:#fff;color:var(--m);font-weight:500}
  @media (max-width:350px){.rs .mel{padding-left:10px;padding-right:10px}.rs .mel .mel-o{font-size:16px}}
  .rs .att{display:block;width:100%;margin:16px 0 0;border:0;background:none;font:400 13.5px/1.5 Jost;color:#5d554e;text-align:center;cursor:pointer}
  .rs .att u{text-decoration-color:rgba(30,28,27,.35);text-underline-offset:3px;white-space:nowrap}   /* 11/12 (Marie : « ça fait coupé ») : le lien sur sa ligne, jamais coupé */
  .rs .complet{background:#fff;border-radius:20px;padding:18px 18px 4px;margin-top:8px;text-align:center;font:400 14.5px/1.5 Jost;color:#5d554e}
  .rs .complet b{display:block;font:700 17px LogiTitre,Jost;color:#1E1C1B;margin-bottom:4px}
  .rs .place{background:#fff;border-radius:20px;padding:14px 18px;margin:4px 0 6px;text-align:center;font:400 14px/1.45 Jost;color:#5d554e;box-shadow:inset 0 0 0 1.5px var(--rs)}
  .rs .place small{display:block;font:400 10.5px Jost;letter-spacing:.22em;color:var(--rs);margin-bottom:4px}
  .rs .place b{display:block;font:700 18px/1.25 LogiTitre,Jost;color:#1E1C1B;margin-bottom:2px}
  .rs .ac{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}
  .rs .ac-c{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0;min-height:84px;box-sizing:border-box;margin:0;padding:12px;border:1px solid rgba(30,28,27,.12);border-radius:18px;background:#fff;color:#1E1C1B;font:400 14.5px Jost;text-align:left;cursor:pointer;transition:background .18s,color .18s,border-color .18s,transform .12s;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
  .rs .ac-c:active{transform:scale(.96)}
  .rs .ac-c{justify-content:flex-end}   /* 07/12 (Marie) : les emoji des petits plus restent dans l'appli de la pro, jamais sur le site des clientes */
  .rs .ac-c b{display:block;font-weight:400;line-height:1.2;overflow-wrap:anywhere}
  .rs .ac-c small{display:block;margin-top:3px;font:400 12.5px Jost;color:#6B625C}
  .rs .ac-c.on{background:var(--rs);border-color:var(--rs);color:#F6F3EF}
  .rs .ac-c.on small{color:rgba(246,243,239,.8)}
  /* 14/12 (idées des vidéos, Marie : « Oui, les options ») : une option choisie = la couleur ET une coche (pas seulement une couleur) ;
     la coche arrive avec un petit ressort et se dessine, en bas à droite à côté du prix (en haut à droite : le + / − des options « par ongle ») */
  .rs .ac-ok{position:absolute;right:10px;bottom:11px;width:20px;height:20px;border-radius:50%;background:#F6F3EF;color:var(--rs);display:grid;place-items:center;opacity:0;transform:scale(.4);pointer-events:none}
  .rs .ac-ok path{stroke-dasharray:20;stroke-dashoffset:20}
  .rs .ac-c.on .ac-ok,.rs .og-c.on .ac-ok{opacity:1;transform:none;transition:opacity .12s;animation:rsOk .45s linear(0,.058,.193,.358,.523,.67,.791,.884,.951,.995,1.021,1.034,1.038,1.037,1.032,1.025,1.019,1.013,1.008,1.005,1.002,1) both}
  .rs .ac-c.on .ac-ok path,.rs .og-c.on .ac-ok path{animation:rsCoche .3s cubic-bezier(.3,0,.2,1) .12s forwards}
  @keyframes rsOk{from{transform:scale(.4)}to{transform:none}}
  @keyframes rsCoche{to{stroke-dashoffset:0}}
  @media (prefers-reduced-motion:reduce){.rs .ac-c.on .ac-ok{animation:none}.rs .ac-c.on .ac-ok path{animation:none;stroke-dashoffset:0}}
  .rs .ac-n{display:none;position:absolute;right:6px;top:6px;align-items:center;gap:2px}
  .rs .ac-c.on .ac-n{display:flex}
  .rs .ac-n u{position:relative;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center;text-decoration:none;font:400 18px/1 Jost}
  .rs .ac-n u::before{content:"";position:absolute;inset:-6px}   /* 17/12 : 44 px de toucher, le rond reste petit */
  .rs .ac-n em{min-width:16px;font:normal 400 14px Jost;text-align:center}
  .rs .ac .ac-c.autre{display:none}
  .rs .ac.tout .ac-c.autre{display:flex;animation:rs-ap .25s ease both}
  @keyframes rs-ap{from{opacity:0;transform:scale(.92)}}
  .rs .ac.tout+.att{display:none}
  .rs .avec{margin:-6px 0 10px;text-align:center;font:400 13.5px/1.45 Jost;color:#5d554e;overflow-wrap:anywhere}
  .rs .ac-bas{position:sticky;bottom:-28px;z-index:2;margin:16px -22px -28px;padding:12px 22px 28px;background:var(--rs-fond,#F6F3EF);box-shadow:0 -10px 20px -14px rgba(30,28,27,.25)}
  .rs .ac-bas .go{margin-top:0}
  .rs .ac-tot{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:10px;font:400 13.5px/1.35 Jost;color:#5d554e}
  .rs .ac-tot span{min-width:0;overflow-wrap:anywhere}
  .rs .ac-tot b{flex:none;display:inline-block;font:500 17px Jost;color:#1E1C1B;transition:transform .2s}
  .rs .ac-tot b.saute{transform:scale(1.15)}
  .rs .recap .rs-l span{min-width:0;overflow-wrap:anywhere}
  .rs .recap .rs-t{font-weight:400}.rs .recap .rs-t b{font-weight:500}
  @media (prefers-reduced-motion:reduce){.rs .ac-c,.rs .ac-tot b{transition:none}.rs .ac.tout .ac-c.autre{animation:none}}
  /* 20/12 : les options en LIGNES dans un bloc blanc (avant : des cases sur 2 colonnes, un mur dès 8 options) */
  .rs .ac{display:flex;flex-direction:column;gap:0;margin-top:4px;border:1px solid rgba(30,28,27,.12);border-radius:18px;background:#fff;overflow:hidden}
  .rs .ac-c{flex-direction:row;align-items:center;justify-content:flex-start;gap:10px;min-height:52px;padding:8px 12px 8px 16px;border:0;border-top:1px solid rgba(30,28,27,.08);border-radius:0;background:#fff;color:#1E1C1B;font:400 15px/1.25 Jost}
  .rs .ac>.ac-c:first-of-type{border-top:0}
  .rs .ac-c:active{transform:none;background:rgba(30,28,27,.04)}
  .rs .ac-c .ac-nm{flex:1;min-width:0;overflow-wrap:anywhere}
  .rs .ac-c small{flex:none;margin:0;font:400 13.5px Jost;color:#6B625C}
  .rs .ac-c.on{background:color-mix(in srgb,var(--rs) 7%,#fff);border-color:rgba(30,28,27,.08);color:#1E1C1B}
  .rs .ac-c.on small{color:#6B625C}
  .rs .ac-c.on .ac-nm{font-weight:500}
.rs .dm-adr{margin-top:14px;text-align:left}.rs .dm-ret{min-height:1.4em;margin:8px 2px 0;text-align:left;line-height:1.4}.rs .dm-ret.dm-non,.rs .ac-tot .dm-non{color:#A04A4A}.rs .rdv .rdv-dm{display:block;margin-top:3px}   /* 20/12 (D360) : à domicile */
  .rs .ac-c .ac-ok{position:static;flex:none;box-sizing:border-box;width:24px;height:24px;opacity:1;transform:none;border:1.5px solid rgba(30,28,27,.22);background:transparent;color:#F6F3EF}
  .rs .ac-c.on .ac-ok{border-color:var(--rs);background:var(--rs)}
  .rs .ac-c .ac-n{position:static;flex:none}
  .rs .ac-c .ac-n u{background:rgba(30,28,27,.07)}
  .rs .ac .ac-c.ac-cache,.rs .ac.tout .ac-c.ac-cache{display:none}
  .rs .ac-q{display:none;box-sizing:border-box;width:calc(100% - 20px);height:42px;margin:10px;padding:0 12px;border:1px solid rgba(30,28,27,.14);border-radius:12px;background:#fff;font:400 16px Jost;color:#1E1C1B;outline:0}
  .rs .ac.tout .ac-q{display:block}
  .rs .ac-rien{margin:12px 16px;font:400 14px Jost;color:#6B625C}
  .rs .ac-rien[hidden]{display:none}
  .rs .ok{width:64px;height:64px;border-radius:50%;background:var(--rs);margin:16px auto 0;display:grid;place-items:center}
  .rs .ok::after{content:"";width:22px;height:11px;border-left:2px solid #F6F3EF;border-bottom:2px solid #F6F3EF;transform:rotate(-45deg) translate(2px,-3px)}`;
  document.head.append(css);
  tel.insertAdjacentHTML("beforeend", `<div class="rs" id="rs" style="--rs:${encre};--rs-fond:${nuance}"><div class="rv" data-rx></div><div class="rf" id="rf"></div></div>`);
  const rs = document.getElementById("rs"), rf = document.getElementById("rf");
  /* 07/12 (Marie : « il faut leur vrai e-mail ») : e-mail obligatoire et bien formé ; faute de frappe sur une boîte connue = on propose la bonne ;
     sur « On confirme ? », l'adresse relue en gras avec « Modifier ». Rien n'est corrigé sans qu'elle touche. */
  const mailOk = v => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);
  const BOITES = ["gmail.com", "hotmail.fr", "hotmail.com", "yahoo.fr", "yahoo.com", "outlook.fr", "outlook.com", "icloud.com", "me.com", "live.fr", "live.com", "msn.com", "orange.fr", "wanadoo.fr", "free.fr", "sfr.fr", "neuf.fr", "laposte.net", "bbox.fr", "aol.com", "gmx.fr", "gmx.com", "protonmail.com", "proton.me", "ymail.com", "googlemail.com", "hotmail.be", "outlook.be", "live.be", "skynet.be", "yahoo.be"];
  const ecart = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : 99);
    return d[a.length][b.length]; };
  const proposeMail = v => { const m = /^([^\s@]+)@([^\s@]+)$/.exec(v.trim().toLowerCase()); if (!m) return "";
    const dom0 = m[2].replace(/,/g, ".").replace(/\.+$/, ""), dom = ({ "gmail.fr": "gmail.com", "icloud.fr": "icloud.com", "gmail.co": "gmail.com" })[dom0] || dom0; if (BOITES.includes(dom)) return dom === m[2] ? "" : `${m[1]}@${dom}`;
    let mieux = "", min = 3; BOITES.forEach(b => { const e = ecart(dom, b); if (e < min) { min = e; mieux = b; } });
    return mieux ? `${m[1]}@${mieux}` : ""; };
  const mel = a => `<div class="mel"><p>On vous envoie un e-mail ${a ? `à ${esc(a)}` : "de confirmation"}</p><p class="mel-q">Pas reçu&nbsp;?</p><p class="mel-o">Regardez dans <b>Promotions</b> <span>ou dans vos <b>spams</b></span></p><p>Votre lien pour annuler est dedans.</p></div>`;
  const mailLigne = () => R.email ? `<p class="rs-mail">La confirmation sera envoyée à <b>${esc(R.email)}</b><button data-modmail>Modifier</button></p>` : "";
  function majSugg() { const c = rf.querySelector("#re"), z = rf.querySelector(".rs-sugg"); if (!c || !z) return;
    const v = c.value.trim(), p = v.includes("@") && /[.,][a-z]{2,}$/i.test(v) ? proposeMail(v) : "";
    /* même texte = on ne touche à rien : sinon le bouton est remplacé entre l'appui et le relâché, et le toucher se perd */
    const h = p && p !== v.toLowerCase() ? `Vous vouliez dire <button data-sugg="${esc(p)}">${esc(p)}</button> ?` : v && !mailOk(v) && document.activeElement !== c ? "Cette adresse e-mail n’est pas complète." : "";
    if (z.innerHTML !== h) z.innerHTML = h; z.hidden = !h; }
  let R = {}, etape = 1, jourChoisi = null, att = 0, preplus = null;   /* att : 0 = non, 1 = formulaire liste d'attente, 2 = « C'est noté » */
  /* 15/12 (Marie, sql/64) : « Qui peut réserver en ligne ? » → « Seulement mes clientes » (BR.resaClientes, relu à chaque ouverture).
     Avant tout, « Votre numéro » : numéro dans la Clientèle de la pro → elle réserve comme d'habitude (numéro déjà rempli) ;
     sinon « Vous êtes nouvelle ? » : prénom + numéro → une DEMANDE arrive dans l'appli de la pro (rien n'est réservé).
     ident : 0 = rien, 1 = « Votre numéro », 2 = « Vous êtes nouvelle ? », 3 = « C'est envoyé ». numOk = le numéro accepté (gardé le temps de la visite). */
  let ident = 0, numOk = "";
  /* 17/12 (D327) : « Le jour et l'heure ». vueJ : "liste" (les prochaines places) ou "cal" (« Choisir une autre date ») ;
     nbJ : combien de jours montrés (+4 avec « Voir les jours suivants ») ; ouvH : les jours dépliés (« N autres horaires ») ;
     scrollJ : où elle était dans la liste quand elle a touché une heure (Retour depuis « Vos coordonnées » la remet là) */
  let vueJ = "liste", nbJ = 4, vuDeja = 4, ouvH = {}, scrollJ = 0, sensMois = 0, aideAtt = false, vueSig = null, vueDur = null;
  const NUMK = "loginail-num-" + (window.LOGI_SLUG || "");
  try { numOk = sessionStorage.getItem(NUMK) || ""; } catch (e) {}
  const clientesSeul = () => REEL && BR.resaClientes === true;
  const garde = n => { numOk = n; try { if (n) sessionStorage.setItem(NUMK, n); else sessionStorage.removeItem(NUMK); } catch (e) {} };
  let jourVoulu = (location.search.match(/[?&]resa=(\d{4}-\d{2}-\d{2})/) || [])[1] || "";
  /* 19/11 (Marie) : depuis l'e-mail « Une place s'est libérée », on arrive DIRECTEMENT sur le jour et la place libérée,
     prestation déjà choisie (&p=nom), seulement les heures de la place (&de=540&a=1020, minutes) + « Voir tous les horaires » */
  const QS = new URLSearchParams(location.search);
  let prestaVoulue = QS.get("p") || "";
  let place = jourVoulu && /^\d+$/.test(QS.get("de") || "") && /^\d+$/.test(QS.get("a") || "") ? { cle: jourVoulu, d: +QS.get("de"), f: +QS.get("a"), tout: false } : null;
  const ferme = () => { rs.classList.remove("on"); document.documentElement.dataset.resa = etape >= 5 ? "5" : ""; };
  rs.querySelector("[data-rx]").onclick = ferme;
  /* 17/12 (Apple Design, remplace glisse() de pret.html pour cette fenêtre) : tirer la fenêtre vers le bas.
     - Pendant que le doigt est posé, la fenêtre EST le doigt (1:1, sans délai) ; le voile s'éclaircit au même rythme.
       Avant : la transition de 0,5 s restait active, la fenêtre traînait derrière le doigt (41 px pour 150 px).
     - On ne prend la main que si le contenu est tout en haut et que le doigt descend : sinon on laisse défiler.
       Sur iPhone, le défilement volait le geste : ici le défilement est bloqué seulement quand la fenêtre suit le doigt.
     - Lâchée : elle se ferme si on l'a tirée d'un tiers (200 px au plus) OU d'un petit coup rapide (avant : seulement après 90 px),
       à la vitesse du doigt ; sinon elle remonte vite. Vers le haut : elle résiste (élastique), elle ne s'arrête pas net.
     - Le doigt sur le plan bouge le plan (11/12), dans une case écrit. */
  { const rv = rs.querySelector(".rv"), COURBE = "cubic-bezier(.32,.72,0,1)";
    let y0 = null, x0 = 0, dy = 0, prend = false, haut = 1, pts = [], fin0 = 0;
    const zoom = () => parseFloat(getComputedStyle(tel).zoom) || 1;
    const elast = o => (o * haut * .55) / (haut + .55 * o);
    const debut = (x, y, cible) => { if (!rs.classList.contains("on") || cible.closest("input,textarea,select,.fin-map")) return;
      y0 = y; x0 = x; dy = 0; prend = false; pts = [[performance.now(), y]]; };
    const bouge = (x, y, ev) => { if (y0 === null) return; const z = zoom(), d = (y - y0) / z, dx = (x - x0) / z;
      if (!prend) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(d)) { y0 = null; return; }   /* geste de côté : pas pour nous */
        if (d > 0 && rf.scrollTop <= 0 && ev.cancelable) ev.preventDefault();   /* dès le 1er mouvement : sinon l'iPhone part dans son rebond et garde le geste */
        if (d > 6 && rf.scrollTop <= 0) { prend = true; haut = rf.offsetHeight; rf.style.transition = "none"; rv.style.transition = "none"; }
        else { if (Math.abs(d) > 6) y0 = null; return; } }
      if (ev.cancelable) ev.preventDefault();
      const v = (y - y0) / z; dy = v < 0 ? -elast(-v) : v;
      rf.style.transform = `translateY(${dy}px)`; rv.style.opacity = String(Math.max(0, Math.min(1, 1 - dy / haut)));
      pts.push([performance.now(), y]); if (pts.length > 6) pts.shift(); };
    const lache = () => { if (y0 === null) return; const etaitPris = prend; y0 = null; prend = false; if (!etaitPris) return;
      fin0 = Date.now();
      const a = pts[0], b = pts[pts.length - 1], v = b[0] > a[0] ? (b[1] - a[1]) / zoom() / (b[0] - a[0]) : 0;   /* px par ms, vers le bas > 0 */
      const nettoie = ms => setTimeout(() => { rf.style.transition = ""; rv.style.transition = ""; }, ms + 40);
      if (dy > Math.min(haut / 3, 200) || (v > .45 && dy > 12)) {
        /* la courbe démarre ~3 fois plus vite que sa moyenne : durée choisie pour partir à la vitesse du doigt */
        const reste = haut * 1.05 - dy, ms = Math.round(Math.max(170, Math.min(420, v > 0 ? 3 * reste / v : 420)));
        rf.style.transition = `transform ${ms}ms cubic-bezier(.33,1,.68,1)`; rv.style.transition = `opacity ${ms}ms ease-out`;
        rf.style.transform = ""; rv.style.opacity = ""; ferme(); nettoie(ms);
      } else {
        rf.style.transition = `transform 300ms ${COURBE}`; rv.style.transition = "opacity 300ms ease-out";
        rf.style.transform = ""; rv.style.opacity = ""; nettoie(300); } };
    rf.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else y0 = null; }, { passive: true });
    rf.addEventListener("touchmove", e => { if (e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false });
    rf.addEventListener("touchend", lache); rf.addEventListener("touchcancel", lache);
    /* à la souris (ordinateur) : même geste */
    rf.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) debut(e.clientX, e.clientY, e.target); });
    addEventListener("pointermove", e => { if (e.pointerType === "mouse") bouge(e.clientX, e.clientY, e); });
    addEventListener("pointerup", e => { if (e.pointerType === "mouse") lache(); });
    /* le doigt qui a tiré la fenêtre ne « touche » pas en plus le bouton sur lequel il était parti */
    rf.addEventListener("click", e => { if (Date.now() - fin0 < 350) { e.preventDefault(); e.stopImmediatePropagation(); } }, true); }

  /* 29/11 (Marie : « Oui, 12 mois ») : sa story « Partager mes dispos » montre 12 mois, la cliente doit pouvoir réserver ce qu'elle a vu.
     Avant : les 14 prochains jours. Maintenant : « ‹ Décembre › » au-dessus des jours, de ce mois-ci à dans 11 mois
     (le serveur accepte jusqu'à 366 jours, sql/45). moisV = le mois montré (0 = ce mois-ci). */
  const NMOIS = 11;
  let moisV = 0;
  /* 12/12 (Marie : « tous les mois marqués ouvert ou fermé ; elle ferme janvier jusqu'à ce qu'elle décide de l'ouvrir ») :
     appli › Mon site › Mes réservations › Mes mois ouverts → BR.moisFermes = ["2027-01", …]. Un mois fermé : aucun jour proposé,
     une phrase à la place ; le serveur refuse aussi (sql/60, « mois ferme »). Relu au serveur à chaque ouverture (lire_site). */
  const cleMois = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  /* 17/12 (Marie : « février doit s'ouvrir automatiquement 2-3 semaines à l'avance ») — LA MÊME RÈGLE dans l'appli (mes-reservations.js)
     et au serveur (sql/75) : un mois s'ouvre tout seul 21 jours avant son 1er jour (février le 11 janvier), sauf si la pro l'a fermé (moisFermes) ;
     elle peut l'ouvrir plus tôt (moisOuverts) ; moisAuto === false → tout est ouvert sauf ses mois fermés (comme avant). */
  const ouvreLeMois = d => new Date(d.getFullYear(), d.getMonth(), 1 - 21);
  const moisAttente = d => BR.moisAuto !== false && !(Array.isArray(BR.moisOuverts) && BR.moisOuverts.includes(cleMois(d)))
    && auj0() < ouvreLeMois(d);
  const moisFerme = d => (Array.isArray(BR.moisFermes) && BR.moisFermes.includes(cleMois(d))) || moisAttente(new Date(d.getFullYear(), d.getMonth(), 1));
  const debutMoisV = m => { const a = new Date(); return new Date(a.getFullYear(), a.getMonth() + m, 1); };
  const auj0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const moisDe = date => { const a = new Date(); return (date.getFullYear() - a.getFullYear()) * 12 + date.getMonth() - a.getMonth(); };
  /* les jours du mois montré (à partir d'aujourd'hui pour ce mois-ci), avec ses horaires */
  const prochains = (m = moisV) => { const t = [], a = auj0(), d = m ? new Date(a.getFullYear(), a.getMonth() + m, 1) : a, fin = new Date(a.getFullYear(), a.getMonth() + m + 1, 1);
    for (const x = new Date(d); x < fin; x.setDate(x.getDate() + 1)) { const y = new Date(x), j = (y.getDay() + 6) % 7; t.push({ date: y, j, h: BR.horaires?.[j] || null }); } return t; };
  const nomMoisV = m => { const a = new Date(), d = new Date(a.getFullYear(), a.getMonth() + m, 1), n = d.toLocaleDateString("fr-FR", { month: "long" });
    return n.charAt(0).toUpperCase() + n.slice(1) + (d.getFullYear() !== a.getFullYear() ? " " + d.getFullYear() : ""); };
  /* 14/12 PAUSE DU MIDI SOUPLE (Marie, sql/62) — LA MÊME RÈGLE dans l'appli (pause-souple.js), ici et sur le serveur :
     la pause garde sa durée (pf − pd) mais peut bouger d'1 h avant ou après (dans les heures d'ouverture), toutes les 30 min ;
     posée à la main par la pro ce jour-là (BR.pauses["AAAA-MM-JJ"] = minutes) → elle ne bouge plus.
     Sinon elle se met, parmi les places libres, là où elle laisse le plus d'heures pour cette prestation (à égalité : la plus proche
     de son heure habituelle, puis la plus tard). Le serveur accepte toute heure qui laisse encore une place libre pour la pause. */
  /* 15/12 nuit (Marie : « enlever ma pause ou modifier ma pause », « 30 minutes, 1 heure, 1 h 30, 2 heures ») : la pause d'UN jour posée dans l'appli
     (pause-souple.js, sql/65) : BR.pauses["AAAA-MM-JJ"] = "735+60" (début + durée, même un jour sans « Je ferme le midi ») ou "non" (pas de pause ce jour-là) ;
     "735" (début, durée habituelle) reste lu plus bas comme avant. */
  const pauseDuJour = (h, k, P, liste) => { const o0 = String((BR.pauses || {})[k] ?? ""); if (o0 === "non") return null;
    const m0 = /^(\d{1,4})\+(\d{1,4})$/.exec(o0); if (m0 && +m0[2] > 0) return [+m0[1], +m0[1] + +m0[2]];
    if (!/^\d{1,2}:\d\d/.test(h.pd || "") || !/^\d{1,2}:\d\d/.test(h.pf || "")) return null;   /* pas de pause ce jour-là */
    const pd = minutes(h.pd), pf = minutes(h.pf); if (!(pf > pd)) return null;
    const z = pf - pd, o = (BR.pauses || {})[k]; if (/^\d{1,4}$/.test(String(o ?? ""))) return [+o, +o + z];
    const ouv = h.d ? minutes(h.d) : 0, fer = h.f ? minutes(h.f) : 1440, w0 = Math.max(ouv, pd - 60), w1 = Math.min(fer, pf + 60); if (w1 - w0 < z) return [pd, pf];
    const mi = (pd + pf) / 2; let m = null, bs = -1, bd = 1e9;
    for (let s = w0; s + z <= w1; s += 30) { if (P.some(x => s < x[1] && s + z > x[0])) continue; const n = liste([s, s + z]).length, d = Math.abs(s + z / 2 - mi); if (n > bs || (n === bs && d <= bd)) { m = s; bs = n; bd = d; } }
    return m == null ? [w0, w1] : [m, m + z]; };   /* plus aucune place libre pour la pause : le serveur refuse toute la plage, on ne la propose pas */
  const creneaux = (jour, dur) => { if (!jour.h || moisFerme(jour.date)) return [];
    const debut = minutes(jour.h.d), fin = minutes(jour.h.f);
    const maintenant = new Date(), auj = jour.date.toDateString() === maintenant.toDateString(), deja = maintenant.getHours() * 60 + maintenant.getMinutes() + 60;
    const P = pris(jour.date);
    const liste = w => { const r = []; for (let t = debut; t + dur <= fin; t += 30) { if (w && t < w[1] && t + dur > w[0]) continue; if (auj && t < deja) continue; if (P.some(z => t < z[1] && t + dur > z[0])) continue; r.push(t); } return r; };
    /* 20/12 (D358, Marie : « ça me gave si j'ai des clientes à partir de 15 h et si une fille réserve pour 8 h ») : « Regrouper mes rendez-vous »
       allumé dans l'appli (BR.regrouper) + déjà des clientes ce jour-là → seulement les heures COLLÉES à elles (finir pile quand une cliente
       arrive, ou commencer pile quand une cliente part), même hors de la grille de 30 min. Jour vide : toutes les heures. Même règle au serveur (sql/79). */
    const colle = w => [...new Set(P.flatMap(z => [z[0] - dur, z[1]]))]
      .filter(t => t >= debut && t + dur <= fin && !(w && t < w[1] && t + dur > w[0]) && !(auj && t < deja) && !P.some(z => t < z[1] && t + dur > z[0])).sort((a, b) => a - b);
    /* la pause souple se place pour laisser le plus d'heures COLLÉES possible (sinon elle pouvait prendre la seule place collée) */
    const L = BR.regrouper === true && P.length ? colle : liste;
    const w = pauseDuJour(jour.h, cle(jour.date), P, L); jour.pause = w; return L(w); };

  /* un jour où le salon est ouvert (et, pour aujourd'hui, pas déjà fini dans moins d'une heure) */
  const ouvertJ = x => { if (!x.h || moisFerme(x.date)) return false; const m = new Date(); return x.date.toDateString() !== m.toDateString() || m.getHours() * 60 + m.getMinutes() + 60 < minutes(x.h.f); };
  /* 17/12 (D327) : le jour (date) avec ses horaires du salon ; les n prochains jours où il reste une place, d'aujourd'hui au dernier mois
     qu'on peut réserver (NMOIS). Les mois fermés et ceux pas encore ouverts (D277, D325) sont sautés : creneaux() les rend vides. */
  const jourDe = date => { const j = (date.getDay() + 6) % 7; return { date, j, h: BR.horaires?.[j] || null }; };
  const prochainesPlaces = n => { const r = [], a = auj0(), fin = new Date(a.getFullYear(), a.getMonth() + NMOIS + 1, 1);
    for (const x = new Date(a); x < fin && r.length < n; x.setDate(x.getDate() + 1)) { const J = jourDe(new Date(x)), t = creneaux(J, R.duree); if (t.length) r.push({ date: J.date, t }); }
    return r; };
  /* plus aucune place en ligne : les moyens de contact de son site (les mêmes que la bande du midi, midi-resa.js) */
  const contactSalon = () => { const C = window.LOGI_MIDI?.contacts?.(BR); if (!C || (!C.tel && !C.insta)) return "";
    const mort = !!BR.exempleFictif, msg = encodeURIComponent(`Bonjour, auriez-vous une place pour « ${R.nom || "un rendez-vous"} » ? Merci !`), L = [];
    if (C.tel) L.push(["Appeler le salon", `tel:${C.tel}`]); if (C.mobile) L.push(["Envoyer un message", `sms:${C.tel}?&body=${msg}`]); if (C.insta) L.push(["Instagram", `https://ig.me/m/${C.insta}`, 1]);
    return `<div class="md-act pp-contact">${L.map(([m, h, d], i) => `<a${i === L.length - 1 && L.length % 2 ? ' class="md-seul"' : ""}${mort ? "" : ` href="${esc(h)}"${d ? ' target="_blank" rel="noopener"' : ""}`}>${m}</a>`).join("")}</div>`; };
  /* redessiner sans faire remonter la page (un autre jour, une autre date, « Voir les jours suivants ») ; versJour : montrer les heures du jour touché */
  const redessine = versJour => { const s = rf.scrollTop; dessine(); rf.scrollTop = s; sensMois = 0; if (versJour) montreJour(true); };
  const montreJour = doux => { const b = rf.querySelector(".pp-jt"); if (!b) return;
    let y = 0; for (let e = b; e && e !== rf; e = e.offsetParent) y += e.offsetTop;   /* pendant l'apparition, Safari prend le bloc qui bouge comme repère */
    if (y + 90 > rf.scrollTop + rf.clientHeight) rf.scrollTo({ top: y - rf.clientHeight * .4, behavior: doux && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" }); };
  /* 11/12 : on réserve dès « Vos coordonnées » (vrai site, ou exemple sans acompte à payer) */
  /* 15/12 (D297) : la pro prend l'acompte par SON lien PayPal.me : la cliente paie après avoir réservé, la pro confirme dans l'appli.
     Rien n'est marqué « payé » ici : le site ne peut pas le savoir. */
  const paypal = () => { const g = BR.regles || {}; return g.acompte !== false && g.paiement === "paypal" && /^[A-Za-z0-9]{1,20}$/.test(g.paypal || "") && +R.acompte > 0 && !aPayer() ? g.paypal : ""; };
  const lienPaypal = () => `https://paypal.me/${paypal()}/${String(Math.round(+R.acompte * 100) / 100)}EUR`;
  const LOGO_PP = `<i class="pp-mot">Pay<em>Pal</em></i>`;
  const blocPaypal = () => `<div class="pp-etape"><b>Dernière étape : l’acompte de ${euros(R.acompte)}</b><p>Il est déduit du prix le jour du rendez-vous. Le salon confirme votre rendez-vous dès qu’il l’a reçu.</p>
    <a class="pp-go" href="${lienPaypal()}" target="_blank" rel="noopener">Payer ${euros(R.acompte)} avec ${LOGO_PP}</a></div>`;
  /* 26/12 (D538, sql/89, maquette acompte-nouvelles-2612) : « À qui tu le demandes : aux nouvelles seulement » (BR.regles.aQui = "nouvelles").
     Pas de question en plus : c'est son numéro qui décide, et c'est le SERVEUR qui répond. La page affiche ; le serveur revérifie en réservant.
     nouv.r : "" = pas encore demandé, "dispensee" = rien à payer, "nouvelle", "a_payer" (déjà connue, mais elle paie quand même),
     "toutes" (la pro vient de changer), "sais_pas" (pas de réponse, ou trop d'essais) : on parle alors de la règle, sans dire qui elle est. */
  const nouvSeul = () => { const g = BR.regles || {}; return g.aQui === "nouvelles" && (g.acompte !== false || g.protege === "garantie"); };
  let nouv = { n: "", r: "" }, nouvT = 0; const nouvVu = new Map();
  function dispensee() { return nouvSeul() && nouv.r === "dispensee"; }
  const chiffres = v => String(v || "").replace(/\D/g, "");
  const numEntier = v => chiffres(v).length >= (/^\s*\+\s*33/.test(v || "") ? 11 : 10) ? chiffres(v).slice(-9) : "";
  const direct = () => !garantie() && ((REEL && !aPayer()) || !R.acompte);   /* 22/11 (D97) : avec la carte, l'acompte se paie à l'étape 4 */
  const pasDe = k => { const n = direct() ? 3 : 4; return R.direct ? `${k - 1} / ${n - 1}` : `${k} / ${n}`; };
  async function quiEst(n, encore) {
    if (nouvVu.has(n) && !encore) return nouvVu.get(n);
    if (!REEL) return (window.LOGI_CONNUES || []).includes(n) ? "dispensee" : "nouvelle";   /* démo, aperçu : les numéros « connus » que la page donne */
    const r = await Promise.race([rpc("acompte_du_numero", { s: window.LOGI_SLUG, p_tel: "0" + n }), new Promise(x => setTimeout(x, 6000, "sais_pas"))]).catch(() => "sais_pas");
    const v = ["dispensee", "nouvelle", "a_payer", "toutes"].includes(r) ? r : "sais_pas"; if (v !== "sais_pas") nouvVu.set(n, v); return v; }
  /* « Vos coordonnées » : la phrase sous le téléphone, ce qu'on dit de l'acompte, le bouton et « 3 / 4 » suivent la réponse */
  function majNouv() { const z = rf.querySelector(".nq"), b = rf.querySelector("#rgo"); if (etape !== 3 || !z || !b) return;
    const vrai = nouv; nouv = { n: "", r: "" }; const ac = acompteDe(R.prix), ga = garantie(); nouv = vrai; R.acompte = acompteDe(R.prix);
    const T = ac > 0 ? { dispensee: "<b>Vous êtes déjà cliente.</b> Pas d’acompte à payer.", nouvelle: `<b>Premier rendez-vous ici.</b> Un acompte de ${euros(ac)}, déduit du prix.`, a_payer: `Un acompte de ${euros(ac)}, déduit du prix.`, sais_pas: `Un acompte de ${euros(ac)} est demandé pour un premier rendez-vous.` }
      : ga ? { dispensee: "<b>Vous êtes déjà cliente.</b> Pas besoin de votre carte.", nouvelle: "<b>Premier rendez-vous ici.</b> Votre carte est demandée en garantie.", a_payer: "Votre carte est demandée en garantie.", sais_pas: "Votre carte est demandée en garantie pour un premier rendez-vous." } : {};
    const h = T[nouv.r] || ""; if (z.innerHTML !== h) z.innerHTML = h; z.hidden = !h;
    rf.querySelectorAll(".rs-frais").forEach(x => x.hidden = dispensee());
    if (!b.disabled) b.textContent = direct() ? "Confirmer ma réservation" : "Continuer";
    const k = rf.querySelector(".kick"); if (k) k.textContent = pasDe(3); }
  async function verifNouv() { const n = nouv.n, r = await quiEst(n); if (nouv.n !== n) return; nouv.r = r; majNouv(); }
  rf.addEventListener("input", () => { const c = rf.querySelector("#rt"); if (etape !== 3 || !c || !nouvSeul()) return;
    const n = numEntier(c.value); if (n === nouv.n) return majNouv();
    clearTimeout(nouvT); nouv = { n, r: nouvVu.get(n) || "" }; majNouv();
    if (n && !nouv.r) nouvT = setTimeout(verifNouv, 200); });
  /* 11/12 (Marie : « si on clique dessus que ça envoie dans son maps ») : iPhone → Plans, ailleurs → Google Maps */
  const versGps = () => { const A = R.adr && R.adr.rue ? R.adr : null, cache = BR.adresseCachee || !BR.rue, PA = A && A.position;
    let dest = "";
    if (PA && PA.latitude) dest = `${+PA.latitude},${+PA.longitude}`;
    else if (A) dest = [A.rue, A.cp, A.ville].filter(Boolean).join(" ");
    else if (!cache && BR.position && BR.position.latitude && !BR.position.zone) dest = `${+BR.position.latitude},${+BR.position.longitude}`;
    else if (!cache) dest = [BR.rue, BR.cp, BR.ville].filter(Boolean).join(" ");
    if (!dest) return "";
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    return ios ? `https://maps.apple.com/?daddr=${encodeURIComponent(dest)}` : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`; };
  const fin = () => { if (R.ou === "dom") return finDom(); const A = R.adr && R.adr.rue ? R.adr : null, cache = BR.adresseCachee || !BR.rue;
    const adr = A ? `${esc(A.rue)}<small>${esc(A.cp || "")} ${esc(A.ville || "")}</small>` : cache ? `${esc(BR.ville || "")}<small>L’adresse exacte est dans votre e-mail de confirmation.</small>` : `${esc(BR.rue)}<small>${esc(BR.cp || "")} ${esc(BR.ville || "")}</small>`;
    const qd = R.jourTxt.charAt(0).toUpperCase() + R.jourTxt.slice(1);
    const pm = `${esc(R.nom)}${R.ordre && R.ordre.length ? ` + ${R.ordre.length} option${R.ordre.length > 1 ? "s" : ""}` : ""}`, mx = `${duree(R.duree)} · ${R.prix == null ? "sur devis" : esc(K.prix(R.pv))}${R.acompte ? ` · acompte ${euros(R.acompte)}` : ""}`;
    const bas = `<div class="fin-map"></div><div class="fin-a"><b>${esc(BR.nom || "")}</b>${adr}${versGps() ? `<a class="fin-go" href="${versGps()}" target="_blank" rel="noopener">Y aller</a>` : ""}</div>`;
    return `<div class="ff">On vous attend<b>${esc(qd)} à ${hm(R.heure)}</b>pour votre ${pm}.<small>${mx}</small></div>` + reglement() + bas; };
  /* 20/12 (sql/80) : à domicile, pas de plan ni de « Y aller » : c'est la prothésiste qui vient */
  const finDom = () => { const qd = R.jourTxt.charAt(0).toUpperCase() + R.jourTxt.slice(1), fr = fraisDom();
    const pm = `${esc(R.nom)}${R.ordre && R.ordre.length ? ` + ${R.ordre.length} option${R.ordre.length > 1 ? "s" : ""}` : ""}`, mx = `${duree(R.duree)} · ${R.prix == null ? "sur devis" : esc(K.prix(R.pv))}${fr ? ` · + ${euros(fr)} de déplacement` : ""}${R.acompte ? ` · acompte ${euros(R.acompte)}` : ""}`;
    return `<div class="ff">${esc(BR.nom || "Le salon")} vient chez vous<b>${esc(qd)} à ${hm(R.heure)}</b>pour votre ${pm}.<small>${mx}</small></div>` + reglement()
      + `<div class="fin-a"><b>Chez vous</b>${esc(R.ouAdr || "")}${R.domOk === false ? `<small>Votre adresse n’a pas pu partir : donnez-la au salon.</small>` : ""}</div>`; };
  /* 14/12 : le règlement de la pro sous le rendez-vous. Tout vient de ce qu'elle a déjà rempli dans l'appli (Mon site › Bon à savoir,
     Acompte, retard, annulation) : rien de plus à écrire. Le « Non » compte aussi (« Pas d'animaux ») : c'est lui qui évite le « je savais pas ». */
  const HOR = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    OK = `<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
  const reglement = () => { const A = BR.apropos || {}, PA = A.paiement || {}, l = [], G = Object.assign({ retard: "10 min", annulation: "48 h avant", frais: "" }, BR.regles || {}), nb = "\u00a0";
    const pa = [(PA.acceptsCreditCards || PA.acceptsDebitCards) && "carte bancaire", PA.acceptsNfc && "sans contact", PA.acceptsCash && "espèces", PA.acceptsChecks && "chèque", PA.acceptsTransfer && "virement", PA.acceptsPaypal && "PayPal"].filter(Boolean);
    if (PA.acceptsCashOnly || (pa.length === 1 && pa[0] === "espèces")) l.push(["€", "Paiement en espèces uniquement"]); else if (pa.length) l.push(["€", "Paiement : " + pa.join(", ")]);
    const m = (String(G.retard).match(/\d+/) || ["10"])[0], h = (String(G.annulation).match(/\d+/) || ["48"])[0], fr = /\d/.test(G.frais || "") ? String(G.frais).replace(/\s*€/, nb + "€") : "";
    l.push([HOR, +m ? `${m}${nb}min de retard maximum` : "Aucun retard accepté"]);
    l.push([HOR, `Annulation gratuite jusqu’à ${h}${nb}h avant` + (fr ? ` (sinon ${fr})` : "")]);
    if (A.animaux === false) l.push(["×", "Pas d’animaux"]);
    if (A.enfants === false) l.push(["×", "Pas d’enfants"]);
    if (A.toilettes === false) l.push(["×", "Pas de toilettes sur place"]);
    /* 24/12 : ses lignes ne sont plus limitées ; ici 6 au plus (la cliente en fait une capture d'écran), les « Pas de… » d'abord */
    const plus = (Array.isArray(BR.savoirPlus) ? BR.savoirPlus : []).map(x => String(x || "").replace(/\s+/g, " ").trim()).filter(Boolean).map(x => [/^(pas |pas d|aucun|interdit|non |ne pas|merci de ne|sans )/i.test(x) ? "×" : OK, x]);
    l.push(...(plus.length > 6 ? plus.filter(x => x[0] === "×").concat(plus.filter(x => x[0] !== "×")).slice(0, 6) : plus));
    return `<div class="fin-r"><h3>Le règlement du salon</h3>${l.map(x => `<p><i aria-hidden="true">${x[0].startsWith("<svg") ? x[0] : esc(x[0])}</i><span>${esc(x[1])}</span></p>`).join("")}</div>`; };
  /* le plan de « C'est réservé » : le point exact (adresse cachée : celui que le serveur donne après la réservation, sinon un quartier) */
  const carteLib = () => window.maplibregl ? Promise.resolve() : (window.__carteLib = window.__carteLib || new Promise((ok, ko) => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "vendor/maplibre-gl.css"; document.head.append(l); const sc = document.createElement("script"); sc.src = "vendor/maplibre-gl.js"; sc.onload = ok; sc.onerror = ko; document.head.append(sc); }));
  function montePlan() { const c = rf.querySelector(".fin-map"); if (!c) return;
    const cache = BR.adresseCachee || !BR.rue, PA = R.adr && R.adr.position, P = BR.position;
    let g = null, zone = false;
    if (PA && PA.latitude) g = [+PA.latitude, +PA.longitude];
    else if (!cache && P && P.latitude) g = [+P.latitude, +P.longitude];
    else { zone = true; try { if (typeof D !== "undefined" && D && D.gps) g = String(D.gps).split(",").map(Number); } catch (e) {} if (!g && P && P.latitude) g = [+P.latitude, +P.longitude]; }
    if (!g || !isFinite(g[0]) || !isFinite(g[1])) { c.remove(); return; }
    const [la, lo] = g, coul = getComputedStyle(rs).getPropertyValue("--rs").trim() || "#1E1C1B";
    carteLib().then(() => { if (!c.isConnected) return; const m = new maplibregl.Map({ container: c, style: "https://tiles.openfreemap.org/styles/positron", center: [lo, la], zoom: zone ? 12.4 : 14.6, interactive: true, scrollZoom: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, cooperativeGestures: false, attributionControl: { compact: true } });
      m.touchZoomRotate.disableRotation();
      m.on("load", () => c.querySelector(".maplibregl-compact-show")?.classList.remove("maplibregl-compact-show"));   /* le petit « i » seulement */
      if (zone) m.on("load", () => { const k = Math.cos(la * Math.PI / 180), pts = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * Math.PI; pts.push([lo + 600 * Math.sin(a) / (111320 * k), la + 600 * Math.cos(a) / 111320]); }
        m.addSource("zone", { type: "geojson", data: { type: "Feature", geometry: { type: "Polygon", coordinates: [pts] } } });
        m.addLayer({ id: "zone-f", type: "fill", source: "zone", paint: { "fill-color": coul, "fill-opacity": .16 } }); m.addLayer({ id: "zone-l", type: "line", source: "zone", paint: { "line-color": coul, "line-width": 2, "line-opacity": .55 } }); });
      else { const pt = document.createElement("div"); pt.className = "lpoint"; pt.style.setProperty("--pt", coul); const lien = versGps(); if (lien) { pt.setAttribute("role", "link"); pt.setAttribute("aria-label", "Ouvrir l’itinéraire"); pt.addEventListener("click", e => { e.stopPropagation(); window.open(lien, "_blank", "noopener"); }); }
        new maplibregl.Marker({ element: pt }).setLngLat([lo, la]).addTo(m); } }).catch(() => c.remove());
  }
  /* 17/12 (Apple Design) : passer d'une étape à l'autre sans saut.
     Avant : le contenu était remplacé d'un coup et la fenêtre changeait de hauteur d'un coup (731 → 465 → 587 → 731 px).
     Maintenant : la fenêtre glisse de son ancienne hauteur à la nouvelle, et le contenu arrive de la droite quand on avance,
     de la gauche quand on revient (même chemin dans les deux sens). Court (0,3 s) : on réserve vite.
     Si elle touche pendant le mouvement, on repart de la hauteur à l'écran, jamais d'un saut.
     « Réduire les animations » : la hauteur change sans glisser, le contenu apparaît en fondu court. */
  let rangAvant = null;
  const rang = () => ident ? -1 + ident * .1 : etape + (att ? .2 + att * .1 : 0);
  /* 23/12 : un bouton trop large pour sa ligne (écriture du salon, petit téléphone) rapetisse juste ce qu'il faut */
  const serreGo = () => { if (window.ecrinSerreBt) rf.querySelectorAll(".go").forEach(window.ecrinSerreBt); };
  try { document.fonts.addEventListener("loadingdone", () => requestAnimationFrame(serreGo)); } catch (e) {}
  function dessine() {
    const ouvert = rs.classList.contains("on"), h0 = ouvert ? rf.offsetHeight : 0, r0 = rangAvant;
    if (rf._anH) { rf._anH.cancel(); rf._anH = null; }
    dessine0(); serreGo();
    const r1 = rangAvant = rang();
    if (!ouvert || r0 == null || !rf.animate) return;
    const doux = matchMedia("(prefers-reduced-motion: reduce)").matches, h1 = rf.offsetHeight, COURBE = "cubic-bezier(.32,.72,0,1)";
    if (!doux && Math.abs(h1 - h0) > 1) { rf._anH = rf.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 320, easing: COURBE }); rf._anH.onfinish = () => { rf._anH = null; }; }
    if (r1 === r0) return;   /* même étape (un autre jour, une option) : seulement la hauteur */
    const sens = r1 > r0 ? 1 : -1;
    [...rf.children].filter(c => !c.matches(".poi,.x,.ret")).forEach(c => c.animate(doux
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [{ opacity: 0, transform: `translateX(${28 * sens}px)` }, { opacity: 1, transform: "none" }], { duration: doux ? 160 : 280, easing: COURBE }));
  }
  function dessine0() {
    document.documentElement.dataset.resa = String(etape);
    if (etape < 2 && R.jour) { R.jour = R.heure = null; if (R.p) calcule(); }   /* 23/12 : revenue à la liste : le jour (et donc son prix) est à rechoisir */
    if (ident) return dessineIdent();
    const tete = `<div class="poi"></div><button class="x" data-rx aria-label="Fermer">×</button>${etape > 1 && etape < 5 ? `<button class="ret" data-ret>‹ Retour</button>` : ""}`;
    /* son rendez-vous reste en haut : la prestation, puis le jour, puis l'heure */
    const quand = q => q ? `<span class="rdv-q">${esc(q.charAt(0).toUpperCase() + q.slice(1))}</span>` : "";
    /* 23/12 : le salon change ses tarifs à une date : elle voit les deux prix AVANT de choisir son jour, puis pourquoi c'est ce prix-là */
    const tarif = () => { const t = R.tarif; if (!t || t.avant === t.apres) return ""; const [a, m, j] = t.le.split("-").map(Number), d = new Date(a, m - 1, j), dit = (j === 1 ? "1er" : j) + " " + d.toLocaleDateString("fr-FR", { month: "long" }), apres = R.jour && R.jour >= t.le;
      if (etape > 2 && !apres) return ""; return `<p class="rdv-ta">${etape > 2 ? (apres ? `Nouveau tarif à partir du ${dit}` : "") : apres ? `Avant le ${dit} : <b>${esc(K.prix({ ...R.pv, prix: t.avant }))}</b>` : `À partir du ${dit} : <b>${esc(K.prix({ ...R.pv, prix: t.apres }))}</b>`}</p>`; };
    const carte = q => R.p ? `${tarif()}<div class="rdv"><em>VOTRE PRESTATION</em><b>${esc(R.nom)}</b>${quand(q)}<span>${esc(K.meta(R.pv))}</span>${R.ou === "dom" && R.ouAdr ? `<span class="rdv-dm">Chez vous, ${esc(R.ouAdr)}${fraisDom() ? ` (+ ${euros(fraisDom())} de déplacement)` : ""}</span>` : ""}</div>` : "";
    const avant = R.p && K.note(R.pv) ? `<p class="petit prix-note">${K.note(R.pv)}</p>` : "";
    /* juste avant de réserver : chaque partie et le total (seulement s'il y a des petits plus) */
    /* 10/12 (D260, Marie) : « Vous avez un modèle en photo ? », facultatif ; la prothésiste la voit dans la fiche du rendez-vous (« Son modèle »).
       La photo part APRÈS la réservation (fonction photo-modele) : si elle rate, la réservation est quand même faite. */
    /* 19/12 (Marie : « un formulaire pour une fille qui aurait les ongles rongés ») : ses ongles aujourd'hui + un mot, facultatifs ;
       la prothésiste les lit dans la fiche du rendez-vous. Rien sur la santé (données sensibles, RGPD) : ça reste dans « Avant le rendez-vous ». */
    const blocOngles = () => { const O = R.ongles || [];
      return `<span class="rs-lab">Vos ongles aujourd’hui <small>(facultatif)</small></span><div class="og">${ONGLES.map((o, k) => `<button type="button" class="og-c${O.includes(k) ? " on" : ""}" data-og="${k}" aria-pressed="${O.includes(k)}"><span>${o}</span><i class="ac-ok" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>`).join("")}</div>`; };
    const blocMot = () => `<span class="rs-lab">Un mot pour la prothésiste <small>(facultatif)</small></span><textarea class="champ og-mot" id="rmot" rows="3" maxlength="300" aria-label="Un mot pour la prothésiste" placeholder="Ex. : je me ronge les ongles, j’aimerais arrêter">${esc(R.mot || "")}</textarea>`;
    const blocPhoto = () => R.photo
      ? `<div class="rph on"><img src="${R.photo}" alt=""><span><b>Votre photo est jointe</b><small>Seule la prothésiste la verra.</small></span><button class="rph-x" data-ph-x aria-label="Retirer la photo">×</button></div>`
      : `<label class="rph"><input type="file" accept="image/*" id="rphf" hidden><i><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.6"/></svg></i><span><b>Votre modèle ou vos ongles en photo ?</b><small>Facultatif. Ça aide la prothésiste à voir ce que vous voulez, ou l’état de vos ongles.</small></span></label>`;
    const detail = () => R.ordre && R.ordre.length ? [[R.p, 1]].concat(R.ordre.map(i => [BR.prestations[i], R.plus[i]]))
      .map(([p, n], k) => `<div class="rs-l"><span>${k ? "+ " : ""}${esc(p.nom)}${n > 1 ? " ×" + n : ""}</span><b>${prixDe(p) == null ? "Sur devis" : (K.type(p) === "des" ? "dès " : "") + euros(+prixDe(p, R.jour) * n)}</b></div>`).join("")
      + `<div class="rs-t"><span>Total · ${duree(R.duree)}</span><b>${R.prix == null ? "Sur devis" : esc(K.prix(R.pv))}</b></div>` : "";
    /* venue en touchant sa prestation : il ne lui reste que 3 pas */
    const pas = pasDe;
    if (etape === 1) rf.innerHTML = tete + `<div class="kick">1 / ${REEL ? 3 : 4}</div><h2>Votre prestation</h2>` +
      (preplus != null && BR.prestations[preplus] ? `<p class="avec">Avec « ${esc(BR.prestations[preplus].nom)} » : choisissez d’abord votre prestation.</p>` : "") +
      parPop(BR.prestations.map((p, i) => i)).map(i => { const p = BR.prestations[i]; return !vis(p) || enfant(p) || (aBase() && estPlus(p)) ? "" : `<button class="pr prd-r" data-p="${i}"><span class="prd-n">${esc(p.nom)}</span><b>${K.metaHtml(p)}</b>${K.corps(p)}</button>`; }).join("");
    /* 23/11 (D109) : « Et avec ça ? » : les 4 premiers petits plus de sa liste, « Voir les X autres », le total collé en bas */
    /* 20/12 (Marie : « en carré comme ça j'ai peur que les options y en ai trop ») : des LIGNES (nom, prix, rond coché) au lieu des cases sur 2 colonnes,
       les 4 plus demandées d'abord (parPop), « Voir les X autres » ; dès 9 options, une recherche dans la liste ouverte. Maquette : tel/options-2012.html */
    /* 20/12 (D356) : « Quelle longueur ? » : une ligne par taille (comme les options), une seule, obligatoire */
    if (etape === 1.2) { const m = BR.prestations[R.tl] || {}, L = tailles(R.tl);
      if (R.tk == null && L.includes(R.i)) R.tk = R.i;
      rf.innerHTML = tete + `<div class="kick">1 / ${REEL ? 3 : 4}</div><h2>Quelle longueur ?</h2><p class="avec">Pour votre ${esc(m.nom)}</p>
        <div class="ac tl-l">${L.map(k => { const p = BR.prestations[k];
          return `<button type="button" class="ac-c" data-tlc="${k}" aria-pressed="false"><span class="ac-nm">${esc(p.taille || p.nom)}</span><small>${esc(K.meta(p))}</small><i class="ac-ok" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>`; }).join("")}</div>
        <div class="ac-bas"><div class="ac-tot" aria-live="polite"></div><button class="go" data-tlok>Continuer</button></div>`;
      majTaille(); rf.scrollTop = 0; return; }
    if (etape === 1.5) { const I = parPop(BR.prestations.map((p, i) => i).filter(i => vis(BR.prestations[i]) && estPlus(BR.prestations[i]))), ouvert = I.slice(4).some(i => i in R.plus);
      rf.innerHTML = tete + `<div class="kick">FACULTATIF</div><h2>Une option avec ça ?</h2><p class="avec">Avec votre ${esc(R.p.nom)}</p>
        <div class="ac${ouvert ? " tout" : ""}">${I.length > 8 ? `<input class="ac-q" type="search" placeholder="Chercher : chrome, strass…" aria-label="Chercher une option" autocomplete="off" enterkeyhint="search">` : ""}${I.map((i, k) => { const p = BR.prestations[i];
          return `<button type="button" class="ac-c${k > 3 ? " autre" : ""}" data-ac="${i}" aria-pressed="false"><span class="ac-nm">${esc(p.nom)}</span>${parOngle(p) ? `<span class="ac-n"><u data-acm="-1" aria-label="Un ongle de moins">−</u><em>1</em><u data-acm="1" aria-label="Un ongle de plus">+</u></span>` : ""}<small></small><i class="ac-ok" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>${photosOpt(p, i)}`; }).join("")}<p class="ac-rien" hidden>Aucune option trouvée</p></div>
        ${I.length > 4 ? `<button class="att" data-acv><u>Voir les ${I.length - 4} autre${I.length > 5 ? "s" : ""}</u></button>` : ""}
        ${I.some(i => parOngle(BR.prestations[i])) ? `<p class="petit">« / ongle » : touchez, puis + ou − pour le nombre d’ongles.</p>` : ""}
        <div class="ac-bas"><div class="ac-tot" aria-live="polite"></div><button class="go" data-acok>Continuer</button></div>`;
      majPlus(); rf.scrollTop = 0; return; }
    if (etape === 2 && att) { const jt = jourChoisi.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
      rf.innerHTML = att === 2 ? `<div class="poi"></div><button class="x" data-rx aria-label="Fermer">×</button><div class="ok"></div>
        <h2 style="margin-top:14px">C’est noté !</h2><p class="petit" style="font-size:14px;color:#5d554e">Si une place se libère ${esc(jt)}, vous recevez un e-mail tout de suite.<br>La première qui réserve a la place.</p>
        <button class="go" data-att-fin>J’ai compris</button>`
      : tete.replace(/<button class="ret" data-ret>/, '<button class="ret" data-att-ret>') + carte(jt) + `<div class="kick">LISTE D’ATTENTE</div><h2>Prévenez-moi</h2>
        <div class="deux"><div><span class="rs-lab">Prénom</span><input class="champ" id="ap" aria-label="Prénom" autocomplete="given-name"></div><div><span class="rs-lab">Téléphone</span><input class="champ" id="at" type="tel" aria-label="Téléphone" placeholder="06 12 34 56 78" autocomplete="tel"></div></div>
        <span class="rs-lab">E-mail</span><input class="champ" id="ae" type="email" aria-label="E-mail" placeholder="lea@gmail.com" autocomplete="email" autocapitalize="off" spellcheck="false">
        <button class="go" id="ago">Me prévenir</button>
        <p class="petit">Vous recevez un e-mail si une place se libère ce jour-là. Vos coordonnées sont effacées après ce jour.</p><p class="petit aerr" style="color:#A04A4A"></p>`;
      if (att !== 2 && numOk) { const c = rf.querySelector("#at"); if (c) { c.value = numOk; c.readOnly = true; } }
      rf.scrollTop = 0; return; }
    /* 20/12 (D360, sql/80) : « Où ? » : au salon ou chez elle, seulement si la pro a allumé « Je me déplace à domicile » (Mon site › Adresse) */
    if (etape === 2 && domOn() && !R.ou) etape = 1.8;
    if (etape === 1.8) { const D = BR.domicile || {}, fr = +D.frais || 0;
      rf.innerHTML = tete + carte() + `<div class="kick">1 / ${REEL ? 3 : 4}</div><h2>Où ?</h2><p class="avec">${esc(BR.nom || "Le salon")} se déplace chez vous jusqu’à ${esc(String(+D.km || 15))} km</p>
        <div class="ac"><button type="button" class="ac-c" data-dm="salon" aria-pressed="false"><span class="ac-nm">Au salon</span><small>${esc(BR.ville || "")}</small><i class="ac-ok" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>
        <button type="button" class="ac-c" data-dm="dom" aria-pressed="false"><span class="ac-nm">Chez moi</span><small>${fr ? "+ " + euros(fr) + " de déplacement" : "Sans frais de déplacement"}</small><i class="ac-ok" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button></div>
        <div class="dm-adr" hidden><span class="rs-lab">Votre adresse</span><input class="champ" id="radr" autocomplete="street-address" enterkeyhint="done" placeholder="Numéro, rue, ville" aria-label="Votre adresse" maxlength="160"><p class="petit dm-ret" aria-live="polite"></p></div>
        <div class="ac-bas"><div class="ac-tot" aria-live="polite"></div><button class="go" data-dmok>Continuer</button></div>`;
      majOu(); rf.scrollTop = 0; return; }
    if (etape === 2) {
      /* 17/12 (D327) : une nouvelle prestation (ou d'autres options, donc une autre durée) = on repart des prochaines places */
      if (vueSig !== R || vueDur !== R.duree) { vueSig = R; vueDur = R.duree; vueJ = "liste"; nbJ = 4; vuDeja = 4; ouvH = {}; scrollJ = 0; aideAtt = false; }
      /* 18/11 : « &resa=2026-11-24 » (lien de l'e-mail de la liste d'attente) → ce jour-là directement (et son mois), dans le calendrier */
      if (!jourChoisi && jourVoulu) { const [y, mo, dd] = jourVoulu.split("-").map(Number), m = moisDe(new Date(y, mo - 1, dd));
        if (m >= 0 && m <= NMOIS) { moisV = m; vueJ = "cal"; jourChoisi = prochains().find(x => cle(x.date) === jourVoulu && ouvertJ(x)) || null; } jourVoulu = ""; }
      const titre = tete + carte() + `<div class="kick">${pas(2)}</div><h2>Le jour et l’heure</h2>`;
      /* 17/12 (D327) : LES PROCHAINES PLACES. Les 4 prochains jours où il reste une place, leurs heures dessous ; une heure touchée = « Vos coordonnées ».
         Avant : « ‹ Décembre › » et une bande de jours à faire glisser sur le côté. */
      if (vueJ === "liste") {
        const L = prochainesPlaces(nbJ + 1), P = window.LOGI_PLACES, HP = prioLibres(), sansP = x => ({ ...x, t: x.t.filter(t => !HP.some(h => h.k === cle(x.date) && h.t === t)) });
        /* 20/12 (D353, Marie : « quand il y en a plusieurs, tu les mets tous en premier ») : en haut, « Conseillé par le salon », une ligne par heure ;
           ces heures ne sont plus répétées dans leur jour (un jour qui n'a plus rien d'autre s'en va) */
        const J = L.slice(0, nbJ).map(sansP).filter(x => x.t.length);
        const carteP = HP.length ? `<div class="pp-jb pp-prio"><div class="pp-jn">Conseillé par le salon</div><div class="pp-h">${HP.map(h => `<button type="button" data-pk="${h.k}" data-pt="${h.t}" aria-label="${P.jourTxt(h.J.date)} à ${P.hm(h.t)}, conseillé par le salon"${R.jour === h.k && R.heure === h.t ? ' class="on"' : ""}>${P.jourTxt(h.J.date)} à <b>${P.hm(h.t)}</b></button>`).join("")}</div></div>` : "";
        if (!J.length && !HP.length) rf.innerHTML = titre + `<div class="pp-vide"><b>Plus de place en ligne pour le moment</b>Laissez vos coordonnées : un e-mail vous prévient si une place se libère. Ou contactez le salon.<button class="go" data-pp-att style="margin:14px 0 4px">Prévenez-moi</button></div>${contactSalon()}`;
        else rf.innerHTML = titre + carteP + P.liste(J, { ouverts: ouvH, deja: vuDeja, on: R.jour && R.heure != null ? { k: R.jour, t: R.heure } : null })
          + (L.length > nbJ ? `<button class="pp-autre" data-pp-suite>Voir les jours suivants</button>` : "")
          + `<button class="pp-autre" data-pp-cal>Choisir une autre date</button><button class="att" data-pp-att>Aucun horaire ne vous va ?<br><u>Prévenez-moi si une place se libère</u></button>`;
        vuDeja = J.length; }
      else {
      /* « Choisir une autre date » : le calendrier du mois. À l'ouverture : le premier jour où il reste une place, dans ce mois-ci ou les suivants */
      if (!jourChoisi) { let m = 0, J = null; for (; m <= NMOIS && !J; m++) J = prochains(m).find(x => creneaux(x, R.duree).length);
        if (J) { moisV = m - 1; jourChoisi = J; } else { moisV = 0; const P0 = prochains(0); jourChoisi = P0.find(ouvertJ) || P0[0]; } }
      else if (moisDe(jourChoisi.date) !== moisV) { const P0 = prochains(); jourChoisi = P0.find(x => creneaux(x, R.duree).length) || P0.find(ouvertJ) || P0[0]; }
      const haut = titre + `<button class="pp-autre pp-haut" data-pp-liste>Revenir aux prochaines places</button>`
        + (aideAtt ? `<p class="pp-aide">Touchez le jour qui vous intéresse : si une place s’y libère, vous êtes prévenue.</p>` : "")
        + `<div class="mo"><button data-mo="-1" aria-label="Mois d’avant"${moisV > 0 ? "" : " disabled"}>‹</button><b aria-live="polite">${nomMoisV(moisV)}</b><button data-mo="1" aria-label="Mois d’après"${moisV < NMOIS ? "" : " disabled"}>›</button></div>`;
      if (moisFerme(debutMoisV(moisV))) { let k = moisV + 1; while (k <= NMOIS && moisFerme(debutMoisV(k))) k++;
        rf.innerHTML = haut + `<div class="complet mferme${sensMois > 0 ? " pp-g" : sensMois < 0 ? " pp-d" : ""}"><b>Les réservations de ${esc(nomMoisV(moisV).split(" ")[0].toLowerCase())} ${(() => { const d0 = debutMoisV(moisV), o = ouvreLeMois(d0);
          return !(Array.isArray(BR.moisFermes) && BR.moisFermes.includes(cleMois(d0))) && moisAttente(d0)
            ? "ouvrent le " + (o.getDate() === 1 ? "1er" : o.getDate()) + " " + o.toLocaleDateString("fr-FR", { month: "long" }) : "ne sont pas encore ouvertes"; })()}</b>${k <= NMOIS ? "Choisissez un autre mois, ou contactez le salon." : "Contactez le salon."}${k <= NMOIS ? `<button class="go" data-mo-va="${k}" style="margin:14px 0">Voir ${esc(nomMoisV(k))}</button>` : ""}</div>`;
        return; }
      const ici = place && !place.tout && cle(jourChoisi.date) === place.cle;
      const c = creneaux(jourChoisi, R.duree).filter(t => !ici || (t >= place.d && t + R.duree <= place.f));
      const jt = jourChoisi.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
      /* le mois entier : un point sous les jours qui ont de la place ; un jour complet est barré mais se touche (liste d'attente, 18/11) ;
         jours passés ou fermés pâles. Le jour touché : son nom, puis ses heures dessous */
      rf.innerHTML = haut + window.LOGI_PLACES.mois({ d0: debutMoisV(moisV), choisi: jourChoisi.date, pleinTouche: true, sens: sensMois,
          etat: d => { const x = jourDe(d), o = d >= auj0() && ouvertJ(x); return { ok: o, n: o ? creneaux(x, R.duree).length : 0 }; } })
        + `<div class="pp-jour" data-pp-jour><div class="pp-jt">${esc(jt.charAt(0).toUpperCase() + jt.slice(1))}</div>
        ${ici ? `<div class="place"><small>UNE PLACE S’EST LIBÉRÉE</small><b>${esc(jt.charAt(0).toUpperCase() + jt.slice(1))}</b>${c.length ? `entre ${hm(place.d)} et ${hm(place.f)} · choisissez votre heure` : "elle vient d’être prise, pardon"}</div>` : ""}
        ${c.length ? `<div class="h">${c.map(t => `<button data-t="${t}"${R.jour === cle(jourChoisi.date) && R.heure === t ? ' class="pp-on"' : ""}>${hm(t)}</button>`).join("")}</div>${ici ? `<button class="att" data-tout><u>Voir tous les horaires</u></button>` : `<button class="att" data-att>Aucun horaire ne vous va ?<br><u>Prévenez-moi si une place se libère</u></button>`}`
          : ici ? `<button class="att" data-tout><u>Voir tous les horaires</u></button>`
          : ouvertJ(jourChoisi) ? `<div class="complet"><b>Ce jour est complet</b>Laissez vos coordonnées : si une place se libère, un e-mail vous prévient.<button class="go" data-att style="margin:14px 0">Prévenez-moi</button></div>`
          : `<div class="rien">Pas de créneau ce jour-là.</div>`}</div>`;
      window.LOGI_MIDI?.pose(rf, { jour: jourChoisi, R, BR, ici }); } }
    if (etape === 3 && nouvSeul()) { nouv = { n: "", r: "" }; R.acompte = acompteDe(R.prix); }
    if (etape === 3) rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(3)}</div><h2>Vos coordonnées</h2>${avant}
      <div class="deux"><div><span class="rs-lab">Prénom</span><input class="champ" id="rp" aria-label="Prénom" autocomplete="given-name" value="${esc(R.prenom || "")}"></div><div><span class="rs-lab">Nom</span><input class="champ" id="rn" aria-label="Nom" autocomplete="family-name" value="${esc(R.nomC || "")}"></div></div>
      <span class="rs-lab">Téléphone</span><input class="champ" id="rt" type="tel" aria-label="Téléphone" placeholder="06 12 34 56 78" autocomplete="tel" value="${esc(R.tel || "")}">${nouvSeul() ? `<p class="nq" aria-live="polite" hidden></p>` : ""}<span class="rs-lab">E-mail <small>(pour la confirmation)</small></span><input class="champ" id="re" type="email" aria-label="E-mail" placeholder="lea@gmail.com" autocomplete="email" autocapitalize="off" spellcheck="false" value="${esc(R.email || "")}"><p class="rs-sugg" hidden></p>${blocOngles()}${blocPhoto()}${blocMot()}
      ${(() => { const g = Object.assign({ annulation: "48 h avant", frais: "" }, BR.regles || {});
        /* 21/12 (D381, Marie : « phrase A ») : deux lignes ; « 48 h avant » → « 48 h à l'avance » ; la 2e ligne en gris */
        const avance = t => esc(String(t).replace(/\s*avant\s*$/, "").replace(/ /g, "\u00a0") + "\u00a0à l’avance");
        if (garantie()) return `<p class="rs-frais" style="margin:10px 0 8px;font-size:13px;line-height:1.4;opacity:.85">Annulation gratuite jusqu’à <b>${avance(g.annulation)}</b>.<span class="rs-frais2">Annulation tardive ou absence : ${euros(garantie())} prélevés.</span></p>`;   /* D402 */
        return /\d/.test(g.frais || "") ? `<p class="rs-frais" style="margin:10px 0 8px;font-size:13px;line-height:1.4;opacity:.85">Annulation gratuite jusqu’à <b>${avance(g.annulation)}</b>.<span class="rs-frais2">Annulation tardive ou absence : ${esc(String(g.frais))} de frais.</span></p>`
        /* 16/12 (D316) : avec un acompte, c'est lui qui sert de frais */
        : g.acompte !== false && +R.acompte > 0 ? `<p class="rs-frais" style="margin:10px 0 8px;font-size:13px;line-height:1.4;opacity:.85">Annulation gratuite jusqu’à <b>${avance(g.annulation)}</b> (acompte rendu).<span class="rs-frais2">Annulation tardive ou absence : acompte conservé.</span></p>` : ""; })()}
      ${paypal() ? `<p class="rs-frais" style="margin:10px 0 8px;font-size:13px;line-height:1.4;opacity:.85">Après la réservation, l’acompte de <b>${euros(R.acompte)}</b> se paie par PayPal.</p>` : ""}
      <label><input type="checkbox" id="rc"${R.cgu ? " checked" : ""}><span>J’accepte les <a href="#" data-legp="cgv">conditions de réservation</a> du salon et sa <a href="#" data-legp="conf">politique de confidentialité</a>.</span></label>
      <button class="go" id="rgo">${direct() ? "Confirmer ma réservation" : "Continuer"}</button>${REEL ? `<p class="petit rerr" style="color:#A04A4A"></p>` : ""}`;
    if (etape === 3) { if (numOk) { const c = rf.querySelector("#rt"); if (c) { c.value = numOk; c.readOnly = true; } }   /* numéro déjà vérifié : on ne le change plus ici */
      majSugg(); rf.dispatchEvent(new Event("input")); }
    if (etape === 4 && garantie()) {   /* D402 : l'écran validé par Marie le 22/12 */
      const lim = limiteRendu(), e = euros(garantie());
      rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(4)}</div><h2>Votre carte en garantie</h2>
      <div class="recap">${detail()}<div><span>À payer aujourd’hui</span><b>0 €</b></div><div><span>Au salon, le jour même</span><b>${K.type(R.pv) === "fixe" ? euros(R.prix) : "selon le prix final"}</b></div><div><span>Si vous ne venez pas</span><b>${e}</b></div></div>${avant}
      <p class="petit regle">${lim ? `Annulation gratuite avant le <b>${lim}</b>.` : "Ce rendez-vous est proche : le délai pour annuler gratuitement est <b>déjà passé</b>."}</p>
      <label><input type="checkbox" id="rga"><span>J’accepte que le salon prélève ${e} sur ma carte ${lim ? "si j’annule après cette date" : "si j’annule"} ou si je ne viens pas.</span></label>
      <button class="go" id="rgago">Ajouter ma carte</button>
      <p class="petit">${REEL ? "Votre carte est enregistrée par Stripe. Le salon ne voit jamais son numéro." : "Simulation : aucune carte n’est demandée."}</p><p class="petit rerr" aria-live="polite" style="color:#A04A4A"></p>`;
    } else if (etape === 4 && REEL && aPayer()) {
      const lim = limiteRendu();
      rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(4)}</div><h2>L’acompte</h2>
      <div class="recap">${detail()}<div><span>À payer maintenant</span><b>${euros(R.acompte)}</b></div><div><span>Le reste, au salon</span><b>${K.type(R.pv) === "fixe" ? euros(R.prix - R.acompte) : "selon le prix final"}</b></div></div>${avant}
      <p class="petit regle">${lim ? `Rendu si vous annulez avant le <b>${lim}</b>.` : "Ce rendez-vous est proche : le délai pour annuler en étant remboursée est <b>déjà passé</b>."}</p>
      <button class="go" data-carte>Réserver et payer ${euros(R.acompte)}</button>
      <p class="petit">Réservation avec obligation de paiement. Carte bancaire, sécurisé par Stripe.</p><p class="petit rerr" aria-live="polite" style="color:#A04A4A"></p>`;
    } else if (etape === 4 && REEL) rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(4)}</div><h2>On confirme ?</h2>${R.photo ? `<div class="rph-r"><img src="${R.photo}" alt=""><span>Votre photo part avec la réservation.</span></div>` : ""}
      ${R.acompte || detail() ? `<div class="recap">${detail()}${R.acompte ? `<div><span>Acompte</span><b>${euros(R.acompte)}</b></div>` : ""}</div>` : ""}${avant}${mailLigne()}
      <button class="go" data-reel>Confirmer ma réservation</button>
      ${R.acompte ? `<p class="petit">Le salon vous dira comment régler l’acompte.</p>` : ""}<p class="petit rerr" style="color:#A04A4A"></p>`;
    else if (etape === 4 && !R.acompte) rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(4)}</div><h2>On confirme ?</h2>${R.photo ? `<div class="rph-r"><img src="${R.photo}" alt=""><span>Votre photo part avec la réservation.</span></div>` : ""}${detail() ? `<div class="recap">${detail()}</div>` : ""}${avant}${mailLigne()}
      <button class="go" data-paye>Confirmer ma réservation</button>`;
    else if (etape === 4 && paypal()) rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(4)}</div><h2>L’acompte</h2>
      <div class="recap">${detail()}<div><span>Acompte à payer</span><b>${euros(R.acompte)}</b></div><div><span>Le reste, au salon</span><b>${K.type(R.pv) === "fixe" ? euros(R.prix - R.acompte) : "selon le prix final"}</b></div></div>${avant}
      <button class="pp-go" data-paye>Payer ${euros(R.acompte)} avec ${LOGO_PP}</button>
      <p class="petit">Simulation : aucun argent n’est pris. Sur le vrai site, la cliente paie sur votre page PayPal après avoir réservé.</p>`;
    else if (etape === 4) rf.innerHTML = tete + carte(`${R.jourTxt} à ${hm(R.heure)}`) + `<div class="kick">${pas(4)}</div><h2>L’acompte</h2>
      <div class="recap">${detail()}<div><span>Acompte à payer maintenant</span><b>${euros(R.acompte)}</b></div><div><span>Le reste, au salon</span><b>${K.type(R.pv) === "fixe" ? euros(R.prix - R.acompte) : "selon le prix final"}</b></div></div>${avant}
      <button class="apay" data-paye><svg viewBox="0 0 17 20" style="width:17px;height:20px;vertical-align:-3px;margin-right:3px"><path fill="currentColor" d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.6 4.8 2 5.8 1.1 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-3-4.4zM11.5 2.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z"/></svg>Pay</button><div class="ou"><span>ou par carte</span></div>
      <input class="champ" placeholder="Numéro de carte" autocomplete="off"><div class="deux"><input class="champ" placeholder="MM / AA" autocomplete="off"><input class="champ" placeholder="CVC" autocomplete="off"></div>
      <button class="go" data-paye>Payer l’acompte</button>
      <p class="petit">Simulation : aucun argent n’est pris. L’acompte est celui choisi par la prothésiste dans « Bon à savoir ».</p>`;
    if (etape === 5) rf.innerHTML = `<div class="poi"></div><button class="x" data-rx aria-label="Fermer">×</button><div class="ok"></div>
      <h2 style="margin-top:14px">${REEL && paypal() ? "Votre place est réservée" : R.prenom ? `C’est réservé, ${esc(R.prenom)} !` : "C’est réservé !"}</h2>${REEL && paypal() ? blocPaypal() : ""}${fin()}
      ${REEL ? `<p class="petit pmail">Le salon a bien reçu votre réservation.${R.photo ? (R.photoOk ? " Votre photo aussi." : " Votre photo n’a pas pu partir : montrez-la au salon le jour du rendez-vous.") : ""}</p>${R.email ? mel(R.email) : ""}` : `${garantie() ? `<p class="petit">Rien n’a été prélevé. Votre carte sert de garantie, puis elle est effacée.</p>` : ""}${R.acompte ? `<p class="petit">Acompte payé : ${euros(R.acompte)}</p>` : ""}<p class="petit">Ceci est un exemple : aucun rendez-vous n’est réservé.</p>
      <button class="go" id="rsms">Voir mes messages</button>`}`;
    const g = rf.querySelector("#rgo");
    if (g && aPayer()) { const m = rf.querySelector("#re"); m.placeholder = "E-mail (pour votre reçu)"; m.required = true; }
    rf.scrollTop = 0;
    montePlan();
  }
  const montant = n => `${(Number.isInteger(Math.round(n * 100) / 100) ? String(Math.round(n)) : (Math.round(n * 100) / 100).toFixed(2).replace(".", ","))} €`;
  /* ---------- 20/12 (D360, sql/80) : à domicile ----------
     La page ne connaît JAMAIS la position du salon (adresse cachée, sql/54) : le serveur répond seulement « 4 km, c'est bon ».
     « Chez moi » n'apparaît que si le serveur sait répondre (sql/80 lancé, position du salon enregistrée par l'appli). */
  let domOk = null, ouGeo = null, ouT = 0, ouN = 0;
  const fraisDom = () => R.ou === "dom" ? Math.max(0, +((BR.domicile || {}).frais) || 0) : 0;
  const domOn = () => !!(BR.domicile && BR.domicile.on === true && (REEL ? domOk === true : true));
  const verifDom = () => { if (!REEL || domOk !== null || !(BR.domicile && BR.domicile.on === true)) return; domOk = false;
    const P = BR.position || {}, la = +P.latitude || 46.6, lo = +P.longitude || 2.4;
    rpc("domicile_distance", { s: window.LOGI_SLUG, p_lat: la, p_lon: lo }).then(j => { domOk = !!(j && typeof j === "object" && "km" in j); }).catch(() => {}); };
  setTimeout(verifDom, 0);
  const ouPret = () => R.ou === "salon" || (R.ou === "dom" && !!ouGeo && ouGeo.ok);
  const vol = (a, b) => { const r = x => x * Math.PI / 180, h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2; return Math.max(1, Math.round(12742 * Math.asin(Math.min(1, Math.sqrt(h))))); };
  function majOu() { const D = BR.domicile || {}, nom = BR.nom || "Le salon";
    rf.querySelectorAll(".ac-c[data-dm]").forEach(b => { const on = b.dataset.dm === R.ou; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    const z = rf.querySelector(".dm-adr"); if (z) z.hidden = R.ou !== "dom";
    const c = rf.querySelector("#radr"); if (c && R.ouTape && !c.value) c.value = R.ouTape;
    const r = rf.querySelector(".dm-ret"), tot = rf.querySelector(".ac-tot"), ok = rf.querySelector("[data-dmok]"), G = ouGeo;
    if (r) { r.classList.toggle("dm-non", !!(G && !G.ok)); r.textContent = R.ou !== "dom" || !(R.ouTape || "").trim() ? "" : !G ? "On cherche votre adresse…"
      : G.err ? G.err : G.ok ? `${G.label} : c’est bon${G.km ? `, à ${G.km} km` : ""}. ${nom} vient chez vous.` : `${G.label} : trop loin (${G.km} km). ${nom} se déplace jusqu’à ${+D.km || 15} km. Vous pouvez venir au salon.`; }
    if (tot) tot.innerHTML = R.ou === "dom" ? (G && !G.ok && !G.err ? `<span class="dm-non">Trop loin : ${G.km} km</span><b></b>` : `<span>Chez vous${G && G.ok && G.km ? `, à ${G.km} km` : ""}</span><b>${fraisDom() ? "+ " + euros(fraisDom()) : "Sans frais"}</b>`) : R.ou === "salon" ? `<span>Au salon</span><b>${esc(BR.ville || "")}</b>` : `<span>Touchez où vous voulez votre rendez-vous</span>`;
    if (ok) ok.disabled = !ouPret();
    /* le message reste visible au-dessus du bas collé (petits iPhone) */
    if (r && r.textContent && G) { const bas = rf.querySelector(".ac-bas"), lim = bas ? bas.getBoundingClientRect().top - 10 : innerHeight, d = r.getBoundingClientRect().bottom - lim; if (d > 0) rf.scrollTo({ top: rf.scrollTop + d, behavior: "smooth" }); } }
  async function chercheAdr(q, n) {
    let f = null; try { const j = await fetch("https://data.geopf.fr/geocodage/search?limit=1&index=address&q=" + encodeURIComponent(q)).then(r => r.json()); f = j && j.features && j.features[0]; } catch (e) {}
    if (n !== ouN) return;
    const P = f && f.properties || {};
    if (!f || !(P.score > .35)) { ouGeo = { err: "Adresse introuvable : vérifiez le numéro, la rue et la ville." }; return majOu(); }
    if (P.type === "municipality") { ouGeo = { err: `Écrivez aussi la rue (ou le lieu-dit) à ${P.city || P.label}.` }; return majOu(); }
    const [lo, la] = f.geometry.coordinates, label = P.label;
    let km = null, okD = true;
    if (REEL) { try { const j = await rpc("domicile_distance", { s: window.LOGI_SLUG, p_lat: la, p_lon: lo }); if (n !== ouN) return;
        if (!j) { ouGeo = { err: "Le salon ne se déplace plus à domicile : choisissez « Au salon »." }; return majOu(); } km = j.km; okD = !!j.ok; }
      catch (e) { if (n !== ouN) return; ouGeo = { err: "Pas de connexion : réessayez dans un instant." }; return majOu(); } }
    else { const S = BR.position || {}; if (S.latitude) { km = vol([+S.latitude, +S.longitude], [la, lo]); okD = km <= (+((BR.domicile || {}).km) || 15); } }
    ouGeo = { ok: okD, km, label, la, lo }; majOu(); }
  rf.addEventListener("input", ev => { if (ev.target.id !== "radr") return; R.ouTape = ev.target.value; ouGeo = null; const n = ++ouN; majOu(); clearTimeout(ouT);
    const q = R.ouTape.trim(); if (q.length < 4) return; ouT = setTimeout(() => chercheAdr(q, n), 500); });
  /* ce qui part au serveur : ce qu'elle a tapé (bâtiment, étage…), complété par le code postal et la ville trouvés s'il n'y sont pas */
  const ouAdresse = () => { const t = (R.ouTape || "").replace(/\s+/g, " ").trim(), L = ouGeo && ouGeo.label || "", cp = (L.match(/\b\d{5}\b.*$/) || [""])[0];
    return (/\b\d{5}\b/.test(t) || !cp ? t : `${t}, ${cp}`).slice(0, 200); };
  const envoieDom = (debut, tel) => R.ou === "dom" && ouGeo && ouGeo.ok
    ? rpc("domicile_rdv", { s: window.LOGI_SLUG, p_debut: debut, p_tel: tel, p_adresse: ouAdresse(), p_lat: ouGeo.la, p_lon: ouGeo.lo }).then(x => x === true).catch(() => false) : null;
  function majTaille() {
    rf.querySelectorAll(".ac-c[data-tlc]").forEach(b => { const on = +b.dataset.tlc === R.tk; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    const p = BR.prestations[R.tk], tot = rf.querySelector(".ac-tot"), ok = rf.querySelector("[data-tlok]");
    if (tot) tot.innerHTML = p ? `<span>${esc(duree(+p.duree || 60))} · ${esc(p.nom)}</span><b>${esc(K.prix(p))}</b>` : `<span>Touchez votre longueur</span>`;
    if (ok) ok.disabled = !p;
  }
  /* 23/12 (Marie) : les photos d'une option (nail art niveau 1, niveau 2…). Option choisie : une phrase (phrasePhotos) et ses photos en petit, dessous ;
     toucher une photo l'agrandit (prestations-detail.js). La pro les ajoute dans la fiche de l'option (photosPresta) ; sans photo, la ligne ne change pas. */
  const photosOpt = (p, i) => { const u = K && K.photos ? K.photos(p) : []; if (!u.length) return "";
    return `<div class="ac-ph" data-acph="${i}"><div><p class="ac-idee">${esc(K.phrasePhotos ? K.phrasePhotos(p) : "Pour vous donner une idée")}</p><div class="ac-phs">${u.map((x, k) => `<span class="prd-f ac-pv" role="button" tabindex="0" aria-label="Agrandir la photo ${k + 1} : ${esc(p.nom)}" data-prd-k="${k}" data-prd-nom="${esc(p.nom)}" data-prd-u="${esc(JSON.stringify(u))}"><img src="${esc(x)}" alt="" loading="lazy"></span>`).join("")}</div></div></div>`; };
  { const s = document.createElement("style"); s.textContent = `
  .rs .ac-ph{display:grid;grid-template-rows:0fr;visibility:hidden;background:color-mix(in srgb,var(--rs) 7%,#fff);transition:grid-template-rows .32s cubic-bezier(.32,.72,0,1),visibility 0s .32s}
  .rs .ac-ph.on{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows .32s cubic-bezier(.32,.72,0,1)}
  .rs .ac-ph>div{overflow:hidden;min-height:0}
  .rs .ac-idee{overflow-wrap:anywhere;margin:0;padding:0 16px 8px;font:400 14px/1.35 Jost;color:#5d554e;text-align:left}
  .rs .ac-phs{display:flex;gap:8px;padding:0 16px 14px}
  .rs .ac-phs .ac-pv{width:76px;height:76px;margin:0}
  html body .rs .ac-pv img{border-radius:14px!important;box-shadow:none!important}
  .rs .ac-pv:after{content:"";position:absolute;right:5px;bottom:5px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.92) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%231E1C1B' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 1.8h3.2V5M5 10.2H1.8V7M10 2 7 5M2 10l3-3'/%3E%3C/svg%3E") center/12px no-repeat}
  .rs .ac:not(.tout) .ac-c.autre+.ac-ph,.rs .ac-c.ac-cache+.ac-ph{display:none}
  @media (prefers-reduced-motion:reduce){.rs .ac-ph,.rs .ac-ph.on{transition:none}}`; document.head.appendChild(s); }
  /* les photos ouvertes ne restent pas cachées sous le total : la liste monte juste ce qu'il faut */
  function montrePhotos(i) { const z = rf.querySelector(`[data-acph="${i}"]`); if (!z) return;
    setTimeout(() => { const bas = rf.querySelector(".ac-bas"); if (!bas || !z.isConnected || !z.classList.contains("on")) return; const d = z.getBoundingClientRect().bottom - bas.getBoundingClientRect().top;
      if (d > 0) rf.scrollBy({ top: d + 6, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }, 330); }
  function majPlus() {
    rf.querySelectorAll("[data-acph]").forEach(z => z.classList.toggle("on", +z.dataset.acph in R.plus));
    rf.querySelectorAll(".ac-c[data-ac]").forEach(b => { const i = +b.dataset.ac, p = BR.prestations[i], on = i in R.plus, n = R.plus[i] || 1;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
      const em = b.querySelector(".ac-n em"); if (em) em.textContent = n;
      const t = K.type(p); b.querySelector("small").textContent = t === "devis" ? "sur devis" : (t === "des" ? "dès " : "+") + montant(+p.prix * (on ? n : 1)) + (parOngle(p) && !on ? " / ongle" : ""); });
    const tot = rf.querySelector(".ac-tot"); if (!tot) return; const b0 = tot.querySelector("b")?.textContent;
    tot.innerHTML = `<span>${esc(duree(R.duree))} · ${esc(R.nom)}</span><b>${R.prix == null ? "Sur devis" : esc(K.prix(R.pv))}</b>`;
    const b = tot.querySelector("b"); if (b0 && b0 !== b.textContent) { b.classList.remove("saute"); void b.offsetWidth; b.classList.add("saute"); setTimeout(() => b.classList.remove("saute"), 220); }
  }
  /* après le choix de la prestation : « Et avec ça ? » si le salon a des petits plus, sinon le jour */
  const apresPresta = () => { if (R.offre) { if (preplus != null && BR.prestations[preplus] && estPlus(BR.prestations[preplus])) { R.plus[preplus] = 1; R.ordre.push(preplus); calcule(); } etape = 1.5; } else etape = 2; preplus = null; };
  async function relisMois() { if (!REEL) return; try { const b = await rpc("lire_site", { s: window.LOGI_SLUG }); if (b && typeof b === "object") { BR.moisFermes = Array.isArray(b.moisFermes) ? b.moisFermes : []; BR.moisOuverts = Array.isArray(b.moisOuverts) ? b.moisOuverts : []; BR.moisAuto = b.moisAuto !== false; BR.resaClientes = b.resaClientes === true; BR.regrouper = b.regrouper === true;
      /* 14/12 (sql/62) : la pause que la pro a posée à la main ce jour-là, et ses horaires (relus à chaque ouverture) */
      BR.pauses = b.pauses && typeof b.pauses === "object" ? b.pauses : {}; if (Array.isArray(b.horaires)) BR.horaires = window.logiPropre ? window.logiPropre(b.horaires) : b.horaires; } } catch (e) {} }
  /* ---------- 22/11 (D97) : l'acompte par carte ---------- */
  /* 16/12 (règle 16 de docs/ACOMPTE.md) : jamais plus de 3 mois entre le paiement et le rendez-vous ; plus loin, l'acompte se règle comme avant (le serveur fait pareil) */
  function dansTroisMois() { if (!jourChoisi) return true; const d = new Date(jourChoisi.date); d.setMinutes(R.heure || 0); return d - Date.now() <= 92 * 864e5; }
  function aPayer() { return CARTE && +R.acompte >= .5 && dansTroisMois(); }
  function limiteRendu() {
    const n = parseInt(String((BR.regles || {}).annulation || "").replace(/\D/g, ""), 10), h = isNaN(n) ? 48 : n;
    const d = new Date(jourChoisi.date); d.setMinutes(R.heure);
    const l = new Date(d.getTime() - h * 36e5);
    return l <= new Date() ? "" : `${l.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${hm(l.getHours() * 60 + l.getMinutes())}`;
  }
  function lireCarte() { return carteLue || (carteLue = Promise.all([rpc("acompte_salon", { s: window.LOGI_SLUG }).then(o => { CARTE = o === true; }), lireGarantie()]).catch(() => { carteLue = null; })); }
  /* D402 : demandé seulement si le salon a choisi « Sa carte en garantie » ; sinon rien ne change, pas une question de plus au serveur */
  function lireGarantie() { return (BR.regles || {}).protege !== "garantie" ? Promise.resolve() : rpc("garantie_salon", { s: window.LOGI_SLUG }).then(o => { GARANTIE = o === true; }); }
  /* D402 : le salon a changé ses règles pendant qu'elle réservait : on relit, on recalcule, elle revoit le bon montant */
  async function relisRegles() { try { const b = await rpc("lire_site", { s: window.LOGI_SLUG }); if (b && b.regles) BR.regles = b.regles; } catch (e) {} carteLue = null; GARANTIE = false; await lireCarte(); calcule(); }
  const EN_COURS = "loginail-acompte:" + (window.LOGI_SLUG || "");
  const gardeCarte = id => { try { id ? sessionStorage.setItem(EN_COURS, id) : sessionStorage.removeItem(EN_COURS); } catch (e) {} };
  const enCours = () => { try { return sessionStorage.getItem(EN_COURS); } catch (e) { return null; } };
  function dehors(url) { try { if (window.top !== window && window.top.location.origin === location.origin) return void (window.top.location.href = url); } catch (e) {} location.href = url; }
  function ecranRetour(titre, corps, fait, bouton) {
    etape = 6;
    rf.innerHTML = `<div class="poi"></div><button class="x" data-rx aria-label="Fermer">×</button>${fait ? '<div class="ok"></div>' : ""}<h2 style="margin-top:14px">${titre}</h2>${corps}${bouton || ""}`;
    rs.classList.add("on");
  }
  async function retourPaiement(id, abandon) {
    ecranRetour("Un instant…", `<p class="petit">On vérifie votre réservation.</p>`);
    let gar = false;
    for (let n = 0; n < 8; n++) {
      let a;
      try { a = await argent({ action: "etat", id, abandon }); } catch (e) { await new Promise(r => setTimeout(r, 1500)); continue; }
      gar = a.genre === "garantie";   /* D402 */
      if (a.etat === "attente") { await new Promise(r => setTimeout(r, 1500)); continue; }
      gardeCarte(null);
      if (a.etat === "libere" && gar) { await chargeOcc(); return a.reprise
        ? ecranRetour("Ce moment vient d’être pris", `<p class="petit">Votre carte n’est pas gardée, et rien n’est prélevé.</p>`, false, `<button class="go" data-reprendre>Choisir un autre moment</button>`)
        : ecranRetour("Carte non ajoutée", `<p class="petit">Rien n’est prélevé, et aucun rendez-vous n’est pris.</p>`, false, `<button class="go" data-reprendre>Reprendre ma réservation</button>`); }
      if (a.etat === "libere") { await chargeOcc(); return ecranRetour("Paiement annulé", `<p class="petit">Rien n’a été payé, et aucun rendez-vous n’est pris.</p>`, false, `<button class="go" data-reprendre>Reprendre ma réservation</button>`); }
      if (["a_rembourser", "remb_cours", "rembourse", "echec"].includes(a.etat)) return ecranRetour("Réservation non gardée",
        `<p class="petit">${a.etat === "echec" ? "Votre remboursement n’a pas abouti : appelez le salon, il doit vous rendre votre acompte." : `Votre acompte de ${euros(a.cents / 100)} vous est rendu sur votre carte (quelques jours selon votre banque).`}</p>`, false, `<button class="go" data-reprendre>Choisir un autre moment</button>`);
      const d = new Date(a.debut);
      /* 20/12 (sql/80) : elle avait choisi « Chez moi » avant de payer : l'adresse part maintenant que le rendez-vous existe */
      let dmTxt = ""; try { const g = JSON.parse(sessionStorage.getItem("loginail-dom") || "null"); sessionStorage.removeItem("loginail-dom");
        if (g && g.s === window.LOGI_SLUG) { const okDom = await rpc("domicile_rdv", { s: g.s, p_debut: g.debut, p_tel: g.tel, p_adresse: g.adresse, p_lat: g.la, p_lon: g.lo }).catch(() => false);
          dmTxt = okDom === true ? `<div><span>Où</span><b>Chez vous, ${esc(g.adresse)}</b></div>` : `<div><span>Où</span><b>Votre adresse n’a pas pu partir : donnez-la au salon</b></div>`; } } catch (e) {}
      /* 22/12 : ses ongles, son mot et sa photo partent aussi après Stripe (avant, ils étaient perdus quand elle payait un acompte) */
      let phTxt = ""; try { const u = JSON.parse(sessionStorage.getItem("loginail-suite") || "null"); sessionStorage.removeItem("loginail-suite");
        if (u && u.s === window.LOGI_SLUG && Date.parse(u.debut) === +d) {
          if ((u.ongles || []).length || u.mot) await rpc("ongles_rdv", { s: u.s, p_debut: u.debut, p_tel: u.tel, p_ongles: u.ongles || [], p_mot: u.mot || "" }).catch(() => false);
          if (u.photo) { R.photo = u.photo; R.tel = u.tel; phTxt = await envoiePhoto(u.debut) ? " Votre photo aussi." : " Votre photo n’a pas pu partir : montrez-la au salon le jour du rendez-vous."; R.photo = null; } } } catch (e) {}
      const quandR = `<div class="recap"><div><span>Prestation</span><b>${esc(a.titre || "Rendez-vous")}</b></div><div><span>Quand</span><b>${d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${hm(d.getHours() * 60 + d.getMinutes())}</b></div>${dmTxt}`;
      if (gar) return ecranRetour("C’est réservé !", `${quandR}<div><span>Payé aujourd’hui</span><b>0 €</b></div></div>
        <p class="petit">Rien n’a été prélevé. Votre carte sert de garantie, puis elle est effacée : au plus tard 7 jours après le rendez-vous.</p>
        <p class="petit pmail">Le salon a bien reçu votre réservation.${phTxt}</p>${mel("")}`, true);
      return ecranRetour("C’est réservé !", `<div class="recap"><div><span>Prestation</span><b>${esc(a.titre || "Rendez-vous")}</b></div><div><span>Quand</span><b>${d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${hm(d.getHours() * 60 + d.getMinutes())}</b></div>${dmTxt}<div><span>Acompte payé</span><b>${euros(a.cents / 100)} ✓</b></div></div>
        <p class="petit pmail">Le salon a bien reçu votre réservation.${phTxt}</p>${mel("")}`, true);
    }
    if (gar) return ecranRetour("On vérifie encore", `<p class="petit">Rien n’est prélevé. Si vous avez ajouté votre carte, votre confirmation arrive par e-mail. Sinon, appelez le salon.</p>`);
    ecranRetour("On vérifie encore", `<p class="petit">Si vous avez payé, ne payez pas une deuxième fois : votre confirmation arrive par e-mail. Sinon, appelez le salon.</p>`);
  }
  { const st = document.createElement("style"); st.textContent = `.pp-prio .pp-h{grid-template-columns:1fr!important}
.pp-prio .pp-h button{grid-column:1/-1;background:#fff;box-shadow:inset 0 0 0 1.5px var(--pp,#1E1C1B);font-weight:400}
.pp-prio .pp-h button b{font-weight:500}
.pp-prio .pp-h button.on{background:var(--pp,#1E1C1B);color:#F6F3EF;box-shadow:none}`; document.head.appendChild(st); }
  /* 20/12 (D353) : ses heures « En prio ». Serveur pas encore à jour (sql/81 pas lancé) = aucune, la réservation marche comme avant.
     Hors du vrai site (démo, aperçu) : window.LOGI_PRIO = ["2026-12-22T12:00", …] si la page en donne. */
  async function chargePrio() { const a = new Date(), b = new Date(); b.setDate(b.getDate() + 367);
    if (!REEL) { PRIO = (Array.isArray(window.LOGI_PRIO) ? window.LOGI_PRIO : []).map(x => new Date(x)).filter(d => !isNaN(d)); return; }
    try { const l = await rpc("heures_prio_site", { s: window.LOGI_SLUG, de: cle(a), a: cle(b) }); PRIO = (l || []).map(x => new Date(x.debut || x)).filter(d => !isNaN(d)); } catch (e) { PRIO = []; } }
  /* celles qui sont encore libres pour SA prestation (même calcul que les autres heures : horaires, rendez-vous pris, pause, mois fermés) */
  const prioLibres = () => { const vu = new Set(); return PRIO.filter(d => d > new Date()).sort((x, y) => x - y).map(d => { const j = new Date(d); j.setHours(0, 0, 0, 0);
      return { d, k: cle(j), t: d.getHours() * 60 + d.getMinutes(), J: jourDe(j) }; })
    .filter(x => { const id = x.k + "|" + x.t; if (vu.has(id)) return false; vu.add(id); return creneaux(x.J, R.duree).includes(x.t); }).slice(0, 6); };
  async function chargeOcc() { const pp = chargePrio(); if (!REEL) return pp; const a = new Date(), b = new Date(); b.setDate(b.getDate() + 367);   /* 29/11 : les 12 mois d'un coup (seulement début et fin des rendez-vous) */
    try { const l = await rpc("moments_pris", { s: window.LOGI_SLUG, de: cle(a), a: cle(b) }); OCC = {};
      (l || []).forEach(m => { const d = new Date(m.debut), f = new Date(m.fin), k = cle(d); (OCC[k] = OCC[k] || []).push([d.getHours() * 60 + d.getMinutes(), f.getHours() * 60 + f.getMinutes() + (cle(f) !== k ? 1440 : 0)]); }); } catch (e) {} await pp; }
  /* la prestation touchée n'est plus là, ou a changé : rien n'est enregistré, on lui remontre la liste à jour */
  async function prestaChangee() {
    const nom = R.nom;
    let aJour = false;
    try { const b = await rpc("lire_site", { s: window.LOGI_SLUG }); if (b && Array.isArray(b.prestations)) { window.logiNomsBruts?.(b.prestations); BR.prestations = window.logiPropre ? window.logiPropre(b.prestations) : b.prestations; aJour = true; } } catch (e) {}
    R = {}; att = 0; jourChoisi = null; etape = 1; dessine();
    rf.querySelector("h2").insertAdjacentHTML("afterend", `<div class="chg" role="alert"><b>« ${esc(nom)} » vient d’être modifiée ou retirée par le salon.</b>Rien n’a été enregistré. ${aJour ? "Choisissez dans la liste à jour." : "Rechargez la page pour voir la liste à jour."}</div>`);
  }
  /* 22/11 (sql/32) : le salon a mis sa pause pendant qu'elle réservait : rien n'est enregistré, on lui montre les heures à jour */
  async function pauseMidi() {
    let aJour = false;
    try { const b = await rpc("lire_site", { s: window.LOGI_SLUG }); if (b && Array.isArray(b.horaires)) { BR.horaires = window.logiPropre ? window.logiPropre(b.horaires) : b.horaires; jourChoisi.h = b.horaires[jourChoisi.j] || null; aJour = true; } } catch (e) {}
    await Promise.all([chargeOcc(), relisMois()]);   /* 14/12 : avec la pause posée par la pro (sql/62) */
    if (aJour) jourChoisi.h = BR.horaires[jourChoisi.j] || null;
    etape = 2; att = 0; dessine();
    window.LOGI_MIDI?.refus(rf, { jour: jourChoisi, heure: R.heure, aJour });
  }
  async function ouvre(ligne) { if (etape >= 5 || att === 2) { R = {}; etape = 1; jourChoisi = null; } att = 0;
    /* 22/11 (Marie) : « tu me remets pas tout ça » — elle a touché sa prestation, on ne lui remontre pas la liste */
    const i = ligne ? indexDe(ligne) : -1;
    preplus = null;
    if (i >= 0 && !vis(BR.prestations[i])) { /* cachée : on ne l'ouvre pas */ }
    else if (i >= 0 && estPlus(BR.prestations[i]) && aBase()) { R = {}; preplus = i; jourChoisi = null; etape = 1; }   /* un petit plus touché : d'abord la prestation */
    else if (i >= 0 && tailles(i).length) { R = { tl: i, direct: true }; jourChoisi = null; etape = 1.2; }   /* D356 : d'abord sa longueur */
    else if (i >= 0) { choisir(BR.prestations[i], i); R.direct = true; jourChoisi = null; apresPresta(); }
    else if (R.direct && (etape === 2 || etape === 1.5)) { R = {}; etape = 1; jourChoisi = null; }   /* « Réserver » tout court : elle n'a rien choisi */
    await Promise.all([chargeOcc(), relisMois(), REEL ? lireCarte() : null]);
    /* 19/11 : lien de l'e-mail → sa prestation est déjà choisie, on ouvre sur « Le jour et l'heure » */
    if (prestaVoulue) { const i = BR.prestations.findIndex(p => vis(p) && String(p.nom).trim() === prestaVoulue.trim()); prestaVoulue = "";
      if (i >= 0) { const p = BR.prestations[i]; choisir(p, i); jourChoisi = null; etape = 2; } }
    ident = clientesSeul() && !numOk ? 1 : 0;
    dessine(); rs.classList.add("on");
    /* 17/12 (D327) : lien « Une place s'est libérée » : la place tout de suite à l'écran, sous le calendrier (dès que la page est affichée) */
    if (etape === 2 && vueJ === "cal" && place) { const va = n => { const b = rf.querySelector(".pp-jt"); if (!b) return; if (b.offsetParent && rf.clientHeight) montreJour(false); else if (n) setTimeout(() => va(n - 1), 100); }; va(30); } }
  /* la place de la ligne touchée ; le nom fait foi si la liste a été relue entre-temps */
  function indexDe(ligne) {
    const nom = ligne.dataset.pn, i = +ligne.dataset.pi, l = BR.prestations || [];
    if (l[i] && String(l[i].nom ?? "") === nom) return i;
    const k = l.map((p, n) => String(p.nom ?? "") === nom ? n : -1).filter(n => n >= 0);
    return k.length === 1 ? k[0] : -1;
  }
  /* 18/11 : en arrivant par le lien « Réserver cette place » de l'e-mail, la réservation s'ouvre toute seule */
  if (jourVoulu) setTimeout(() => ouvre(), 600);
  /* « Réserver » sur son site ouvre la réservation (au lieu du message « étape 5 ») */
  document.addEventListener("click", ev => { if (ev.target.closest(".rs")) return; const b = ev.target.closest("[data-res]"); if (!b) return; ev.preventDefault(); ev.stopPropagation(); ouvre(b.closest("[data-pi]")); }, true);
  /* une heure touchée (liste ou calendrier) = « Vos coordonnées » ; on retient où elle était pour Retour */
  const prendHeure = m => { scrollJ = rf.scrollTop; R.heure = m; R.date = jourChoisi.date.toISOString(); R.jour = cle(jourChoisi.date); R.jourTxt = jourChoisi.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); if (R.p) calcule(); etape = 3; dessine(); };
  rf.addEventListener("click", ev => {
    const t = ev.target.closest("button"); if (!t) return;
    if (t.hasAttribute("data-rx")) return ferme();
    if (t.dataset.sugg) { const c = rf.querySelector("#re"); c.value = t.dataset.sugg; majSugg(); rf.dispatchEvent(new Event("input")); return; }
    if (t.hasAttribute("data-modmail")) { etape = 3; dessine(); const c = rf.querySelector("#re"); if (c) { c.focus(); c.select(); } return; }
    if (t.hasAttribute("data-reprendre")) { R = {}; jourChoisi = null; etape = 1; return dessine(); }
    if (t.id === "rgago" && !REEL) { t.textContent = "Carte ajoutée ✓"; setTimeout(() => { etape = 5; dessine(); }, 700); return; }
    if (t.hasAttribute("data-carte") || t.id === "rgago") {   /* D402 : même chemin que l'acompte, avec 0 € à payer */
      const gar = t.id === "rgago", mot = t.textContent, z = rf.querySelector(".rerr"), d = new Date(jourChoisi.date); d.setMinutes(R.heure);
      t.disabled = true; t.textContent = "Un instant…"; if (z) z.textContent = "";
      argent({ action: gar ? "garantie" : "payer", ...(gar ? { p_cents: Math.round(garantie() * 100) } : {}), s: window.LOGI_SLUG, p_presta: R.i, p_debut: d.toISOString(), p_prenom: R.prenom, p_nom: R.nomC, p_tel: R.tel, p_email: R.email, p_ok_anniv: !!R.okAnniv, p_choisie: vue(R.i), p_accord: true,
        /* 16/12 : avec ses petits plus, le serveur recalcule le total et l'acompte (reserver_avec_plus) */
        p_plus: R.ordre && R.ordre.length ? R.ordre.map(i => ({ ...vue(i), n: R.plus[i] })) : null })
        .then(j => {
          if (!/^https:\/\/checkout\.stripe\.com\//.test(j.url || "")) throw new Error("adresse");
          gardeCarte(j.id); if (R.ou === "dom" && ouGeo && ouGeo.ok) { try { sessionStorage.setItem("loginail-dom", JSON.stringify({ s: window.LOGI_SLUG, debut: d.toISOString(), tel: R.tel, adresse: ouAdresse(), la: ouGeo.la, lo: ouGeo.lo })); } catch (e) {} }
          /* 22/12 : ses ongles, son mot et sa photo l'attendent ici (sans la photo si le téléphone n'a pas la place) */
          { const u = { s: window.LOGI_SLUG, debut: d.toISOString(), tel: R.tel, ongles: (R.ongles || []).map(k => ONGLES[k]), mot: (R.mot || "").trim().slice(0, 300) };
            try { sessionStorage.removeItem("loginail-suite"); if (u.ongles.length || u.mot || R.photo) sessionStorage.setItem("loginail-suite", JSON.stringify({ ...u, photo: R.photo || "" })); }
            catch (e) { try { sessionStorage.setItem("loginail-suite", JSON.stringify(u)); } catch (e2) {} } }
          dehors(j.url); })
        .catch(async e => { const m = String(e.message || "");
          if (m === "prestation_changee") return prestaChangee();
          if (m === "pris") { await chargeOcc(); etape = 2; dessine(); const k = rf.querySelector(".rien,.h"); if (k) k.insertAdjacentHTML("beforebegin", `<p class="petit" style="color:#A04A4A">Ce créneau vient d’être pris, choisissez-en un autre.</p>`); return; }
          /* sql/89 : elle est dispensée (on ne le savait pas) : rien à payer, elle confirme */
          if (nouvSeul() && /^pas_de_(paiement|garantie)$/.test(m) && await quiEst(nouv.n, true) === "dispensee") { nouv.r = "dispensee"; calcule(); return dessine(); }
          if (m === "pas_de_paiement") { CARTE = false; return dessine(); }
          if (m === "pas_de_garantie" || m === "montant") { await relisRegles(); if (m === "pas_de_garantie") GARANTIE = false; dessine();
            const z2 = rf.querySelector(".rerr"); if (z2) z2.textContent = "Le salon vient de changer ses conditions : relisez avant de confirmer."; return; }
          if (m === "pause") return pauseMidi();
          if (m === "reservee_clientes") { garde(""); ident = 1; return dessine(); }
          if (m === "mois ferme") { const dR = new Date(R.date || Date.now()); await relisMois(); if (!moisFerme(dR)) BR.moisFermes = (BR.moisFermes || []).concat(cleMois(dR));
            moisV = Math.max(0, Math.min(NMOIS, moisDe(dR))); jourChoisi = prochains()[0]; etape = 2; return dessine(); }
          t.disabled = false; t.textContent = mot;
          if (z) z.textContent = m === "email" ? "Vérifiez votre e-mail." : m === "trop" ? "Trop d’essais. Appelez le salon." : m === "recommencer" ? "Touchez encore une fois pour recommencer." : gar ? "La page de la carte n’a pas pu s’ouvrir. Réessayez, ou appelez le salon." : "Le paiement n’a pas pu s’ouvrir. Rien n’a été payé. Réessayez, ou appelez le salon."; });
      return; }
    if (t.hasAttribute("data-ret") && etape === 1.8) { R.ou = null; if (R.offre) etape = 1.5; else if (R.tl != null) etape = 1.2; else { if (R.direct) { R = {}; etape = 1; jourChoisi = null; return ferme(); } etape = 1; } return dessine(); }
    if (t.hasAttribute("data-ret") && etape === 2 && R.ou) { etape = 1.8; return dessine(); }
    if (t.dataset.dm) { R.ou = t.dataset.dm; majOu(); if (R.ou === "dom") { const c = rf.querySelector("#radr"); if (c && !c.value) setTimeout(() => c.focus(), 250); } return; }
    if (t.hasAttribute("data-dmok")) { if (!ouPret()) return; R.ouAdr = R.ou === "dom" ? ouAdresse() : ""; etape = 2; return dessine(); }
    if (t.hasAttribute("data-ret")) {
      /* D356 : depuis « Quelle longueur ? », retour à la liste (ou au site) ; depuis les options ou le jour, retour à la longueur (gardée) */
      if (etape === 1.2) { const d = R.direct; R = {}; etape = 1; jourChoisi = null; return d ? ferme() : dessine(); }
      if (R.tl != null && (etape === 1.5 || (etape === 2 && !R.offre))) { etape = 1.2; return dessine(); }
      if (etape === 2 && R.offre) { etape = 1.5; return dessine(); }   /* ses petits plus sont gardés */
      if (R.direct && (etape === 2 || etape === 1.5)) { R = {}; etape = 1; jourChoisi = null; return ferme(); }   /* retour = le site, là où elle a touché */
      if (etape === 1.5) { etape = 1; return dessine(); }
      if (etape === 3) { etape = 2; dessine(); rf.scrollTop = scrollJ; return; }   /* 17/12 (D327) : la liste ou le calendrier, là où elle était */
      etape--; return dessine(); }
    /* « Et avec ça ? » : toucher ajoute, retoucher enlève ; « / ongle » : − n + */
    if (t.dataset.ac != null) { const i = +t.dataset.ac, m = ev.target.closest("[data-acm]");
      if (m && i in R.plus) { R.plus[i] = Math.min(10, Math.max(0, R.plus[i] + +m.dataset.acm)); if (!R.plus[i]) { delete R.plus[i]; R.ordre.splice(R.ordre.indexOf(i), 1); } }
      else if (i in R.plus) { delete R.plus[i]; R.ordre.splice(R.ordre.indexOf(i), 1); }
      else if (R.ordre.length < 10) { R.plus[i] = 1; R.ordre.push(i); montrePhotos(i); }
      calcule(); return majPlus(); }
    if (t.hasAttribute("data-acv")) { rf.querySelector(".ac").classList.add("tout"); return; }
    if (t.hasAttribute("data-acok")) { jourChoisi = null; etape = 2; return dessine(); }
    if (t.dataset.tlc != null) { R.tk = +t.dataset.tlc; return majTaille(); }
    if (t.hasAttribute("data-tlok")) { const k = R.tk, p = BR.prestations[k]; if (!p || !tailles(R.tl).includes(k)) return;
      const tl = R.tl, d = R.direct; choisir(p, k); R.tl = tl; R.tk = k; if (d) R.direct = true; jourChoisi = null; apresPresta(); return dessine(); }
    /* 18/11 · liste d'attente */
    if (t.hasAttribute("data-att")) { att = 1; return dessine(); }
    if (t.hasAttribute("data-tout")) { if (place) place.tout = true; return dessine(); }
    if (t.hasAttribute("data-att-ret")) { att = 0; return dessine(); }
    if (t.hasAttribute("data-att-fin")) { att = 0; R = {}; etape = 1; jourChoisi = null; return ferme(); }
    if (t.id === "ago") { const p = rf.querySelector("#ap").value.trim(), tl = rf.querySelector("#at").value.trim(), em = rf.querySelector("#ae").value.trim(), z = rf.querySelector(".aerr");
      if (!REEL) { att = 2; return dessine(); }
      t.disabled = true; t.textContent = "Un instant…";
      rpc("attendre", { s: window.LOGI_SLUG, p_jour: cle(jourChoisi.date), p_presta: R.i, p_prenom: p, p_tel: tl, p_email: em, p_choisie: vue(R.i) })
        .then(() => { att = 2; dessine(); })
        .catch(e => { const m = String(e.message || ""); if (m === "prestation_changee") return prestaChangee();
          if (m === "reservee_clientes") { garde(""); att = 0; ident = 1; return dessine(); }
          t.disabled = false; t.textContent = "Me prévenir";
          if (z) z.textContent = m === "email" ? "Vérifiez votre e-mail." : m === "coordonnees" ? "Vérifiez votre prénom et votre téléphone." : /^(trop|plein)$/.test(m) ? "La liste d’attente est pleine pour l’instant. Appelez le salon." : "Ça n’a pas marché. Réessayez, ou appelez le salon."; });
      return; }
    if (t.dataset.p && vis(BR.prestations[+t.dataset.p]) && tailles(+t.dataset.p).length) { R = { tl: +t.dataset.p }; jourChoisi = null; etape = 1.2; return dessine(); }
    if (t.dataset.p && vis(BR.prestations[+t.dataset.p])) { const p = BR.prestations[+t.dataset.p]; choisir(p, +t.dataset.p); jourChoisi = null; apresPresta(); return dessine(); }
    /* 17/12 (D327) : les prochaines places */
    if (t.dataset.pt) { const d = window.LOGI_PLACES.deCle(t.dataset.pk); jourChoisi = jourDe(d); moisV = moisDe(d); return prendHeure(+t.dataset.pt); }
    if (t.dataset.ppPlush) { ouvH[t.dataset.ppPlush] = 1; return redessine(); }
    if (t.hasAttribute("data-pp-suite")) { nbJ += 4; return redessine(); }
    if (t.hasAttribute("data-pp-cal")) { vueJ = "cal"; aideAtt = false; jourChoisi = null; return dessine(); }
    if (t.hasAttribute("data-pp-att")) { vueJ = "cal"; aideAtt = true; jourChoisi = null; return dessine(); }   /* la liste d'attente est pour UN jour : elle le touche dans le calendrier */
    if (t.hasAttribute("data-pp-liste")) { vueJ = "liste"; aideAtt = false; return dessine(); }
    if (t.dataset.pj) { const d0 = debutMoisV(moisV); jourChoisi = jourDe(new Date(d0.getFullYear(), d0.getMonth(), +t.dataset.pj)); return redessine(true); }
    if (t.dataset.moVa) { sensMois = +t.dataset.moVa > moisV ? 1 : -1; moisV = +t.dataset.moVa; const P0 = prochains(); jourChoisi = P0.find(x => creneaux(x, R.duree).length) || P0.find(ouvertJ) || P0[0]; return redessine(); }
    if (t.dataset.mo) { const m = moisV + +t.dataset.mo; if (m < 0 || m > NMOIS) return; moisV = m; jourChoisi = null; sensMois = +t.dataset.mo;
      const P0 = prochains(); jourChoisi = P0.find(x => creneaux(x, R.duree).length) || P0.find(ouvertJ) || P0[0]; return redessine(); }
    if (t.dataset.t) return prendHeure(+t.dataset.t);
    if (t.id === "rgo") { R.prenom = rf.querySelector("#rp").value.trim(); R.nomC = rf.querySelector("#rn").value.trim(); R.tel = rf.querySelector("#rt").value.trim(); R.email = rf.querySelector("#re").value.trim(); R.cgu = !!rf.querySelector("#rc")?.checked; R.okAnniv = !!rf.querySelector("#ranniv")?.checked; if (!direct()) { etape = 4; return dessine(); } }
    if (t.hasAttribute("data-paye") || (t.id === "rgo" && !REEL)) { t.textContent = t.id === "rgo" ? "Un instant…" : t.classList.contains("go") ? "PAIEMENT ACCEPTÉ ✓" : "✓";
      setTimeout(() => { etape = 5; try { localStorage.setItem("loginail-resa", JSON.stringify({ ...R, salon: BR.nom, rue: BR.rue, cp: BR.cp, ville: BR.ville, placeId: BR.placeId }));
        const L = lis("loginail-resas") || []; L.push({ id: Date.now(), date: R.jour, heure: R.heure, duree: R.duree, prenom: R.prenom, nom: R.nomC, tel: R.tel, email: R.email, okAnniv: !!R.okAnniv, ongles: (R.ongles || []).map(k => ONGLES[k]), mot: R.mot || "", presta: R.nom, prix: R.prix, acompte: R.acompte, vu: false }); localStorage.setItem("loginail-resas", JSON.stringify(L)); } catch (e) {} dessine(); }, 900); return; }
    if (t.hasAttribute("data-reel") || (t.id === "rgo" && REEL)) { t.disabled = true; t.textContent = "Un instant…"; const d = new Date(jourChoisi.date); d.setMinutes(R.heure);
      const corps = { s: window.LOGI_SLUG, p_presta: R.i, p_debut: d.toISOString(), p_prenom: R.prenom, p_nom: R.nomC, p_tel: R.tel, p_email: R.email, p_ok_anniv: !!R.okAnniv, p_choisie: vue(R.i) };
      /* 23/11 (sql/37) : avec des petits plus, le serveur vérifie chacun et calcule lui-même titre, durée, prix et acompte */
      (R.ordre && R.ordre.length ? rpc("reserver_avec_plus", { ...corps, p_plus: R.ordre.map(i => ({ ...vue(i), n: R.plus[i] })) }) : rpc("reserver", corps))
        .then(async id => { if (nouvSeul() && typeof id === "string") { try { const v = await rpc("acompte_rdv", { p_rdv: id }); if (v != null && isFinite(+v)) R.acompte = +v; } catch (e) {} }   /* sql/89 */
          const dm = envoieDom(d.toISOString(), R.tel);   /* 20/12 (sql/80) : chez elle */
          /* 11/12 (sql/54) : adresse cachée = le site ne connaît pas la rue ; la cliente qui vient de réserver la reçoit ici */
          if (BR.adresseCachee && typeof id === "string") { try { R.adr = await rpc("adresse_rdv", { p_rdv: id }); } catch (e) {} }
          /* 19/12 (D345, sql/77) : ses ongles et son mot partent juste après, comme la photo ; si ça rate, la réservation est quand même faite */
          const og = (R.ongles && R.ongles.length) || (R.mot || "").trim() ? rpc("ongles_rdv", { s: window.LOGI_SLUG, p_debut: d.toISOString(), p_tel: R.tel, p_ongles: (R.ongles || []).map(k => ONGLES[k]), p_mot: (R.mot || "").trim().slice(0, 300) }).catch(() => false) : null;
          if (R.photo) R.photoOk = await envoiePhoto(d.toISOString()); if (og) await og; if (dm) R.domOk = await dm; etape = 5; dessine(); })
        .catch(async e => { const m = String(e.message || ""); const z = rf.querySelector(".rerr");
          if (m === "prestation_changee") return prestaChangee();
          /* le salon vient d'allumer le paiement par carte */
          if (nouvSeul() && /^(garantie|acompte)_requise?$/.test(m)) { nouv.r = "a_payer"; nouvVu.set(nouv.n, "a_payer"); calcule(); }   /* sql/89 : le serveur ne la dispense pas (plus) */
          if (m === "garantie_requise") { await relisRegles(); GARANTIE = true; etape = mailOk((R.email || "").trim()) ? 4 : 3; return dessine(); }   /* D402 */
          if (m === "acompte_requis") { if ((BR.regles || {}).acompte === false) await relisRegles(); CARTE = true;
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(R.email || "")) etape = 3; else if (nouvSeul() && aPayer()) etape = 4;
            return dessine(); }
          if (/pris/.test(m)) { await chargeOcc(); etape = 2; dessine(); const k = rf.querySelector(".pp-liste,.pp-vide,.pp-sem,.rien,.h"); if (k) k.insertAdjacentHTML("beforebegin", `<p class="petit" style="color:#A04A4A">Ce créneau vient d’être pris, choisissez-en un autre.</p>`); return; }
          if (m === "pause") return pauseMidi();
          if (m === "reservee_clientes") { garde(""); ident = 1; return dessine(); }   /* le salon vient de passer en « Seulement mes clientes » */
          if (m === "mois ferme") { const dR = new Date(R.date || Date.now()); await relisMois(); if (!moisFerme(dR)) BR.moisFermes = (BR.moisFermes || []).concat(cleMois(dR));
            moisV = Math.max(0, Math.min(NMOIS, moisDe(dR))); jourChoisi = prochains()[0]; vueJ = "cal"; etape = 2; return dessine(); }
          if (z) z.textContent = "La réservation n’a pas marché. Réessayez, ou appelez le salon."; t.disabled = false; t.textContent = "Confirmer ma réservation"; }); return; }
    if (t.id === "rsms") { location.href = "sms-simu.html"; }
  });
  /* 14/12 (idées des vidéos) : le bouton n'est plus grisé. Toucher avec un oubli = le champ en rouge, un petit tremblement,
     et une phrase qui dit quoi faire ; la phrase change pendant qu'elle corrige et disparaît quand c'est bon. */
  const msgTel = v => { const n = v.replace(/\D/g, "").length; return !v.trim() ? "Écrivez votre numéro de téléphone." : n < 10 ? "Il manque des chiffres : le numéro en a 10 (exemple : 06 12 34 56 78)." : ""; };
  const msgMail = v => !v ? "Écrivez votre e-mail." : /\s/.test(v) ? "Enlevez l’espace dans l’e-mail." : !v.includes("@") ? "Il manque le @ (exemple : lea@gmail.com)."
    : (v.match(/@/g) || []).length > 1 ? "Il y a deux @ : gardez-en un seul." : /^@/.test(v) ? "Il manque le début, avant le @." : /@$/.test(v) ? "Il manque la fin, après le @ (exemple : gmail.com)."
    : !mailOk(v) ? "Il manque la fin, par exemple .fr ou .com." : "";
  const manque = seul => { const q = s => rf.querySelector(s), pr = v => v.trim() ? "" : "Écrivez votre prénom.";
    const L = q("#rgo") ? [[q("#rp"), pr], [q("#rt"), msgTel], [q("#re"), v => msgMail(v.trim())], [q("#rc"), () => q("#rc").checked ? "" : "Cochez la case pour accepter les conditions du salon."]]
      : q("#rga") ? [[q("#rga"), () => q("#rga").checked ? "" : "Cochez la case pour accepter."]]
      : q("#ago") ? [[q("#ap"), pr], [q("#at"), msgTel], [q("#ae"), v => msgMail(v.trim())]]
      : q("#idgo") ? [[q("#inum"), msgTel]] : q("#iddem") ? [[q("#ipre"), pr], [q("#inum"), msgTel]] : [];
    for (const [el, f] of L) if (el && (!seul || el === seul)) { const m = f(el.value || ""); if (m) return { el, m }; } return null; };
  const montreManque = (pb, fort) => {
    rf.querySelectorAll(".rs-err").forEach(x => x.remove()); rf.querySelectorAll(".faux").forEach(x => x.classList.remove("faux")); rf.querySelectorAll("[aria-invalid]").forEach(x => x.removeAttribute("aria-invalid"));
    if (!pb) return; const coche = pb.el.type === "checkbox", cible = coche ? pb.el.closest("label") : pb.el;
    cible.classList.add("faux"); pb.el.setAttribute("aria-invalid", "true");
    const p = document.createElement("p"); p.className = "rs-err"; p.setAttribute("role", "alert"); p.textContent = pb.m; (pb.el.closest(".deux") || cible).after(p);
    if (!fort) return; const doux = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doux) { cible.classList.remove("tremble"); void cible.offsetWidth; cible.classList.add("tremble"); }
    if (!coche) try { pb.el.focus({ preventScroll: true }); } catch (e) {}
    cible.scrollIntoView({ block: "center", behavior: doux ? "auto" : "smooth" }); };
  rf.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("#rgo,#ago,#idgo,#iddem,#rgago"); if (!b || b.disabled) return;
    const pb = manque(); montreManque(pb, true); if (pb) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
    if (b.id !== "rgo" || !nouvSeul() || nouv.r) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); const mot = b.textContent; b.disabled = true; b.textContent = "Un instant…"; clearTimeout(nouvT);
    nouv.n = numEntier(rf.querySelector("#rt").value);
    quiEst(nouv.n).then(r => { nouv.r = r; b.disabled = false; if (!b.isConnected) return; b.textContent = mot; majNouv(); if (b.textContent === mot) b.click(); }); }, true);
  /* 20/12 (Marie) : le numéro se range tout seul par 2 chiffres, « 06 12 34 56 78 » (et « +33 6 12 34 56 78 »), pendant qu'elle tape.
     Le curseur reste après le même chiffre ; effacer juste après un espace efface le chiffre d'avant. Le serveur ne garde que les chiffres (num9). */
  const enPaires = v => { const d = v.replace(/\D/g, ""), paires = s => s.replace(/(\d{2})(?=\d)/g, "$1 ");
    if (!/^\s*\+/.test(v)) return paires(d);
    return d.startsWith("33") && d.length > 2 ? `+33 ${d.charAt(2)}${d.length > 3 ? " " + paires(d.slice(3)) : ""}` : "+" + d; };
  rf.addEventListener("beforeinput", e => { const c = e.target; if (c && /^(inum|rt|at)$/.test(c.id)) c._chiffres = c.value.replace(/\D/g, ""); }, true);
  rf.addEventListener("input", e => { const c = e.target; if (!c || !/^(inum|rt|at)$/.test(c.id) || c.readOnly) return;
    let v = c.value, pos = c.selectionStart ?? v.length;
    const avant = c._chiffres || "", maintenant = v.replace(/\D/g, "");
    if (/^delete/.test(e.inputType || "") && maintenant === avant && pos > 0) {   /* elle a effacé un espace : on efface le chiffre d'avant */
      const k = v.slice(0, pos).search(/\d\D*$/); if (k >= 0) { v = v.slice(0, k) + v.slice(k + 1); pos = k; } }
    const n = v.slice(0, pos).replace(/\D/g, "").length, f = enPaires(v);
    let p = 0, vus = 0; while (p < f.length && vus < n) { if (/\d/.test(f[p])) vus++; p++; }
    if (f !== c.value) { c.value = f; try { c.setSelectionRange(p, p); } catch (x) {} } }, true);
  /* pendant qu'elle corrige : seulement le champ en rouge (la phrase change, puis s'en va quand c'est bon) ; le champ suivant attend le prochain toucher */
  rf.addEventListener("input", () => { const f = rf.querySelector("[aria-invalid]"); if (f && rf.querySelector(".rs-err")) { const pb = manque(f); if (!pb) montreManque(null); else if (pb.m !== rf.querySelector(".rs-err").textContent) montreManque(pb, false); }
    if (!rf.querySelector("#rgo")) return;
    clearTimeout(rf._sg); rf._sg = setTimeout(majSugg, 700); });
  rf.addEventListener("focusout", e => { if (e.target.id === "re") majSugg(); });
  /* 10/12 (D260) : la photo-modèle part juste après la réservation ; le serveur la rattache au rendez-vous qui vient d'être créé
     (même salon, même heure, même téléphone, créé il y a moins de 15 min). 15 s au plus : la cliente n'attend jamais plus. */
  const FPHOTO = "https://scfhaombuptmrlkdhcsl.supabase.co/functions/v1/photo-modele";
  const envoiePhoto = async debut => { const ac = new AbortController(), t = setTimeout(() => ac.abort(), 15000);
    try { const r = await fetch(FPHOTO, { method: "POST", signal: ac.signal, headers: { apikey: CLE, "Content-Type": "application/json" },
        body: JSON.stringify({ s: window.LOGI_SLUG, debut, tel: R.tel, image: R.photo }) }); return r.ok; }
    catch (e) { return false; } finally { clearTimeout(t); } };
  rf.addEventListener("change", ev => { if (ev.target.id !== "rphf") return; const f = ev.target.files && ev.target.files[0]; if (!f) return;
    if (!/^image\//.test(f.type)) return;
    const lu = () => { const sauve = { prenom: rf.querySelector("#rp")?.value, nomC: rf.querySelector("#rn")?.value, tel: rf.querySelector("#rt")?.value, email: rf.querySelector("#re")?.value, cgu: rf.querySelector("#rc")?.checked };
      Object.assign(R, sauve); dessine(); };
    /* l'image est réduite DANS le téléphone (1600 px, JPEG) : légère à envoyer, et les infos cachées de la photo (lieu…) disparaissent */
    const u = URL.createObjectURL(f), im = new Image(); im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      R.photo = c.toDataURL("image/jpeg", .82); URL.revokeObjectURL(u); lu(); }; im.onerror = () => URL.revokeObjectURL(u); im.src = u; });
  rf.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-og]"); if (!b) return; ev.stopPropagation();
    const k = +b.dataset.og, O = new Set(R.ongles || []); if (O.has(k)) O.delete(k); else { O.add(k); if (k === 0) O.delete(2); if (k === 2) O.delete(0); }
    R.ongles = [...O].sort(); rf.querySelectorAll("[data-og]").forEach(x => { const on = O.has(+x.dataset.og); x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); }); });
  rf.addEventListener("input", ev => { if (ev.target.id === "rmot") R.mot = ev.target.value; });
  /* 20/12 : la recherche dans les options (dès 9) */
  rf.addEventListener("input", ev => { if (!ev.target.classList.contains("ac-q")) return; const sa = x => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), q = sa(ev.target.value.trim());
    let n = 0; rf.querySelectorAll(".ac-c[data-ac]").forEach(b => { const ok = !q || sa(BR.prestations[+b.dataset.ac].nom).includes(q); b.classList.toggle("ac-cache", !ok); if (ok) n++; });
    const r = rf.querySelector(".ac-rien"); if (r) r.hidden = n > 0; });
  rf.addEventListener("click", ev => { if (!ev.target.closest("[data-ph-x]")) return; ev.stopPropagation();
    Object.assign(R, { prenom: rf.querySelector("#rp")?.value, nomC: rf.querySelector("#rn")?.value, tel: rf.querySelector("#rt")?.value, email: rf.querySelector("#re")?.value, cgu: rf.querySelector("#rc")?.checked }); delete R.photo; dessine(); }, true);
  { const st = document.createElement("style"); st.textContent = `
    .rs .rph{display:flex;align-items:center;gap:12px;margin-top:10px;padding:12px 14px;border:1px solid rgba(30,28,27,.14);border-radius:18px;background:#fff;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;transition:transform .12s}
    .rs .rph input{display:none!important}
    .rs .rph:active{transform:scale(.98)}
    .rs .rph i{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--rs) 12%,#fff);color:var(--rs)}
    .rs .rph span{display:flex;flex-direction:column;gap:2px;min-width:0}
    .rs .rph b{font:500 15px/1.25 Jost,sans-serif;color:#1e1c1b}
    .rs .rph small{font:400 12.5px/1.35 Jost,sans-serif;color:#6f665e}
    .rs .rph.on{cursor:default}
    .rs .rph.on img{flex:none;width:56px;height:56px;border-radius:12px;object-fit:cover}
    .rs .rph.on span{flex:1}
    .rs .rph-x{position:relative}.rs .rph-x::before{content:"";position:absolute;inset:-6px}
    .rs .rph-x{flex:none;width:32px;height:32px;border:0;border-radius:50%;background:#f1ece7;color:#5d554e;font-size:18px;line-height:1;cursor:pointer}
    .rs .rph-r{display:flex;align-items:center;gap:12px;margin:4px 0 6px;padding:10px 12px;border-radius:16px;background:#fff;text-align:left;font:400 13.5px/1.35 Jost,sans-serif;color:#3d3631}
    .rs .rph-r img{flex:none;width:48px;height:48px;border-radius:10px;object-fit:cover}`; document.head.appendChild(st); }
  rf.addEventListener("change", () => rf.dispatchEvent(new Event("input")));
  /* retour de Stripe, ou flèche « retour » du téléphone : la place n'est pas gardée pour rien */
  if (REEL) {
    const q = new URLSearchParams(location.search), id = q.get("acompte") || "";
    lireCarte();
    if (/^[0-9a-f-]{36}$/i.test(id)) {
      q.delete("acompte"); const ab = q.get("paiement") === "abandon"; q.delete("paiement");
      try { history.replaceState(null, "", location.pathname + "?" + q.toString().replace(/^public=(&|$)/, "public$1").replace("&public=&", "&public&")); } catch (e) {}
      gardeCarte(id); retourPaiement(id, ab);
    } else if (enCours()) retourPaiement(enCours(), true);
    addEventListener("pageshow", e => { if (e.persisted && enCours()) retourPaiement(enCours(), true); });
  }

  /* ---------- 15/12 (sql/64) : « Seulement mes clientes » : les 3 écrans d'avant la réservation ---------- */
  function dessineIdent() {
    const x = `<div class="poi"></div><button class="x" data-rx aria-label="Fermer">×</button>`, salon = esc(BR.nom || "Le salon");
    const champNum = `<span class="rs-lab">Téléphone</span><input class="champ" id="inum" type="tel" inputmode="tel" aria-label="Téléphone" placeholder="06 12 34 56 78" autocomplete="tel" value="${esc(R.tel || "")}">`;
    if (ident === 1) rf.innerHTML = x + `<div class="kick id-k">AVANT DE COMMENCER</div><h2>Votre numéro</h2>
      <p class="petit id-p">Les réservations en ligne sont réservées aux clientes du salon.</p>${champNum}
      <button class="go" id="idgo">Continuer</button><p class="petit ierr" style="color:#A04A4A"></p>`;
    else if (ident === 2) rf.innerHTML = x + `<button class="ret" data-id-ret>‹ Retour</button><div class="kick id-k">PREMIER RENDEZ-VOUS</div><h2>Vous êtes nouvelle ?</h2>
      <p class="petit id-p">${salon} prend les nouvelles clientes sur demande. Laissez votre nom : la réponse arrive par message sur votre téléphone.</p>
      <div class="deux"><div><span class="rs-lab">Prénom</span><input class="champ" id="ipre" aria-label="Prénom" autocomplete="given-name" value="${esc(R.prenom || "")}"></div><div><span class="rs-lab">Nom</span><input class="champ" id="inom" aria-label="Nom" autocomplete="family-name" value="${esc(R.nomC || "")}"></div></div>${champNum}
      <button class="go" id="iddem">Demander un rendez-vous</button><p class="petit ierr" style="color:#A04A4A"></p>`;
    else rf.innerHTML = x + `<div class="ok"></div><h2 style="margin-top:14px">C’est envoyé, ${esc(R.prenom || "")}</h2>
      <p class="petit" style="font-size:14px;color:#5d554e">${salon} vous répond par message.</p><button class="go" data-id-fin>J’ai compris</button>`;
    rf.scrollTop = 0;
  }
  rf.addEventListener("click", ev => {
    const t = ev.target.closest && ev.target.closest("button"); if (!t || !ident || t.disabled) return;
    const z = rf.querySelector(".ierr"), num = () => ((rf.querySelector("#inum") || {}).value || "").trim(), dit = m => { if (z) z.textContent = m; };
    if (t.hasAttribute("data-id-ret")) { R.tel = num(); R.prenom = ((rf.querySelector("#ipre") || {}).value || "").trim(); R.nomC = ((rf.querySelector("#inom") || {}).value || "").trim(); ident = 1; return dessine(); }
    if (t.hasAttribute("data-id-fin")) { ident = 0; R = {}; etape = 1; jourChoisi = null; return ferme(); }
    if (t.id === "idgo") { const n = num(), lab = t.textContent; R.tel = n; t.disabled = true; t.textContent = "Un instant…"; dit("");
      rpc("numero_connu", { s: window.LOGI_SLUG, p_tel: n })
        .then(r => { if (r === "trop") throw new Error("trop"); if (r === "inconnu") { ident = 2; return dessine(); } garde(n); ident = 0; dessine(); })
        .catch(e => { const m = String(e.message || "");
          if (m === "trop" || m === "coordonnees") { t.disabled = false; t.textContent = lab;
            return dit(m === "trop" ? "Trop d’essais en peu de temps. Réessayez dans un moment, ou appelez le salon." : "Vérifiez votre numéro : il a 10 chiffres (exemple : 06 12 34 56 78)."); }
          ident = 0; dessine(); });   /* serveur pas encore à jour, ou réseau : on continue ; le serveur revérifie à la fin (reservee_clientes) */
      return; }
    if (t.id === "iddem") { const p = ((rf.querySelector("#ipre") || {}).value || "").trim(), nom = ((rf.querySelector("#inom") || {}).value || "").trim(), n = num(), lab = t.textContent; R.prenom = p; R.nomC = nom; R.tel = n;
      /* 19/12 (Marie, sql/78) : prénom + nom, comme à l'étape « Vos coordonnées » ; on dit ce qui manque, sans griser le bouton */
      if (!p || !nom) { const c = rf.querySelector(p ? "#inom" : "#ipre"); if (c) c.focus(); return dit(!p && !nom ? "Écrivez votre prénom et votre nom." : !p ? "Écrivez votre prénom." : "Écrivez votre nom."); }
      t.disabled = true; t.textContent = "Un instant…"; dit("");
      rpc("demander_rdv", { s: window.LOGI_SLUG, p_prenom: p, p_nom: nom, p_tel: n })
        .then(r => { if (r === "trop") throw new Error("trop"); if (r === "connue") { garde(n); ident = 0; return dessine(); } ident = 3; dessine(); })
        .catch(e => { const m = String(e.message || ""); t.disabled = false; t.textContent = lab;
          dit(m === "trop" ? "Le salon a reçu beaucoup de demandes aujourd’hui. Réessayez demain, ou appelez-le." : m === "coordonnees" ? "Vérifiez votre prénom, votre nom et votre téléphone." : "Ça n’a pas marché. Réessayez, ou appelez le salon."); });
      return; }
  });
  { const st = document.createElement("style"); st.textContent = `.rs .id-p{font-size:14.5px;line-height:1.45;color:#5d554e;margin:2px 4px 8px;text-align:center}
    .rs input.champ[readonly]{background:#f1ece7;color:#5d554e}
    .rs .kick.id-k{margin-top:46px}   /* sous ‹ Retour et ×, comme la carte « Votre prestation » des autres étapes (sinon le titre recouvre les boutons) */`; document.head.appendChild(st); }
})();
