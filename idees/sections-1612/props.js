/* 16/12 soir · les nouveautés proposées à Marie, posées DANS le vrai site d'exemple (pret.html), avec ses vraies données (D, L).
   Si Marie en garde une, elle part dans loginail-creer/designs-site.js (comme les autres looks). */
(function () {
  const CSS = `
html body .ecran .pz{--pza:var(--dz-a,#C8326A)!important;color:inherit!important}
/* réalisations · la mosaïque : 2 colonnes décalées,hauteurs différentes,la 1re en grand */
.pz-mos{display:grid!important;grid-template-columns:1fr 1fr!important;grid-auto-rows:86px!important;gap:8px!important}
html body .ecran .pz-mos img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:16px!important;display:block!important}
html body .ecran .pz-mos img:nth-child(1){grid-row:span 3!important}html body .ecran .pz-mos img:nth-child(2){grid-row:span 2!important}html body .ecran .pz-mos img:nth-child(3){grid-row:span 2!important}
html body .ecran .pz-mos img:nth-child(4){grid-row:span 2!important}html body .ecran .pz-mos img:nth-child(5){grid-row:span 3!important}html body .ecran .pz-mos img:nth-child(6){grid-row:span 2!important}
html body .ecran .pz-mos img:nth-child(n+7){display:none!important}
html body .ecran .pz-plus{display:block!important;margin:14px auto 0!important;padding:12px 22px!important;border-radius:999px!important;border:1.5px solid var(--pza)!important;color:var(--pza)!important;background:transparent!important;font:600 14px Jost,sans-serif!important}
/* réalisations · le mur qui défile : 2 rangées qui glissent doucement en sens inverse */
.pz-mur{display:flex!important;flex-direction:column!important;gap:8px!important;margin:0 -20px!important;overflow:hidden!important}
html body .ecran .pz-mur>div{display:flex!important;gap:8px!important;width:max-content!important;animation:pzMur 28s linear infinite!important}
html body .ecran .pz-mur>div:nth-child(2){animation-direction:reverse!important;animation-duration:34s!important}
html body .ecran .pz-mur img{width:132px!important;height:170px!important;object-fit:cover!important;border-radius:16px!important;flex:none!important}
@keyframes pzMur{to{transform:translateX(-50%)}}
/* avis · les messages : comme des SMS reçus,qui arrivent l'un après l'autre */
.pz-msg{display:flex!important;flex-direction:column!important;gap:10px!important}
html body .ecran .pz-msg .m{max-width:84%!important;padding:12px 15px 10px!important;border-radius:20px 20px 20px 6px!important;background:#fff!important;box-shadow:0 6px 16px -10px rgba(0,0,0,.35)!important;font:400 14.5px/1.45 Jost,sans-serif!important;color:#2A2325!important}
html body .ecran .pz-msg .m:nth-child(even){align-self:flex-end!important;border-radius:20px 20px 6px 20px!important;background:color-mix(in srgb,var(--pza) 10%,#fff)!important}
html body .ecran .pz-msg .m small{display:block!important;margin-top:6px!important;font-size:12px!important;color:#8A7D80!important}
html body .ecran .pz-msg .m .et{color:#E8A93B!important;letter-spacing:1px!important;font-size:12px!important}
html body .ecran .pz-msg .m{animation:pzArr .5s cubic-bezier(.2,.8,.2,1) both!important}html body .ecran .pz-msg .m:nth-child(2){animation-delay:.6s!important}html body .ecran .pz-msg .m:nth-child(3){animation-delay:1.2s!important}
@keyframes pzArr{from{opacity:0;transform:translateY(12px) scale(.96)}}
html body .ecran .pz-note-l{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;margin:4px 0 14px!important;font:500 14px Jost,sans-serif!important;opacity:.8!important}
/* avis · la grande note */
.pz-note{background:#fff!important;border-radius:26px!important;padding:26px 22px 22px!important;text-align:center!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;color:#2A2325!important}
html body .ecran .pz-note .n{font:400 64px/1 var(--dz-t,serif)!important;color:var(--pza)!important}
html body .ecran .pz-note .et{display:block!important;margin:6px 0 2px!important;color:#E8A93B!important;font-size:20px!important;letter-spacing:3px!important}
html body .ecran .pz-note .nb{font-size:13px!important;color:#8A7D80!important}
html body .ecran .pz-note .q{position:relative!important;min-height:96px!important;margin-top:18px!important;border-top:1px solid rgba(0,0,0,.08)!important;padding-top:16px!important}
html body .ecran .pz-note .q p{position:absolute!important;left:0!important;right:0!important;margin:0!important;font:400 15px/1.5 Jost,sans-serif!important;opacity:0!important;transition:opacity .5s!important}
html body .ecran .pz-note .q p.on{opacity:1!important}html body .ecran .pz-note .q p small{display:block!important;margin-top:6px!important;font-size:12.5px!important;color:#8A7D80!important}
/* horaires · la semaine : 7 ronds,aujourd'hui entouré ; on touche un jour */
.pz-sem .etat{display:flex!important;align-items:center!important;gap:10px!important;font:600 17px Jost,sans-serif!important;margin-bottom:14px!important}
html body .ecran .pz-sem .etat i{width:11px!important;height:11px!important;border-radius:50%!important;background:#2FA36B!important;box-shadow:0 0 0 4px rgba(47,163,107,.18)!important}
html body .ecran .pz-sem .etat.f i{background:#C9BFC2!important;box-shadow:none!important}
html body .ecran .pz-sem .jours{display:flex!important;justify-content:space-between!important;gap:4px!important}
html body .ecran .pz-sem .jours button{flex:1!important;aspect-ratio:1!important;max-width:40px!important;border-radius:50%!important;border:0!important;background:color-mix(in srgb,var(--pza) 14%,#fff)!important;color:var(--pza)!important;font:600 14px Jost,sans-serif!important;padding:0!important;cursor:pointer!important}
html body .ecran .pz-sem .jours button.x{background:transparent!important;color:#B9AEB1!important;text-decoration:line-through!important}
html body .ecran .pz-sem .jours button.auj{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--pza)!important}
html body .ecran .pz-sem .jours button.on{background:var(--pza)!important;color:#fff!important}
html body .ecran .pz-sem .h{margin-top:14px!important;padding:13px 16px!important;border-radius:16px!important;background:color-mix(in srgb,var(--pza) 8%,#fff)!important;display:flex!important;justify-content:space-between!important;font:500 15px Jost,sans-serif!important}
html body .ecran .pz-sem .h span:first-child{color:#7A6D70!important}
/* horaires · le tableau : une ligne par jour,aujourd'hui en pastille */
.pz-tab .l{display:flex!important;justify-content:space-between!important;align-items:center!important;padding:9px 12px!important;margin:0 -12px!important;border-radius:12px!important;font:500 15px Jost,sans-serif!important}
html body .ecran .pz-tab .l span:first-child{color:#7A6D70!important}
html body .ecran .pz-tab .l.x span:last-child{color:#B9AEB1!important}
html body .ecran .pz-tab .l.auj{background:var(--pza)!important;color:#fff!important}html body .ecran .pz-tab .l.auj span{color:#fff!important}
html body .ecran .pz-tab .etat{font:600 15px Jost,sans-serif!important;margin-bottom:8px!important;color:#2FA36B!important}html body .ecran .pz-tab .etat.f{color:#7A6D70!important}
/* instagram · le collage : 1 grande + 2 petites */
html body .ecran .pz-col{display:grid!important;grid-template-columns:1.35fr 1fr!important;grid-template-rows:minmax(0,1fr) minmax(0,1fr)!important;gap:8px!important;height:280px!important}
html body .ecran .pz-col img{width:100%!important;height:100%!important;min-height:0!important;display:block!important;object-fit:cover!important;border-radius:18px!important}
html body .ecran .pz-col img:first-child{grid-row:span 2!important}html body .ecran .pz-col img:nth-child(n+4){display:none!important}
/* instagram · le profil : comme sur Instagram */
.pz-pro{background:#fff!important;border-radius:24px!important;padding:16px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;color:#2A2325!important}
html body .ecran .pz-pro .t{display:flex!important;align-items:center!important;gap:12px!important;margin-bottom:12px!important}
html body .ecran .pz-pro .av{width:54px!important;height:54px!important;border-radius:50%!important;padding:2.5px!important;background:linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)!important;flex:none!important}
html body .ecran .pz-pro .av img{width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover!important;border:2.5px solid #fff!important;box-sizing:border-box!important}
html body .ecran .pz-pro .t b{display:block!important;font:600 15px Jost,sans-serif!important}html body .ecran .pz-pro .t small{font-size:12.5px!important;color:#8A7D80!important}
html body .ecran .pz-pro .s{margin-left:auto!important;padding:8px 14px!important;border-radius:10px!important;background:#0095F6!important;color:#fff!important;font:600 13px Jost,sans-serif!important}
html body .ecran .pz-pro .g{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:3px!important;border-radius:12px!important;overflow:hidden!important}
html body .ecran .pz-pro .g img{width:100%!important;aspect-ratio:1!important;object-fit:cover!important;display:block!important}html body .ecran .pz-pro .g img:nth-child(n+7){display:none!important}
@media (prefers-reduced-motion:reduce){.pz-mur>div,.pz-msg .m{animation:none!important}}
.defile>.sec.e-insta:has(.pz),.defile>.sec.e-real:has(.pz){height:auto!important;max-height:none!important;overflow:visible!important}
html body .ecran .pz-note .q p{visibility:hidden!important}html body .ecran .pz-note .q p.on{visibility:visible!important}
html body .ecran .pz-msg .m,html body .ecran .pz-msg .m *,html body .ecran .pz-note,html body .ecran .pz-note *:not(.n):not(.et),html body .ecran .pz-pro,html body .ecran .pz-pro *:not(.s){color:#2A2325!important}
html body .ecran .pz-pro .t small,html body .ecran .pz-msg .m small,html body .ecran .pz-note .nb,html body .ecran .pz-note .q p small{color:#8A7D80!important}
html body .ecran .pz-sem .jours button.on,html body .ecran .pz-tab .l.auj,html body .ecran .pz-tab .l.auj span{color:#fff!important}
.pret .pc-cap,.pf-defile{display:none!important}`;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const photos = (sec, n) => { const vus = new Set(); return [...sec.querySelectorAll("img")].map(i => i.currentSrc || i.getAttribute("src")).filter(u => u && !vus.has(u) && vus.add(u)).slice(0, n); };
  const garde = (sec, html) => { const ti = sec.querySelector(":scope>.ti,:scope>.ti3,:scope>.e-titre");
    [...sec.children].forEach(c => { if (c !== ti) c.remove(); }); sec.insertAdjacentHTML("beforeend", `<div class="pz">${html}</div>`); };
  const FAIT = {
    "real:mosaique": (w, sec) => { const p = photos(sec, 6); garde(sec, `<div class="pz-mos">${p.map(u => `<img src="${esc(u)}" alt="">`).join("")}</div><button class="pz-plus">Voir toutes mes réalisations</button>`); },
    "real:mur": (w, sec) => { const p = photos(sec, 8), r = l => `<div>${l.concat(l).map(u => `<img src="${esc(u)}" alt="">`).join("")}</div>`;
      garde(sec, `<div class="pz-mur">${r(p.slice(0, 4).concat(p.slice(0, 1)))}${r(p.slice(2).concat(p.slice(0, 2)))}</div>`); },
    "avis:messages": (w, sec) => { const D = w.eval("D"), A = (D.avis || []).slice(0, 3);
      garde(sec, `<div class="pz-note-l"><b>${esc(D.note || "5,0")}</b><span style="color:#E8A93B">★★★★★</span><span>${esc(D.nb || A.length)} avis</span></div>
        <div class="pz-msg">${A.map(a => `<div class="m" style="color:#2A2325!important"><span class="et">★★★★★</span><br>${esc(a.t)}<small style="color:#8A7D80!important">${esc(a.n)}</small></div>`).join("")}</div>`); },
    "avis:note": (w, sec) => { const D = w.eval("D"), A = (D.avis || []).slice(0, 5);
      garde(sec, `<div class="pz-note"><div class="n">${esc(D.note || "5,0")}</div><span class="et">★★★★★</span><span class="nb">${esc(D.nb || A.length)} avis Google</span>
        <div class="q">${A.map((a, i) => `<p class="${i ? "" : "on"}" style="color:#2A2325!important">« ${esc(a.t)} »<small style="color:#8A7D80!important">${esc(a.n)}</small></p>`).join("")}</div></div>`);
      const P = [...sec.querySelectorAll(".pz-note .q p")]; let k = 0; setInterval(() => { P[k].classList.remove("on"); k = (k + 1) % P.length; P[k].classList.add("on"); }, 3600);
      const hq = Math.max(...P.map(p => p.offsetHeight)); sec.querySelector(".pz-note .q").style.minHeight = (hq + 18) + "px"; },
    "horaires:semaine": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr"), H = D.horaires || [], j = (new Date().getDay() + 6) % 7;
      const hs = h => h ? (t.h ? t.h(...h) : h.join(" – ")) : "Fermé", J = ["L", "M", "M", "J", "V", "S", "D"], ouvert = !!H[j];
      const carte = sec.querySelector(".dz-carte"); if (!carte) return;
      const h4 = carte.querySelector("h4"), btns = carte.querySelector(".dz-btns");
      carte.innerHTML = ""; if (h4) carte.append(h4);
      carte.insertAdjacentHTML("beforeend", `<div class="pz pz-sem"><div class="etat${ouvert ? "" : " f"}"><i></i>${ouvert ? "Ouvert aujourd’hui" : "Fermé aujourd’hui"}</div>
        <div class="jours">${J.map((x, i) => `<button class="${H[i] ? "" : "x"}${i === j ? " auj on" : ""}" data-j="${i}">${x}</button>`).join("")}</div>
        <div class="h"><span>${esc(t.jours[j])}</span><span>${esc(hs(H[j]))}</span></div></div>`);
      if (btns) carte.append(btns);
      carte.querySelectorAll(".jours button").forEach(b => b.addEventListener("click", () => { const i = +b.dataset.j; carte.querySelectorAll(".jours button").forEach(x => x.classList.toggle("on", x === b));
        const h = carte.querySelector(".pz-sem .h"); h.innerHTML = `<span>${esc(t.jours[i])}</span><span>${esc(hs(H[i]))}</span>`; })); },
    "horaires:tableau": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr"), H = D.horaires || [], j = (new Date().getDay() + 6) % 7;
      const carte = sec.querySelector(".dz-carte"); if (!carte) return; const h4 = carte.querySelector("h4"), btns = carte.querySelector(".dz-btns");
      carte.innerHTML = ""; if (h4) carte.append(h4);
      carte.insertAdjacentHTML("beforeend", `<div class="pz pz-tab"><div class="etat${H[j] ? "" : " f"}">${H[j] ? "● Ouvert aujourd’hui" : "Fermé aujourd’hui"}</div>${t.jours.map((x, i) =>
        `<div class="l${H[i] ? "" : " x"}${i === j ? " auj" : ""}"><span>${esc(x)}</span><span>${esc(H[i] ? (t.h ? t.h(...H[i]) : "") : "Fermé")}</span></div>`).join("")}</div>`);
      if (btns) carte.append(btns); },
    "insta:collage": (w, sec) => { const p = photos(sec, 3), a = sec.querySelector("a[href*='instagram']");
      garde(sec, `<div class="pz-col">${p.map(u => `<img src="${esc(u)}" alt="">`).join("")}</div>${a ? `<a class="pz-plus" style="text-decoration:none;text-align:center;width:max-content" href="${esc(a.href)}">Voir mon Instagram</a>` : ""}`); },
    "insta:profil": (w, sec) => { const p = photos(sec, 6), D = w.eval("D"), nom = (D.insta || D.nom || "").replace(/^@/, "");
      garde(sec, `<div class="pz-pro"><div class="t"><span class="av"><img src="${esc(p[0])}" alt=""></span><div><b style="color:#2A2325!important">@${esc(String(nom).toLowerCase().replace(/[^a-z0-9._]/g, "") || "monsalon")}</b><small>Prothésiste ongulaire</small></div><span class="s">Suivre</span></div>
        <div class="g">${p.map(u => `<img src="${esc(u)}" alt="">`).join("")}</div></div>`); }
  };

  /* ===== 16/12 nuit, 2e tour (Marie : prestations « cases et lignes, c'est éclaté » ; avis « il faut quelque chose qui bouge un peu plus » ;
     Instagram « le profil j'aime bien, mais on peut faire mieux » ; le collage « ressort » = corrigé) ===== */
  const X = "html body .ecran ";
  const CSS2 = `
${X}.pz-men{background:#fff!important;border-radius:26px!important;padding:22px 20px 10px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;color:#2A2325!important}
${X}.pz-men h5{display:flex!important;align-items:center!important;gap:12px!important;margin:0 0 10px!important;font:400 22px/1.1 var(--dz-t,serif)!important;color:var(--pza)!important;text-transform:none!important}
${X}.pz-men h5:before,${X}.pz-men h5:after{content:""!important;flex:1!important;height:1px!important;background:color-mix(in srgb,var(--pza) 30%,transparent)!important}
${X}.pz-men .f+.f{margin-top:18px!important}
${X}.pz-men .s{display:flex!important;align-items:baseline!important;gap:8px!important;padding:8px 0!important;font:500 15px/1.3 Jost,sans-serif!important;color:#2A2325!important}
${X}.pz-men .s i{flex:1!important;border-bottom:1.5px dotted #CDBFC3!important;transform:translateY(-4px)!important}
${X}.pz-men .s small{display:block!important;font:400 12.5px Jost,sans-serif!important;color:#8A7D80!important}
${X}.pz-men .s b{font-weight:600!important;color:var(--pza)!important;white-space:nowrap!important}
${X}.pz-ong{color:#2A2325!important}
${X}.pz-ong .pil{position:relative!important;display:flex!important;gap:4px!important;padding:4px!important;border-radius:999px!important;background:#fff!important;box-shadow:0 8px 20px -14px rgba(0,0,0,.5)!important;margin-bottom:12px!important}
${X}.pz-ong .pil button{position:relative!important;z-index:1!important;flex:1!important;border:0!important;background:none!important;padding:10px 6px!important;border-radius:999px!important;font:600 14px Jost,sans-serif!important;color:#2A2325!important;transition:color .25s!important}
${X}.pz-ong .pil button.on{color:#fff!important}
${X}.pz-ong .pil .ind{position:absolute!important;top:4px!important;bottom:4px!important;left:4px!important;border-radius:999px!important;background:var(--pza)!important;transition:transform .42s cubic-bezier(.32,.72,0,1),width .42s cubic-bezier(.32,.72,0,1)!important}
${X}.pz-ong .lst{background:#fff!important;border-radius:22px!important;padding:4px 16px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;overflow:hidden!important}
${X}.pz-ong .lst .s{display:flex!important;align-items:center!important;gap:10px!important;padding:13px 0!important;border-top:1px solid rgba(0,0,0,.07)!important;font:500 15px/1.3 Jost,sans-serif!important;color:#2A2325!important;animation:pzEntre .45s cubic-bezier(.2,.8,.2,1) both!important}
${X}.pz-ong .lst .s:first-child{border-top:0!important}
${X}.pz-ong .lst .s span{flex:1!important}${X}.pz-ong .lst .s small{display:block!important;font-size:12.5px!important;color:#8A7D80!important}
${X}.pz-ong .lst .s b{color:var(--pza)!important;font-weight:600!important}
${X}.pz-ong .lst .s em{font-style:normal!important;width:30px!important;height:30px!important;border-radius:50%!important;display:grid!important;place-items:center!important;background:color-mix(in srgb,var(--pza) 12%,#fff)!important;color:var(--pza)!important;font-size:18px!important}
@keyframes pzEntre{from{opacity:0;transform:translateX(18px)}}
${X}.pz-tete{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;margin:2px 0 14px!important;font:500 14px Jost,sans-serif!important}
${X}.pz-tete b{font:400 30px/1 var(--dz-t,serif)!important}${X}.pz-tete .et{color:#E8A93B!important;letter-spacing:2px!important}
${X}.pz-rub{display:flex!important;flex-direction:column!important;gap:10px!important;margin:0 -20px!important;overflow:hidden!important}
${X}.pz-rub>div{display:flex!important;gap:10px!important;width:max-content!important;animation:pzMur 30s linear infinite!important}
${X}.pz-rub>div:nth-child(2){animation-direction:reverse!important;animation-duration:36s!important}
${X}.pz-rub .c{width:220px!important;flex:none!important;background:#fff!important;border-radius:20px!important;padding:14px 16px!important;box-shadow:0 10px 22px -16px rgba(0,0,0,.5)!important;color:#2A2325!important;font:400 14px/1.45 Jost,sans-serif!important}
${X}.pz-rub .c .et{color:#E8A93B!important;font-size:12px!important;letter-spacing:1px!important}
${X}.pz-rub .c p{margin:4px 0 6px!important;display:-webkit-box!important;-webkit-line-clamp:3!important;-webkit-box-orient:vertical!important;overflow:hidden!important;color:#2A2325!important}
${X}.pz-rub .c small{color:#8A7D80!important;font-size:12.5px!important}
${X}.pz-pile{position:relative!important;height:210px!important;margin:6px 8px 4px!important}
${X}.pz-pile .c{position:absolute!important;inset:0!important;background:#fff!important;border-radius:24px!important;padding:22px 22px 18px!important;box-shadow:0 16px 30px -18px rgba(0,0,0,.55)!important;color:#2A2325!important;font:400 15.5px/1.5 Jost,sans-serif!important;
  transition:transform .6s cubic-bezier(.32,.72,0,1),opacity .6s!important;display:flex!important;flex-direction:column!important}
${X}.pz-pile .c .et{color:#E8A93B!important;letter-spacing:2px!important}
${X}.pz-pile .c p{margin:8px 0 auto!important;color:#2A2325!important}
${X}.pz-pile .c small{color:#8A7D80!important;font-size:13px!important}
${X}.pz-pile .c[data-r="0"]{z-index:3!important;transform:none!important}
${X}.pz-pile .c[data-r="1"]{z-index:2!important;transform:translateY(10px) scale(.95) rotate(-3deg)!important}
${X}.pz-pile .c[data-r="2"]{z-index:1!important;transform:translateY(20px) scale(.9) rotate(3deg)!important}
${X}.pz-pile .c.part{transform:translateX(120%) rotate(18deg)!important;opacity:0!important}
${X}.pz-pts{display:flex!important;justify-content:center!important;gap:6px!important;margin-top:26px!important}
${X}.pz-pts i{width:6px!important;height:6px!important;border-radius:3px!important;background:rgba(128,128,128,.4)!important;transition:width .3s!important}
${X}.pz-pts i.on{width:18px!important;background:currentColor!important}
${X}.pz-p2{background:#fff!important;border-radius:24px!important;padding:16px 16px 14px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;color:#2A2325!important}
${X}.pz-p2 .t{display:flex!important;align-items:center!important;gap:12px!important}
${X}.pz-p2 .av{width:62px!important;height:62px!important;border-radius:50%!important;padding:3px!important;background:conic-gradient(from 0deg,#F9CE34,#EE2A7B,#6228D7,#F9CE34)!important;flex:none!important;animation:pzTourne 6s linear infinite!important}
${X}.pz-p2 .av img{width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover!important;border:3px solid #fff!important;box-sizing:border-box!important;animation:pzTourne 6s linear infinite reverse!important}
@keyframes pzTourne{to{transform:rotate(360deg)}}
${X}.pz-p2 .t b{display:block!important;font:600 16px Jost,sans-serif!important;color:#2A2325!important}${X}.pz-p2 .t small{font-size:12.5px!important;color:#8A7D80!important}
${X}.pz-p2 .une{display:flex!important;gap:12px!important;margin:14px 0 12px!important}
${X}.pz-p2 .une span{display:flex!important;flex-direction:column!important;align-items:center!important;gap:4px!important;font-size:11.5px!important;color:#2A2325!important}
${X}.pz-p2 .une img{width:52px!important;height:52px!important;border-radius:50%!important;object-fit:cover!important;box-shadow:0 0 0 2px #fff,0 0 0 3px #DBDBDB!important}
${X}.pz-p2 .g{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:3px!important;border-radius:12px!important;overflow:hidden!important}
${X}.pz-p2 .g img{width:100%!important;aspect-ratio:4/5!important;object-fit:cover!important;display:block!important}
${X}.pz-p2 .suivre{display:block!important;margin-top:12px!important;padding:11px!important;border-radius:12px!important;text-align:center!important;background:linear-gradient(90deg,#F58529,#DD2A7B,#8134AF)!important;color:#fff!important;font:600 14px Jost,sans-serif!important;text-decoration:none!important}
${X}.pz-post{background:#fff!important;border-radius:24px!important;overflow:hidden!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;color:#2A2325!important}
${X}.pz-post .h{display:flex!important;align-items:center!important;gap:10px!important;padding:12px 14px!important;font:600 14px Jost,sans-serif!important;color:#2A2325!important}
${X}.pz-post .h img{width:32px!important;height:32px!important;border-radius:50%!important;object-fit:cover!important;box-shadow:0 0 0 2px #fff,0 0 0 4px #EE2A7B!important}
${X}.pz-post .ph{position:relative!important;aspect-ratio:1!important;overflow:hidden!important}
${X}.pz-post .ph img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;opacity:0!important;transition:opacity .6s!important}
${X}.pz-post .ph img.on{opacity:1!important}
${X}.pz-post .coeur{position:absolute!important;left:50%!important;top:50%!important;width:90px!important;height:90px!important;margin:-45px 0 0 -45px!important;z-index:2!important;opacity:0!important;pointer-events:none!important}
${X}.pz-post .coeur.pop{animation:pzCoeur 1s cubic-bezier(.2,.8,.2,1) both!important}
@keyframes pzCoeur{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1.12)}40%{transform:scale(.95)}55%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1)}}
${X}.pz-post .b{display:flex!important;gap:14px!important;padding:10px 14px 4px!important;font-size:22px!important}
${X}.pz-post .b .c2{color:#ED4956!important;transition:transform .3s cubic-bezier(.3,1.5,.5,1)!important}${X}.pz-post .b .c2.pop{transform:scale(1.3)!important}
${X}.pz-post .l{padding:0 14px 14px!important;font:500 13.5px Jost,sans-serif!important;color:#2A2325!important}
@media (prefers-reduced-motion:reduce){.pz-rub>div,.pz-p2 .av,.pz-p2 .av img{animation:none!important}}`;
  const nomP = (t, x) => esc(t[x] || x || "");
  const COEUR = `<svg class="coeur" viewBox="0 0 24 24"><path fill="#fff" d="M12 21s-7.5-4.6-10-9.2C.3 8.4 2.2 4.5 6 4.5c2.2 0 3.5 1.2 6 3.6 2.5-2.4 3.8-3.6 6-3.6 3.8 0 5.7 3.9 4 7.3C19.5 16.4 12 21 12 21z"/></svg>`;
  Object.assign(FAIT, {
    "presta:menu": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr");
      garde(sec, `<div class="pz-men">${(D.presta || []).map(f => `<div class="f"><h5>${nomP(t, f.cat)}</h5>${f.items.map(it => `<div class="s"><span>${nomP(t, it.k)}${it.d ? `<small>${esc(it.d)}</small>` : ""}</span><i></i><b>${esc(it.p || "")}</b></div>`).join("")}</div>`).join("")}</div>`); },
    "presta:onglets": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr"), F = D.presta || [];
      const liste = f => f.items.map((it, j) => `<div class="s" style="animation-delay:${j * 45}ms!important"><span>${nomP(t, it.k)}${it.d ? `<small>${esc(it.d)}</small>` : ""}</span><b>${esc(it.p || "")}</b><em>+</em></div>`).join("");
      garde(sec, `<div class="pz-ong"><div class="pil"><i class="ind"></i>${F.map((f, i) => `<button class="${i ? "" : "on"}" data-i="${i}">${nomP(t, f.cat)}</button>`).join("")}</div><div class="lst">${F[0] ? liste(F[0]) : ""}</div></div>`);
      const pil = sec.querySelector(".pil"), ind = pil.querySelector(".ind"), lst = sec.querySelector(".lst");
      const place = b => { ind.style.setProperty("width", b.offsetWidth + "px", "important"); ind.style.setProperty("transform", `translateX(${b.offsetLeft - 4}px)`, "important"); };
      setTimeout(() => place(pil.querySelector("button")), 50);
      pil.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { pil.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); place(b); lst.innerHTML = liste(F[+b.dataset.i]);  sec.__encre && sec.__encre(); })); },
    "avis:ruban": (w, sec) => { const D = w.eval("D"), A = D.avis || [], c = a => `<div class="c"><span class="et">★★★★★</span><p>${esc(a.t)}</p><small>${esc(a.n)}</small></div>`;
      const r1 = A.concat(A).concat(A), r2 = A.slice().reverse().concat(A).concat(A);
      garde(sec, `<div class="pz-tete"><b>${esc(D.note || "5,0")}</b><span class="et">★★★★★</span><span>${esc(D.nb || A.length)} avis</span></div>
        <div class="pz-rub"><div>${r1.concat(r1).map(c).join("")}</div><div>${r2.concat(r2).map(c).join("")}</div></div>`); },
    "avis:pile": (w, sec) => { const D = w.eval("D"), A = (D.avis || []).slice(0, 5);
      garde(sec, `<div class="pz-tete"><b>${esc(D.note || "5,0")}</b><span class="et">★★★★★</span><span>${esc(D.nb || A.length)} avis</span></div>
        <div class="pz-pile">${A.map(a => `<div class="c"><span class="et">★★★★★</span><p>« ${esc(a.t)} »</p><small>${esc(a.n)}</small></div>`).join("")}</div><div class="pz-pts">${A.map(() => "<i></i>").join("")}</div>`);
      const C = [...sec.querySelectorAll(".pz-pile .c")], P = [...sec.querySelectorAll(".pz-pts i")], n = C.length; let h = 0;
      const pose = () => { C.forEach((c, j) => c.dataset.r = Math.min(3, (j - h + n) % n)); P.forEach((p, j) => p.classList.toggle("on", j === h)); }; pose();
      if (n > 1) setInterval(() => { const c = C[h]; c.classList.add("part"); setTimeout(() => { h = (h + 1) % n; c.classList.remove("part"); c.style.transition = "none"; pose(); void c.offsetWidth; c.style.transition = ""; }, 520); }, 3200); },
    "insta:profil2": (w, sec) => { const p = photos(sec, 6), D = w.eval("D"), nom = String(D.insta || "").replace(/^@/, "") || "votre.instagram";
      const U = ["Ongles", "Nail art", "Le salon", "Clientes"];
      garde(sec, `<div class="pz-p2"><div class="t"><span class="av"><img src="${esc(p[0])}" alt=""></span><div><b>@${esc(nom)}</b><small>Prothésiste ongulaire${D.ville ? " · " + esc(D.ville) : ""}</small></div></div>
        <div class="une">${U.map((u, i) => `<span><img src="${esc(p[(i + 1) % p.length])}" alt="">${u}</span>`).join("")}</div>
        <div class="g">${p.map(u => `<img src="${esc(u)}" alt="">`).join("")}</div><a class="suivre">Me suivre sur Instagram</a></div>`); },
    "insta:post": (w, sec) => { const p = photos(sec, 6), D = w.eval("D"), nom = String(D.insta || "").replace(/^@/, "") || "votre.instagram";
      garde(sec, `<div class="pz-post"><div class="h"><img src="${esc(p[0])}" alt="">${esc(nom)}</div><div class="ph">${p.map((u, i) => `<img class="${i ? "" : "on"}" src="${esc(u)}" alt="">`).join("")}${COEUR}</div>
        <div class="b"><span class="c2">♥</span><span>💬</span><span>➤</span></div><div class="l">Aimé par <b>128 personnes</b></div></div>`);
      const I = [...sec.querySelectorAll(".pz-post .ph img")], co = sec.querySelector(".coeur"), c2 = sec.querySelector(".c2"); let k = 0;
      const coeur = () => { co.classList.remove("pop"); void co.getBoundingClientRect(); co.classList.add("pop"); c2.classList.add("pop"); setTimeout(() => c2.classList.remove("pop"), 320); };
      setTimeout(coeur, 900);
      setInterval(() => { I[k].classList.remove("on"); k = (k + 1) % I.length; I[k].classList.add("on"); setTimeout(coeur, 700); }, 3400); }
  });
  /* le site force la couleur du texte de ses parties foncées : on la repose en ligne sur les nouvelles propositions */
  const encre = sec => { const m = (e, c) => e.style.setProperty("color", c, "important");
    sec.querySelectorAll(".pz-men *,.pz-ong *,.pz-rub *,.pz-pile *,.pz-p2 *,.pz-post *").forEach(e => m(e, "#2A2325"));
    sec.querySelectorAll(".pz-pz small,.pz-men small,.pz-ong small,.pz-rub small,.pz-pile small,.pz-p2 small").forEach(e => m(e, "#8A7D80"));
    sec.querySelectorAll(".pz-rub .et,.pz-pile .et").forEach(e => m(e, "#E8A93B"));
    sec.querySelectorAll(".pz-men b,.pz-men h5,.pz-ong .lst b,.pz-ong .lst em").forEach(e => m(e, "var(--pza)"));
    sec.querySelectorAll(".pz-ong .pil button.on,.pz-p2 .suivre").forEach(e => m(e, "#fff"));
    sec.querySelectorAll(".pz-post .c2").forEach(e => m(e, "#ED4956")); };
  ["presta:menu", "presta:onglets", "avis:ruban", "avis:pile", "insta:profil2", "insta:post"].forEach(k => { const f = FAIT[k]; FAIT[k] = (w, sec) => { f(w, sec); encre(sec); sec.__encre = () => encre(sec); }; });

  /* ===== 16/12 nuit, 3e tour : Mes prestations « refais les 3 » (on doit pouvoir toucher un soin, « que ça ait de la gueule ») ;
     horaires du style Les lignes : « le tableau, trop de choses » ===== */
  const Y = "html body .ecran ";
  const CSS3 = `
${Y}.pz3{--pzc:var(--dz-a,#C8326A);font-family:Jost,system-ui,sans-serif!important}
${Y}.pz3 button{font:inherit!important;-webkit-tap-highlight-color:transparent!important}
${Y}.pz3 [data-res]{cursor:pointer!important;transition:transform .12s ease-out!important}
${Y}.pz3 [data-res]:active{transform:scale(.97)!important}
${Y}.pz3 .rv{display:inline-block!important;padding:7px 13px!important;border-radius:999px!important;background:var(--pzc)!important;font:600 12.5px/1 Jost,sans-serif!important;white-space:nowrap!important}
@keyframes pz3In{from{opacity:0;transform:translateY(14px)}}
${Y}.pz3 .in{animation:pz3In .45s cubic-bezier(.2,.8,.2,1) both!important}
/* les tickets */
${Y}.pz-tk .tabs{position:relative!important;display:flex!important;gap:4px!important;padding:4px!important;margin:0 0 16px!important;border-radius:999px!important;background:#fff!important;box-shadow:0 8px 20px -14px rgba(0,0,0,.5)!important}
${Y}.pz-tk .tabs button{position:relative!important;z-index:1!important;flex:1!important;border:0!important;background:none!important;padding:10px 8px!important;border-radius:999px!important;font-weight:600!important;font-size:14px!important;transition:color .25s!important}
${Y}.pz-tk .tabs .ind{position:absolute!important;top:4px!important;bottom:4px!important;left:4px!important;border-radius:999px!important;background:var(--pzc)!important;transition:transform .42s cubic-bezier(.32,.72,0,1),width .42s cubic-bezier(.32,.72,0,1)!important}
${Y}.pz-tk .tw{filter:drop-shadow(0 7px 12px rgba(0,0,0,.13))!important;margin-bottom:10px!important}
${Y}.pz-tk .t{display:flex!important;width:100%!important;border:0!important;padding:0!important;text-align:left!important;background:#fff!important;border-radius:16px!important;
  -webkit-mask:radial-gradient(circle at calc(100% - 96px) 0,transparent 9px,#000 9.5px) top/100% 51% no-repeat,radial-gradient(circle at calc(100% - 96px) 100%,transparent 9px,#000 9.5px) bottom/100% 51% no-repeat!important;
  mask:radial-gradient(circle at calc(100% - 96px) 0,transparent 9px,#000 9.5px) top/100% 51% no-repeat,radial-gradient(circle at calc(100% - 96px) 100%,transparent 9px,#000 9.5px) bottom/100% 51% no-repeat!important}
${Y}.pz-tk .t .g{flex:1!important;min-width:0!important;padding:15px 16px!important}
${Y}.pz-tk .t .g b{display:block!important;font:600 15.5px/1.3 Jost,sans-serif!important}
${Y}.pz-tk .t .g small{display:block!important;margin-top:3px!important;font:400 13px Jost,sans-serif!important}
${Y}.pz-tk .t .s{flex:none!important;width:96px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important;
  border-left:2px dashed rgba(0,0,0,.13)!important;background:color-mix(in srgb,var(--pzc) 13%,#fff)!important}
${Y}.pz-tk .t .s em{font:700 17px/1 Jost,sans-serif!important;font-style:normal!important}
/* le nuancier */
${Y}.pz-nu .ongles{display:flex!important;justify-content:center!important;gap:22px!important;margin:4px 0 18px!important}
${Y}.pz-nu .ongles button{border:0!important;background:none!important;padding:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:9px!important;cursor:pointer!important}
${Y}.pz-nu .o{position:relative!important;display:block!important;width:62px!important;height:96px!important;border-radius:50% 50% 44% 44% / 62% 62% 34% 34%!important;
  box-shadow:inset 0 -6px 12px rgba(0,0,0,.12),0 10px 18px -10px rgba(0,0,0,.45)!important;transition:transform .45s cubic-bezier(.3,1.4,.5,1)!important}
${Y}.pz-nu .o:after{content:""!important;position:absolute!important;left:16%!important;top:10%!important;width:22%!important;height:46%!important;border-radius:50%!important;background:linear-gradient(rgba(255,255,255,.75),rgba(255,255,255,0))!important;transform:rotate(-8deg)!important}
${Y}.pz-nu .ongles button.on .o{transform:translateY(-10px) scale(1.1) rotate(-4deg)!important}
${Y}.pz-nu .ongles span{font:600 14px Jost,sans-serif!important}
${Y}.pz-nu .lst{background:#fff!important;border-radius:22px!important;padding:6px 16px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important}
${Y}.pz-nu .s{display:flex!important;align-items:center!important;gap:12px!important;width:100%!important;border:0!important;background:none!important;padding:13px 0!important;text-align:left!important;border-top:1px solid rgba(0,0,0,.07)!important}
${Y}.pz-nu .s:first-child{border-top:0!important}
${Y}.pz-nu .s .g{flex:1!important;min-width:0!important}${Y}.pz-nu .s b{display:block!important;font:600 15px/1.3 Jost,sans-serif!important}
${Y}.pz-nu .s small{display:block!important;margin-top:2px!important;font:400 13px Jost,sans-serif!important}
/* les cartes à glisser */
${Y}.pz-cg .rail{display:flex!important;gap:12px!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;margin:0 -20px!important;padding:4px 20px 10px!important;scrollbar-width:none!important}
${Y}.pz-cg .rail::-webkit-scrollbar{display:none!important}
${Y}.pz-cg .c{flex:0 0 82%!important;scroll-snap-align:center!important;background:#fff!important;border-radius:26px!important;overflow:hidden!important;box-shadow:0 14px 30px -20px rgba(0,0,0,.55)!important}
${Y}.pz-cg .c .h{padding:20px 20px 16px!important}
${Y}.pz-cg .c .h b{display:block!important;font:400 26px/1.1 var(--dz-t,serif)!important}
${Y}.pz-cg .c .h small{display:block!important;margin-top:6px!important;font:500 13px Jost,sans-serif!important}
${Y}.pz-cg .c .s{display:flex!important;align-items:center!important;gap:10px!important;width:100%!important;border:0!important;background:none!important;padding:12px 20px!important;text-align:left!important;border-top:1px solid rgba(0,0,0,.07)!important}
${Y}.pz-cg .c .s .g{flex:1!important;min-width:0!important}${Y}.pz-cg .c .s b{display:block!important;font:600 15px/1.3 Jost,sans-serif!important}
${Y}.pz-cg .c .s small{display:block!important;font:400 12.5px Jost,sans-serif!important}
${Y}.pz-cg .c .s .pl{flex:none!important;width:30px!important;height:30px!important;border-radius:50%!important;display:grid!important;place-items:center!important;background:var(--pzc)!important;font:400 20px/1 Jost,sans-serif!important}
${Y}.pz-cg .pts{display:flex!important;justify-content:center!important;gap:6px!important;margin-top:8px!important}
${Y}.pz-cg .pts i{width:7px!important;height:7px!important;border-radius:4px!important;background:currentColor!important;opacity:.3!important;transition:width .3s,opacity .3s!important}
${Y}.pz-cg .pts i.on{width:20px!important;opacity:1!important}
/* horaires (style Les lignes) */
${Y}.pz-gr .l{display:flex!important;justify-content:space-between!important;gap:10px!important;padding:11px 0!important;border-top:1px solid rgba(0,0,0,.08)!important;font:500 15px/1.35 Jost,sans-serif!important}
${Y}.pz-gr .l:first-child{border-top:0!important}
${Y}.pz-rp .voir{display:flex!important;align-items:center!important;justify-content:space-between!important;width:100%!important;margin-top:10px!important;padding:13px 16px!important;border:0!important;border-radius:14px!important;
  background:color-mix(in srgb,var(--dz-a,#C8326A) 9%,#fff)!important;font:600 14.5px Jost,sans-serif!important;cursor:pointer!important}
${Y}.pz-rp .voir i{font-style:normal!important;transition:transform .3s!important}${Y}.pz-rp.ouv .voir i{transform:rotate(180deg)!important}
${Y}.pz-rp .jours{display:grid!important;grid-template-rows:0fr!important;transition:grid-template-rows .4s cubic-bezier(.32,.72,0,1)!important}
${Y}.pz-rp.ouv .jours{grid-template-rows:1fr!important}${Y}.pz-rp .jours>div{overflow:hidden!important;min-height:0!important}
${Y}.pz-rp .l{display:flex!important;justify-content:space-between!important;padding:8px 4px!important;font:500 14.5px Jost,sans-serif!important}
@media (prefers-reduced-motion:reduce){.pz3 .in{animation:none!important}}`;
  const K = c => ` style="color:${c}!important"`, NOIR = "#2A2325", GRIS = "#8A7D80";
  const soins = w => { const D = w.eval("D"), t = w.eval("L.fr"); return { D, t, F: (D.presta || []).filter(f => f.items && f.items.length) }; };
  const att = (w, it) => { try { return typeof w.ligneTouchee === "function" ? w.ligneTouchee(it) || "" : ""; } catch (e) { return ""; } };
  const des = f => { const px = f.items.map(i => parseFloat(String(i.p || "").replace(",", "."))).filter(n => n > 0); return px.length ? "dès " + Math.min(...px) + " €" : ""; };
  const rv = t => `<span class="rv" style="color:#fff!important;background:var(--dz-a,#C8326A)!important">Réserver</span>`;
  const ombre = (base, k) => `color-mix(in srgb,var(--dz-a,#C8326A) ${k}%,#fff)`;
  Object.assign(FAIT, {
    "presta:tickets": (w, sec) => { const { t, F } = soins(w);
      const liste = f => f.items.map((it, j) => `<div class="tw in" style="animation-delay:${j * 50}ms!important"><button type="button" class="t" data-res${att(w, it)}><span class="g"><b${K(NOIR)}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K(GRIS)}>${esc(it.d)}</small>` : ""}</span>`
        + `<span class="s"><em${K("var(--dz-a,#C8326A)")}>${esc(it.p || "")}</em>${rv(t)}</span></button></div>`).join("");
      garde(sec, `<div class="pz3 pz-tk">${F.length > 1 ? `<div class="tabs"><i class="ind"></i>${F.map((f, i) => `<button type="button" data-i="${i}"${K(i ? NOIR : "#fff")}>${esc(t[f.cat] || f.cat)}</button>`).join("")}</div>` : ""}<div class="lst">${liste(F[0])}</div></div>`);
      const tabs = sec.querySelector(".tabs"); if (!tabs) return; const ind = tabs.querySelector(".ind"), lst = sec.querySelector(".lst"), B = [...tabs.querySelectorAll("button")];
      const place = b => { ind.style.setProperty("width", b.offsetWidth + "px", "important"); ind.style.setProperty("transform", `translateX(${b.offsetLeft - 4}px)`, "important"); };
      setTimeout(() => place(B[0]), 60);
      B.forEach(b => b.addEventListener("click", () => { B.forEach(x => x.style.setProperty("color", x === b ? "#fff" : NOIR, "important")); place(b); lst.innerHTML = liste(F[+b.dataset.i]); })); },
    "presta:nuancier": (w, sec) => { const { t, F } = soins(w), teintes = [100, 55, 78, 35, 90, 45];
      const liste = f => f.items.map((it, j) => `<button type="button" class="s in" style="animation-delay:${j * 45}ms!important" data-res${att(w, it)}><span class="g"><b${K(NOIR)}>${esc(t[it.k] || it.k)}</b><small${K(GRIS)}>${esc([it.d, it.p].filter(Boolean).join("  ·  "))}</small></span>${rv(t)}</button>`).join("");
      garde(sec, `<div class="pz3 pz-nu"><div class="ongles">${F.map((f, i) => `<button type="button" class="${i ? "" : "on"}" data-i="${i}"><i class="o" style="background:${ombre(0, teintes[i % 6])}!important"></i><span${K("inherit")}>${esc(t[f.cat] || f.cat)}</span></button>`).join("")}</div><div class="lst">${liste(F[0])}</div></div>`);
      const B = [...sec.querySelectorAll(".ongles button")], lst = sec.querySelector(".lst");
      B.forEach(b => b.addEventListener("click", () => { B.forEach(x => x.classList.toggle("on", x === b)); lst.innerHTML = liste(F[+b.dataset.i]); })); },
    "presta:cartes": (w, sec) => { const { t, F } = soins(w), teintes = [22, 34, 16, 28, 40, 12];
      garde(sec, `<div class="pz3 pz-cg"><div class="rail">${F.map((f, i) => `<div class="c"><div class="h" style="background:${ombre(0, teintes[i % 6])}!important"><b${K(NOIR)}>${esc(t[f.cat] || f.cat)}</b><small${K("#5E5356")}>${f.items.length} soins  ·  ${des(f)}</small></div>`
        + f.items.map(it => `<button type="button" class="s" data-res${att(w, it)}><span class="g"><b${K(NOIR)}>${esc(t[it.k] || it.k)}</b><small${K(GRIS)}>${esc([it.d, it.p].filter(Boolean).join("  ·  "))}</small></span><span class="pl" style="opacity:1!important;color:#fff!important;background:var(--dz-a,#C8326A)!important">+</span></button>`).join("") + `</div>`).join("")}</div>`
        + (F.length > 1 ? `<div class="pts">${F.map((f, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : "") + `</div>`);
      const rail = sec.querySelector(".rail"), P = [...sec.querySelectorAll(".pts i")], C = [...rail.children];
      rail.addEventListener("scroll", () => { const m = rail.scrollLeft + rail.clientWidth / 2; let k = 0, d = 1e9; C.forEach((c, i) => { const x = Math.abs(c.offsetLeft + c.offsetWidth / 2 - m); if (x < d) { d = x; k = i; } }); P.forEach((p, i) => p.classList.toggle("on", i === k)); }, { passive: true }); },
    "horaires:groupes": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr"), H = D.horaires || [], j = (new Date().getDay() + 6) % 7, g = [];
      H.forEach((h, i) => { const k = h ? (t.h ? t.h(...h) : "") : "Fermé", l = g[g.length - 1]; if (l && l.k === k) { l.f = i; l.n++; if (i === j) l.auj = 1; } else g.push({ k, d: i, f: i, n: 1, auj: i === j }); });
      const nom = x => x.n === 1 ? t.jours[x.d] : x.n === 2 ? `${t.jours[x.d]}, ${t.jours[x.f].toLowerCase()}` : `${t.jours[x.d]} – ${t.jours[x.f].toLowerCase()}`;
      const tab = sec.querySelector(".dz-tab"); if (!tab) return;
      tab.innerHTML = `<div class="pz3 pz-gr">${g.map(x => `<div class="l"><span style="color:${x.auj ? NOIR : "#7A6D70"}!important;font-weight:${x.auj ? 700 : 500}!important">${esc(nom(x))}</span><span${K(x.k === "Fermé" ? "#B9AEB1" : NOIR)}>${esc(x.k)}</span></div>`).join("")}</div>`; },
    "horaires:replie": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr"), H = D.horaires || [], j = (new Date().getDay() + 6) % 7;
      const tab = sec.querySelector(".dz-tab"); if (!tab) return;
      tab.innerHTML = `<div class="pz3 pz-rp"><button type="button" class="voir"${K(NOIR)}>Voir les horaires de la semaine <i>⌄</i></button><div class="jours"><div>${t.jours.map((x, i) =>
        `<div class="l"><span${K(i === j ? NOIR : "#7A6D70")}>${esc(x)}</span><span${K(H[i] ? NOIR : "#B9AEB1")}>${esc(H[i] ? (t.h ? t.h(...H[i]) : "") : "Fermé")}</span></div>`).join("")}</div></div></div>`;
      const rp = tab.querySelector(".pz-rp"); rp.querySelector(".voir").addEventListener("click", () => rp.classList.toggle("ouv")); }
  });

  /* ===== 16/12 nuit, 5e tour : prestations « montre-moi d'autres trucs » (on touche → la vraie réservation s'ouvre) ; horaires de Les lignes ===== */
  const CSS4 = `
${Y}.pz-bu h5{margin:16px 0 10px!important;font:600 12px/1 Jost,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase!important}
${Y}.pz-bu h5:first-child{margin-top:4px!important}
${Y}.pz-bu .ch{display:flex!important;flex-wrap:wrap!important;gap:8px!important}
${Y}.pz-bu .ch button{display:inline-flex!important;align-items:center!important;gap:8px!important;border:0!important;padding:11px 15px!important;border-radius:999px!important;background:#fff!important;
  box-shadow:0 6px 16px -10px rgba(0,0,0,.45),inset 0 0 0 1.5px color-mix(in srgb,var(--dz-a,#C8326A) 22%,#fff)!important;font:500 14.5px/1.2 Jost,sans-serif!important;text-align:left!important;cursor:pointer!important;
  transition:background-color .2s,transform .12s ease-out!important}
${Y}.pz-bu .ch button:active{transform:scale(.95)!important}
${Y}.pz-bu .ch button em{font-style:normal!important;font-weight:700!important}
${Y}.pz-bu .ch button.on{background:var(--dz-a,#C8326A)!important;box-shadow:0 8px 18px -10px rgba(0,0,0,.5)!important}
${Y}.pz-bu .barre{display:grid!important;grid-template-rows:0fr!important;transition:grid-template-rows .45s cubic-bezier(.32,.72,0,1)!important}
${Y}.pz-bu .barre.vu{grid-template-rows:1fr!important}${Y}.pz-bu .barre>div{overflow:hidden!important;min-height:0!important}
${Y}.pz-bu .barre .in2{display:flex!important;align-items:center!important;gap:12px!important;margin-top:16px!important;padding:14px 14px 14px 18px!important;border-radius:20px!important;background:#fff!important;box-shadow:0 14px 30px -18px rgba(0,0,0,.55)!important}
${Y}.pz-bu .barre .g{flex:1!important;min-width:0!important}${Y}.pz-bu .barre b{display:block!important;font:600 15px/1.25 Jost,sans-serif!important}
${Y}.pz-bu .barre small{display:block!important;margin-top:2px!important;font:400 13px Jost,sans-serif!important}
${Y}.pz-bu .barre .go{flex:none!important;border:0!important;padding:13px 18px!important;border-radius:999px!important;font:600 14px/1 Jost,sans-serif!important;cursor:pointer!important}
${Y}.pz-vi .tabs{position:relative!important;display:flex!important;gap:4px!important;padding:4px!important;margin:0 0 14px!important;border-radius:999px!important;background:#fff!important;box-shadow:0 8px 20px -14px rgba(0,0,0,.5)!important}
${Y}.pz-vi .tabs button{position:relative!important;z-index:1!important;flex:1!important;border:0!important;background:none!important;padding:10px 8px!important;border-radius:999px!important;font-weight:600!important;font-size:14px!important}
${Y}.pz-vi .tabs .ind{position:absolute!important;top:4px!important;bottom:4px!important;left:4px!important;border-radius:999px!important;background:var(--dz-a,#C8326A)!important;transition:transform .42s cubic-bezier(.32,.72,0,1),width .42s cubic-bezier(.32,.72,0,1)!important}
${Y}.pz-vi .gr{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
${Y}.pz-vi .tu{position:relative!important;display:flex!important;flex-direction:column!important;min-height:128px!important;border:0!important;padding:14px 14px 12px!important;border-radius:20px!important;text-align:left!important;cursor:pointer!important;
  box-shadow:0 10px 22px -16px rgba(0,0,0,.5)!important}
${Y}.pz-vi .tu b{display:block!important;font:600 14.5px/1.3 Jost,sans-serif!important}
${Y}.pz-vi .tu small{display:block!important;margin-top:4px!important;font:400 12.5px Jost,sans-serif!important}
${Y}.pz-vi .tu .pb{display:flex!important;align-items:center!important;justify-content:space-between!important;margin-top:auto!important;padding-top:10px!important}
${Y}.pz-vi .tu .pb em{font:700 16px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-vi .tu .pb i{width:30px!important;height:30px!important;border-radius:50%!important;display:grid!important;place-items:center!important;font:400 20px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-au{padding:4px 0 2px!important}
${Y}.pz-au small{display:block!important;font:600 12px/1 Jost,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase!important}
${Y}.pz-au b{display:block!important;margin:8px 0 6px!important;font:400 38px/1.05 var(--dz-t,serif)!important}
${Y}.pz-au p{margin:0!important;font:500 15px/1.4 Jost,sans-serif!important}`;
  const BLANC = "#fff", FOND = "var(--dz-a,#C8326A)";
  const st = (c, b) => ` style="color:${c}!important${b ? `;background:${b}!important` : ""}"`;
  const tabsDe = (sec, F, t, rend) => { const tabs = sec.querySelector(".tabs"); if (!tabs) return; const ind = tabs.querySelector(".ind"), lst = sec.querySelector(".lst"), B = [...tabs.querySelectorAll("button")];
    const place = b => { ind.style.setProperty("width", b.offsetWidth + "px", "important"); ind.style.setProperty("transform", `translateX(${b.offsetLeft - 4}px)`, "important"); };
    setTimeout(() => place(B[0]), 60);
    B.forEach(b => b.addEventListener("click", () => { B.forEach(x => x.style.setProperty("color", x === b ? BLANC : NOIR, "important")); place(b); lst.innerHTML = rend(F[+b.dataset.i]); })); };
  Object.assign(FAIT, {
    "presta:bulles": (w, sec) => { const { t, F } = soins(w);
      garde(sec, `<div class="pz3 pz-bu">${F.map(f => `<h5${K(GRIS)}>${esc(t[f.cat] || f.cat)}</h5><div class="ch">${f.items.map(it => `<button type="button" data-n="${esc(t[it.k] || it.k)}" data-x="${esc([it.d, it.p].filter(Boolean).join("  ·  "))}"${att(w, it).replace("data-res", "")}${K(NOIR)}><span>${esc(t[it.k] || it.k)}</span><em${K("var(--dz-a,#C8326A)")}>${esc(it.p || "")}</em></button>`).join("")}</div>`).join("")}`
        + `<div class="barre"><div><div class="in2"><span class="g"><b${K(NOIR)}></b><small${K(GRIS)}></small></span><button type="button" class="go" data-res${st(BLANC, FOND)}>Réserver</button></div></div></div></div>`);
      const B = [...sec.querySelectorAll(".ch button")], bar = sec.querySelector(".barre"), go = bar.querySelector(".go");
      B.forEach(b => b.addEventListener("click", () => { const on = !b.classList.contains("on");
        B.forEach(x => { x.classList.toggle("on", on && x === b); x.style.setProperty("color", on && x === b ? BLANC : NOIR, "important"); x.querySelector("em").style.setProperty("color", on && x === b ? BLANC : "var(--dz-a,#C8326A)", "important"); });
        bar.classList.toggle("vu", on); if (!on) return; bar.querySelector("b").textContent = b.dataset.n; bar.querySelector("small").textContent = b.dataset.x;
        if (b.dataset.pi != null) go.dataset.pi = b.dataset.pi; else delete go.dataset.pi; if (b.dataset.pn) go.dataset.pn = b.dataset.pn; })); },
    "presta:vitrine": (w, sec) => { const { t, F } = soins(w), teintes = [12, 20, 16, 24];
      const rend = f => `<div class="gr">${f.items.map((it, j) => `<button type="button" class="tu in" style="animation-delay:${j * 45}ms!important;background:${ombre(0, teintes[j % 4])}!important" data-res${att(w, it)}><b${K(NOIR)}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K("#6E6265")}>${esc(it.d)}</small>` : ""}`
        + `<span class="pb"><em${K(NOIR)}>${esc(it.p || "")}</em><i${st(BLANC, FOND)}>+</i></span></button>`).join("")}</div>`;
      garde(sec, `<div class="pz3 pz-vi">${F.length > 1 ? `<div class="tabs"><i class="ind"></i>${F.map((f, i) => `<button type="button" data-i="${i}"${K(i ? NOIR : BLANC)}>${esc(t[f.cat] || f.cat)}</button>`).join("")}</div>` : ""}<div class="lst">${rend(F[0])}</div></div>`);
      tabsDe(sec, F, t, rend); },
    "horaires:semaine2": (w, sec) => { const tab = sec.querySelector(".dz-tab"), sem = sec.querySelector(".dz-sem"); if (tab) tab.style.setProperty("display", "none", "important"); if (sem) sem.style.setProperty("display", "block", "important"); },
    "horaires:auj": (w, sec) => { const D = w.eval("D"), t = w.eval("L.fr"), H = D.horaires || [], j = (new Date().getDay() + 6) % 7, J = t.jours;
      const tab = sec.querySelector(".dz-tab"), et = sec.querySelector(".dz-etat"); if (!tab) return; if (et) et.style.setProperty("display", "none", "important");
      const g = []; H.forEach((h, i) => { const l = g[g.length - 1]; if (h && l && l.f === i - 1) l.f = i; else if (h) g.push({ d: i, f: i }); });
      const ouv = g.map(x => x.d === x.f ? J[x.d].toLowerCase() : x.f === x.d + 1 ? `${J[x.d].toLowerCase()} et ${J[x.f].toLowerCase()}` : `du ${J[x.d].toLowerCase()} au ${J[x.f].toLowerCase()}`).join(", ");
      let k = 1; while (k < 7 && !H[(j + k) % 7]) k++; const pj = (j + k) % 7;
      const auj = H[j] ? (t.h ? t.h(...H[j]) : "") : "Fermé", sous = H[j] ? `Ouvert ${ouv}` : `Réouverture ${k === 1 ? "demain" : J[pj].toLowerCase()} à ${(H[pj] || [])[0]}h`;
      tab.style.setProperty("display", "block", "important"); const sem = sec.querySelector(".dz-sem"); if (sem) sem.style.setProperty("display", "none", "important");
      tab.innerHTML = `<div class="pz3 pz-au"><small${K(GRIS)}>Aujourd’hui</small><b${K(NOIR)}>${esc(auj)}</b><p${K("#5E5356")}>${esc(sous)}${H[j] ? "" : ` · ouvert ${esc(ouv)}`}</p></div>`; }
  });

  /* ===== 16/12 nuit, 6e tour (Marie) : prestations « aucun, propose d'autres », « pas Ongles / Options comme ça » ;
     infos pratiques (Les lignes) « un gros bloc gris, il faut plusieurs blocs ; Bon à savoir et Avant votre rendez-vous à changer » ;
     avis : un autre que le ruban ; Instagram : un autre que le post ===== */
  const CSS5 = `
