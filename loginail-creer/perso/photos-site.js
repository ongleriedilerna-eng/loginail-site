/* 14/12 (Marie, retouches de Personnaliser) :
   « Dans personnalisation, si elle veut, elle peut déjà sur le site personnaliser ses "Mes réalisations" en mettant les photos qu'elle veut.
     Pareil pour À propos et photo de mon salon et d'elle. » → choix de Marie : elle TOUCHE la photo sur son site, ses photos de l'iPhone s'ouvrent.
   « Si elle clique sur carte cadeau, que ça modifie aussi la couleur » → choix de Marie : « sa couleur à elle » (une couleur rien que pour la carte).
   · Mes réalisations : toucher une photo = ajouter des photos (plusieurs d'un coup) ; elles arrivent juste après la photo du haut (la 1re des réalisations).
   · À propos : toucher sa photo (ou la partie, s'il n'y en a pas) = changer la photo d'elle (BR.quiPhoto).
   · Le salon : toucher la photo = changer la photo du salon (BR.salon).
   · Carte cadeau : toucher la carte = la palette de couleurs de l'iPhone ; la carte et ses boutons prennent cette couleur (BR.cadeauCouleur, lu par carte-cadeau-site.js).
   Tout est gardé dans son brouillon comme le reste (perso-vrai.js) ; dans l'appli, « Enregistrer » le renvoie (glisser-site.js : photos, salon, quiPhoto, principale, cadeauCouleur).
   Pas de crayon dans l'appli (03/12 : « son site ne se touche pas en dehors des choix ») : le toucher suffit ; sur la page libre, un petit rond crayon comme « Ta photo ». */
