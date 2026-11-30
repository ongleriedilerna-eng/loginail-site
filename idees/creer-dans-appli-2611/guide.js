/* 27/11 · Création du site « PAS À PAS » (Marie : « d'abord elle doit choisir une en-tête, puis un fond, puis une typo, et elle met ses charms et sa déco après… comment on rend ça fluide et simple ? »).
   MAQUETTE : posé PAR-DESSUS la colonne B (colonne.js), elle-même posée sur le vrai Personnaliser D127. Rien n'est changé dans les réglages.
   · les onglets du bas disparaissent : à la place, 4 étapes (En-tête → Fond → Écriture → Charms) et UN gros bouton nacré « Suivant » ;
   · tout est DÉJÀ choisi par la création (son site est déjà beau) : chaque étape = « change si tu veux », jamais bloquée ;
   · quand elle touche un choix, son site change tout de suite et le bouton « Suivant » fait un petit saut (« c'est bon, on continue ») ;
   · elle peut revenir en arrière (‹ ou en touchant une étape déjà faite) ;
   · dernière étape : le bouton devient « J'ai fini mon site ✦ ».
   Utilisation : GUIDE.suit(fenêtre). */
(() => {
  const ETAPES = [
    { o: "entete", nom: "En-tête", titre: "Ton en-tête", fam: false },
    { o: "ecriture", nom: "Écriture", titre: "Ton écriture", fam: false },   /* 27/11 (Marie) : « ils choisissent l'en-tête, l'écriture et après le fond » */
    { o: "fond", nom: "Fond", titre: "Ton fond", fam: false },
    { o: "charms", nom: "Bijoux", titre: "Tes bijoux", fam: false },   /* 28/11 (Marie) : les en-têtes décorées qu'on aimait deviennent des BIJOUX à rajouter, avec les charms */
  ];
  const CSS = `
html.col.guide{--ongH:66px!important;--basH:66px!important}
html.col.guide.gFam{--basH:112px!important}
html.col.guide body #app #onglets{display:none!important}
html.col.guide body #app .haut #publier{visibility:hidden!important}
/* la barre du bas : les 4 étapes + le gros bouton */
#gBar{position:fixed;left:0;right:0;bottom:0;height:calc(66px + var(--sab,0px));z-index:37;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -8px 24px -16px rgba(0,0,0,.3);padding:8px 12px var(--sab,0px);box-sizing:border-box;font-family:Jost,sans-serif}
/* 27/11 (Marie : « les 4 traits en bas, faut qu'ils soient en haut ») : les étapes juste sous la barre du haut */
#gEt{position:fixed;z-index:41;left:14px;right:14px;top:calc(var(--sat,0px) + 50px);display:flex;gap:5px;margin:0}
html.col.guide body #app #scene,html.col.guide body #app #reglages{top:calc(var(--sat,0px) + 82px)!important}
#gEt button{flex:1;border:0;background:none;padding:0;display:flex;flex-direction:column;gap:4px;align-items:stretch;font:400 11px Jost,sans-serif;color:#A39A94;cursor:pointer;-webkit-tap-highlight-color:transparent}
#gEt button i{display:block;height:4px;border-radius:9px;background:#EFE8E4;overflow:hidden;position:relative}
#gEt button i::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#E58FB0,#B7A0E0,#F2B79B);transform:scaleX(0);transform-origin:0 50%;transition:transform .35s cubic-bezier(.2,.9,.25,1)}
#gEt button.fait i::after,#gEt button.on i::after{transform:scaleX(1)}
#gEt button.fait{color:#6B625C}
#gEt button.on{color:#B5475E;font-weight:500}
#gEt button:disabled{cursor:default}
#gLigne{display:flex;gap:8px;align-items:center}
#gRet{flex:none;width:50px;height:50px;border-radius:99px;border:0;background:#F6F1EE;color:#4F4643;font:400 24px Jost,sans-serif;line-height:1;cursor:pointer;transition:opacity .2s,width .25s,margin .25s;-webkit-tap-highlight-color:transparent}
#gRet.cache{opacity:0;width:0;margin-right:-8px;pointer-events:none}
#gSuiv{flex:1;height:50px;border:0;border-radius:99px;color:#fff;font:500 16px Jost,sans-serif;letter-spacing:.01em;cursor:pointer;background:linear-gradient(110deg,#D9779B,#B58BD6,#EE9F86,#D9779B);background-size:300% 100%;animation:gNacre 6s ease-in-out infinite;box-shadow:0 10px 22px -12px rgba(181,71,94,.7),inset 0 1px 0 rgba(255,255,255,.35);-webkit-tap-highlight-color:transparent;transition:transform .12s}
#gSuiv:active{transform:scale(.97)}
#gSuiv.saut{animation:gNacre 6s ease-in-out infinite,gSaut .5s cubic-bezier(.3,1.6,.4,1)}
@keyframes gNacre{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
@keyframes gSaut{0%{transform:scale(1)}35%{transform:scale(1.06)}100%{transform:scale(1)}}
/* la colonne glisse quand on change d'étape */
html.col.guide body #app .panneau.on.gIn{animation:gIn .3s cubic-bezier(.2,.9,.25,1)}
html.col.guide body #app .panneau.on.gOut{animation:gOut .3s cubic-bezier(.2,.9,.25,1)}
@keyframes gIn{from{opacity:0;transform:translateX(18px)!important}}
@keyframes gOut{from{opacity:0;transform:translateX(-18px)!important}}
/* la petite bulle du début, sur son site */
#gBulle{position:fixed;left:16px;right:calc(var(--colW) + 10px);bottom:calc(var(--basH) + 14px);z-index:38;background:rgba(43,29,32,.92);color:#fff;border-radius:16px;padding:10px 13px;font:400 13px/1.35 Jost,sans-serif;box-shadow:0 12px 26px -14px rgba(0,0,0,.6);transition:opacity .35s,transform .35s;pointer-events:none}
#gBulle b{font-weight:500;color:#FBD3E2}
#gBulle.part{opacity:0;transform:translateY(8px)}
/* 27/11 · EN-TÊTES et FONDS EN BAS (Marie : « les en-têtes ouvertes en entier et en bas […] en format téléphone […] elle coulisse de gauche à droite […] si elle reste appuyée, elle met en favori », puis « les fonds aussi, il faut les mettre comme ça […] que tout soit de la même hauteur ») :
   plus de colonne : son site en petit téléphone au milieu, et en bas une rangée qui glisse de gauche à droite, même hauteur pour les en-têtes (icônes) et les fonds */
html.col.guide.gBas{--basH:254px!important}
html.col.guide.gBas body #app #tel{margin:0 auto!important;border-radius:20px!important;box-shadow:0 0 0 4px #1E1C1B,0 14px 30px -14px rgba(60,30,40,.55)!important}
html.col.guide.gBas body #app #tel .ecr{border-radius:18px!important}
html.col.guide.gBas body #app #reglages{display:none!important}
html.col.guide.gBas body #app #scene{right:0!important;padding-right:10px!important}
.gTray{position:fixed;left:0;right:0;bottom:calc(66px + var(--sab,0px));height:188px;z-index:37;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -8px 24px -16px rgba(0,0,0,.3);display:none;font-family:Jost,sans-serif}
html.gEnt #gTrayE,html.gEc #gTrayC,html.gFd #gTrayF,html.gCh #gTrayH,html.gLk #gTrayL{display:block}
/* 27/11 · « LE LOOK D'ABORD » (Marie : « la manière la plus simple et la plus cool ») : 1re étape = un look tout prêt (ses looks D53),
   elle GLISSE sur son site pour passer d'un look à l'autre (comme des stories) ; « J'ai fini ✦ » tout de suite, ou « Je retouche » = les 4 étapes */
#gTrayL .gList{gap:12px}
#gTrayL .gC{width:74px}
#gTrayL .gC .gV{width:74px;height:132px}
.gLkV .gNm{position:absolute;z-index:2;left:5px;right:5px;top:50%;transform:translateY(-50%);text-align:center;font-size:14px;line-height:1.05;font-weight:400;white-space:normal;color:#1E1C1B;text-shadow:0 0 6px rgba(255,255,255,.9),0 0 2px rgba(255,255,255,.9)}
.gLkV .gCm{position:absolute;z-index:2;width:24px;height:24px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.28));animation:gFlotte 3s ease-in-out infinite}
.gLkV .gCm:nth-of-type(2){animation-delay:-1s}.gLkV .gCm:nth-of-type(3){animation-delay:-2s}
@keyframes gFlotte{50%{translate:0 -3px}}
#gGlisse{position:absolute;inset:0;z-index:30;touch-action:pan-y;display:none;cursor:grab;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
html.gLk #gGlisse{display:block}
#gGlisse .aide{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(30,28,27,.78);color:#fff;font:500 12.5px Jost,sans-serif;padding:7px 13px;border-radius:99px;white-space:nowrap;pointer-events:none;animation:gAide 2.4s ease-in-out infinite}
#gGlisse .aide.part{opacity:0;transition:opacity .4s}
@keyframes gAide{0%,100%{translate:0 0}30%{translate:-10px 0}60%{translate:10px 0}}
#gGlisse .nomL{position:absolute;left:50%;top:14px;transform:translate(-50%,-6px);background:#fff;color:#2B1D20;font:500 13px Jost,sans-serif;padding:6px 13px;border-radius:99px;white-space:nowrap;box-shadow:0 6px 16px -8px rgba(0,0,0,.45);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}
#gGlisse .nomL.on{opacity:1;transform:translate(-50%,0)}
/* 28/11 · BIJOUX : grandes cases sur une seule rangée (même hauteur que les 2 rangées de charms) */
.gGrille.gBij{grid-template-rows:112px;grid-auto-columns:84px}
.gGrille{scroll-padding-inline:18px}
/* 28/11 · FONDS (Marie : « les fonds doivent se glisser vers le bas et être triés avec un rond et en bas “Chic” etc. ») :
   les familles = des RONDS avec leur nom dessous (comme les « à la une » d'Instagram) ; les fonds = des carrés qui glissent VERS LE BAS */
html.col.guide.gBas.gFd{--basH:366px!important}
#gTrayF{height:300px;display:none;flex-direction:column}
html.gFd #gTrayF{display:flex}
#gTrayF .gFams{gap:4px;padding:10px 14px 4px;flex:none}
#gTrayF .gFams button{height:auto;width:60px;padding:0;background:none!important;color:#6B625C;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px}
#gTrayF .gFams .rd{position:relative;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;overflow:hidden;background:#F6F1EE;box-shadow:0 0 0 1px rgba(30,28,27,.08);font-style:normal;transition:box-shadow .2s,transform .2s}
#gTrayF .gFams .rd>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform:none!important}
#gTrayF .gFams .rd *{border-radius:0!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important}
#gTrayF .gFams .rd .tuile,#gTrayF .gFams .rd .f100>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;background-size:cover}
#gTrayF .gFams .rd.fav{color:#E0457B;font-size:20px;background:#FDEEF3}
#gTrayF .gFams button.on{color:#B5475E!important;font-weight:500}
#gTrayF .gFams button.on .rd{box-shadow:0 0 0 2px #fff,0 0 0 4px #C83C6E;transform:scale(1.04)}
#gTrayF .gFams button[data-i="fav"]{font-size:11px;padding:0}
#gTrayF .gFams button[data-i="fav"].on{background:none;color:#B5475E}
#gTrayF .gGrille{flex:1;min-height:0;grid-template-rows:none;grid-auto-flow:row;grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-rows:64px;grid-auto-columns:auto;overflow-y:auto;overflow-x:hidden;padding:8px 18px 12px;scroll-snap-type:none;align-content:start}
#gTrayF .gH{width:100%;height:64px}
#gTrayF .gVide{grid-row:auto;grid-column:1/-1;width:auto}
html.gFd #gToast{bottom:calc(366px + var(--sab,0px) + 12px)}
.gB{position:relative;width:84px;height:112px;border:0;border-radius:16px;background:linear-gradient(160deg,#FFF7FA,#F4ECF8 55%,#FDF1EA);box-shadow:inset 0 0 0 1px rgba(30,28,27,.08);padding:8px 5px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;font-family:Jost,sans-serif;scroll-snap-align:start;-webkit-tap-highlight-color:transparent;transition:transform .15s}
.gB:active{transform:scale(.94)}
.gB .ic{font-size:30px;line-height:1}
.gB{gap:6px!important}
.gB .nm{font-size:11px;line-height:1.15;color:#4F4643;text-align:center}
.gB .no{position:absolute;top:6px;left:7px;font-size:10px;color:#A39A94}
.gB .ok{position:absolute;top:5px;right:6px;width:18px;height:18px;border-radius:99px;background:#C83C6E;color:#fff;font-size:11px;line-height:18px;text-align:center;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.7,.4,1)}
.gB.on{box-shadow:0 0 0 2.5px #C83C6E;background:linear-gradient(160deg,#FDE6EF,#EEDFF8 55%,#FCE3D6)}
.gB.on .ok{transform:scale(1)}
.gB.pop{animation:gPop .35s cubic-bezier(.3,1.6,.4,1)}
.gFams button[data-i="bij"]{font-weight:500}
#gFini{display:none;flex:1.25;height:50px;border:0;border-radius:99px;color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;background:linear-gradient(110deg,#D9779B,#B58BD6,#EE9F86,#D9779B);background-size:300% 100%;animation:gNacre 6s ease-in-out infinite;box-shadow:0 10px 22px -12px rgba(181,71,94,.7),inset 0 1px 0 rgba(255,255,255,.35);-webkit-tap-highlight-color:transparent}
#gFini.saut{animation:gNacre 6s ease-in-out infinite,gSaut .5s cubic-bezier(.3,1.6,.4,1)}
html.gLk #gFini{display:block}
html.gLk #gSuiv{background:#F6F1EE;color:#2B1D20;animation:none;box-shadow:none;font-size:15px}
/* 27/11 · CHARMS en bas aussi (Marie : « Oui, les charms ») : même hauteur ; les familles sur une petite ligne, les charms sur 2 rangées qui glissent */
#gTrayH .gTrT{padding-top:10px}
.gFams{display:flex;gap:6px;overflow-x:auto;padding:8px 18px 2px;scrollbar-width:none}
.gFams::-webkit-scrollbar{display:none}
.gFams button{flex:none;height:28px;padding:0 12px;border:0;border-radius:99px;background:#F6F1EE;color:#4F4643;font:400 12.5px Jost,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.gFams button.on{background:#2B1D20;color:#fff}
.gGrille{display:grid;grid-template-rows:repeat(2,52px);grid-auto-flow:column;grid-auto-columns:52px;gap:8px;overflow-x:auto;overflow-y:hidden;padding:8px 18px 6px;scrollbar-width:none;scroll-snap-type:x proximity}
.gGrille::-webkit-scrollbar{display:none}
.gH{position:relative;width:52px;height:52px;border:0;border-radius:14px;background:#FBF7F4;box-shadow:inset 0 0 0 1px rgba(30,28,27,.07);padding:5px;cursor:pointer;scroll-snap-align:start;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;transition:transform .18s}
.gH img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}
#gTrayF .gH{padding:0;overflow:hidden}
#gTrayF .gH .gVi{position:absolute;inset:0;border-radius:14px;overflow:hidden;pointer-events:none}
#gTrayF .gH .gVi>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform:none!important}
#gTrayF .gH.on{box-shadow:0 0 0 2.5px #fff,0 0 0 4.5px #C83C6E}
.gFams button[data-i="fav"]{color:#E0457B;font-size:15px;padding:0 13px}
.gFams button[data-i="fav"].on{background:#E0457B;color:#fff}
.gH.on{box-shadow:0 0 0 2.5px #C83C6E;background:#FDEEF3}
.gH.appui{transform:scale(.9)}
.gH .coeur{position:absolute;top:-5px;right:-5px;width:20px;height:20px;border-radius:99px;background:#fff;color:#E0457B;font-size:12px;line-height:20px;text-align:center;box-shadow:0 2px 6px -1px rgba(0,0,0,.3);transform:scale(0);transition:transform .3s cubic-bezier(.3,1.7,.4,1)}
.gH.fav .coeur{transform:scale(1)}
.gH.pop{animation:gPop .35s cubic-bezier(.3,1.6,.4,1)}
@keyframes gPop{40%{transform:scale(1.15)}}
.gVide{grid-row:1/3;width:240px;align-self:center;font:400 12.5px/1.4 Jost,sans-serif;color:#8A817A}
html.gBas #gBar{border-radius:0;box-shadow:none}
.gTrT{display:flex;align-items:baseline;justify-content:space-between;padding:12px 18px 0}
.gTrT b{font:500 11px Jost,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#B5475E}
.gTrT small{font:400 11.5px Jost,sans-serif;color:#8A817A}
.gList{display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;padding:10px 18px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.gList::-webkit-scrollbar{display:none}
.gC{flex:none;width:66px;scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:0;font:400 11.5px Jost,sans-serif;color:#6B625C;position:relative;cursor:pointer;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;white-space:nowrap}
.gC>span{max-width:80px;overflow:hidden;text-overflow:ellipsis;font-size:10.5px;letter-spacing:-.01em}
.gC svg,.gC .gV{width:66px;height:124px;display:block;border-radius:12px;transition:transform .22s cubic-bezier(.2,.9,.25,1),box-shadow .22s}
/* un fond = le même petit téléphone que les icônes, rempli du fond */
.gC .gV{position:relative;overflow:hidden;box-sizing:border-box;box-shadow:inset 0 0 0 2.2px #2B1D20}
.gC .gV>.gVi{position:absolute;inset:0;border-radius:12px;overflow:hidden}
.gC .gV>.gVi>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform:none!important}
.gC .gV::before{content:"";position:absolute;z-index:2;left:50%;top:5px;width:16px;height:4px;margin-left:-8px;border-radius:9px;background:#2B1D20}
.gC .gE>b{position:absolute;z-index:2;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;font-size:15.5px;line-height:1.15;font-weight:400;white-space:nowrap;overflow:visible}
#gTrayC .gList{gap:10px;justify-content:space-between}
#gTrayC .gC{width:62px}
#gTrayC .gC .gV{width:62px;height:62px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(30,28,27,.1)}
#gTrayC .gC .gV::before,#gTrayC .gC .gV::after{display:none}
#gTrayC .gC .gV>.gVi{border-radius:14px}
#gTrayC .gC.on .gV{box-shadow:0 0 0 2.5px #fff,0 0 0 4.5px #C83C6E}
#gTrayC .gList{padding-top:30px}
#gTrayC .gC>span{font-size:12px}
/* 28/11 · écritures « comme l'ancien » : les vraies cartes de la page, en grand, qui glissent de gauche à droite */
#gTrayC .gList{padding-top:14px;gap:10px;justify-content:flex-start}
#gTrayC .gC{width:128px}
#gTrayC .gC>span{display:none}
#gTrayC .gC .gEcr{width:128px;height:118px;box-sizing:border-box;pointer-events:none;font-style:normal;transition:box-shadow .22s,transform .22s}
#gTrayC .gC .gEcr .ok{display:none!important}
#gTrayC .gC.on .gEcr{box-shadow:0 0 0 2.5px #fff,0 0 0 4.5px #C83C6E,0 12px 20px -10px rgba(200,60,110,.55);transform:translateY(-2px)}
#gTrayC .gC.appui .gEcr{transform:scale(.95)}
/* 28/11 · ÉCRITURES : la grille sur 2 colonnes (comme Personnaliser en ligne) refusée par Marie (« c'était pas comme ça ») → on revient à la rangée de cartes qui glisse de gauche à droite, avec les 10 écritures */
/* les vignettes gardaient leur coin très arrondi (ça faisait des ronds) : elles prennent le coin de la case */
.gVi>*,.gVi>*>*{border-radius:inherit!important}
.gC .gV::after{content:"";position:absolute;z-index:2;inset:0;border-radius:12px;box-shadow:inset 0 0 0 2.2px #2B1D20}
.gC.on svg,.gC.on .gV{box-shadow:0 0 0 3px #fff,0 0 0 5px #C83C6E,0 12px 20px -10px rgba(200,60,110,.65);transform:translateY(-3px)}
.gC.on{color:#B5475E;font-weight:500}
.gC.appui svg,.gC.appui .gV{transform:scale(.93)}
.gC .coeur{position:absolute;top:-6px;right:-7px;z-index:3;width:24px;height:24px;border-radius:99px;background:#fff;color:#E0457B;font-size:14px;line-height:24px;text-align:center;box-shadow:0 3px 8px -2px rgba(0,0,0,.3);transform:scale(0);transition:transform .3s cubic-bezier(.3,1.7,.4,1)}
.gC.fav .coeur{transform:scale(1)}
#gToast{position:fixed;left:50%;bottom:calc(254px + var(--sab,0px) + 12px);transform:translate(-50%,8px);z-index:39;background:rgba(43,29,32,.92);color:#fff;font:400 13px Jost,sans-serif;padding:8px 14px;border-radius:99px;white-space:nowrap;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}
#gToast.on{opacity:1;transform:translate(-50%,0)}
html.col.guide body #app #tel.gChange{animation:gChange .35s cubic-bezier(.2,.9,.25,1)}
@keyframes gChange{0%{transform:scale(1)}40%{transform:scale(.97);opacity:.75}100%{transform:scale(1);opacity:1}}
`;
  function pose(D, opts = {}) {
    const ET = opts.looks ? [{ o: "look", nom: "Look", titre: "Ton look" }, ...ETAPES] : ETAPES;
    const W = D.defaultView, R = D.documentElement; if (R.classList.contains("guide")) return;
    const st = D.createElement("style"); st.textContent = CSS; D.head.appendChild(st); R.classList.add("guide");
    const bar = D.createElement("div"); bar.id = "gBar";
    bar.innerHTML = `<div id="gEt">${ET.map((e, i) => `<button type="button" data-i="${i}"><i></i>${i + 1} · ${e.nom}</button>`).join("")}</div>
      <div id="gLigne"><button type="button" id="gRet" class="cache" aria-label="Étape d'avant">‹</button><button type="button" id="gSuiv"></button><button type="button" id="gFini">J'ai fini ✦</button></div>`;
    D.body.appendChild(bar); D.body.appendChild(bar.querySelector("#gEt"));
    const bulle = D.createElement("div"); bulle.id = "gBulle";
    bulle.innerHTML = opts.looks ? `<b>Choisis ton look ✦</b><br>Glisse sur ton site ← →, ou touche un look en bas.` : `<b>Ton site est déjà prêt ✦</b><br>Touche un choix en bas pour changer, ou « Suivant ».`;
    D.body.appendChild(bulle);
    /* 27/11 · 5 EN-TÊTES et 5 ÉCRITURES (Marie : « je pense que 5 c'est bien […] si j'en fais 5, faut que je fasse 5 écritures aussi »).
       En-têtes : Bandeau (Marie : « on le garde »), Sans carré et Arche (conseil de Claude), Cachet et étoiles et Magazine (gardés par Marie à la planche le 26/11) ;
       Feuille du bas (« mal mise »), Photo encadrée et Médaillon enlevées. */
    const GARDE_ENT = ["bandeau", "cadre", "hsans", "harche", "wcachet2"];   /* 27/11 (Marie) : Magazine « ressemble un peu trop à bandeau » → remplacée par Photo encadrée, « celle qu'on utilise pour l'en-tête classique avec le carré » */
    /* Écritures : une par ambiance — Chic, Manuscrite (douce, girly), Bonbon (fun), Y2K, Gothique (dark) */
    const GARDE_ECR = ["manuscrite", "chic", "pinup", "bonbon", "seventies", "y2k", "gothique", "calligraphie", "feminine", "feutre"];   /* 28/11 (Marie : « les écritures, j'aimais avant, à la limite rajoute en 10, comme la version déjà en ligne ») : les 10 de D127, dans leur ordre */
    /* 27/11 · les fonds : beaucoup moins (Marie : « il y a trop de fonds ») = 4 qui bougent + les 12 premiers de SES vedettes */
    const FW = D.defaultView, VED = (FW.VEDETTES_FONDS || []), BOUGE = ((FW.TETE_THEMES || {})["Qui bougent"] || []);
    const toast = D.createElement("div"); toast.id = "gToast"; D.body.appendChild(toast);
    const dit = t => { toast.textContent = t; toast.classList.add("on"); clearTimeout(dit._t); dit._t = setTimeout(() => toast.classList.remove("on"), 1500); };
    const IE = window.ICONES_ENTETES, esc = v => W.CSS.escape(v);
    const RANGEES = {
      entete: { id: "gTrayE", titre: "Ton en-tête",
        items: () => GARDE_ENT.map(k => IE.liste.find(e => e.cle === k)).filter(e => e && D.querySelector(`#lEnt .ent[data-k="${e.cle}"]`)).map(e => ({ cle: e.cle, nom: e.nom, dessin: IE.svg(e.cle, "frenchnude") })),
        vraie: k => D.querySelector(`#lEnt .ent[data-k="${esc(k)}"]`),
        choisie: () => { const v = D.querySelector("#lEnt .ent.on[data-k]"); return v ? v.dataset.k : ""; } },
      ecriture: { id: "gTrayC", titre: "Ton écriture",
        items: () => GARDE_ECR.map(k => D.querySelector(`#lPol .ecr-c[data-k="${k}"]`)).filter(Boolean).map(x => { const fd = x.querySelector(".fd"), nm = x.querySelector(":scope>span:not(.fd)"), sm = x.querySelector("small");
          /* 28/11 (Marie : « les écritures, on peut faire comme l'ancien ? j'aimais bien la version ancienne ») : la VRAIE carte de la page
             (son nom écrit dans l'écriture, sur le fond, et le nom de l'écriture dans une petite étiquette blanche) */
          return { cle: x.dataset.k, nom: sm ? sm.textContent : x.dataset.k, dessin: `<i class="${x.className.replace(/\bon\b/g, "")} gEcr" style="${(x.getAttribute("style") || "").replace(/"/g, "&quot;")}">${x.innerHTML}</i>` }; }),
        vraie: k => D.querySelector(`#lPol .ecr-c[data-k="${esc(k)}"]`),
        choisie: () => { const v = D.querySelector("#lPol .ecr-c.on[data-k]"); return v ? v.dataset.k : ""; } },
      fond: { id: "gTrayF", titre: "Ton fond",
        items: () => { const dispo = new Map([...D.querySelectorAll("#lFond .vg[data-f]")].map(v => [v.dataset.f, v])), L = [];
          [...BOUGE.slice(0, 4), ...VED].forEach(n => { if (L.length < 16 && dispo.has(n) && !L.some(x => x.cle === n)) L.push({ cle: n, nom: n, dessin: `<i class="gV"><i class="gVi">${dispo.get(n).innerHTML}</i></i>` }); });
          return L; },
        vraie: k => D.querySelector(`#lFond .vg[data-f="${esc(k)}"]`),
        choisie: () => { const v = D.querySelector("#lFond .vg.on[data-f]"); return v ? v.dataset.f : ""; } },
    };
    const tray = {};
    const construit = cle => { const R0 = RANGEES[cle]; if (tray[cle] && tray[cle].querySelector(".gC")) return tray[cle];
      const items = R0.items(); if (!items.length) return null;
      const t = tray[cle] || D.createElement("div"); t.id = R0.id; t.className = "gTray";
      t.innerHTML = `<div class="gTrT"><b>${R0.titre}</b><small>${items.length} au choix · glisse → · reste appuyée = ♥</small></div>
        <div class="gList">${items.map(e => `<button type="button" class="gC" data-cle="${e.cle.replace(/"/g, "&quot;")}" data-nom="${e.nom.replace(/"/g, "&quot;")}">${e.dessin}<span>${e.nom}</span><i class="coeur">♥</i></button>`).join("")}</div>`;
      if (!t.parentNode) D.body.appendChild(t); tray[cle] = t;
      let appuiT = 0, longOk = false, x0 = 0, y0 = 0;
      t.querySelectorAll(".gC").forEach(b => {
        b.addEventListener("pointerdown", ev => { longOk = false; x0 = ev.clientX; y0 = ev.clientY; b.classList.add("appui");
          appuiT = setTimeout(() => { longOk = true; b.classList.remove("appui"); const f = b.classList.toggle("fav"); dit(f ? `♥ ${b.dataset.nom} : dans tes favoris` : `${b.dataset.nom} : plus en favori`); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }, 480); });
        b.addEventListener("pointermove", ev => { if (Math.abs(ev.clientX - x0) > 8 || Math.abs(ev.clientY - y0) > 8) { clearTimeout(appuiT); b.classList.remove("appui"); } });
        ["pointerup", "pointercancel", "pointerleave"].forEach(ty => b.addEventListener(ty, () => { clearTimeout(appuiT); b.classList.remove("appui"); }));
        b.addEventListener("contextmenu", ev => ev.preventDefault());
        b.addEventListener("click", () => { if (longOk) { longOk = false; return; } let v = R0.vraie(b.dataset.cle);
          if (!v && cle === "fond") { const tous = D.querySelector('#catF .catI[data-c="Tous"]'); if (tous) tous.click(); v = R0.vraie(b.dataset.cle); }
          if (!v) return; ferme();
          const T = D.getElementById("tel"); if (T) { T.classList.remove("gChange"); void T.offsetWidth; T.classList.add("gChange"); }
          v.click(); t.querySelectorAll(".gC").forEach(x => x.classList.toggle("on", x === b)); b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          suiv.classList.remove("saut"); void suiv.offsetWidth; suiv.classList.add("saut"); });
      });
      /* le nom écrit dans chaque écriture tient toujours dans sa case (Y2K est très large) */
      const ajuste = () => { t.querySelectorAll(".gEcr>span:not(.fd)").forEach(n => { if (!n.offsetWidth) return; let f = 28; n.style.setProperty("font-size", f + "px", "important"); n.style.setProperty("max-width", "none", "important"); n.style.setProperty("overflow", "visible", "important");
          while (n.scrollWidth > n.parentElement.clientWidth - 22 && f > 12) { f -= 1; n.style.setProperty("font-size", f + "px", "important"); } });   /* son nom tient toujours dans la carte (Bonbon, Y2K sont très larges) */
        t.querySelectorAll(".gE>b").forEach(n => { if (!n.offsetWidth) return; let f = 16; n.style.fontSize = f + "px"; while (n.offsetWidth > (n.closest("#gTrayC") ? 54 : 56) && f > 9) { f -= .5; n.style.fontSize = f + "px"; } }); };
      ajuste(); [300, 1000, 2500].forEach(ms => setTimeout(ajuste, ms)); try { D.fonts && D.fonts.ready.then(ajuste); } catch (e) {}
      /* ce que la création a choisi doit faire partie de la liste : sinon on prend le 1er (le site reste cohérent avec ce qu'elle voit) */
      if (cle !== "fond") { const ch = R0.choisie(); if (!items.some(e => e.cle === ch)) { const v = R0.vraie(items[0].cle); if (v) v.click(); } }
      /* on montre le geste : la rangée glisse un peu puis revient */
      const gl = t.querySelector(".gList"), ge = [{ left: 90 }, { left: 0 }];   /* écritures : le geste vers le bas */
      setTimeout(() => { gl.scrollTo({ ...ge[0], behavior: "smooth" }); setTimeout(() => gl.scrollTo({ ...ge[1], behavior: "smooth" }), 650); }, 700);
      return t; };
    /* ---- FONDS et CHARMS : en CARRÉS, les familles sur une petite ligne, 2 rangées qui glissent ; toucher = choisi ; rester appuyée = ♥
       (27/11, Marie : « les fonds, je préfère qu'ils soient en carré aussi, c'est comme la dernière fois » ; « pour mes favoris tu mets un cœur, vos charms tu mets une étoile ») ---- */
    /* ---- 28/11 · LES BIJOUX (Marie : « les en-têtes avec les trucs qu'on aimait, faire en sorte que ce soit des bijoux à rajouter ») :
       on prend le calque d'effet de ses en-têtes décorées (perles, bracelet, disco, bulles…) et on le pose PAR-DESSUS l'en-tête choisie, quelle qu'elle soit.
       Une touche = posé, une touche = enlevé ; on peut en mettre plusieurs. ---- */
    const BIJ = [["xperles", "📿", "Rideau de perles"], ["xbracelet", "🔗", "Bracelet de charms"], ["xsusp", "🎐", "Charms suspendus"], ["xperlecoeur", "🤍", "Perles et charms"],
      ["zdisco", "🪩", "Boule disco"], ["zbulles", "🫧", "Bulles de charms"], ["xcollier", "💎", "Collier de perles"], ["xguirch", "🎀", "Guirlande de charms"],
      ["xbulch", "🔮", "Charms dans des bulles"], ["xscint", "✨", "Scintillement"], ["xchrome", "💖", "Cœurs chromés"], ["zpluie", "🌧️", "Pluie de charms"],
      ["xlustre", "💡", "Lustre"], ["xguirlande", "🌟", "Guirlande lumineuse"], ["etoiles", "⭐", "Étoiles qui brillent"]];
    /* 28/11 (Marie : « j'aime ce que tu proposes pour l'instant ») : on garde les 6 conseillés par Claude — 1, 2, 3, 5, 6 et 15 */
    const GARDE_BIJ = ["xperles", "xbracelet", "xsusp", "zdisco", "zbulles", "etoiles"];
    BIJ.splice(0, BIJ.length, ...GARDE_BIJ.map(k => BIJ.find(b => b[0] === k)));
    const bijOn = new Set();
    const CSS_BIJ = `.bjW{position:absolute!important;z-index:30!important;pointer-events:none!important;background:none!important;box-shadow:none!important;border:0!important;margin:0!important;padding:0!important;min-height:0!important;height:auto!important;width:auto!important;overflow:hidden!important;animation:none!important;transform:none!important;border-radius:0!important}
      .bjW.pzh{inset:0!important}
      .bjW .he-txt,.bjW .he-ph{display:none!important}`;
    const Pg = () => { try { return W.eval("P"); } catch (e) { return null; } };
    const bijPose = () => { const P0 = Pg(); if (!P0 || !P0.pret) return; const S = P0.D, SW = S && S.defaultView; if (!S || !SW || !SW.entete || !SW.__eT) return;
      if (!S.getElementById("gBijCss")) { const c = S.createElement("style"); c.id = "gBijCss"; c.textContent = CSS_BIJ; S.head.appendChild(c); }
      const h = S.querySelector('.ecran:not([data-rideau]) [data-s="accueil"]'); if (!h) return;
      if (SW.getComputedStyle(h).position === "static") h.style.position = "relative";
      BIJ.forEach(([k]) => { if (k === "etoiles") return; const l = h.querySelector(`:scope>.bjW[data-k="${k}"]`);
        if (bijOn.has(k) && !l) { let html = ""; try { html = SW.entete(k, ...SW.__eT); } catch (e) {} if (!html) return;
          const tmp = S.createElement("div"); tmp.innerHTML = html; const n = tmp.firstElementChild; if (!n) return;
          const w = S.createElement("div"); w.dataset.k = k; const acc = h.style.getPropertyValue("--acc"); if (acc) w.style.setProperty("--acc", acc);
          const fx = n.querySelector(".x-fx"), st = n.querySelector(".pz-st");
          if (fx) { w.className = `hent he-w-${k} bjW`; w.appendChild(fx); }
          else if (st) { st.querySelectorAll(":scope>.he-ph,:scope>.pz-ph,:scope>.pz-bas,:scope>.pz-nuit,:scope>.pz-tint").forEach(x => x.remove()); w.className = `hent he-w-${k} pzh bjW`; w.appendChild(st); }
          else return;
          h.appendChild(w); w.animate([{ opacity: 0, translate: "0 -24px" }, { opacity: 1, translate: "0 0" }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1.2)" }); }
        if (!bijOn.has(k) && l) l.remove(); });
      /* les bijoux « sur la photo » (perles, bracelet, charms suspendus…) suivent la photo de l'en-tête choisie : sa place, sa taille, sa forme */
      const ph = h.querySelector(".he-ph"); h.querySelectorAll(":scope>.bjW:not(.pzh)").forEach(w => { const st = w.style, imp = (a, v) => { if (st.getPropertyValue(a) !== v) st.setProperty(a, v, "important"); };
        if (!ph) { ["left", "top", "right", "bottom"].forEach(a => imp(a, "0px")); return; }
        const a = h.getBoundingClientRect(), b = ph.getBoundingClientRect(), cs = SW.getComputedStyle(ph);
        imp("left", Math.round(b.left - a.left) + "px"); imp("top", Math.round(b.top - a.top) + "px"); imp("width", Math.round(b.width) + "px"); imp("height", Math.round(b.height) + "px");
        imp("border-radius", cs.borderRadius || "0px"); if (cs.clipPath && cs.clipPath !== "none") imp("clip-path", cs.clipPath); }); };
    setInterval(bijPose, 600);   /* le site se redessine quand elle change d'en-tête, d'écriture ou de fond : les bijoux restent */
    const bijToggle = k => { const P0 = Pg(); bijOn.has(k) ? bijOn.delete(k) : bijOn.add(k);
      if (k === "etoiles" && P0 && P0.pret) { while (P0.nbEtoiles()) P0.enleveEtoiles(); if (bijOn.has(k)) { P0.etoiles(); P0.etoiles(); } }
      bijPose(); return bijOn.has(k); };
    const GRILLES = {
      fond: { id: "gTrayF", titre: "Ton fond", aide: "touche = essayé · reste appuyée = ♥", famSel: "#catF .catI[data-c]", famK: "c",
        famNom: f => { const t = (f.querySelector("span") || f).textContent.trim(); return t === "Tous les fonds" ? "Tous" : t; },
        itemSel: "#lFond .vg[data-f]", k: "f", tuile: v => `<i class="gVi">${v.innerHTML}</i>`, vide: "Reste appuyée sur un fond pour le mettre ici ♥" },
      charms: { id: "gTrayH", titre: "Tes bijoux et charms", aide: "touche = posé · retouche = enlevé", famSel: "#famCh .rayonC[data-i]", famK: "i",
        famNom: f => { const t = f.textContent.trim(); return /Vos charms/.test(t) ? "✦" : t; },
        itemSel: "#lCh .ch[data-n]", k: "n", tuile: c => { const im = c.querySelector("img"), src = im ? (im.getAttribute("src") || im.dataset.mini || "") : "";
          return `<img loading="lazy" decoding="async" src="${src ? new URL(src, D.baseURI).href : ""}" alt="">`; }, vide: "Reste appuyée sur un charm pour le mettre ici ♥" },
    };
    const G = {};
    const grille = cle => { const c = GRILLES[cle]; if (G[cle]) return G[cle];
      const fams = [...D.querySelectorAll(c.famSel)].filter(f => W.getComputedStyle(f).display !== "none"); if (!fams.length || !D.querySelector(c.itemSel)) return null;
      const st = { fav: new Set(), fam: "" }, t = D.createElement("div"); t.id = c.id; t.className = "gTray"; G[cle] = t;
      t.innerHTML = `<div class="gTrT"><b>${c.titre}</b><small>${c.aide}</small></div>
        <div class="gFams">${cle === "fond"
          ? `<button type="button" data-i="fav" aria-label="Mes favoris"><i class="rd fav">♥</i>Favoris</button>` + fams.map(f => { const v = f.querySelector(".vgI"); return `<button type="button" data-i="${f.dataset[c.famK]}"><i class="rd">${v ? v.innerHTML : ""}</i>${c.famNom(f)}</button>`; }).join("")
          : `<button type="button" data-i="fav" aria-label="Mes favoris">♥</button>${cle === "charms" ? `<button type="button" data-i="bij">Bijoux</button>` : ""}${fams.map(f => `<button type="button" data-i="${f.dataset[c.famK]}">${c.famNom(f)}</button>`).join("")}`}</div><div class="gGrille"></div>`;
      D.body.appendChild(t);
      const vraie = n => D.querySelector(`${c.itemSel.replace(/\[data-\w+\]$/, "")}[data-${c.k}="${esc(n)}"]`);
      const remplit = () => { const g = t.querySelector(".gGrille"); g.classList.toggle("gBij", st.fam === "bij");
        /* 28/11 (Marie : « je préférais en emoji, faut les retravailler ») : emojis mis en scène (emoji-bijoux.js) */
        if (st.fam === "bij" && window.EMOJI_BIJOUX && !D.getElementById("bjCss")) { const c0 = D.createElement("style"); c0.id = "bjCss"; c0.textContent = EMOJI_BIJOUX.css; D.head.appendChild(c0); }
        if (st.fam === "bij") { g.innerHTML = BIJ.map(([k, ic, nm], i) => `<button type="button" class="gB${bijOn.has(k) ? " on" : ""}" data-k="${k}"><span class="no">${i + 1}</span><span class="ic">${window.EMOJI_BIJOUX ? EMOJI_BIJOUX.ic(k) || ic : ic}</span><span class="nm">${nm}</span><i class="ok">✓</i></button>`).join(""); g.scrollLeft = 0; return; }
        let L = st.fam === "fav" ? [...st.fav].map(vraie).filter(Boolean) : [...D.querySelectorAll(c.itemSel)].filter(x => W.getComputedStyle(x).display !== "none");
        L = L.slice(0, cle === "fond" ? 240 : 90);   /* les fonds glissent vers le bas : on en montre plus */
        g.innerHTML = L.length ? L.map(x => `<button type="button" class="gH${x.classList.contains("on") ? " on" : ""}${st.fav.has(x.dataset[c.k]) ? " fav" : ""}" data-n="${x.dataset[c.k].replace(/"/g, "&quot;")}" aria-label="${(x.getAttribute("aria-label") || x.dataset[c.k]).replace(/"/g, "&quot;")}">${c.tuile(x)}<i class="coeur">♥</i></button>`).join("")
          : `<p class="gVide">${st.fam === "fav" ? c.vide : "Rien ici pour l'instant."}</p>`;
        g.scrollLeft = 0; g.scrollTop = 0; };
      const choisitFam = i => { st.fam = i; t.querySelectorAll(".gFams button").forEach(b => b.classList.toggle("on", b.dataset.i === i));
        if (i !== "fav" && i !== "bij") { const f = fams.find(f => f.dataset[c.famK] === i); if (f) f.click(); }
        setTimeout(remplit, 250); };
      t.querySelector(".gFams").onclick = ev => { const b = ev.target.closest("button"); if (b) choisitFam(b.dataset.i); };
      const g = t.querySelector(".gGrille"); let appuiT = 0, longOk = false, x0 = 0, y0 = 0, cible = null;
      g.addEventListener("pointerdown", ev => { cible = ev.target.closest(".gH"); if (!cible) return; longOk = false; x0 = ev.clientX; y0 = ev.clientY; cible.classList.add("appui"); const b = cible;
        appuiT = setTimeout(() => { longOk = true; b.classList.remove("appui"); const n = b.dataset.n, f = !st.fav.has(n); f ? st.fav.add(n) : st.fav.delete(n); b.classList.toggle("fav", f);
          dit(f ? "♥ Dans tes favoris" : "Plus en favori"); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }, 480); });
      g.addEventListener("pointermove", ev => { if (cible && (Math.abs(ev.clientX - x0) > 8 || Math.abs(ev.clientY - y0) > 8)) { clearTimeout(appuiT); cible.classList.remove("appui"); } });
      ["pointerup", "pointercancel", "pointerleave"].forEach(ty => g.addEventListener(ty, () => { clearTimeout(appuiT); cible && cible.classList.remove("appui"); }));
      g.addEventListener("contextmenu", ev => ev.preventDefault());
      g.addEventListener("click", ev => { const bj = ev.target.closest(".gB");
        if (bj) { ferme(); bj.classList.toggle("on", bijToggle(bj.dataset.k)); bj.classList.remove("pop"); void bj.offsetWidth; bj.classList.add("pop");
          suiv.classList.remove("saut"); void suiv.offsetWidth; suiv.classList.add("saut"); return; }
        const b = ev.target.closest(".gH"); if (!b) return; if (longOk) { longOk = false; return; }
        const v = vraie(b.dataset.n); if (!v) return; ferme();
        if (cle === "fond") { const T = D.getElementById("tel"); if (T) { T.classList.remove("gChange"); void T.offsetWidth; T.classList.add("gChange"); } }
        v.click(); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
        setTimeout(() => t.querySelectorAll(".gH").forEach(x => { const r = vraie(x.dataset.n); x.classList.toggle("on", !!(r && r.classList.contains("on"))); }), 150);
        suiv.classList.remove("saut"); void suiv.offsetWidth; suiv.classList.add("saut"); });
      const tous = fams.find(f => /^Tous/.test(c.famNom(f))); choisitFam(cle === "charms" ? "bij" : tous ? tous.dataset[c.famK] : fams[0].dataset[c.famK]);   /* étape 4 : les bijoux d'abord */
      const geste = cle === "fond" ? [{ top: 70 }, { top: 0 }] : [{ left: 90 }, { left: 0 }];   /* on montre le geste : vers le bas pour les fonds */
      setTimeout(() => { g.scrollTo({ ...geste[0], behavior: "smooth" }); setTimeout(() => g.scrollTo({ ...geste[1], behavior: "smooth" }), 650); }, 900);
      t._marque = () => t.querySelectorAll(".gH").forEach(x => { const r = vraie(x.dataset.n); x.classList.toggle("on", !!(r && r.classList.contains("on"))); });
      return t; };
    const marque = () => { const gc = R.classList.contains("gCh") ? "charms" : R.classList.contains("gFd") ? "fond" : ""; if (gc) { const t = grille(gc); t && t._marque && t._marque(); return; }
      const cle = R.classList.contains("gEnt") ? "entete" : R.classList.contains("gEc") ? "ecriture" : ""; if (!cle) return;
      const t = construit(cle); if (!t) return; const nom = RANGEES[cle].choisie();
      t.querySelectorAll(".gC").forEach(b => b.classList.toggle("on", b.dataset.cle === nom)); };
    setInterval(marque, 400);   /* le choix en cours (même celui fait par la création) est toujours entouré */
    const ferme = () => bulle.classList.add("part"); setTimeout(ferme, 4500);
    /* étape En-tête : son site en PETIT TÉLÉPHONE, en entier (tout le 1er écran), au milieu — comme les icônes */
    const mini = () => { const s = D.getElementById("scene"), T = D.getElementById("tel"), f = D.getElementById("site"); if (!s || !T || !f) return;
      const cs = W.getComputedStyle(s), w = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), k = Math.min(h / 760, w / 390);
      const tw = Math.round(390 * k) + "px", th = Math.round(760 * k) + "px";
      if (T.style.width !== tw) T.style.width = tw; if (T.style.height !== th) T.style.height = th;
      if (f.style.height !== "760px") f.style.height = "760px"; const tr = `scale(${k})`; if (f.style.transform !== tr) f.style.transform = tr; };
    /* la colonne recalcule la taille quand quelque chose change : on remet le petit téléphone juste après */
    new W.MutationObserver(() => { if (R.classList.contains("gBas")) mini(); }).observe(D.getElementById("tel"), { attributes: true, attributeFilter: ["style"] });
    new W.MutationObserver(() => { if (R.classList.contains("gBas")) mini(); }).observe(D.getElementById("site"), { attributes: true, attributeFilter: ["style"] });
    let cur = 0, vu = 0;
    const suiv = D.getElementById("gSuiv"), ret = D.getElementById("gRet");
    const montre = (i, sens) => {
      cur = i; vu = Math.max(vu, i); const e = ET[i];
      const t = D.querySelector(`#onglets>[data-o="${e.o === "look" ? "entete" : e.o}"]`); if (t) t.click(); R.classList.toggle("gLk", e.o === "look"); if (e.o === "look") looks();
      R.classList.toggle("gFam", e.fam); R.classList.toggle("gEnt", e.o === "entete"); R.classList.toggle("gEc", e.o === "ecriture"); R.classList.toggle("gFd", e.o === "fond"); R.classList.toggle("gCh", e.o === "charms"); R.classList.toggle("gBas", true); [60, 400, 1200].forEach(t => setTimeout(marque, t));
      [0, 60, 300].forEach(t => setTimeout(() => { if (R.classList.contains("gBas")) mini(); else W.taille && W.taille(); }, t));
      D.querySelectorAll("#gEt button").forEach((b, k) => { b.classList.toggle("on", k === i); b.classList.toggle("fait", k < i || (k <= vu && k !== i)); b.disabled = k > vu; });
      ret.classList.toggle("cache", i === 0);
      suiv.textContent = e.o === "look" ? "Je retouche →" : i < ET.length - 1 ? `Suivant · ${ET[i + 1].titre} →` : "J'ai fini mon site ✦";
      setTimeout(() => { const p = D.querySelector(".panneau.on"); if (!p) return;
        const st = p.querySelector(".colT small"); if (st) st.textContent = `Étape ${i + 1} sur ${ET.length} ↓`;
        p.scrollTop = 0; if (sens) { p.classList.remove("gIn", "gOut"); void p.offsetWidth; p.classList.add(sens > 0 ? "gIn" : "gOut"); } }, 30);
    };
    D.getElementById("gFini").onclick = () => { const p = D.getElementById("publier"); if (p) p.click(); };
    suiv.onclick = () => { ferme(); if (cur < ET.length - 1) montre(cur + 1, 1); else { const p = D.getElementById("publier"); if (p) p.click(); } };
    ret.onclick = () => { if (cur > 0) montre(cur - 1, -1); };
    D.getElementById("gEt").onclick = ev => { const b = ev.target.closest("button"); if (!b || b.disabled) return; const i = +b.dataset.i; if (i !== cur) montre(i, i > cur ? 1 : -1); };
    /* elle touche un choix : son site change (la vraie page s'en charge) et « Suivant » fait un petit saut */
    D.getElementById("reglages").addEventListener("click", ev => {
      if (!ev.target.closest(".ent, .vg, .ecr-c, #lCh>*, .phw")) return; ferme();
      suiv.classList.remove("saut"); void suiv.offsetWidth; suiv.classList.add("saut");
    }, true);
    /* ---- LE LOOK D'ABORD : ses looks tout prêts (D53), recalés sur les 5 en-têtes et les 5 écritures gardées ---- */
    function looks() { if (tray.look) return; const Pw = (() => { try { return W.eval("P"); } catch (e) { return null; } })(); if (!Pw || !Pw.pret || !W.appliqueLook) { setTimeout(looks, 300); return; }
      try { Pw.policesCss(); } catch (e) {}   /* les écritures des looks se chargent */
      const idxF = W.eval("idxFond"), ME = { bulles: "hsans", xcollier: "harche", xscint: "wcachet2", live: "cadre", coeurparticules: "hsans", xperlecoeur: "harche", xreac: "bandeau", xperles: "wcachet2" },
        MP = { contedefees: "manuscrite", affiche: "chic", feutre: "bonbon", astres: "chic", ronde: "bonbon", graffiti: "y2k", monstre: "bonbon", artdeco: "chic", seventies: "bonbon" };
      const LK = (W.LOOKS_MARIE || []).map(L => ({ ...L, e: GARDE_ENT.includes(L.e) ? L.e : (ME[L.e] || "cadre"), p: GARDE_ECR.includes(L.p) ? L.p : (MP[L.p] || "chic") }));
      if (!LK.length) return;
      const mini = n => new URL("../loginail-site/charms-mini/" + n + ".webp", D.baseURI).href, spots = [[6, 8], [66, 14], [58, 74]];
      const t = D.createElement("div"); t.id = "gTrayL"; t.className = "gTray"; tray.look = t;
      t.innerHTML = `<div class="gTrT"><b>Ton look</b><small>${LK.length} looks · glisse sur ton site ← →</small></div>
        <div class="gList">${LK.map((L, i) => { const k = idxF(L.f);
          return `<button type="button" class="gC" data-i="${i}" data-nom="${L.n.replace(/"/g, "&quot;")}"><i class="gV gLkV"><i class="gVi">${k >= 0 ? Pw.vignetteFond(k) : ""}</i><b class="gNm" style="font-family:${Pw.famille(L.p).replace(/"/g, "'")}">${L.n}</b>${(L.c || []).slice(0, 3).map((c, j) => `<img class="gCm" src="${mini(c)}" alt="" style="left:${spots[j][0]}%;top:${spots[j][1]}%">`).join("")}</i><span>${L.n}</span><i class="coeur">♥</i></button>`; }).join("")}</div>`;
      D.body.appendChild(t);
      const fit = () => t.querySelectorAll(".gNm").forEach(n => { try { n.style.fontFamily = Pw.famille(LK[+n.closest(".gC").dataset.i].p); } catch (e) {} let f = 15; n.style.fontSize = f + "px"; while ((n.scrollWidth > 64 || n.offsetHeight > 58) && f > 8) { f -= .5; n.style.fontSize = f + "px"; } });
      fit(); [400, 1500, 3000, 6000].forEach(ms => setTimeout(fit, ms));   /* les écritures arrivent un peu après : on remet la bonne */ try { D.fonts && D.fonts.ready.then(fit); } catch (e) {}
      let on = -1, enCours = null, attente = null;
      const nomL = D.createElement("div"); nomL.className = "nomL";
      const applique = async i => { if (enCours) { attente = i; return; } on = i; ferme(); const L = LK[i];
        t.querySelectorAll(".gC").forEach(b => b.classList.toggle("on", +b.dataset.i === i)); const b = t.querySelector(`.gC[data-i="${i}"]`), gl0 = t.querySelector(".gList"); if (b) gl0.scrollTo({ left: b.offsetLeft - (gl0.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });   /* pas scrollIntoView : il décalait toute la page */
        nomL.textContent = "✦ " + L.n; nomL.classList.add("on"); clearTimeout(applique._t); applique._t = setTimeout(() => nomL.classList.remove("on"), 1600);
        const T = D.getElementById("tel"); if (T) { T.classList.remove("gChange"); void T.offsetWidth; T.classList.add("gChange"); }
        const enHaut = () => { try { const sd = Pw.D, bx = sd.querySelector(".defile"); if (bx) bx.scrollTo({ top: 0 }); if (sd.scrollingElement) sd.scrollingElement.scrollTop = 0; } catch (e) {} };
        const garde = setInterval(enHaut, 60);   /* pendant que le look se pose, le site ne descend pas (sinon on voyait « Mes prestations ») */
        enCours = W.appliqueLook(L).catch(() => {}); await enCours; enCours = null; clearInterval(garde); enHaut(); setTimeout(enHaut, 300);   /* on voit le HAUT de son site (en-tête, nom, charms) */
        const fi = D.getElementById("gFini"); fi.classList.remove("saut"); void fi.offsetWidth; fi.classList.add("saut");
        if (attente !== null) { const a = attente; attente = null; applique(a); } };
      t.querySelectorAll(".gC").forEach(b => b.addEventListener("click", () => applique(+b.dataset.i)));
      /* glisser SUR son site = look suivant / d'avant */
      const T = D.getElementById("tel"), g = D.createElement("div"); g.id = "gGlisse"; g.innerHTML = `<span class="aide">‹ glisse ›</span>`; g.appendChild(nomL);
      if (T) { if (W.getComputedStyle(T).position === "static") T.style.position = "relative"; T.appendChild(g); }
      let x0 = null; g.addEventListener("pointerdown", ev => { x0 = ev.clientX; try { g.setPointerCapture(ev.pointerId); } catch (e) {} });   /* capturé : le doigt peut finir en dehors du téléphone */
      g.addEventListener("pointerup", ev => { if (x0 === null) return; const dx = ev.clientX - x0; x0 = null; if (Math.abs(dx) < 35) return;
        g.querySelector(".aide").classList.add("part"); applique(((on < 0 ? (dx < 0 ? -1 : 0) : on) + (dx < 0 ? 1 : -1) + LK.length) % LK.length); });
      g.addEventListener("pointercancel", () => { x0 = null; });
      const gl = t.querySelector(".gList"); setTimeout(() => { gl.scrollTo({ left: 90, behavior: "smooth" }); setTimeout(() => gl.scrollTo({ left: 0, behavior: "smooth" }), 650); }, 700); }
    montre(0, 0);
  }
  function suit(racine, opts) { const tour = w => { try { const D = w.document;
      if (D.documentElement.classList.contains("col") && !D.documentElement.classList.contains("guide") && D.getElementById("onglets")) pose(D, opts);
      for (let i = 0; i < w.frames.length; i++) tour(w.frames[i]); } catch (e) {} };
    setInterval(() => tour(racine), 250); }
  window.GUIDE = { pose, suit };
})();
