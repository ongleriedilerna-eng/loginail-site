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
.pz-col{display:grid!important;grid-template-columns:1.35fr 1fr!important;grid-template-rows:1fr 1fr!important;gap:8px!important;height:236px!important}
html body .ecran .pz-col img{width:100%!important;height:100%!important;object-fit:cover!important;border-radius:18px!important}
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
.pret .pc-cap{display:none!important}`;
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
  window.PROPS = { pose(w, k) { const d = w.document; if (d.documentElement.dataset.pz === k) return; const f = FAIT[k]; if (!f) return;
    const [part] = k.split(":"), sec = d.querySelector(".defile > .sec.e-" + part); if (!sec) return;
    if (!d.getElementById("pzCss")) { const st = d.createElement("style"); st.id = "pzCss"; st.textContent = CSS; d.head.appendChild(st); }
    try { f(w, sec); d.documentElement.dataset.pz = k; } catch (e) { console.warn(k, e); }
    /* le fond de la partie (dessiné par le site à sa taille d'avant) se remet à la nouvelle taille */
    [50, 400, 1200].forEach(t => setTimeout(() => { try { w.dispatchEvent(new w.Event("resize")); } catch (e) {} }, t)); } };
})();