(() => {
  const P = window.Pilote; if (!P) return;
  const D = document, R = D.documentElement;
  const dit = t => { try { if (typeof bulle === "function") bulle(t, 2200); } catch (e) {} };

  /* les photos de l'iPhone : un seul champ caché, dans cette page (le toucher dans son site compte pour l'ouvrir) */
  const champ = D.createElement("input"); champ.type = "file"; champ.accept = "image/*"; champ.hidden = true; D.body.appendChild(champ);
  const couleur = D.createElement("input"); couleur.type = "color"; couleur.id = "phCoul"; couleur.style.cssText = "position:fixed;left:50%;bottom:30%;width:1px;height:1px;opacity:0;border:0;padding:0"; D.body.appendChild(couleur);
  let quoi = "";
  const enImage = fi => new Promise(ok => { const r = new FileReader(); r.onerror = () => ok(null); r.onload = () => { const im = new Image(); im.onerror = () => ok(null);
    im.onload = () => { const m = 1200, k = Math.min(1, m / Math.max(im.width, im.height)), cv = D.createElement("canvas"); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
      cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL("image/jpeg", .82)); }; im.src = r.result; }; r.readAsDataURL(fi); });

  /* son site se redessine avec ses nouvelles photos (même chemin que « Ta photo » : ses charms restent à leur place) */
  const redessine = () => { let u = null;
    try { u = P.W.eval(`(()=>{const ordre=BR.photos.map((_,i)=>i),i0=BR.principale||0;if(i0>0){ordre.splice(i0,1);ordre.unshift(i0)}
      Object.keys(PH).filter(k=>/^g\\d+$/.test(k)).forEach(k=>delete PH[k]);ordre.forEach((k,j)=>PH["g"+j]=BR.photos[k].url);
      if(BR.salon!=null&&BR.photos[BR.salon])PH.salonv=BR.photos[BR.salon].url+"#salon";
      const n=BR.photos.length,nails=BR.exempleFictif?ordre.map((k,j)=>k===BR.salon?null:"g"+j).filter(Boolean).slice(0,11):[...Array(Math.min(n,BR.source==="exemple"?11:6))].map((_,j)=>"g"+j);[typeof DPLEIN!=="undefined"&&DPLEIN,typeof D!=="undefined"&&D].forEach(X=>{if(X&&Array.isArray(X.nails))X.nails=nails.slice()});
      return BR.photos[i0]?new URL(BR.photos[i0].url,document.baseURI).href:null})()`); } catch (e) { console.warn(e); }
    if (u) P.choisitPhoto(u); else { try { P.W.eval(`(()=>{const b=document.querySelector("[data-pf]");b&&b._maj&&b._maj(1)})()`); } catch (e) {} } };

  champ.addEventListener("change", async () => { const fs = [...champ.files]; champ.value = ""; if (!fs.length) return;
    const L = (await Promise.all(fs.slice(0, quoi === "real" ? 12 : 1).map(enImage))).filter(Boolean); if (!L.length) return;
    try {
      if (quoi === "real") P.W.eval(`(()=>{const L=${JSON.stringify(L)};BR.photos.unshift(...L.map(u=>({url:u,auteurs:[]})));BR.principale=(BR.principale||0)+L.length;if(BR.salon!=null)BR.salon+=L.length})()`);
      else if (quoi === "moi") P.W.eval(`BR.quiPhoto=${JSON.stringify(L[0])}`);
      else if (quoi === "salon") P.W.eval(`(()=>{const u=${JSON.stringify(L[0])};if(BR.salon!=null&&BR.photos[BR.salon])BR.photos[BR.salon]={url:u,auteurs:[]};else{BR.photos.push({url:u,auteurs:[]});BR.salon=BR.photos.length-1}})()`);
    } catch (e) { console.warn(e); return; }
    redessine();
    /* son site se redessine en haut : on revient en douceur sur la partie qu'elle vient de changer (elle voit sa photo) */
    const cls = { real: "e-real", moi: "e-moi", salon: "e-salon" }[quoi];
    [700, 1300].forEach(t => setTimeout(() => { try { const sec = P.D.querySelector(".defile > .sec." + cls); if (sec) sec.scrollIntoView({ block: "center", behavior: t > 700 ? "smooth" : "auto" }); } catch (e) {} }, t));
    dit(quoi === "real" ? (L.length > 1 ? L.length + " photos ajoutées ✓" : "Photo ajoutée ✓") : quoi === "moi" ? "Ta photo est changée ✓" : "La photo du salon est changée ✓"); });

  /* la carte cadeau : la couleur se pose tout de suite (texte clair ou foncé selon la couleur) */
  const lum = h => { const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h || ""); if (!m) return 0; const [r, g, b] = [m[1], m[2], m[3]].map(x => parseInt(x, 16)); return (r * .299 + g * .587 + b * .114) / 255; };
  const peintCarte = h => { try { P.W.eval(`BR.cadeauCouleur=${JSON.stringify(h)}`); } catch (e) {}
    P.D.querySelectorAll(".ccs").forEach(s => { s.style.setProperty("--ccs-a", h); s.style.setProperty("--ccs-c", lum(h) > .6 ? "#1E1C1B" : "#fff"); }); };
  couleur.addEventListener("input", () => peintCarte(couleur.value));
  couleur.addEventListener("change", () => dit("La carte cadeau a sa couleur ✓"));

  /* où elle touche : la photo de « Mes réalisations », sa photo d'« À propos », la photo du salon, la carte cadeau */
  const PAS_ICI = "a,button,input,label,select,textarea,.lgn-sticker,.pzPoign,.tpEt,.tpVide";
  const image = t => t.closest("img,picture,[style*='background-image'],.ph,.ph-i,.vg,.gal,figure");
  const vise = t => { if (!t || !t.closest) return null; const sec = t.closest(".defile > .sec"); if (!sec) return null;
    if (sec.classList.contains("ccs") || t.closest(".ccs")) return t.closest(".ccs-carte") ? "cadeau" : null;
    if (t.closest(PAS_ICI)) return null;
    if (sec.classList.contains("e-real")) return image(t) && !t.closest(".ti") ? "real" : null;
    if (sec.classList.contains("e-moi")) return sec.querySelector(".moi-q img") ? (t.closest(".moi-q img") ? "moi" : null) : (t.closest(".ti") ? null : "moi");
    if (sec.classList.contains("e-salon")) return image(t) && !t.closest(".ti") ? "salon" : null;
    return null; };
  const occupe = () => (R.classList.contains("sCh") && R.classList.contains("sOuv")) || !!(P.D && P.D.querySelector(".lgn-sticker.choisiC")) || !!D.querySelector("#tpEdit.ouvert");
  const branche = () => { const S = P.D, SW = S && S.defaultView; if (!SW || S._phSite) return; S._phSite = true;
    SW.addEventListener("click", e => { if (occupe()) return; const k = vise(e.target); if (!k) return;
      e.preventDefault(); e.stopPropagation();
      if (k === "cadeau") { let h = ""; try { h = P.W.eval("BR.cadeauCouleur||''"); } catch (x) {} couleur.value = /^#[0-9a-f]{6}$/i.test(h) ? h : "#c8327a"; couleur.click(); return; }
      quoi = k; champ.multiple = k === "real"; champ.click(); }, true);
    /* sur la page libre (pas dans l'appli) : un petit crayon sur ces photos, comme « Ta photo » */
    if (!R.classList.contains("glisser")) { const st = S.createElement("style"); st.textContent = `.defile>.sec.e-real,.defile>.sec.e-salon,.defile .moi-q{position:relative}
      .phEt{position:absolute;z-index:40;right:12px;top:12px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 6px 16px -6px rgba(0,0,0,.4);pointer-events:none}
      .phEt svg{width:15px;height:15px}`; S.head.appendChild(st); } };
  const CRAYON = `<svg viewBox="0 0 24 24" fill="none" stroke="#1C2B4B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 5.5l3 3M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>`;
  const crayons = () => { const S = P.D; if (!S || R.classList.contains("glisser")) return;
    S.querySelectorAll(".defile .moi-q, .defile>.sec.e-real, .defile>.sec.e-salon").forEach(el => { if (el.querySelector(":scope>.phEt")) return; const x = S.createElement("i"); x.className = "phEt"; x.innerHTML = CRAYON; el.appendChild(x); }); };
  setInterval(() => { branche(); crayons(); }, 700);
  window.PHOTOS_SITE = { vise, redessine, peintCarte };
})();
