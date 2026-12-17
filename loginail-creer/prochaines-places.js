/* 17/12 (D327, Marie : « faut vraiment qu'elle coulisse […] est-ce qu'on peut pas faire mieux ? », puis « Je garde la 1 ») :
   « Le jour et l'heure » = LES PROCHAINES PLACES. Plus de bande de jours à faire glisser.
   - Vue « liste » : les 4 prochains jours où il reste de la place, chacun dans une carte blanche avec ses heures (4 par ligne,
     8 au plus puis « N autres horaires »). Toucher une heure = étape suivante.
   - Vue « calendrier » (« Choisir une autre date ») : le mois entier, un point sous les jours qui ont de la place,
     jour complet barré, jours passés ou fermés pâles.
   Le MÊME écran pour la réservation du site (resa-simu.js) et pour « Changer de jour ou d'heure » (annuler.html, D321).
   Ce fichier ne fait que dessiner : chaque page garde ses règles (horaires, pause du midi, mois fermés) et ses boutons.
   Maquette : site/idees/date-resa-1712/index.html, version 1. */
window.LOGI_PLACES = (() => {
  const MAXH = 8;
  const JN = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const maj = s => s.charAt(0).toUpperCase() + s.slice(1);
  const hm = n => `${Math.floor(n / 60)}h${String(n % 60).padStart(2, "0")}`;
  const cle = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const auj0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const deCle = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  /* « Aujourd'hui », « Demain », sinon le nom du jour */
  const quand = d => { const n = Math.round((new Date(d).setHours(0, 0, 0, 0) - auj0()) / 864e5); return n === 0 ? "Aujourd’hui" : n === 1 ? "Demain" : maj(JN[d.getDay()]); };
  const jourTxt = d => maj(`${JN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]}`);

  /* les couleurs viennent de la page : --pp (la couleur du salon, ou le noir), --pp-fond (le fond de la feuille) */
  const st = document.createElement("style");
  st.textContent = `
  .pp-liste{display:block}
  .pp-jb{background:#fff;border-radius:20px;padding:14px;margin-top:10px}
  .pp-jb:first-child{margin-top:2px}
  .pp-jn{font:500 15px/1.3 Jost,sans-serif;color:#1E1C1B;padding:0 4px}
  .pp-jn small{font:400 13px Jost,sans-serif;color:#6B625C;margin-left:6px}
  .pp-h{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
  .pp-h button{border:0;background:var(--pp-fond,#F6F3EF);border-radius:999px;padding:11px 0;min-height:42px;font:400 14px Jost,sans-serif;color:#1E1C1B;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
  .pp-h button:active{transform:scale(.95)}
  .pp-h button.on{background:var(--pp,#1E1C1B);color:#F6F3EF}
  @media (hover:hover) and (pointer:fine){.pp-h button:hover{box-shadow:inset 0 0 0 1px var(--pp,#1E1C1B)}}
  .pp-plush{display:block;margin:10px auto 0;min-height:36px;border:0;background:none;font:400 13.5px Jost,sans-serif;color:#6B625C;cursor:pointer;text-decoration:underline;text-underline-offset:3px;-webkit-tap-highlight-color:transparent}
  .pp-autre{display:block;width:100%;margin-top:14px;border:1px solid rgba(30,28,27,.2);background:none;border-radius:999px;padding:14px;min-height:50px;font:400 15px Jost,sans-serif;color:#1E1C1B;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
  .pp-autre:active{transform:scale(.98)}
  .pp-autre.pp-haut{margin:0 0 12px}
  .pp-neuf{animation:ppAp .22s ease-out both}
  .pp-vide{background:#fff;border-radius:20px;padding:18px 18px 14px;margin-top:4px;text-align:center;font:400 14.5px/1.5 Jost,sans-serif;color:#5d554e}
  .pp-vide b{display:block;font:700 17px/1.3 LogiTitre,Jost,sans-serif;color:#1E1C1B;margin-bottom:4px}
  .pp-aide{margin:0 4px 10px;text-align:center;font:400 13.5px/1.45 Jost,sans-serif;color:#5d554e}
  /* le calendrier */
  .pp-sem,.pp-grille{display:grid;grid-template-columns:repeat(7,1fr)}
  .pp-sem{font:400 11.5px Jost,sans-serif;color:#8a8076;text-align:center;padding:2px 0 4px}
  .pp-grille{row-gap:2px}
  .pp-c{position:relative;height:44px;border:0;background:none;padding:0;cursor:pointer;display:grid;place-items:center;color:#1E1C1B;-webkit-tap-highlight-color:transparent}
  .pp-c span{width:38px;height:38px;max-width:100%;border-radius:50%;display:grid;place-items:center;font:400 16px Jost,sans-serif;transition:background .15s,color .15s,transform .1s ease-out}
  .pp-c:active:not(:disabled) span{transform:scale(.92)}
  .pp-c i{position:absolute;bottom:2px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--pp,#1E1C1B)}
  .pp-c:disabled{cursor:default}
  .pp-c:disabled span{color:rgba(30,28,27,.25)}
  .pp-c.plein span{color:#8a8076;text-decoration:line-through;text-decoration-color:rgba(30,28,27,.3)}
  .pp-c.plein:disabled span{color:rgba(30,28,27,.3)}
  .pp-c.auj span{box-shadow:inset 0 0 0 1px rgba(30,28,27,.25)}
  .pp-c.on span{background:var(--pp,#1E1C1B);color:#F6F3EF;text-decoration:none;box-shadow:none}
  .pp-c.on i{display:none}
  .pp-leg{display:flex;justify-content:center;gap:16px;margin:6px 0 2px;font:400 12px Jost,sans-serif;color:#8a8076}
  .pp-leg i{display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--pp,#1E1C1B);margin-right:6px;vertical-align:2px}
  .pp-leg s{color:#8a8076}
  .pp-jt{margin:14px 0 0;font:500 15px Jost,sans-serif;text-align:center;color:#1E1C1B;scroll-margin-bottom:90px}
  .pp-g{animation:ppG .22s cubic-bezier(.2,.8,.2,1)}.pp-d{animation:ppD .22s cubic-bezier(.2,.8,.2,1)}
  .pp-jour{animation:ppAp .2s ease-out}
  @keyframes ppG{from{opacity:0;transform:translateX(18px)}}
  @keyframes ppD{from{opacity:0;transform:translateX(-18px)}}
  @keyframes ppAp{from{opacity:0;transform:translateY(4px)}}
  @media (prefers-reduced-motion:reduce){.pp-g,.pp-d,.pp-jour,.pp-neuf{animation:none}.pp-h button,.pp-autre,.pp-c span{transition:none}}`;
  document.head.appendChild(st);

  /* la liste : jours = [{ date, t: [minutes, …] }] ; ouverts = { "AAAA-MM-JJ": 1 } (cartes dépliées) ;
     on = { k, t } (l'heure déjà choisie, quand elle revient en arrière) ; deja = combien de cartes elle voyait avant (les nouvelles apparaissent) */
  function liste(jours, o = {}) {
    const ouv = o.ouverts || {}, on = o.on || null, deja = o.deja ?? jours.length;
    return `<div class="pp-liste">${jours.map((x, i) => {
      const k = cle(x.date), tout = ouv[k] || x.t.length <= MAXH, t = tout ? x.t : x.t.slice(0, MAXH), reste = x.t.length - MAXH;
      return `<div class="pp-jb${i >= deja ? " pp-neuf" : ""}" data-pp-k="${k}"><div class="pp-jn">${quand(x.date)}<small>${x.date.getDate()} ${MN[x.date.getMonth()]}</small></div>
        <div class="pp-h">${t.map(m => `<button type="button" data-pk="${k}" data-pt="${m}" aria-label="${jourTxt(x.date)} à ${hm(m)}"${on && on.k === k && on.t === m ? ' class="on"' : ""}>${hm(m)}</button>`).join("")}</div>
        ${tout ? "" : `<button type="button" class="pp-plush" data-pp-plush="${k}">${reste} autre${reste > 1 ? "s" : ""} horaire${reste > 1 ? "s" : ""}</button>`}</div>`;
    }).join("")}</div>`;
  }

  /* le mois : o = { d0 (1er du mois), etat(date) → { ok (on peut le toucher), n (nombre de places) }, choisi (date ou null),
     pleinTouche (un jour complet se touche : liste d'attente), sens (-1, 0, 1 : il vient de changer de mois) } */
  function mois(o) {
    const d0 = o.d0, dec = (d0.getDay() + 6) % 7, nb = new Date(d0.getFullYear(), d0.getMonth() + 1, 0).getDate(), a = cle(auj0()), ch = o.choisi ? cle(o.choisi) : "";
    let cases = "";
    for (let i = 0; i < dec; i++) cases += "<span></span>";
    for (let j = 1; j <= nb; j++) {
      const d = new Date(d0.getFullYear(), d0.getMonth(), j), k = cle(d), e = o.etat(d), plein = e.ok && !e.n, touche = e.ok && (e.n || o.pleinTouche);
      cases += `<button type="button" class="pp-c${plein ? " plein" : ""}${k === ch ? " on" : ""}${k === a ? " auj" : ""}" data-pj="${j}"${touche ? "" : " disabled"} aria-label="${jourTxt(d)}${plein ? ", complet" : e.n ? `, ${e.n} place${e.n > 1 ? "s" : ""}` : ", fermé"}"${k === ch ? ' aria-pressed="true"' : ""}><span>${j}</span>${e.n ? "<i></i>" : ""}</button>`;
    }
    return `<div class="pp-sem" aria-hidden="true"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span></div>
      <div class="pp-grille${o.sens > 0 ? " pp-g" : o.sens < 0 ? " pp-d" : ""}">${cases}</div>
      <div class="pp-leg" aria-hidden="true"><span><i></i>places libres</span><span><s>18</s> complet</span></div>`;
  }

  return { MAXH, liste, mois, quand, jourTxt, cle, deCle, hm, auj0 };
})();