${Y}.pz6{font-family:Jost,system-ui,sans-serif!important}
${Y}.pz6 button{font:inherit!important;-webkit-tap-highlight-color:transparent!important;cursor:pointer!important}
${Y}.pz6 .note{margin:14px 2px 0!important;font:400 13px/1.45 Jost,sans-serif!important;text-align:center!important}
@keyframes pz6Mont{from{opacity:0;transform:translateY(16px)}}
${Y}.pz6.vu .anim{animation:pz6Mont .5s cubic-bezier(.2,.8,.2,1) both!important}
${Y}.pz6:not(.vu) .anim{opacity:0!important}
/* les boutons */
${Y}.pz-bo .b{display:flex!important;align-items:center!important;gap:12px!important;width:100%!important;margin:0 0 10px!important;padding:14px 10px 14px 20px!important;border:0!important;border-radius:999px!important;text-align:left!important;
  background:#fff!important;box-shadow:inset 0 0 0 1.5px var(--dz-a,#C8326A),0 8px 18px -14px rgba(0,0,0,.5)!important;transition:transform .12s ease-out,background-color .15s!important}
${Y}.pz-bo .b:active{transform:scale(.97)!important}
${Y}.pz-bo .b .g{flex:1!important;min-width:0!important}${Y}.pz-bo .b b{display:block!important;font:600 15px/1.25 Jost,sans-serif!important}
${Y}.pz-bo .b small{display:block!important;margin-top:2px!important;font:400 12.5px Jost,sans-serif!important}
${Y}.pz-bo .b em{flex:none!important;font:700 15px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-bo .b i{flex:none!important;width:34px!important;height:34px!important;border-radius:50%!important;display:grid!important;place-items:center!important;font-style:normal!important}
${Y}.pz-bo .b i svg{width:16px!important;height:16px!important}
/* les étiquettes */
${Y}.pz-et .gr{display:grid!important;grid-template-columns:1fr 1fr!important;gap:18px 12px!important;padding-top:14px!important}
${Y}.pz-et .w{position:relative!important;filter:drop-shadow(0 8px 10px rgba(0,0,0,.14))!important;transform-origin:50% -14px!important}
${Y}.pz6.vu .pz-et .w{animation:pz6Bal 1.4s cubic-bezier(.3,1.6,.5,1) both!important}
@keyframes pz6Bal{0%{transform:rotate(-9deg);opacity:0}25%{opacity:1}55%{transform:rotate(4deg)}80%{transform:rotate(-1.5deg)}100%{transform:none}}
${Y}.pz-et .w:before{content:""!important;position:absolute!important;left:50%!important;top:-14px!important;width:1.5px!important;height:22px!important;background:#B9AEB1!important;z-index:2!important}
${Y}.pz-et .t{position:relative!important;display:flex!important;flex-direction:column!important;width:100%!important;min-height:132px!important;border:0!important;padding:26px 12px 14px!important;text-align:center!important;
  clip-path:polygon(22% 0,78% 0,100% 16%,100% 100%,0 100%,0 16%)!important;border-radius:0 0 14px 14px!important}
${Y}.pz-et .t:after{content:""!important;position:absolute!important;left:50%!important;top:9px!important;width:9px!important;height:9px!important;margin-left:-4.5px!important;border-radius:50%!important;background:#F6F3EF!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.25)!important}
${Y}.pz-et .t b{display:block!important;font:600 14px/1.3 Jost,sans-serif!important}
${Y}.pz-et .t small{display:block!important;margin-top:3px!important;font:400 12px Jost,sans-serif!important}
${Y}.pz-et .t em{display:block!important;margin-top:auto!important;padding-top:8px!important;font:700 18px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-et .t u{display:block!important;margin-top:6px!important;font:600 12px Jost,sans-serif!important;text-underline-offset:3px!important}
/* le menu en couleur */
${Y}.pz-mc .f{padding:18px 14px 8px!important;border-radius:26px!important;margin-bottom:12px!important}
${Y}.pz-mc .f h5{margin:0 6px 12px!important;font:400 24px/1.1 var(--dz-t,serif)!important;text-transform:none!important}
${Y}.pz-mc .s{display:flex!important;align-items:center!important;gap:10px!important;width:100%!important;margin:0 0 8px!important;padding:12px 12px 12px 16px!important;border:0!important;border-radius:16px!important;background:#fff!important;text-align:left!important;
  box-shadow:0 6px 14px -12px rgba(0,0,0,.5)!important;transition:transform .12s ease-out!important}
${Y}.pz-mc .s:active{transform:scale(.97)!important}
${Y}.pz-mc .s .g{flex:1!important;min-width:0!important}${Y}.pz-mc .s b{display:block!important;font:600 15px/1.25 Jost,sans-serif!important}
${Y}.pz-mc .s small{display:block!important;font:400 12.5px Jost,sans-serif!important}
${Y}.pz-mc .s em{flex:none!important;padding:7px 11px!important;border-radius:999px!important;font:700 13.5px/1 Jost,sans-serif!important;font-style:normal!important}
/* infos pratiques : blocs séparés (style Les lignes) */
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB{padding:0!important;background:none!important;gap:14px!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB .dz-carte{border-radius:26px!important;padding:20px 18px 18px!important;border-bottom:0!important;margin:0!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB1 .dz-carte:nth-child(1){background:color-mix(in srgb,var(--dz-a,#C8326A) 9%,#fff)!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB1 .dz-carte:nth-child(2){background:color-mix(in srgb,var(--dz-a,#C8326A) 15%,#fff)!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB1 .dz-carte:nth-child(3){background:color-mix(in srgb,var(--dz-a,#C8326A) 22%,#fff)!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB1 .dz-sav i,html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB1 .dz-jh{background:#fff!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .dz-carte{background:#fff!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .sv2{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .sv2>div{padding:14px 12px!important;border-radius:16px!important;background:color-mix(in srgb,var(--dz-a,#C8326A) 9%,#fff)!important;font:500 13.5px/1.35 Jost,sans-serif!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .sv2 i{display:grid!important;place-items:center!important;width:30px!important;height:30px!important;margin-bottom:8px!important;border-radius:50%!important;background:#fff!important;font:700 11px Jost,sans-serif!important;font-style:normal!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .av2{display:flex!important;gap:8px!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;margin:0 -18px!important;padding:2px 18px 4px!important;scrollbar-width:none!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .av2::-webkit-scrollbar{display:none!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .av2>div{flex:0 0 72%!important;scroll-snap-align:start!important;padding:16px 14px!important;border-radius:18px!important;background:color-mix(in srgb,var(--dz-a,#C8326A) 9%,#fff)!important;font:500 14px/1.45 Jost,sans-serif!important}
html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i.pzB2 .av2 b{display:block!important;margin-bottom:6px!important;font:400 30px/1 var(--dz-t,serif)!important}
/* avis : les visages */
${Y}.pz-vs .rg{display:flex!important;justify-content:center!important;gap:10px!important;margin:6px 0 0!important}
${Y}.pz-vs .rg button{width:52px!important;height:52px!important;border:0!important;border-radius:50%!important;padding:0!important;font:600 19px/1 Jost,sans-serif!important;transition:transform .4s cubic-bezier(.3,1.5,.5,1),box-shadow .3s!important}
${Y}.pz-vs .rg button.on{transform:scale(1.18)!important;box-shadow:0 0 0 3px #fff,0 0 0 5px #E8A93B!important}
${Y}.pz-vs .bu{position:relative!important;margin-top:20px!important;padding:20px 20px 16px!important;border-radius:22px!important;background:#fff!important;box-shadow:0 14px 30px -20px rgba(0,0,0,.55)!important;transition:opacity .25s!important}
${Y}.pz-vs .bu:before{content:""!important;position:absolute!important;top:-9px!important;left:var(--x,50%)!important;width:18px!important;height:18px!important;margin-left:-9px!important;background:#fff!important;transform:rotate(45deg)!important;border-radius:3px!important;transition:left .35s cubic-bezier(.32,.72,0,1)!important}
${Y}.pz-vs .bu p{margin:6px 0 8px!important;font:400 15.5px/1.5 Jost,sans-serif!important}
${Y}.pz-vs .bu small{font:500 13px Jost,sans-serif!important}
/* avis : l'éventail */
${Y}.pz-ev{position:relative!important;height:250px!important;margin-top:8px!important}
${Y}.pz-ev .c{position:absolute!important;left:50%!important;top:10px!important;width:72%!important;min-height:196px!important;margin-left:-36%!important;padding:20px 18px!important;border:0!important;border-radius:22px!important;background:#fff!important;text-align:left!important;
  box-shadow:0 16px 30px -18px rgba(0,0,0,.6)!important;transition:transform .55s cubic-bezier(.3,1.25,.5,1),z-index 0s .15s!important}
${Y}.pz-ev .c[data-r="0"]{z-index:3!important;transform:none!important}
${Y}.pz-ev .c[data-r="1"]{z-index:2!important;transform:translateX(34%) rotate(9deg) scale(.88)!important}
${Y}.pz-ev .c[data-r="2"]{z-index:1!important;transform:translateX(-34%) rotate(-9deg) scale(.88)!important}
${Y}.pz-ev .c p{margin:6px 0 8px!important;font:400 14.5px/1.5 Jost,sans-serif!important;display:-webkit-box!important;-webkit-line-clamp:5!important;-webkit-box-orient:vertical!important;overflow:hidden!important}
${Y}.pz-ev .c small{font:500 12.5px Jost,sans-serif!important}
/* Instagram : les ronds à la une */
${Y}.pz-un .h{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;margin:8px 0 16px!important}
${Y}.pz-un .h b{font:600 15px Jost,sans-serif!important}
${Y}.pz-un .rd{display:flex!important;gap:14px!important;overflow-x:auto!important;margin:0 -20px!important;padding:4px 20px 6px!important;scrollbar-width:none!important}
${Y}.pz-un .rd::-webkit-scrollbar{display:none!important}
${Y}.pz-un .rd button{flex:none!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:7px!important;border:0!important;background:none!important;padding:0!important}
${Y}.pz-un .rd span{display:block!important;width:78px!important;height:78px!important;border-radius:50%!important;padding:3px!important;background:conic-gradient(#F9CE34,#EE2A7B,#6228D7,#F9CE34)!important;animation:pz6Tour 5s linear infinite!important}
${Y}.pz-un .rd img{display:block!important;width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover!important;border:3px solid #fff!important;box-sizing:border-box!important;animation:pz6Tour 5s linear infinite reverse!important}
@keyframes pz6Tour{to{transform:rotate(360deg)}}
${Y}.pz-un .rd small{font:500 12.5px Jost,sans-serif!important}
${Y}.pz-un .st{position:relative!important;display:none!important;margin-top:14px!important;aspect-ratio:9/13!important;border-radius:20px!important;overflow:hidden!important;background:#111!important}
${Y}.pz-un .st.on{display:block!important;animation:pz6Mont .35s cubic-bezier(.2,.8,.2,1) both!important}
${Y}.pz-un .st img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
${Y}.pz-un .st .tr{position:absolute!important;top:10px!important;left:10px!important;right:10px!important;height:3px!important;border-radius:2px!important;background:rgba(255,255,255,.4)!important;overflow:hidden!important}
${Y}.pz-un .st .tr i{display:block!important;height:100%!important;width:0!important;background:#fff!important}
${Y}.pz-un .st.on .tr i{animation:pz6Tr 4s linear forwards!important}
@keyframes pz6Tr{to{width:100%}}
${Y}.pz-un .st .x{position:absolute!important;top:20px!important;right:10px!important;width:36px!important;height:36px!important;border:0!important;border-radius:50%!important;background:rgba(0,0,0,.35)!important;font:400 22px/1 Jost,sans-serif!important}
${Y}.pz6 .suiv{background:linear-gradient(90deg,#F58529,#DD2A7B,#8134AF)!important;color:#fff!important;display:block!important;margin-top:16px!important;padding:13px!important;border-radius:999px!important;text-align:center!important;text-decoration:none!important;font:600 14.5px/1.2 Jost,sans-serif!important}
@media (prefers-reduced-motion:reduce){.pz6 .anim,.pz-et .w,.pz-un .rd span,.pz-un .rd img{animation:none!important;opacity:1!important}}`;
  const FL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  /* les soins « de base » ; les options (French, Nail art…) ne sont pas mises à part : la réservation les propose toute seule */
  const base = w => { const { D, t, F } = soins(w), K2 = w.LOGI_PRESTA, B = w.eval("typeof BR !== 'undefined' && BR && BR.prestations");
    const plus = it => { try { return !!(K2 && K2.estPlus && B && B[it.i] && K2.estPlus(B[it.i])); } catch (e) { return false; } };
    const fam = F.map(f => ({ cat: f.cat, items: f.items.filter(it => !plus(it)) })).filter(f => f.items.length), opt = [].concat(...F.map(f => f.items.filter(plus)));
    return { D, t, fam, opt }; };
  const noteOpt = (t, opt, c) => opt.length ? `<p class="note"${K(c || GRIS)}>En réservant, on vous proposera aussi : ${opt.map(it => `${esc(t[it.k] || it.k)} (+${esc(String(it.p || "").replace(/\s*€.*/, ""))} €)`).join(", ")}.</p>` : "";
  const quandVu = (w, el) => { const io = new w.IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { el.classList.add("vu"); io.disconnect(); } }, { threshold: .2 }); io.observe(el); };
  const NUIT = "#2A2325";
  Object.assign(FAIT, {
    "presta:boutons": (w, sec) => { const { t, fam, opt } = base(w); let k = 0;
      garde(sec, `<div class="pz6 pz-bo">${fam.map(f => f.items.map(it => `<button type="button" class="b anim" style="animation-delay:${(k++) * 60}ms!important" data-res${att(w, it)}><span class="g"><b${K(NUIT)}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K(GRIS)}>${esc(it.d)}</small>` : ""}</span>`
        + `<em${K("var(--dz-a,#C8326A)")}>${esc(it.p || "")}</em><i${st(BLANC, FOND)}>${FL}</i></button>`).join("")).join("")}${noteOpt(t, opt)}</div>`);
      quandVu(w, sec.querySelector(".pz6")); },
    "presta:etiquettes": (w, sec) => { const { t, fam, opt } = base(w), teintes = [14, 24, 18, 30]; let k = 0;
      garde(sec, `<div class="pz6 pz-et"><div class="gr">${fam.map(f => f.items.map(it => { const j = k++; return `<div class="w" style="animation-delay:${j * 90}ms!important"><button type="button" class="t" style="background:${ombre(0, teintes[j % 4])}!important" data-res${att(w, it)}>`
        + `<b${K(NUIT)}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K("#6E6265")}>${esc(it.d)}</small>` : ""}<em${K(NUIT)}>${esc(it.p || "")}</em><u${K("var(--dz-a,#C8326A)")}>Réserver</u></button></div>`; }).join("")).join("")}</div>${noteOpt(t, opt)}</div>`);
      quandVu(w, sec.querySelector(".pz6")); },
    "presta:couleur": (w, sec) => { const { t, fam, opt } = base(w), teintes = [12, 20, 16];
      garde(sec, `<div class="pz6 pz-mc">${fam.map((f, i) => `<div class="f" style="background:${ombre(0, teintes[i % 3])}!important">${fam.length > 1 ? `<h5${K(NUIT)}>${esc(t[f.cat] || f.cat)}</h5>` : ""}`
        + f.items.map((it, j) => `<button type="button" class="s anim" style="animation-delay:${j * 55}ms!important" data-res${att(w, it)}><span class="g"><b${K(NUIT)}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K(GRIS)}>${esc(it.d)}</small>` : ""}</span><em${st(BLANC, FOND)}>${esc(it.p || "")}</em></button>`).join("") + `</div>`).join("")}${noteOpt(t, opt)}</div>`);
      quandVu(w, sec.querySelector(".pz6")); },
    /* infos pratiques (style Les lignes) : 3 blocs de couleur */
    "infos:couleur": (w, sec) => { const I = sec.querySelector(".dz-i"); if (!I) return; I.classList.add("pzB", "pzB1"); const tab = I.querySelector(".dz-tab"), sem = I.querySelector(".dz-sem");
      if (tab) tab.style.setProperty("display", "none", "important"); if (sem) sem.style.setProperty("display", "block", "important"); },
    /* infos pratiques (style Les lignes) : 3 blocs blancs, Bon à savoir en petites cases, Avant votre rendez-vous qu'on fait glisser */
    "infos:cases": (w, sec) => { const I = sec.querySelector(".dz-i"); if (!I) return; I.classList.add("pzB", "pzB2"); const tab = I.querySelector(".dz-tab"), sem = I.querySelector(".dz-sem");
      if (tab) tab.style.setProperty("display", "none", "important"); if (sem) sem.style.setProperty("display", "block", "important");
      const C = [...I.querySelectorAll(":scope > .dz-carte")];
      const sv = C.find(c => c.querySelector(".dz-sav")); if (sv) { const L = [...sv.querySelectorAll(".dz-sav")]; const box = w.document.createElement("div"); box.className = "sv2";
        box.innerHTML = L.map(l => `<div${K(NUIT)}><i${K("var(--dz-a,#C8326A)")}>${l.querySelector("i").innerHTML}</i>${l.querySelector("span").innerHTML}</div>`).join(""); L[0].before(box); L.forEach(l => l.remove()); }
      const av = C.find(c => c.querySelector(".dz-av")); if (av) { const L = [...av.querySelectorAll(".dz-av")]; const box = w.document.createElement("div"); box.className = "av2";
        box.innerHTML = L.map(l => `<div${K(NUIT)}><b${K("var(--dz-a,#C8326A)")}>${l.querySelector("b").textContent}</b>${l.querySelector("span").innerHTML}</div>`).join(""); L[0].before(box); L.forEach(l => l.remove()); } },
    "avis:visages": (w, sec) => { const D = w.eval("D"), A = (D.avis || []).filter(a => a.t).slice(0, 5), teintes = [18, 30, 24, 36, 14];
      const ini = a => ((a.n || "").trim()[0] || "★").toUpperCase();
      garde(sec, `<div class="pz6 pz-vs"><div class="rg">${A.map((a, i) => `<button type="button" class="${i ? "" : "on"}" data-i="${i}" style="background:${ombre(0, teintes[i % 5])}!important;color:${NUIT}!important" aria-label="${esc(a.n)}">${esc(ini(a))}</button>`).join("")}</div>`
        + `<div class="bu"><span${K("#E8A93B")}>★★★★★</span><p${K(NUIT)}></p><small${K(GRIS)}></small></div></div>`);
      const B = [...sec.querySelectorAll(".rg button")], bu = sec.querySelector(".bu");
      const montre = i => { B.forEach((b, j) => b.classList.toggle("on", j === i)); const b = B[i], r = bu.getBoundingClientRect(), x = b.getBoundingClientRect(); bu.style.setProperty("--x", (x.left + x.width / 2 - r.left) + "px");
        bu.style.opacity = ".2"; setTimeout(() => { bu.querySelector("p").textContent = "« " + A[i].t + " »"; bu.querySelector("small").textContent = A[i].n; bu.style.opacity = ""; }, 130); };
      B.forEach((b, i) => b.addEventListener("click", () => montre(i))); setTimeout(() => montre(0), 80); },
    "avis:eventail": (w, sec) => { const D = w.eval("D"), A = (D.avis || []).filter(a => a.t).slice(0, 3);
      garde(sec, `<div class="pz6 pz-ev">${A.map((a, i) => `<button type="button" class="c" data-r="${i}"><span${K("#E8A93B")}>★★★★★</span><p${K(NUIT)}>« ${esc(a.t)} »</p><small${K(GRIS)}>${esc(a.n)}</small></button>`).join("")}</div>`);
      const C = [...sec.querySelectorAll(".pz-ev .c")], n = C.length;
      C.forEach((c, i) => c.addEventListener("click", () => { const r = +c.dataset.r; if (!r) return; const dec = r; C.forEach(x => x.dataset.r = (+x.dataset.r - dec + n) % n); })); },
    "insta:une": (w, sec) => { const p = photos(sec, 5), D = w.eval("D"), nom = String(D.insta || "").replace(/^@/, "") || "votre.instagram", U = ["Ongles", "Nail art", "Chrome", "Le salon", "Clientes"];
      const a = sec.querySelector("a[href*='instagram']"), lien = a ? a.getAttribute("href") : "";
      garde(sec, `<div class="pz6 pz-un"><div class="h"><b>@${esc(nom)}</b></div><div class="rd">${p.map((u, i) => `<button type="button" data-i="${i}"><span><img src="${esc(u)}" alt=""></span><small>${U[i % 5]}</small></button>`).join("")}</div>`
        + `<div class="st"><img alt=""><div class="tr"><i></i></div><button type="button" class="x"${K("#fff")} aria-label="Fermer">×</button></div>`
        + `<a class="suiv"${lien ? ` href="${esc(lien)}" target="_blank" rel="noopener"` : ""} style="color:#fff!important">Me suivre sur Instagram</a></div>`);
      const tc = w.getComputedStyle(sec.querySelector(".e-titre,.ti,.ti3") || sec).color; sec.querySelectorAll(".pz-un .h b,.pz-un .rd small").forEach(e => e.style.setProperty("color", tc, "important"));
      const stv = sec.querySelector(".st"), im = stv.querySelector("img"); let tm;
      sec.querySelectorAll(".rd button").forEach(b => b.addEventListener("click", () => { im.src = p[+b.dataset.i]; stv.classList.remove("on"); void stv.offsetWidth; stv.classList.add("on"); clearTimeout(tm); tm = setTimeout(() => stv.classList.remove("on"), 4100); }));
      stv.querySelector(".x").addEventListener("click", () => { stv.classList.remove("on"); clearTimeout(tm); }); },
    "insta:collage2": (w, sec) => { const p = photos(sec, 3), a = sec.querySelector("a[href*='instagram']"), lien = a ? a.getAttribute("href") : "";
      garde(sec, `<div class="pz6"><div class="pz-col">${p.map(u => `<img src="${esc(u)}" alt="">`).join("")}</div><a class="suiv"${lien ? ` href="${esc(lien)}" target="_blank" rel="noopener"` : ""} style="color:#fff!important">Me suivre sur Instagram</a></div>`); }
  });

  /* ===== 16/12 nuit, 7e tour : 2 prestations de plus (à côté du menu en couleur) ; Instagram « donne-moi un autre truc » ===== */
  const CSS6 = `
${Y}.pz-du .s{display:flex!important;align-items:center!important;gap:12px!important;width:100%!important;margin:0 0 8px!important;padding:13px 12px 13px 16px!important;border:0!important;border-radius:16px!important;background:#fff!important;text-align:left!important;box-shadow:0 6px 14px -12px rgba(0,0,0,.5)!important;transition:transform .12s ease-out!important}
${Y}.pz-du .s:active{transform:scale(.97)!important}
${Y}.pz-du .s .g{flex:1!important;min-width:0!important}${Y}.pz-du .s b{display:block!important;font:600 15px/1.25 Jost,sans-serif!important}
${Y}.pz-du .s .br{display:flex!important;align-items:center!important;gap:8px!important;margin-top:7px!important}
${Y}.pz-du .s .br i{display:block!important;height:6px!important;border-radius:3px!important;background:var(--dz-a,#C8326A)!important;opacity:.55!important;transform-origin:0 50%!important}
${Y}.pz6.vu .pz-du .s .br i,${Y}.pz6.vu.pz-du .s .br i{animation:pz7Barre .9s cubic-bezier(.2,.8,.2,1) both!important}
@keyframes pz7Barre{from{transform:scaleX(0)}}
${Y}.pz-du .s .br small{font:500 12px Jost,sans-serif!important;white-space:nowrap!important}
${Y}.pz-du .s em{flex:none!important;padding:7px 11px!important;border-radius:999px!important;font:700 13.5px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-so .f{padding:20px 16px 10px!important;border-radius:26px!important;margin-bottom:12px!important;background:color-mix(in srgb,var(--dz-a,#C8326A) 72%,#16121a)!important;box-shadow:0 18px 34px -22px rgba(0,0,0,.7)!important}
${Y}.pz-so .f h5{margin:0 4px 8px!important;font:400 24px/1.1 var(--dz-t,serif)!important}
${Y}.pz-so .s{display:flex!important;align-items:center!important;gap:10px!important;width:100%!important;margin:0!important;padding:14px 4px!important;border:0!important;border-top:1px solid rgba(255,255,255,.14)!important;background:none!important;text-align:left!important;transition:opacity .12s!important}
${Y}.pz-so .s:first-of-type{border-top:0!important}${Y}.pz-so .s:active{opacity:.6!important}
${Y}.pz-so .s .g{flex:1!important;min-width:0!important}${Y}.pz-so .s b{display:block!important;font:500 15px/1.25 Jost,sans-serif!important}
${Y}.pz-so .s small{display:block!important;margin-top:2px!important;font:400 12.5px Jost,sans-serif!important}
${Y}.pz-so .s em{flex:none!important;padding:7px 12px!important;border-radius:999px!important;background:#fff!important;font:700 13.5px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-te{display:flex!important;flex-direction:column!important;align-items:center!important;margin-top:6px!important}
${Y}.pz-te .ph{position:relative!important;display:block!important;width:206px!important;height:372px!important;border-radius:36px!important;padding:9px!important;background:#111!important;box-shadow:0 24px 40px -20px rgba(0,0,0,.7),inset 0 0 0 1.5px #333!important;transform:rotate(-4deg)!important}
${Y}.pz-te .ec{position:relative!important;display:block!important;height:100%!important;border-radius:28px!important;overflow:hidden!important;background:#fff!important}
${Y}.pz-te .bh{position:absolute!important;top:0!important;left:0!important;right:0!important;z-index:2!important;display:flex!important;align-items:center!important;gap:7px!important;padding:22px 10px 8px!important;background:#fff!important;font:600 11.5px Jost,sans-serif!important}
${Y}.pz-te .bh img{width:22px!important;height:22px!important;border-radius:50%!important;object-fit:cover!important}
${Y}.pz-te .gr{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:2px!important;padding-top:56px!important;animation:pz7Fil 22s linear infinite!important}
${Y}.pz-te .gr img{width:100%!important;aspect-ratio:4/5!important;object-fit:cover!important;display:block!important}
@keyframes pz7Fil{to{transform:translateY(-50%)}}
${Y}.pz-pr3{background:#fff!important;border-radius:26px!important;padding:16px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important}
${Y}.pz-pr3 .t{display:flex!important;align-items:center!important;gap:12px!important;margin-bottom:14px!important}
${Y}.pz-pr3 .av{flex:none!important;width:58px!important;height:58px!important;border-radius:50%!important;padding:3px!important;background:linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)!important}
${Y}.pz-pr3 .av img{width:100%!important;height:100%!important;border-radius:50%!important;object-fit:cover!important;border:3px solid #fff!important;box-sizing:border-box!important;display:block!important}
${Y}.pz-pr3 .t .n{flex:1!important;min-width:0!important}${Y}.pz-pr3 .t b{display:block!important;font:600 15px Jost,sans-serif!important}${Y}.pz-pr3 .t small{display:block!important;font:400 12.5px Jost,sans-serif!important}
${Y}.pz-pr3 .sv{flex:none!important;padding:9px 16px!important;border-radius:10px!important;background:#0095F6!important;font:600 13.5px Jost,sans-serif!important;text-decoration:none!important}
${Y}.pz-pr3 .g{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important;border-radius:14px!important;overflow:hidden!important}
${Y}.pz-pr3 .g img{width:100%!important;aspect-ratio:1!important;object-fit:cover!important;display:block!important}
@media (prefers-reduced-motion:reduce){.pz-te .gr,.pz-du .br i{animation:none!important}}`;
  const minutes = d => { const h = /(\d+)\s*h/.exec(d || ""), m = /(\d+)\s*min/.exec(d || ""), m2 = /h\s*(\d+)/.exec(d || ""); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : m2 ? +m2[1] : 0); };
  Object.assign(FAIT, {
    "presta:duree": (w, sec) => { const { t, fam, opt } = base(w), mx = Math.max(30, ...[].concat(...fam.map(f => f.items.map(i => minutes(i.d))))), teintes = [12, 20, 16];
      garde(sec, `<div class="pz6 pz-mc pz-du">${fam.map((f, i) => `<div class="f" style="background:${ombre(0, teintes[i % 3])}!important">${fam.length > 1 ? `<h5${K(NUIT)}>${esc(t[f.cat] || f.cat)}</h5>` : ""}`
        + f.items.map((it, j) => `<button type="button" class="s" data-res${att(w, it)}><span class="g"><b${K(NUIT)}>${esc(t[it.k] || it.k)}</b><span class="br"><i style="width:${Math.round(minutes(it.d) / mx * 62) + 8}%!important;animation-delay:${j * 80}ms!important"></i><small${K(GRIS)}>${esc(it.d || "")}</small></span></span><em${st(BLANC, FOND)}>${esc(it.p || "")}</em></button>`).join("") + `</div>`).join("")}${noteOpt(t, opt)}</div>`);
      quandVu(w, sec.querySelector(".pz6")); },
    "presta:sombre": (w, sec) => { const { t, fam, opt } = base(w);
      garde(sec, `<div class="pz6 pz-so">${fam.map(f => `<div class="f">${fam.length > 1 ? `<h5${K("#fff")}>${esc(t[f.cat] || f.cat)}</h5>` : ""}`
        + f.items.map(it => `<button type="button" class="s" data-res${att(w, it)}><span class="g"><b${K("#fff")}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K("rgba(255,255,255,.7)")}>${esc(it.d)}</small>` : ""}</span><em${K("var(--dz-a,#C8326A)")}>${esc(it.p || "")}</em></button>`).join("") + `</div>`).join("")}${noteOpt(t, opt)}</div>`); },
    "insta:telephone": (w, sec) => { const p = photos(sec, 6), D = w.eval("D"), nom = String(D.insta || "").replace(/^@/, "") || "votre.instagram", a = sec.querySelector("a[href*='instagram']"), lien = a ? a.getAttribute("href") : "";
      const l = p.concat(p, p, p).slice(0, 12);
      garde(sec, `<div class="pz6 pz-te"><a class="ph"${lien ? ` href="${esc(lien)}" target="_blank" rel="noopener"` : ""}><span class="ec"><span class="bh"${K(NUIT)}><img src="${esc(p[0])}" alt="">${esc(nom)}</span><span class="gr">${l.concat(l).map(u => `<img src="${esc(u)}" alt="">`).join("")}</span></span></a>`
        + `<a class="suiv" style="color:#fff!important;width:100%"${lien ? ` href="${esc(lien)}" target="_blank" rel="noopener"` : ""}>Me suivre sur Instagram</a></div>`); },
    "insta:profil3": (w, sec) => { const p = photos(sec, 6), D = w.eval("D"), nom = String(D.insta || "").replace(/^@/, "") || "votre.instagram", a = sec.querySelector("a[href*='instagram']"), lien = a ? a.getAttribute("href") : "";
      garde(sec, `<div class="pz6 pz-pr3"><div class="t"><span class="av"><img src="${esc(p[0])}" alt=""></span><span class="n"><b${K(NUIT)}>${esc(nom)}</b><small${K(GRIS)}>Prothésiste ongulaire${D.ville ? " · " + esc(D.ville) : ""}</small></span>`
        + `<a class="sv"${lien ? ` href="${esc(lien)}" target="_blank" rel="noopener"` : ""}${K("#fff")}>Suivre</a></div><div class="g">${p.map(u => `<img src="${esc(u)}" alt="">`).join("")}</div></div>`); }
  });
  /* ===== 17/12, 8e tour (Marie : « trouve un dernier mes prestations ») : Les cartes photo, La carte du salon ===== */
  const CSS7 = `
${Y}.pz-cp{display:flex!important;gap:12px!important;overflow-x:auto!important;scroll-snap-type:x mandatory!important;margin:4px -20px 0!important;padding:4px 20px 10px!important;scroll-padding:0 20px!important;scrollbar-width:none!important}
${Y}.pz-cp::-webkit-scrollbar{display:none!important}
${Y}.pz-cp .c{position:relative!important;flex:0 0 68%!important;aspect-ratio:3/4!important;scroll-snap-align:start!important;margin:0!important;padding:0!important;border:0!important;border-radius:24px!important;overflow:hidden!important;background:#222!important;text-align:left!important;
  box-shadow:0 18px 30px -20px rgba(0,0,0,.7)!important;transition:transform .12s ease-out!important}
${Y}.pz-cp .c:active{transform:scale(.97)!important}
${Y}.pz-cp .c img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}
${Y}.pz-cp .c .o{position:absolute!important;inset:40% 0 0!important;background:linear-gradient(transparent,rgba(0,0,0,.78))!important}
${Y}.pz-cp .c .f{position:absolute!important;top:12px!important;left:12px!important;padding:6px 11px!important;border-radius:999px!important;background:rgba(255,255,255,.92)!important;font:600 12px/1 Jost,sans-serif!important}
${Y}.pz-cp .c .b{position:absolute!important;left:16px!important;right:16px!important;bottom:16px!important;display:flex!important;align-items:flex-end!important;gap:10px!important}
${Y}.pz-cp .c .g{flex:1!important;min-width:0!important}
${Y}.pz-cp .c b{display:block!important;font:400 23px/1.1 var(--dz-t,serif)!important}
${Y}.pz-cp .c small{display:block!important;margin-top:5px!important;font:500 13px Jost,sans-serif!important}
${Y}.pz-cp .c em{flex:none!important;padding:8px 12px!important;border-radius:999px!important;background:#fff!important;font:700 14.5px/1 Jost,sans-serif!important;font-style:normal!important}
${Y}.pz6.vu .pz-cp .c{animation:pz8Ent .7s cubic-bezier(.2,.8,.2,1) both!important}
@keyframes pz8Ent{from{opacity:0;transform:translateX(60px)}}
${Y}.pz-ca{position:relative!important;padding:26px 22px 14px!important;border-radius:6px!important;background:#fff!important;box-shadow:inset 0 0 0 1px var(--dz-cb,var(--dz-a,#C8326A)),inset 0 0 0 6px #fff,inset 0 0 0 7px var(--dz-cb,var(--dz-a,#C8326A)),0 18px 34px -24px rgba(0,0,0,.55)!important}
${Y}.pz-ca h5{display:flex!important;align-items:center!important;gap:12px!important;margin:4px 0 10px!important;font:400 23px/1.1 var(--dz-t,serif)!important;text-align:center!important;justify-content:center!important}
${Y}.pz-ca h5:before,${Y}.pz-ca h5:after{content:""!important;flex:1!important;max-width:46px!important;height:1px!important;background:currentColor!important;opacity:.35!important}
${Y}.pz-ca .l{display:block!important;width:100%!important;margin:0!important;padding:11px 2px!important;border:0!important;background:none!important;text-align:left!important;transition:opacity .12s!important}
${Y}.pz-ca .l:active{opacity:.5!important}
${Y}.pz-ca .l .lr{display:flex!important;align-items:baseline!important;gap:8px!important}
${Y}.pz-ca .l b{font:500 16px/1.3 Jost,sans-serif!important}
${Y}.pz-ca .l i{flex:1!important;min-width:14px!important;border-bottom:2px dotted rgba(42,35,37,.3)!important;transform:translateY(-4px)!important}
${Y}.pz-ca .l em{flex:none!important;font:700 16px Jost,sans-serif!important;font-style:normal!important}
${Y}.pz-ca .l small{display:block!important;margin-top:2px!important;font:400 13px Jost,sans-serif!important}
${Y}.pz-ca .fa+.fa{margin-top:14px!important}
${Y}.pz6.vu .pz-ca .l{animation:pz8Mt .5s ease-out both!important}
@keyframes pz8Mt{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.pz-cp .c,.pz-ca .l{animation:none!important}}`;
  Object.assign(FAIT, {
    "presta:cartesphoto": (w, sec) => { const { t, fam, opt } = base(w), R = w.document.querySelector(".defile > .sec.e-real"), P = R ? photos(R, 10) : []; let k = 0;
      garde(sec, `<div class="pz6"><div class="pz-cp">${fam.map(f => f.items.map(it => { const j = k++; return `<button type="button" class="c" style="animation-delay:${j * 90}ms!important" data-res${att(w, it)}>`
        + `<img src="${esc(P[j % Math.max(1, P.length)] || "")}" alt=""><span class="o"></span>${fam.length > 1 ? `<span class="f"${K(NUIT)}>${esc(t[f.cat] || f.cat)}</span>` : ""}`
        + `<span class="b"><span class="g"><b${K("#fff")}>${esc(t[it.k] || it.k)}</b>${it.d ? `<small${K("rgba(255,255,255,.8)")}>${esc(it.d)}</small>` : ""}</span><em${K(NUIT)}>${esc(it.p || "")}</em></span></button>`; }).join("")).join("")}</div>`
        + `${noteOpt(t, opt)}</div>`);
      const tc = w.getComputedStyle(sec.querySelector(".e-titre,.ti,.ti3") || sec).color, n = sec.querySelector(".pz6 .note"); if (n) { n.style.setProperty("color", tc, "important"); n.style.opacity = ".75"; }
      quandVu(w, sec.querySelector(".pz6")); },
    "presta:carte": (w, sec) => { const { t, fam, opt } = base(w); let k = 0;
      garde(sec, `<div class="pz6"><div class="pz-ca">${fam.map(f => `<div class="fa">${`<h5${K(NUIT)}>${esc(t[f.cat] || f.cat)}</h5>`}`
        + f.items.map(it => `<button type="button" class="l" style="animation-delay:${(k++) * 60}ms!important" data-res${att(w, it)}><span class="lr"><b${K(NUIT)}>${esc(t[it.k] || it.k)}</b><i></i><em${K(NUIT)}>${esc(it.p || "")}</em></span>${it.d ? `<small${K(GRIS)}>${esc(it.d)}</small>` : ""}</button>`).join("") + `</div>`).join("")}</div>`
        + `${noteOpt(t, opt)}</div>`);
      const tc = w.getComputedStyle(sec.querySelector(".e-titre,.ti,.ti3") || sec).color, n = sec.querySelector(".pz6 .note"); if (n) { n.style.setProperty("color", tc, "important"); n.style.opacity = ".75"; }
      quandVu(w, sec.querySelector(".pz6")); }
  });
  /* ===== 17/12, 9e tour (Marie : « Le défilé, on enlève, on en met un autre » ; « trop en hauteur » ; « je veux 3 carrés différents ») ===== */
  const PI = "html:not(#d3):not(#pz) body .ecran .e-horaires .dz-i";
  const CSS8 = `
${PI}.pzT,${PI}.pzQ{padding:0!important;background:none!important}
${PI}.pzT{gap:10px!important}
${PI}.pzT>.dz-carte{box-shadow:none!important;border-radius:24px!important;padding:16px 16px 14px!important}
${PI}.pzT>.dz-carte:nth-child(1){background:var(--dz-c20,#F3E3E7)!important}
${PI}.pzT>.dz-carte:nth-child(2){background:#fff!important;box-shadow:0 12px 26px -20px rgba(0,0,0,.5)!important}
${PI}.pzT>.dz-carte:nth-child(3){background:color-mix(in srgb,var(--dz-a,#8A3B55) 82%,#000)!important}
${PI}.pzT h4,${PI}.pzQ h4{margin:0 0 8px!important;font-size:19px!important}
${PI}.pzT .dz-sem{margin-top:8px!important}
${PI}.pzT .dz-jrs button,${PI}.pzQ .dz-jrs button{max-width:34px!important}
${PI}.pzT .dz-jrs button:not(.on):not(.x){background:#fff!important}
${PI}.pzT .dz-jh,${PI}.pzQ .dz-jh{margin-top:10px!important;padding:10px 14px!important}
${PI}.pzT>.dz-carte:nth-child(1) .dz-jh{background:#fff!important}
${PI}.pzT .dz-adr,${PI}.pzQ .dz-adr{margin-top:6px!important;font-size:13px!important;line-height:1.4!important}
${PI}.pzT .dz-btns,${PI}.pzQ .dz-btns{margin-top:10px!important}
${PI}.pzT .dz-btns a,${PI}.pzQ .dz-btns a{padding:11px 0!important}
${PI}.pzT .dz-savs{display:grid!important;grid-template-columns:1fr 1fr!important;gap:4px 10px!important}
${PI}.pzT .dz-sav{padding:3px 0!important;font-size:13.5px!important;line-height:1.3!important;gap:8px!important}
${PI}.pzT .dz-sav i{width:26px!important;height:26px!important}
${PI}.pzT .dz-cond{margin-top:8px!important;font-size:12.5px!important;line-height:1.45!important}
${PI}.pzT .dz-av{padding:3px 0!important;font-size:14px!important;line-height:1.4!important}
${PI}.pzT>.dz-carte:nth-child(3) .dz-av b{background:#fff!important}
/* les 3 carrés à toucher */
${PI}.pzQ{gap:0!important}
${PI}.pzQ .q3{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important}
${PI}.pzQ .q3 button{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:6px!important;min-width:0!important;margin:0!important;padding:12px 10px!important;border:0!important;border-radius:20px!important;text-align:left!important;cursor:pointer!important;
  min-height:100px!important;box-sizing:border-box!important;transition:transform .12s ease-out,background-color .25s!important}
${PI}.pzQ .q3 button:active{transform:scale(.95)!important}
${PI}.pzQ .q3 button:nth-child(1){background:var(--dz-c12,#F6ECEE)!important}
${PI}.pzQ .q3 button:nth-child(2){background:var(--dz-c20,#F3E3E7)!important}
${PI}.pzQ .q3 button:nth-child(3){background:var(--dz-c16,#F4E7EA)!important}
${PI}.pzQ .q3 button.on{background:color-mix(in srgb,var(--dz-a,#8A3B55) 82%,#000)!important}
${PI}.pzQ .q3 button svg{width:24px!important;height:24px!important;flex:none!important}
${PI}.pzQ .q3 button b{display:block!important;margin-top:auto!important;font:600 13.5px/1.2 Jost,sans-serif!important}
${PI}.pzQ .q3 button small{display:block!important;font:400 12px/1.25 Jost,sans-serif!important}
${PI}.pzQ .pan{position:relative!important;margin-top:10px!important}
${PI}.pzQ .pan>.dz-carte{display:none!important;padding:16px 16px 14px!important;border-radius:24px!important;background:#fff!important;box-shadow:0 12px 26px -20px rgba(0,0,0,.5)!important}
${PI}.pzQ .pan>.dz-carte.on{display:block!important;animation:pz9In .3s cubic-bezier(.2,.8,.2,1) both!important}
@keyframes pz9In{from{opacity:0;transform:translateY(8px)}}
${PI}.pzQ .pan>.dz-carte h4{display:none!important}
@media (prefers-reduced-motion:reduce){${PI}.pzQ .pan>.dz-carte.on{animation:none!important}}`;
  const ICQ = ['<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8.5"/>', '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>', '<path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01"/>'];
  const svgQ = (d, c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const encre9 = (root, sel, c) => root.querySelectorAll(sel).forEach(e => { e.style.setProperty("color", c, "important"); e.style.setProperty("-webkit-text-fill-color", c, "important"); });
  Object.assign(FAIT, {
    "infos:couleurs3": (w, sec) => { const I = sec.querySelector(".dz-i"); if (!I) return; I.classList.add("pzT");
      const C = [...I.querySelectorAll(":scope > .dz-carte")], d3 = C[2];
      if (d3) { encre9(d3, "h4,.dz-av span", "#fff"); encre9(d3, ".dz-av b", "var(--dz-a,#8A3B55)"); } },
    "infos:carres": (w, sec) => { const I = sec.querySelector(".dz-i"); if (!I) return; I.classList.add("pzQ");
      const C = [...I.querySelectorAll(":scope > .dz-carte")], doc = w.document;
      const et = (I.querySelector(".dz-etat div") || {}).firstChild, etat = et ? et.textContent.trim() : "";
      const nS = I.querySelectorAll(".dz-sav").length, nA = I.querySelectorAll(".dz-av").length;
      const L = [["Horaires", etat], ["Bon à savoir", nS ? nS + " infos" : ""], ["Avant de venir", nA ? nA + " conseils" : ""]].slice(0, C.length);
      const r = doc.createElement("div"); r.className = "q3";
      r.innerHTML = L.map((x, i) => `<button type="button" class="${i ? "" : "on"}" data-q="${i}">${svgQ(ICQ[i], "currentColor")}<b>${x[0]}</b><small>${x[1]}</small></button>`).join("");
      const pan = doc.createElement("div"); pan.className = "pan"; C.forEach((c, i) => { if (!i) c.classList.add("on"); pan.appendChild(c); });
      I.appendChild(r); I.appendChild(pan);
      const B = [...r.querySelectorAll("button")];
      const peint = () => B.forEach(b => { const on = b.classList.contains("on"); encre9(b, "b,svg", on ? "#fff" : "#2A2325"); encre9(b, "small", on ? "rgba(255,255,255,.8)" : "#7A6D70"); b.querySelector("svg").setAttribute("stroke", on ? "#fff" : "#2A2325"); });
      peint();
      B.forEach((b, i) => b.addEventListener("click", () => { B.forEach(x => x.classList.toggle("on", x === b)); C.forEach((c, j) => c.classList.toggle("on", j === i)); peint(); })); }
  });
  window.PROPS = { pose(w, k) { const d = w.document; if (d.documentElement.dataset.pz === k) return; const f = FAIT[k]; if (!f) return;
    const [part] = k.split(":"), sec = d.querySelector(".defile > .sec.e-" + (part === "infos" ? "horaires" : part)); if (!sec) return;
    if (!d.getElementById("pzCss")) { const st = d.createElement("style"); st.id = "pzCss"; st.textContent = CSS + CSS2 + CSS3 + CSS4 + CSS5 + CSS6 + CSS7 + CSS8; d.head.appendChild(st); }
    try { f(w, sec); d.documentElement.dataset.pz = k; } catch (e) { console.warn(k, e); }
    /* le fond de la partie (dessiné par le site à sa taille d'avant) se remet à la nouvelle taille */
    [50, 400, 1200].forEach(t => setTimeout(() => { try { w.dispatchEvent(new w.Event("resize")); } catch (e) {} }, t)); } };
})();
