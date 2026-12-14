/* 28/11 · CRÉER / MODIFIER SON SITE « EN STUDIO » (Marie : « dans Personnaliser mon site, t'as 4 trucs à changer, c'est beaucoup plus simple […]
   si je clique sur en-tête, je veux qu'il y ait uniquement les en-têtes […] une qui s'affiche en grand, plus avancée que les autres, et derrière il y en a d'autres […]
   les fonds : elle clique sur fond, il y a juste les catégories, elle clique sur une catégorie et ça lui montre les fonds […] un bouton avec une flèche, c'est ok, c'est validé »).
   Remplace le « pas à pas » (D135) : PAS de parcours obligé.
   · Son site en grand, toujours visible ; en bas 5 boutons ronds qui montrent ce qu'elle a déjà : ✦ Looks · En-tête · Fond · Écriture · Charms.
   · Elle touche un bouton → UN panneau monte du bas, avec seulement ça ; son site change en direct ; ✓ = je garde, ✕ = je reviens comme avant (comme l'éditeur Bitmoji / les stories).
   · En-tête : défilé « en vedette » (celle du milieu en grand devant, les autres plus petites derrière, de biais) ; on glisse vite, le site suit.
   · Fond : d'abord les catégories en grandes cases, puis les fonds de la catégorie (« ‹ » pour revenir).
   · Écriture : les familles (Élégantes, Attachées, Gourmandes, Vintage, Folles, À la main) et toutes leurs écritures, en rectangles 2 par ligne.
   · Charms : les 6 bijoux d'abord (emojis retravaillés), puis ses charms et les familles.
   Maquette posée sur la colonne (colonne.js) et le vrai Personnaliser D127 ; rien n'est changé dans la page elle-même. STUDIO.suit(fenêtre). */
(() => {
  const GARDE_ENT = ["bandeau", "cadre", "hsans", "harche"];   /* 28/11 nuit (Marie : « tu m'as mis les étoiles, les bulles, ça va pas ») : Cachet et étoiles et Photo ronde enlevées — les en-têtes restent CLEAN ; étoiles et bulles sont dans Effets */   /* 28/11 nuit (Marie) : En direct et Réactions enlevées — « ça bouge, les en-têtes doivent être très clean » */   /* 28/11 (Marie : « on peut en mettre 8 […] les en-têtes qu'on avait mises dans les looks ») : + Photo ronde, En direct, Réactions */
  const BIJ = [["xperles", "📿", "Rideau de perles"], ["xbracelet", "🔗", "Bracelet de charms"], ["xsusp", "🎐", "Charms suspendus"], ["zdisco", "🪩", "Boule disco"], ["zbulles", "🫧", "Bulles de charms"], ["etoiles", "⭐", "Étoiles qui brillent"],
    /* 28/11 nuit : + 6 */ ["xsavon", "🫧", "Bulles de savon"], ["xscint", "✨", "Scintillement"], ["zpluie", "🍒", "Pluie de charms"], ["xcollier", "🤍", "Collier de perles"], ["xguirlande", "💡", "Guirlande lumineuse"], ["xchrome", "💖", "Cœurs chromés"],
    /* 28/11 nuit : + 8 */ ["xbokeh", "💫", "Lumières floues"], ["xbonbons", "🍬", "Pluie de bonbons"], ["xlustre", "🕯️", "Lustre"], ["xguirch", "🎀", "Guirlande de charms"], ["xbulch", "🔮", "Charms dans des bulles"], ["xperlecoeur", "🤍", "Perles et charms"], ["zfeu", "🎆", "Feu d'artifice"], ["zetoiles", "🌠", "Étoiles filantes"],
    /* 29/11 soir (Marie : « oui, remets-les ») : l'effet du look Léopard rose */ ["coeurparticules", "💖", "Cœur d'étincelles"]];
  const CSS = `
html.col.studio{--ongH:98px!important;--basH:98px!important;--panH:300px}
html.studio button,html.studio .kC,html.studio .fT{touch-action:manipulation}
html.studio .sPts{display:none!important}
/* 29/11 soir (Marie : « c'est pas assez fluide quand je ferme ») : ce qu'on ne voit pas n'est pas dessiné (les autres panneaux, et tout le panneau une fois fermé) */
html.studio .sPage{content-visibility:auto;contain-intrinsic-size:auto 393px auto 240px}
html.studio.sRange #sPan .sPages{content-visibility:hidden}
html.studio #sPan{will-change:transform}
/* 29/11 (Marie : « je peux pas rester appuyée […] ça fait le trait bleu d'iPhone pour copier-coller » ; « il faut pas qu'on puisse zoomer ») */
html.studio,html.studio body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:pan-x pan-y}
html.studio input{-webkit-user-select:text;user-select:text}
html.col.studio body #bulle{z-index:45!important}
html.studio img{-webkit-user-drag:none;-webkit-touch-callout:none}
/* 28/11 (Marie : « faire en sorte que le téléphone ne devienne pas petit […] il arrive et il se pose, comme dans IMVU ») : il garde sa taille, le panneau passe devant son bas */
html.col.studio body #app #scene{perspective:900px}
html.col.studio body #app #tel{transform-origin:50% 0!important;opacity:0}
html.col.studio.sPret body #app #tel{opacity:1;transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .3s!important;will-change:transform}
html.col.studio body #app #tel{transform:translateY(var(--sY,0px)) scale(var(--sZ,1))!important}
/* le petit bond quand un panneau s'ouvre (Marie : « j'aime bien que le téléphone fasse un petit bond ») */
html.col.studio body #app #tel.sBond{animation:sBond .55s cubic-bezier(.3,1.4,.5,1)}
@keyframes sBond{0%{translate:0 0}30%{translate:0 -16px}62%{translate:0 4px}100%{translate:0 0}}
html.col.studio body #app #onglets,html.col.studio body #app #reglages,html.col.studio body #app .catBoxF,html.col.studio body #app #catBox{display:none!important}
html.col.studio body #app .haut #publier{display:none!important}
html.col.studio body #app #scene{right:0!important;padding:4px 10px 10px!important;top:calc(var(--sat,0px) + 58px)!important;transition:bottom .32s cubic-bezier(.2,.9,.25,1)}
html.col.studio body #app #tel{margin:0 auto!important;border-radius:15% / 7.7%!important;padding:2.4%!important;
  background:linear-gradient(140deg,#5a534e 0%,#1b1918 18%,#0e0d0d 50%,#1d1b1a 82%,#615953 100%)!important;
  box-shadow:inset 0 0 0 1.2px rgba(255,255,255,.22),inset 0 0 0 3.5px #0a0909,0 0 0 1px #8a8079,0 2px 0 1px rgba(255,255,255,.25),
    0 50px 70px -38px rgba(70,30,45,.6),0 22px 34px -22px rgba(0,0,0,.5)!important}
html.col.studio body #app #tel .ecr{border-radius:13% / 6.4%!important;box-shadow:0 0 0 1px #000}
/* l'îlot noir en haut de l'écran, le reflet du verre */
html.col.studio body #app #tel .ecr::after{content:"";position:absolute;z-index:6;top:1.9%;left:50%;width:31%;height:3.7%;translate:-50% 0;border-radius:99px;background:#050505;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05);pointer-events:none}
html.col.studio body #app #tel .ecr::before{content:"";position:absolute;z-index:5;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(118deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.05) 26%,transparent 40%);opacity:0;transition:opacity .5s}
html.col.studio.sRepos body #app #tel .ecr::before{opacity:1}
/* les boutons sur les côtés */
html.col.studio body #app #tel::before{content:"";position:absolute;left:-1.3%;top:17%;width:1.4%;height:31%;border-radius:3px 0 0 3px;
  background:linear-gradient(#3a3532 0 11%,transparent 11% 22%,#3a3532 22% 52%,transparent 52% 62%,#3a3532 62% 92%,transparent 92%)}
html.col.studio body #app #tel::after{content:"";position:absolute;right:-1.3%;top:27%;width:1.4%;height:15%;border-radius:0 3px 3px 0;background:#3a3532}
/* au repos (tout fermé) : un peu penché, comme une photo de mock-up ; dès qu'un panneau s'ouvre, il se redresse */
html.col.studio body #app #tel{transform:translateY(var(--sY,0px)) scale(var(--sZ,1)) rotateX(var(--sRX,0deg)) rotateY(var(--sRY,0deg))!important}
/* 29/11 soir (Marie : « il faut qu'il reste droit ») : plus de penché */
html.col.studio body #app #scene{perspective:1400px!important}
html.col.studio body #app #tel.sPop{animation:sPop .35s cubic-bezier(.2,.9,.25,1)}
@keyframes sPop{40%{scale:.975;opacity:.8}}
html.col.studio body #app .haut #annul,html.col.studio body #app .haut #refaire,html.col.studio body #app .haut #oeilH{display:none!important}
/* 02/12 (Marie : « l'écriture LOGINAIL, tu la mets pas ») : plus de logo en haut ; la croix de l'appli prend sa place, à gauche, à la hauteur de « J'ai fini » */
html.col.studio body #app .haut .logo.sLogo{display:none!important}
html.col.studio body #app .haut .logo.sLogo svg{width:30px!important;height:30px;border-radius:9px;box-shadow:0 6px 14px -8px rgba(30,28,27,.6)}
html.col.studio body #app .haut .logo.sLogo span{font:600 13.5px Jost,sans-serif;letter-spacing:.24em}
#sRet{position:fixed;z-index:40;top:calc(var(--sat,0px) + 9px);right:124px;width:40px;height:40px;border:0;border-radius:50%;background:#fff;color:#2B1D20;font:400 22px Jost,sans-serif;line-height:1;cursor:pointer;box-shadow:0 8px 18px -12px rgba(60,30,40,.5),inset 0 0 0 1px rgba(30,28,27,.08);-webkit-tap-highlight-color:transparent}
#sRet:disabled{opacity:.35}
#sLooks{display:none!important;position:fixed;z-index:40;top:calc(var(--sat,0px) + 9px);right:124px;height:40px;padding:0 14px;border:0;border-radius:99px;background:#fff;color:#2B1D20;font:500 14.5px Jost,sans-serif;cursor:pointer;box-shadow:inset 0 0 0 1.5px #1E1C1B,0 8px 18px -12px rgba(0,0,0,.4);-webkit-tap-highlight-color:transparent}
#sLooks b{color:#1E1C1B;font-weight:500}
#sFini{position:fixed;z-index:40;top:calc(var(--sat,0px) + 9px);right:12px;height:40px;padding:0 16px;border:0;border-radius:99px;color:#fff;font:500 14.5px Jost,sans-serif;cursor:pointer;background:#1E1C1B;box-shadow:0 8px 18px -10px rgba(0,0,0,.6);-webkit-tap-highlight-color:transparent}
/* 02/12 (apple-design) : le bouton réagit dès que le doigt se pose */
#sFini{transition:transform .1s ease-out}#sFini:active{transform:scale(.95)}#sRet{transition:transform .1s ease-out}#sRet:active:not(:disabled){transform:scale(.9)}
@keyframes sNacre{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
/* la barre des 5 boutons */
#sBar{position:fixed;z-index:37;left:0;right:0;bottom:0;height:calc(98px + var(--sab,0px));padding:10px 6px var(--sab,0px);box-sizing:border-box;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -10px 26px -18px rgba(0,0,0,.35);display:flex;justify-content:space-around;font-family:Jost,sans-serif}
.sB{flex:1;max-width:80px;border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px;font:400 12px Jost,sans-serif;color:#4F4643;cursor:pointer;-webkit-tap-highlight-color:transparent}
/* 28/11 (Marie : « écriture, le rond, comme avant ; pour le reste, dans le même esprit ») */
.sB .rd{position:relative;width:54px;height:54px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#F6F1EE;box-shadow:0 0 0 2.5px #fff,0 0 0 3.5px rgba(30,28,27,.1),0 8px 14px -10px rgba(60,30,40,.5);transition:transform .15s}
.sB .rd .aa{color:#2B1D20}
.sB .rd svg{width:28px!important;height:28px!important}
.sB .rd .emoR{font-size:24px;line-height:1;display:block;filter:grayscale(1) sepia(1) hue-rotate(295deg) saturate(1.3) brightness(1.02)}
.sB:active .rd{transform:scale(.92)}
.sB .rd>.vi{position:absolute;inset:0}
.sB .rd>.vi>*,.sB .rd>.vi>*>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform:none!important;border-radius:0!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;background-size:cover}
.sB .rd svg{width:34px;height:auto;display:block}
.sB .rd .aa{font-size:22px;color:#2B1D20;line-height:1}
.sB .rd img{width:38px;height:38px;object-fit:contain}
.sB .rd .bjI{transform:scale(.78)}
.sB .rd.nacre{background:linear-gradient(135deg,#F3B6CC,#C9B3EC 55%,#F6C7A8);color:#fff;font-size:22px}
.sB.vu .rd::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 2px #C83C6E}
/* le panneau qui monte */
/* 29/11 soir : la petite poignée en haut du panneau (on le tire vers le bas pour le fermer) */
.sPoi{position:absolute;top:6px;left:50%;width:38px;height:5px;margin-left:-19px;border-radius:99px;background:#DDD3CE;z-index:2}
.sPoi::before{content:"";position:absolute;inset:-14px -40px}
#sBar .sPoiB{top:5px}
#sPan .sH,#sPan .sH *,.sPoi,#sBar,#sBar *{touch-action:none!important}
#sPan{position:fixed;z-index:38;left:0;right:0;bottom:0;height:calc(var(--panH) + var(--sab,0px));padding-bottom:var(--sab,0px);box-sizing:border-box;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -12px 30px -16px rgba(0,0,0,.4);display:flex;flex-direction:column;transform:translateY(105%);transition:transform .42s cubic-bezier(.32,.72,0,1);font-family:Jost,sans-serif}
html.sOuv #sPan{transform:none}
.sH{flex:none;display:grid;grid-template-columns:44px 1fr 44px;align-items:center;padding:10px 12px 4px}
.sH b{text-align:center;font:500 16px Jost,sans-serif;color:#2B1D20}
.sH b small{display:block;font:400 11.5px Jost,sans-serif;color:#8A817A;margin-top:1px}
.sX,.sOk{width:44px;height:44px;border:0;border-radius:50%;font:400 20px Jost,sans-serif;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;transition:transform .12s}
.sX{background:#F6F1EE;color:#4F4643}
/* 28/11 soir (Marie : « au lieu de mettre une croix et un valider, mets deux flèches : elle va à droite ou à gauche ; et qu'on puisse faire défiler à gauche et à droite avec son pouce ») */
.sPrev,.sNext{width:44px;height:44px;border:0;border-radius:50%;background:#F6F1EE;color:#2B1D20;font:400 26px Jost,sans-serif;line-height:1;cursor:pointer;display:grid;place-items:center;padding-bottom:3px;-webkit-tap-highlight-color:transparent;transition:transform .12s,opacity .2s}
.sPrev:active,.sNext:active{transform:scale(.9)}
.sPrev:disabled{opacity:.25}
.sNext.fin{background:#1E1C1B;color:#fff;font-size:20px}
#sPan:not(.sSeul) .sX,#sPan:not(.sSeul) .sOk{display:none}
#sPan.sSeul .sPrev,#sPan.sSeul .sNext{display:none}
.sPages{position:absolute;inset:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.sPages::-webkit-scrollbar{display:none}
.sPage{position:relative;flex:none;width:100%;height:100%;scroll-snap-align:start;scroll-snap-stop:always}
.sPts{position:absolute;left:0;right:0;bottom:3px;display:flex;justify-content:center;gap:5px;pointer-events:none}
.sPts i{width:5px;height:5px;border-radius:50%;background:#E2D8D2;transition:background .2s,width .2s}
.sPts i.on{width:14px;border-radius:9px;background:#B97A8E}
#sFermer{position:fixed;z-index:37;left:0;right:0;top:58px;bottom:var(--panH);display:none}
html.sOuv #sFermer{display:block}
/* 29/11 : sur Charms, on touche ses charms sur le site (poignée) → le voile qui referme est enlevé */
html.sOuv.sCh #sFermer{display:none}
html.sTri .sPages{overflow:hidden!important}
html.sTri body{overflow:hidden!important}
.sOk{color:#fff;background:#1E1C1B;box-shadow:0 8px 16px -8px rgba(0,0,0,.6);font-size:21px}
.sX:active,.sOk:active{transform:scale(.9)}
.sOk.saut{animation:sSaut .5s cubic-bezier(.3,1.6,.4,1)}
@keyframes sSaut{35%{transform:scale(1.15)}}
.sCorps{flex:1;min-height:0;position:relative;overflow:hidden}
.sVue{position:absolute;inset:0;display:flex;flex-direction:column;transition:transform .3s cubic-bezier(.2,.9,.25,1),opacity .3s}
.sVue.gauche{transform:translateX(-30%);opacity:0;pointer-events:none}
.sVue.droite{transform:translateX(30%);opacity:0;pointer-events:none}
.sGr{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;display:grid;align-content:start;gap:10px;padding:8px 16px 16px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.sGr::-webkit-scrollbar{display:none}
.sChips{flex:none;display:flex;gap:6px;overflow-x:auto;padding:6px 16px 4px;scrollbar-width:none}
.sChips::-webkit-scrollbar{display:none}
.sChips button{flex:none;height:32px;padding:0 14px;border:0;border-radius:99px;background:#F6F1EE;color:#4F4643;font:400 13px Jost,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sChips button.on{background:#2B1D20;color:#fff}
/* EN-TÊTE : le défilé en vedette */
.cfT{flex:1;display:flex;align-items:center;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;padding:0 calc(50% - 55px);perspective:700px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.cfT::-webkit-scrollbar{display:none}
.cfI{flex:none;width:110px;height:100%;border:0;background:none;padding:0;scroll-snap-align:center;display:grid;place-items:center;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent}
.cfI svg{width:92px;height:auto;display:block;filter:drop-shadow(0 14px 18px rgba(60,30,40,.3))}
.cfNom{flex:none;text-align:center;font:500 15px Jost,sans-serif;color:#B5475E;padding:2px 0 12px;min-height:20px}
.cfNom small{display:block;font:400 11.5px Jost,sans-serif;color:#8A817A}
/* FOND : les catégories, puis les fonds */
.fCats{grid-template-columns:repeat(3,1fr);gap:14px 12px;padding-top:10px}
.fCat{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px;font:400 13px Jost,sans-serif;color:#2B1D20;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fCat .vi{position:relative;width:100%;aspect-ratio:1;border-radius:20px;overflow:hidden;background:#F6F1EE;box-shadow:0 10px 18px -14px rgba(60,30,40,.55),inset 0 0 0 1px rgba(30,28,27,.06);transition:transform .15s}
.fCat:active .vi{transform:scale(.95)}
.fCat .vi>*,.fCat .vi>*>*,.fT .vi>*,.fT .vi>*>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform:none!important;border-radius:0!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;background-size:cover}
.fCat .vi.fav{display:grid;place-items:center;color:#E0457B;font-size:30px;background:#FDEEF3}
.fRet{flex:none;display:flex;align-items:center;gap:6px;padding:4px 16px 2px;border:0;background:none;font:500 14px Jost,sans-serif;color:#B5475E;cursor:pointer;align-self:flex-start}
.fRet i{font-style:normal;font-size:20px;line-height:1}
.fFonds{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:78px;gap:8px}
.fT{position:relative;border:0;padding:0;height:78px;border-radius:14px;overflow:hidden;background:#F6F1EE;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(30,28,27,.07);-webkit-tap-highlight-color:transparent}
.fT .vi{position:absolute;inset:0;pointer-events:none}
.fT.on{box-shadow:0 0 0 2.5px #fff,0 0 0 4.5px #C83C6E}
.fT.pop,.eC.pop,.cT.pop,.bT.pop{animation:sPopT .35s cubic-bezier(.3,1.6,.4,1)}
@keyframes sPopT{40%{transform:scale(1.08)}}
/* ÉCRITURE : rectangles 2 par ligne */
.sChips.eRonds{justify-content:center;gap:22px;padding:4px 16px 0}
.sChips.eRonds button{height:auto;padding:0;background:none!important;color:#4F4643!important;display:flex;flex-direction:column;align-items:center;gap:4px;font:400 12px Jost,sans-serif}
.sChips.eRonds button i{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:20px;line-height:1;color:#1E1C1B;background:#fff;box-shadow:inset 0 0 0 1.5px #1E1C1B;transition:background .2s,color .2s,transform .2s}
.sChips.eRonds button.on i{background:#1E1C1B;color:#fff;transform:scale(1.06)}
.sChips.eRonds button.on{color:#1E1C1B!important;font-weight:500}
.eZone{flex:1;min-height:0;display:flex;flex-direction:column}
.cfT.eT{padding:0 calc(50% - 95px)}
.cfI.eI{width:190px}
.eI .eC{width:180px;height:104px;box-shadow:inset 0 0 0 1px rgba(30,28,27,.08),0 14px 20px -14px rgba(60,30,40,.45)}
.eC{position:relative;height:78px;border:0;border-radius:16px;background:linear-gradient(160deg,#FFF9F6,#F7EEF1);box-shadow:inset 0 0 0 1px rgba(30,28,27,.07);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0 8px;cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent}
.eC b{font-weight:400;font-size:30px;line-height:1.1;color:#2B1D20;white-space:nowrap}
.eC span{font:500 9.5px Jost,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#6B625C;background:#fff;border-radius:99px;padding:3px 9px}
.eC.on{background:#fff;box-shadow:0 0 0 2.5px #C83C6E,0 10px 18px -12px rgba(200,60,110,.6)}
.eC.on span{color:#B5475E}
/* CHARMS et BIJOUX */
.bGr{grid-template-columns:repeat(3,1fr);gap:10px}
/* 28/11 soir : Écriture et Fond en grille 3 × 3 comme les Effets (le haut de la rangée suivante dépasse) */
.g9{grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:80px;gap:10px}
.g9 .fT{height:80px;content-visibility:auto;contain-intrinsic-size:auto 80px}   /* 484 fonds : le téléphone ne dessine que ceux qu'on voit */
.g9,.bGr{padding-bottom:30px!important}
/* 28/11 soir · OUTIL « RECADRER LES CARRÉS DES FONDS » (Marie : « il faut que je revoie moi les carrés […] que ce soit moi qui les remette bien comme il faut au milieu ») */
.fT .vi .pa,#rec .cadre .vi .pa{--k:calc(min(calc(100cqw / 150),1.35px) * var(--kz,1))!important}
.fT .vi .a3z,#rec .cadre .vi .a3z{transform:translate(calc((50 - var(--px,50)) * 1%),calc((50 - var(--py,50)) * 1%))}
.fT.enleve{opacity:.28}
.fT.enleve::before{content:"✕";position:absolute;z-index:3;inset:0;display:grid;place-items:center;font-size:26px;color:#2B1D20}
.fT.garde::after{content:"♥";position:absolute;right:5px;top:4px;width:18px;height:18px;border-radius:50%;background:#C83C6E;color:#fff;font-size:10px;line-height:18px;text-align:center}
.fRec{position:absolute;z-index:5;right:12px;bottom:14px;height:34px;padding:0 14px;border:0;border-radius:99px;background:#1E1C1B;color:#fff;font:500 12.5px Jost,sans-serif;box-shadow:0 8px 16px -8px rgba(0,0,0,.6);-webkit-tap-highlight-color:transparent}
.fRec.on{background:#C83C6E}
/* 29/11 · la case « + Ta photo » (1re case de l'en-tête) */
.hPlus{cursor:pointer;background:linear-gradient(160deg,#FFF0F5,#FBE1EA)!important;box-shadow:none!important;outline:1.6px dashed #D98AA6;outline-offset:-5px;color:#B3305F!important;font-weight:500!important}
.hPlus .hPv{border-radius:50%!important;width:46px!important;height:46px!important;box-shadow:0 0 0 3px #fff,0 6px 14px -6px rgba(179,48,95,.55)}
.hPlus .hPv::before{background:rgba(200,60,110,.42)!important}
.hPlus .hPv b{background:#C83C6E!important;color:#fff!important;width:26px!important;height:26px!important;font-size:22px!important;line-height:25px!important}
/* l'interrupteur des étoiles (en haut d'Effets) */
.eSw{flex:none;display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 12px 8px;height:40px;padding:0 6px 0 14px;border:0;border-radius:14px;background:linear-gradient(120deg,#FBF0F4,#F3ECFA);font:500 14px Jost,sans-serif;color:#2B1D20;-webkit-tap-highlight-color:transparent}
.eSw span{color:#1E1C1B}
.eSw i{position:relative;width:46px;height:28px;border-radius:99px;background:#E3D9D4;transition:background .25s}
.eSw i::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .3s cubic-bezier(.3,1.5,.5,1)}
.eSw.on i{background:#C83C6E}
.eSw.on i::after{transform:translateX(18px)}
.hBand{width:48px!important;height:28px!important;border-radius:6px!important;background-size:cover;background-position:center}
.hBand::before{display:none}
.hLk{background:linear-gradient(150deg,#F7E6EC,#EFE3F7)!important;color:#B97A8E;font-size:22px}
.hLk::before{display:none}
.hPv{position:relative;width:44px;height:52px;border-radius:12px;background:#E9E1DC center/cover;display:grid;place-items:center;overflow:hidden}
.hPv::before{content:"";position:absolute;inset:0;background:rgba(30,28,27,.32)}
.hPv b{position:relative;width:24px;height:24px;border-radius:50%;background:#fff;color:#1E1C1B;font:400 20px/23px Jost,sans-serif;text-align:center;box-shadow:0 3px 8px -2px rgba(0,0,0,.4)}
.hPv.charge b{animation:hTourne .8s linear infinite}
@keyframes hTourne{to{transform:rotate(360deg)}}
/* 29/11 soir · le clavier des charms : il défile VERS LE BAS, 6 par ligne, bien espacés */
.kVue{display:flex;flex-direction:column}
.kCh{order:0}.kCoulL{order:1}.kDef{order:2}.kBar{order:3}
.k-haut .kBar{order:0}
.kDef{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;padding:0 10px 6px;scrollbar-width:none}
/* la recherche : le panneau devient petit, posé sur le clavier, avec UNE ligne de charms qui glisse */
html.sRech .sH{display:none}
html.sRech #sPan{bottom:var(--kb,0px)!important;transition:bottom .25s ease,height .25s ease}
.kCherche .kDef{overflow-x:auto;overflow-y:hidden;padding-top:2px}
.kCherche .kSec>b{display:none}
.kCherche .kG{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:50px;grid-template-rows:46px;grid-auto-rows:46px}
.kCherche .kVide{padding:12px 10px;text-align:left}
.kDef::-webkit-scrollbar{display:none}
.kSec>b{position:sticky;top:0;z-index:2;display:block;background:linear-gradient(#fff 70%,rgba(255,255,255,0));font:500 10px Jost,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8A817A;padding:4px 2px 3px;height:18px;box-sizing:border-box}
.kG{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:42px;gap:0 2px;padding-bottom:6px}
.kSous{display:block;font:400 11.5px Jost,sans-serif;font-style:normal;color:#A39892;padding:2px 3px 1px}
.kC{border:0;background:none;padding:0;display:grid;place-items:center;position:relative;border-radius:12px;-webkit-tap-highlight-color:transparent}
.kC img{width:34px;height:34px;object-fit:contain;pointer-events:none}
.kC.on{background:#F7E6EC}
.kC.on::after{content:"";position:absolute;right:3px;top:3px;width:7px;height:7px;border-radius:50%;background:#C83C6E}
.kC.fav::before{content:"♥";position:absolute;left:3px;top:0;font-size:10px;color:#C83C6E;z-index:1}
.kVide{text-align:center;color:#8A817A;font-size:12.5px;line-height:1.4;padding:26px 10px;margin:0}
.kTout{display:block;margin:8px auto 4px;height:34px;padding:0 16px;border:0;border-radius:99px;background:#F5EFEA;color:#B5475E;font:500 13px Jost,sans-serif;-webkit-tap-highlight-color:transparent}   /* 14/12 */
.kTout[hidden]{display:none}
.kTout:active{transform:scale(.96)}
.kBar{flex:none;height:40px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;overflow:hidden;touch-action:none;border-top:1px solid rgba(30,28,27,.07)}
.k-haut .kBar{border-top:0;border-bottom:1px solid rgba(30,28,27,.07);margin-bottom:2px}
.kBar button{flex:0 1 32px;min-width:0;height:32px;border:0;border-radius:10px;background:none;display:grid;place-items:center;color:#8A817A;-webkit-tap-highlight-color:transparent;transition:background .15s}
.kBar button img{width:23px;height:23px;object-fit:contain;filter:grayscale(.55);opacity:.75;pointer-events:none;transition:filter .15s,opacity .15s}
.kBar button svg{width:19px;height:19px;pointer-events:none}
.kBar button.on{background:#EFE6E1;color:#2B1D20}
.kBar button.on img{filter:none;opacity:1}
/* la recherche */
.kCh{display:none;align-items:center;gap:6px;padding:10px 12px 6px}
.kCherche .kCh{display:flex}
.kIn{flex:1;display:flex;align-items:center;gap:7px;height:36px;padding:0 12px;border-radius:12px;background:#F1EBE6;color:#8A817A}
.kIn svg{width:16px;height:16px;flex:none}
.kIn input{flex:1;min-width:0;border:0;background:none;font:400 16px Jost,sans-serif;color:#2B1D20;outline:none;-webkit-appearance:none}
.kIn input::-webkit-search-cancel-button{display:none}
.kX{display:none;flex:none;width:36px;height:36px;border:0;border-radius:50%;background:#F1EBE6;color:#2B1D20;font-size:14px}
.kCherche .kX{display:block}
.kCoulL{display:none;align-items:center;gap:6px;padding:2px 12px 6px 0;flex:none}
.kCoulM .kCoulL{display:flex}
.kCoul{flex:1;min-width:0;display:flex;gap:6px;padding-left:12px;overflow-x:auto;scrollbar-width:none}
.kCoul::-webkit-scrollbar{display:none}
.kCoulM .kX2{display:block}
.kCherche .kBar,.kCoulM .kBar{display:none}
.kCoul button{flex:none;height:34px;padding:0 13px;border:0;border-radius:99px;background:var(--t);font:400 13px Jost,sans-serif;color:#2B1D20;-webkit-tap-highlight-color:transparent}
.kCoul button.on{box-shadow:inset 0 0 0 1.5px #1E1C1B;font-weight:500}
/* 14/12 : la ligne « Populaires · Couleurs · Thèmes » en haut des fonds (même trait que la barre des charms) */
.fTri{flex:none;height:40px;display:flex;align-items:center;gap:4px;padding:0 10px;border-bottom:1px solid rgba(30,28,27,.07);margin-bottom:2px}
.fTri button{flex:1 1 0;min-width:0;height:32px;border:0;border-radius:10px;background:none;font:500 13px Jost,sans-serif;color:#8A817A;white-space:nowrap;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s}
.fTri button.on{background:#EFE6E1;color:#2B1D20}
.fTri button:active{transform:scale(.96)}
.fFil{position:absolute;z-index:6;right:12px;bottom:14px;width:46px;height:46px;border:1px solid rgba(255,255,255,.75);border-radius:50%;background:rgba(255,255,255,.42);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);box-shadow:0 8px 22px -10px rgba(60,30,40,.45),inset 0 1px 0 rgba(255,255,255,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;-webkit-tap-highlight-color:transparent;transition:transform .2s cubic-bezier(.3,1.6,.4,1)}
.fFil:active{transform:scale(.9)}
.fFil i{display:block;height:2px;border-radius:2px;background:#2B1D20;width:18px}

.fFil b{position:absolute;top:2px;right:2px;width:12px;height:12px;border-radius:50%;background:#C83C6E;border:2px solid #fff;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.7,.4,1)}
.fFil.actif b{transform:scale(1)}
.fT.fHors{display:none!important}
.fPop{position:absolute;z-index:5;left:10px;right:10px;bottom:64px;padding:8px 12px 9px;border-radius:22px;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 16px 38px -14px rgba(43,29,32,.45),inset 0 0 0 1px rgba(255,255,255,.7);opacity:0;pointer-events:none;transform:translateY(14px) scale(.97);transform-origin:90% 100%;transition:opacity .2s,transform .25s cubic-bezier(.2,.9,.3,1.15)}
.fPop.on{opacity:1;pointer-events:auto;transform:none}
/* le tri en 2 étapes : 3 grands choix, puis les options du choix */
.fpV{display:none}
.fPop[data-v="menu"] .fpMenu,.fPop[data-v="coul"] .fpCoul,.fPop[data-v="theme"] .fpTheme{display:block}
.fpM{display:grid;grid-template-columns:1fr 18px;grid-template-rows:auto auto;align-items:center;width:100%;border:0;background:none;text-align:left;padding:5px 6px 5px 4px;border-bottom:1px solid rgba(30,28,27,.07);-webkit-tap-highlight-color:transparent}
.fpM:last-child{border-bottom:0}
.fpM b{font:500 15px/1.2 Jost,sans-serif;color:#1E1C1B}
.fpM small{grid-row:2;font:400 11.5px/1.25 Jost,sans-serif;color:#8A817A}
.fpM svg{grid-row:1/3;grid-column:2;width:16px;height:16px;color:#B5AAA4}
.fpM.on b::after{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#C83C6E;margin-left:7px;vertical-align:middle}
.fpR{border:0;background:none;padding:2px 2px 8px;font:500 15px Jost,sans-serif;color:#1E1C1B}
.fpL.fpW{flex-wrap:wrap;overflow:visible;margin:0 0 8px;padding:0}
.fpB{margin-top:4px}
.fPop[data-v="menu"] .fpB{display:none}
.fpT{font:500 10.5px Jost,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8A817A;margin:0 2px 5px}
.fpL{display:flex;gap:6px;margin:0 -12px 10px;padding:0 12px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.fpL::-webkit-scrollbar{display:none}
.fpL button{flex:none}
.fpL button{height:32px;padding:0 13px;border:0;border-radius:99px;background:#F3EDE8;font:400 13px Jost,sans-serif;color:#2B1D20;display:flex;align-items:center;gap:6px;-webkit-tap-highlight-color:transparent}
.fpL .fpC{background:color-mix(in srgb,var(--c) 30%,#fff)}
.fpL .fpC[data-c="blanc"]{background:#fff;box-shadow:inset 0 0 0 1px rgba(30,28,27,.12)}
.fpL button.on{background:#1E1C1B;color:#fff}
.fpB{display:flex;gap:8px}
.fpB button{flex:1;height:38px;border:0;border-radius:99px;font:500 14px Jost,sans-serif;-webkit-tap-highlight-color:transparent}
.fpZ{background:#F5EFEA;color:#2B1D20}.fpOk{background:#1E1C1B;color:#fff}
.fT.cache{display:none!important}
.fG.recadre .fT{outline:2px dashed rgba(200,52,110,.55);outline-offset:-4px}
.fT.fait::after{content:"✓";position:absolute;right:5px;top:4px;width:16px;height:16px;border-radius:50%;background:#2E8B57;color:#fff;font-size:10px;line-height:16px;text-align:center}
#rec{position:fixed;inset:0;z-index:80;touch-action:none;overscroll-behavior:contain;overflow-y:auto;background:rgba(30,28,27,.88);display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:Jost,sans-serif;color:#fff;padding:20px;box-sizing:border-box}
#rec.on{display:flex}
#rec .nom{font:500 16px Jost,sans-serif;text-align:center}
#rec .nom small{display:block;font-weight:400;font-size:12px;color:#CBBFB8;margin-top:2px}
#rec .cadre{position:relative;width:min(78vw,300px,calc((100dvh - 330px) * 1.35));flex:none;aspect-ratio:1;border-radius:22px;overflow:hidden;box-shadow:0 0 0 3px #fff,0 20px 40px -16px rgba(0,0,0,.7);touch-action:none;cursor:grab;background:#F6F1EE}
#rec .tuile>.mir i,.fT .tuile>.mir i{display:block}
#rec .cadre .vi,#rec .cadre .vi>*,#rec .cadre .vi>*>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;border-radius:0!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;background-size:cover}

#rec .cadre .aide{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:rgba(30,28,27,.7);font-size:12px;padding:5px 10px;border-radius:99px;white-space:nowrap;pointer-events:none}
#rec .zoom{display:flex;align-items:center;gap:10px;width:min(78vw,300px)}
#rec .zoom input{flex:1;accent-color:#E8A4BB}
#rec .zoom b{font-weight:400;font-size:20px;width:24px;text-align:center}
#rec .btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#rec .btns button{height:40px;padding:0 16px;border:0;border-radius:99px;background:#fff;color:#1E1C1B;font:500 14px Jost,sans-serif}
#rec .btns .noir{background:#C83C6E;color:#fff}
#rec .btns .clair{background:rgba(255,255,255,.18);color:#fff}
#rec textarea{width:min(86vw,340px);height:120px;border-radius:12px;border:0;padding:8px;font:11px monospace;display:none}
#rec textarea.on{display:block}
#rec .tri{display:flex;gap:10px}
#rec .tri button{height:48px;min-width:132px;padding:0 18px;border:0;border-radius:99px;font:500 16px Jost,sans-serif}
#rec .tri .non{background:rgba(255,255,255,.16);color:#fff}
#rec .tri .oui{background:#C83C6E;color:#fff}
#rec .etat{font-size:12.5px;color:#E8DCD5;text-align:center}   /* la dernière rangée remonte au-dessus des petits points */
.hT svg{display:block;filter:drop-shadow(0 4px 6px rgba(60,30,40,.25))}
.sGr.eG{grid-auto-rows:auto!important}
.eG .eT9{height:80px}
.eG .eFam{grid-column:1/-1;display:block;font:500 10.5px Jost,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#8A817A;padding:6px 2px 0}
/* 14/12 : le petit rond arc-en-ciel de l'écriture (en haut à droite, hors des carrés) */
.eCoul{flex:none;display:flex;justify-content:flex-end;padding:0 16px;height:30px;align-items:center}
.eRond{position:relative;width:28px;height:28px;border-radius:50%;background:conic-gradient(#FF5E7E,#FFB04D,#F5E14B,#6FD38A,#5BC0EB,#7A7FF0,#C46BE8,#FF5E7E);box-shadow:0 2px 8px -2px rgba(43,29,32,.35);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s}
.eRond:active{transform:scale(.9)}
.eRond i{position:absolute;inset:6px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1px rgba(30,28,27,.08)}
.eRond.on i{background:var(--c)}
.eRond input{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;padding:0;cursor:pointer}
.eT9{position:relative;height:80px;border:0;border-radius:14px;background:linear-gradient(160deg,#FFF9F6,#F7EEF1);box-shadow:inset 0 0 0 1px rgba(30,28,27,.07);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0 5px;cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent}
.eT9 b{font-weight:400;font-size:21px;line-height:1.1;color:#2B1D20;white-space:nowrap}
.eT9 span{font:400 9.5px Jost,sans-serif;color:#8A817A}
.eT9.on{background:#fff;box-shadow:0 0 0 2.5px #C83C6E}
.eT9.pop{animation:sPopT .35s cubic-bezier(.3,1.6,.4,1)}
/* 28/11 nuit (Marie : « tu m'en fais 6, et il y en a 3 coupés à moitié et floutés ») : 2 rangées bien visibles, la 3e coupée en deux et floue = « il y en a d'autres » */
.bGr .bT{height:52px;gap:0;font-size:10.5px;line-height:1.1}
.bGr .bT .bjI{transform:scale(.54);margin:-13px 0 -12px}
.sGr.bGr{gap:6px;padding-top:5px!important}
.sPage[data-k="bijoux"] .eSw{height:32px;margin:0 12px 1px;font-size:13.5px}
.sPage[data-k="bijoux"] .eSw i{transform:scale(.85)}   /* 14/12 : 9 effets visibles (3 rangées) dans le tiroir de l'appli */
.bGr .bT.loin{filter:none;opacity:1}   /* 28/11 (Marie : « pas flouté et rien ») */
.bGr.vu .bT.loin{filter:none;opacity:1}
.bT{position:relative;height:100px;border:0;border-radius:16px;background:linear-gradient(160deg,#FFF7FA,#F4ECF8 55%,#FDF1EA);box-shadow:inset 0 0 0 1px rgba(30,28,27,.08);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font:400 11.5px Jost,sans-serif;color:#4F4643;line-height:1.15;text-align:center;padding:0 4px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bT .ok,.cT .ok{position:absolute;top:6px;right:6px;width:18px;height:18px;border-radius:50%;background:#C83C6E;color:#fff;font-size:11px;line-height:18px;text-align:center;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.7,.4,1)}
.bT.on{box-shadow:0 0 0 2.5px #C83C6E;background:linear-gradient(160deg,#FDE6EF,#EEDFF8 55%,#FCE3D6)}
.bT.on .ok,.cT.on .ok{transform:scale(1)}
.cGr{grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-rows:62px;gap:8px}
.cT{position:relative;border:0;height:62px;border-radius:14px;background:#FBF7F4;box-shadow:inset 0 0 0 1px rgba(30,28,27,.07);padding:6px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cT img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}
.cT.on{background:#FDEEF3;box-shadow:0 0 0 2.5px #C83C6E}
.sVide{grid-column:1/-1;font:400 13px/1.45 Jost,sans-serif;color:#8A817A;text-align:center;padding:24px 10px}
/* LOOKS */
.lT{flex:1;display:flex;gap:12px;align-items:center;overflow-x:auto;padding:4px 16px 14px;scroll-snap-type:x proximity;scrollbar-width:none}
.lT::-webkit-scrollbar{display:none}
.lC{flex:none;width:96px;border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:6px;font:400 11.5px Jost,sans-serif;color:#4F4643;scroll-snap-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lC .lPh{position:relative;display:block;flex:none;width:92px;height:150px;border-radius:16px;overflow:hidden;background:#F6F1EE;box-shadow:inset 0 0 0 2.2px #2B1D20,0 12px 18px -12px rgba(60,30,40,.5)}
.lC .lPh .vi,.lC .lPh .vi>*,.lC .lPh .vi>*>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform:none!important;border-radius:0!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;background-size:cover}
.lC .lPh b{position:absolute;z-index:2;left:6px;right:6px;top:50%;transform:translateY(-50%);text-align:center;font-weight:400;font-size:16px;line-height:1.05;color:#1E1C1B;text-shadow:0 0 6px rgba(255,255,255,.9)}
.lC .lPh img{position:absolute;z-index:2;width:26px;height:26px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.28))}
.lC.on .ph{box-shadow:inset 0 0 0 2.2px #2B1D20,0 0 0 3px #fff,0 0 0 5px #C83C6E}
.lC.on{color:#B5475E;font-weight:500}
/* la petite bulle du début */
#sBulle{position:fixed;z-index:39;left:50%;bottom:calc(98px + var(--sab,0px) + 12px);transform:translateX(-50%);background:rgba(43,29,32,.92);color:#fff;font:400 13.5px Jost,sans-serif;padding:9px 15px;border-radius:99px;white-space:nowrap;box-shadow:0 10px 22px -12px rgba(0,0,0,.6);transition:opacity .35s,transform .35s;pointer-events:none}
#sBulle.part{opacity:0;transform:translate(-50%,8px)}
#sBulle::after{content:"";position:absolute;left:50%;bottom:-5px;width:10px;height:10px;margin-left:-5px;background:inherit;transform:rotate(45deg)}
/* 14/12 soir (Marie : « le rond pour les couleurs, je veux qu'il soit hors carré […] pareil pour étoiles qui brillent […] les deux boutons un peu similaires ») :
   les deux sortent du panneau blanc, posés au-dessus à droite, sur le fond ; même habit : blanc, 44 px de haut, même ombre */
.sFlot{position:absolute;right:12px;bottom:calc(100% + 12px);display:flex;gap:8px;pointer-events:none}
.sFlot>*{display:none!important}
html.sOuv #sPan[data-o="ecriture"] .sFlot>.eRond,html.sOuv #sPan[data-o="bijoux"] .sFlot>.eSw{display:flex!important;pointer-events:auto;animation:sFlotIn .22s cubic-bezier(.2,.9,.3,1.2)}
@keyframes sFlotIn{from{opacity:0;transform:scale(.8)}}
.sFlot .eRond{width:44px;height:44px;margin:0;border-radius:50%;background:#fff;box-shadow:0 6px 18px -6px rgba(43,29,32,.35),0 0 0 1px rgba(30,28,27,.06);align-items:center;justify-content:center}
.sFlot .eRond::before{content:"";width:26px;height:26px;border-radius:50%;background:conic-gradient(#FF5E7E,#FFB04D,#F5E14B,#6FD38A,#5BC0EB,#7A7FF0,#C46BE8,#FF5E7E)}
.sFlot .eRond i{inset:15px}
.sFlot .eSw{height:44px;margin:0;padding:0 7px 0 14px;gap:8px;border-radius:22px;background:#fff;box-shadow:0 6px 18px -6px rgba(43,29,32,.35),0 0 0 1px rgba(30,28,27,.06);font:500 13.5px Jost,sans-serif;align-items:center}
.sFlot .eSw i{transform:none;width:40px;height:24px}
.sFlot .eSw i::after{width:18px;height:18px}
.sFlot .eSw.on i::after{transform:translateX(16px)}
@media (prefers-reduced-motion:reduce){.sFlot>*{animation:none!important}}
html.sOuv #sPan[data-o="ecriture"] .sFlot>.ePal{display:flex!important;pointer-events:auto;animation:sFlotIn .22s cubic-bezier(.2,.9,.3,1.2);transform-origin:right center}
.sFlot .ePal{height:44px;padding:0 8px;gap:8px;align-items:center;border-radius:22px;background:#fff;box-shadow:0 6px 18px -6px rgba(43,29,32,.35),0 0 0 1px rgba(30,28,27,.06)}
.ePal .ePc{position:relative;flex:none;width:28px;height:28px;border:0;padding:0;border-radius:50%;background:var(--c,#fff);box-shadow:inset 0 0 0 1px rgba(30,28,27,.12);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out,box-shadow .2s ease-out}
.ePal .ePc::before{content:"";position:absolute;inset:-8px -4px}
.ePal .ePc:active{transform:scale(.86)}
.ePal .ePc.on{box-shadow:inset 0 0 0 1px rgba(30,28,27,.12),0 0 0 2px #fff,0 0 0 3.5px var(--c,#1e1c1b)}
.ePal .ePc.on::after{content:"";position:absolute;left:10px;top:7px;width:5px;height:10px;border:solid var(--k,#fff);border-width:0 2.2px 2.2px 0;transform:rotate(45deg)}
.ePal .eAuto{display:grid;place-items:center;background:#F6F1EE}
.ePal .eAuto span{font:600 12.5px/1 Jost,sans-serif;color:var(--a,#2B1D20);letter-spacing:-.02em}
.ePal .eAuto.on{box-shadow:inset 0 0 0 1px rgba(30,28,27,.12),0 0 0 2px #fff,0 0 0 3.5px #2B1D20}
.ePal .eAuto.on::after{display:none}
.ePal .eRond::before{display:none}
.ePal .eRond{flex:none;width:28px;height:28px;margin:0;box-shadow:none;background:conic-gradient(#FF5E7E,#FFB04D,#F5E14B,#6FD38A,#5BC0EB,#7A7FF0,#C46BE8,#FF5E7E);transition:transform .12s ease-out,box-shadow .2s ease-out}
.ePal .eRond:active{transform:scale(.86)}
.ePal .eRond i{inset:4px;background:#fff}
.ePal .eRond.on i{background:var(--c)}
.ePal .eRond.on{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #1e1c1b}
.ePal .ePc+.eRond{margin-left:4px}
@media (prefers-reduced-motion:reduce){.ePal .ePc,.ePal .eRond{transition:none}}
@media (prefers-reduced-motion:reduce){#sPan,.sVue,#sFini{transition:none!important;animation:none!important}}`;

  function pose(D) {
    const W = D.defaultView, R = D.documentElement; if (R.classList.contains("studio") || R._sAttente) return;
    const P = W.Pilote; if (!P || !P.pret || !D.getElementById("tel")) return;   /* on attend que son site soit prêt */
    const st = D.createElement("style"); st.textContent = CSS; D.head.appendChild(st); R.classList.add("studio");
    const IE = window.ICONES_ENTETES, EB = window.EMOJI_BIJOUX, esc = v => W.CSS.escape(v), $ = s => D.querySelector(s), $$ = s => [...D.querySelectorAll(s)];
    if (EB) { const s2 = D.createElement("style"); s2.textContent = EB.css; D.head.appendChild(s2); }
    try { P.policesCss(); } catch (e) {}
    const onglet = o => { const t = $(`#onglets>[data-o="${o}"]`); if (t) t.click(); };
    const pop = () => { const T = $("#tel"); if (T) { T.classList.remove("sPop"); void T.offsetWidth; T.classList.add("sPop"); } const ok = $(".sOk"); if (ok) { ok.classList.remove("saut"); void ok.offsetWidth; ok.classList.add("saut"); } };
    const popT = b => { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); };

    /* ---- son site en grand, toujours visible : le téléphone entier, à la hauteur qui reste ---- */
    const mini = () => { const s = $("#scene"), T = $("#tel"), f = $("#site"); if (!s || !T || !f) return;
      const cs = W.getComputedStyle(s), w = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), k = Math.min(h / 760, w / 390);
      const tw = Math.round(390 * k) + "px", th = Math.round(760 * k) + "px";
      if (T.style.width !== tw) T.style.width = tw; if (T.style.height !== th) T.style.height = th;
      /* 29/11 soir (Marie : « le carré n'est pas centré, l'intérieur du téléphone part en couille ») : le contour de l'iPhone prend de la place → le site se cale PILE dans l'écran (avant : il dépassait à droite) */
      const cT = W.getComputedStyle(T), iw = Math.round(390 * k) - parseFloat(cT.paddingLeft) - parseFloat(cT.paddingRight), ih = Math.round(760 * k) - parseFloat(cT.paddingTop) - parseFloat(cT.paddingBottom), k2 = iw / 390;
      const hh = Math.round(ih / k2) + "px"; if (f.style.height !== hh) f.style.height = hh; if (f.style.width !== "390px") f.style.width = "390px"; const tr = `scale(${k2.toFixed(4)})`; if (f.style.transform !== tr) f.style.transform = tr; };
    new W.MutationObserver(mini).observe($("#tel"), { attributes: true, attributeFilter: ["style"] });
    new W.MutationObserver(mini).observe($("#site"), { attributes: true, attributeFilter: ["style"] });
    W.addEventListener("resize", () => setTimeout(mini, 50)); $("#scene").addEventListener("transitionend", mini);
    const remini = () => [0, 80, 200, 340, 500].forEach(t => setTimeout(mini, t));

    /* ---- ce qu'elle a en ce moment ---- */
    const entNow = () => { const v = $("#lEnt .ent.on[data-k]"); return v ? v.dataset.k : (P.etat && P.etat.entete) || ""; };
    const fondNow = () => (P.etat && P.etat.fond) || "";
    const polNow = () => (P.etat && P.etat.police) || "";
    const idxF = f => P.fonds().findIndex(x => x[0] === f);
    const mini0 = n => new URL("../loginail-site/charms-mini/" + n + ".webp", D.baseURI).href;
    const nomPol = (() => { const m = {}; return k => { if (!m[k]) try { P.polices().forEach(([q, n]) => m[q] = n); } catch (e) {} return m[k] || k; }; })();   /* la liste des écritures peut arriver après : on la relit au besoin */

    /* ---- les BIJOUX (le calque d'effet de ses en-têtes décorées, posé par-dessus n'importe quelle en-tête) ---- */
    const bijOn = new Set();
    /* 30/11 (Produit, D135 · « le brancher pour de vrai ») : les effets et la forme de la photo vivent maintenant DANS son site (loginail-creer/decor-site.js) :
       le studio dit à son site ce qu'elle a choisi ; « J'ai fini » l'enregistre (perso-vrai.js) et le vrai site des salons le montre pareil (pret.html). */
    const deco = () => { try { const SW = P.D && P.D.defaultView; return (SW && SW.LGN_DECOR) || null; } catch (e) { return null; } };
    const bijPose = () => { const L = deco(); if (!L) return; const e = L.etat(), FP = window.FORMES_PHOTO;
      /* ses étoiles (dans ses charms) : l'interrupteur dit toujours la vérité, même quand elles sont reposées après l'ouverture */
      try { const et = P.nbEtoiles() > 0; if (et !== bijOn.has("etoiles")) { et ? bijOn.add("etoiles") : bijOn.delete("etoiles"); } const sw = D.querySelector("#sPan .eSw"); if (sw && sw.classList.contains("on") !== et) sw.classList.toggle("on", et); } catch (x) {}
      if (FP && FP.clip && formeOn && e.forme !== formeOn) L.forme(formeOn, FP.clip(formeOn));
      const veut = [...bijOn].filter(k => k !== "etoiles"); if (veut.slice().sort().join() !== e.effets.slice().sort().join()) L.effets(veut); else L.pose(); };
    setInterval(bijPose, 600);

    /* ---- 29/11 · LA POIGNÉE DES CHARMS (Marie choisit l'idée 1 de charms-2-idees.html) : on touche un charm posé → un cadre en pointillés blancs,
       ✕ en haut à gauche pour l'enlever, et UN gros rond en bas à droite : on le tire = le charm grandit ET tourne en même temps, avec un seul doigt.
       Il « s'accroche » droit ou penché à 45°. On bouge toujours le charm en le glissant. Le vrai Personnaliser n'est pas modifié (ici, dans le studio seulement). */
    const CSS_POI = `.pzPoign{border:1.5px dashed rgba(255,255,255,.95)!important;border-radius:14px!important;box-shadow:0 0 0 1px rgba(0,0,0,.18);margin:-8px 0 0 -8px!important;padding:8px!important}
      .pzPoign .tr,.pzPoign .mi{display:none!important}
      .pzPoign b{width:34px!important;height:34px!important;box-shadow:0 4px 10px -3px rgba(0,0,0,.45)!important;font-size:15px!important}
      .pzPoign .sx{left:-17px!important;top:-17px!important;right:auto!important;background:#1E1C1B!important;color:#fff!important}
      .pzPoign .tg{right:-17px!important;bottom:-17px!important;background:#fff!important;color:#1E1C1B!important;font-size:0!important}
      .pzPoign .tg::before{content:"";width:18px;height:18px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M20 11a8 8 0 1 0-2.3 5.7'/%3E%3Cpath d='M20 4v7h-7'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M20 11a8 8 0 1 0-2.3 5.7'/%3E%3Cpath d='M20 4v7h-7'/%3E%3C/svg%3E") center/contain no-repeat}
      .pzPoign.tire .tg{background:#C83C6E!important;color:#fff!important}
      .pzAngle{position:fixed;left:50%;top:14px;translate:-50% 0;z-index:9999;height:28px;padding:0 12px;border-radius:99px;background:rgba(30,28,27,.85);color:#fff;font:500 12px/28px Jost,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s}
      .pzAngle.on{opacity:1}`;
    const aimant = a => { const r = Math.round(a / 45) * 45; return Math.abs(a - r) < 6 ? r : a; };
    const branchePoignee = () => { const S = P.D, SW = S && S.defaultView; if (!S || !SW || S._poignee) return; S._poignee = true;
      const st = S.createElement("style"); st.textContent = CSS_POI; S.head.appendChild(st);
      const pill = S.createElement("div"); pill.className = "pzAngle"; S.body.appendChild(pill);
      let t = null;
      /* écouté sur la FENÊTRE du site, avant le code de la page : la poignée fait ici les deux à la fois (taille + angle) */
      SW.addEventListener("pointerdown", e => { const k = e.target.closest && e.target.closest(".pzPoign .tg"); if (!k) return; const c = S.querySelector(".lgn-sticker.choisiC"); if (!c) return;
        e.preventDefault(); e.stopImmediatePropagation(); const r = c.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        t = { c, cx, cy, d: Math.hypot(e.clientX - cx, e.clientY - cy) || 1, a: Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI, s: c._s, r: c._r || 0, id: e.pointerId };
        try { k.setPointerCapture(e.pointerId); } catch (x) {} k.closest(".pzPoign").classList.add("tire"); }, { capture: true, passive: false });
      SW.addEventListener("pointermove", e => { if (!t || e.pointerId !== t.id) return; e.preventDefault(); e.stopImmediatePropagation(); const c = t.c;
        const d = Math.hypot(e.clientX - t.cx, e.clientY - t.cy), a = Math.atan2(e.clientY - t.cy, e.clientX - t.cx) * 180 / Math.PI;
        const s = Math.max(28, Math.min(260, t.s * d / t.d)), old = c._s;
        c.style.left = parseFloat(c.style.left) - (s - old) / 2 + "px"; c.style.top = parseFloat(c.style.top) - (s - old) / 2 + "px";
        c._s = s; c._r = Math.round(aimant(t.r + a - t.a)); c.style.width = c.style.height = s + "px"; c.style.rotate = c._r + "deg";
        P.choisit(c); pill.textContent = `${((c._r % 360) + 360) % 360}° · ${Math.round(s / 74 * 100)} %`; pill.classList.add("on"); }, { capture: true, passive: false });
      const fin = e => { if (!t || e.pointerId !== t.id) return; e.stopImmediatePropagation(); const pg = S.querySelector(".pzPoign"); if (pg) pg.classList.remove("tire"); pill.classList.remove("on"); t = null; };
      SW.addEventListener("pointerup", fin, true); SW.addEventListener("pointercancel", fin, true);
      /* 08/12 (Marie : « faut pas que l'écran bouge en haut et en bas si elle est dans charms ») : toucher son site sur Charms ne referme PLUS le panneau
         (il se refermait, son site descendait, puis remontait au charm suivant). Sur Charms, on referme avec la flèche ‹ ou un autre rond. */ };
    setInterval(branchePoignee, 700);
    /* la petite bulle d'aide de la page : « deux doigts… » → le nouveau geste */
    { const bu = D.getElementById("bulle"); if (bu) new MutationObserver(() => { if (/deux doigts|tirez ⤡/i.test(bu.textContent)) bu.textContent = "Touche ton charm, puis tire le rond ↻ pour l'agrandir et le tourner"; }).observe(bu, { childList: true, characterData: true, subtree: true }); }
    const bijMet = (k, on) => { on ? bijOn.add(k) : bijOn.delete(k);
      if (k === "etoiles") { while (P.nbEtoiles()) P.enleveEtoiles(); if (on) { P.etoiles(); P.etoiles(); } } bijPose(); };

    /* ---- les gestes sur la vraie page ---- */
    const metEnt = k => { onglet("entete"); const v = $(`#lEnt .ent[data-k="${esc(k)}"]`); if (v) v.click(); else try { P.entete(k); } catch (e) {} pop(); remini(); revise(); };
    /* la forme de la photo : un style posé dans son site (la case et la carte ne bougent pas) */
    let formeOn = (window.FORMES_PHOTO && FORMES_PHOTO.depart) || "c1";   /* 28/11 nuit : la base = n° 1 Carré, sans cadre */
    /* 30/11 : elle revient → SA forme et SES effets (ceux enregistrés dans son site) */
    { const L = deco(), FP = window.FORMES_PHOTO; if (L) { const e = L.etat(); if (e.forme && FP && FP.liste.some(f => f.k === e.forme)) formeOn = e.forme; e.effets.forEach(k => bijOn.add(k)); } }
    const metForme = k => { formeOn = k; const FP = window.FORMES_PHOTO, L = deco(); if (!FP || !L) return; L.forme(k, FP.clip(k)); pop(); };
    setTimeout(() => metForme(formeOn), 300);
    const metPol = k => { try { P.police(k); } catch (e) {} pop(); [150, 500].forEach(t => setTimeout(() => { if (ouvert === "ecriture") surLeNom(); }, t)); };
    const revise = () => [250, 700].forEach(t => setTimeout(() => { if (ouvert) vise(ouvert); }, t));   /* l'en-tête change de taille : la caméra suit */
    const vraieCat = c => $(`#catF .catI[data-c="${esc(c)}"]`);
    const metFond = f => { onglet("fond"); let v = $(`#lFond .vg[data-f="${esc(f)}"]`); if (!v) { const t = vraieCat("Tous"); if (t) t.click(); v = $(`#lFond .vg[data-f="${esc(f)}"]`); }
      if (v) v.click(); else try { P.fond(f); P.assortir && P.assortir(); } catch (e) {} pop(); };

    /* ---- l'écran : « J'ai fini », la barre des 5 boutons, le panneau ---- */
    /* 29/11 soir (Marie : « je veux pas de nouveaux logos, tu mets juste l'original ») : le logo de loginail.fr (l'icône noire + LOGINAIL), comme sur l'accueil */
    { const lg = D.querySelector(".haut .logo"); if (lg) { lg.classList.add("sLogo"); lg.innerHTML = `<span>LOGINAIL</span>`;   /* 29/11 soir (Marie : « non, juste LOGINAIL, c'est tout ») */ } }
    /* 02/12 : la croix de l'appli (en haut à gauche) s'efface quand un écran plein s'ouvre par-dessus le studio (recadrer un fond, « Ta photo ») */
    { let vu = true; setInterval(() => { const v = !D.querySelector("#rec.on,#tpEdit.ouvert"); if (v !== vu) { vu = v; try { if (W.parent !== W) W.parent.postMessage({ loginail: "croix", vue: v }, "*"); } catch (e) {} } }, 250); }
    const fini = D.createElement("button"); fini.type = "button"; fini.id = "sFini"; fini.textContent = "J'ai fini";
    fini.onclick = () => { const p = $("#publier"); if (p) p.click(); }; D.body.appendChild(fini);
    const ret = D.createElement("button"); ret.type = "button"; ret.id = "sRet"; ret.setAttribute("aria-label", "Revenir en arrière"); ret.textContent = "‹";
    ret.onclick = () => { const a = $("#annul"); if (a && !a.disabled) { a.click(); setTimeout(majBoutons, 600); } }; D.body.appendChild(ret);
    setInterval(() => { const a = $("#annul"); ret.disabled = !a || a.disabled; }, 500);
    const lk = D.createElement("button"); lk.type = "button"; lk.id = "sLooks"; lk.innerHTML = "<b>✦</b> Looks"; lk.onclick = () => ouvre("look"); D.body.appendChild(lk);
    const BOUTONS = [["entete", "En-tête"], ["ecriture", "Écriture"], ["bijoux", "Effets"], ["fond", "Fond"], ["charms", "Charms"]];   /* 29/11 (Marie) : les effets juste après l'écriture (ils se posent sur la photo), puis le fond */   /* 28/11 soir (Marie) : En-tête, Écriture, Fond, Effets, Charms */   /* 28/11 (Marie) : les looks passent en haut, les bijoux ont leur bouton */
    const bar = D.createElement("div"); bar.id = "sBar";
    bar.innerHTML = BOUTONS.map(([k, n]) => `<button type="button" class="sB" data-k="${k}"><span class="rd"></span>${n}</button>`).join(""); D.body.appendChild(bar);
    const pan = D.createElement("div"); pan.id = "sPan";
    pan.innerHTML = `<div class="sH"><button type="button" class="sX" aria-label="Annuler">✕</button><button type="button" class="sPrev" aria-label="Avant">‹</button><b></b><button type="button" class="sNext" aria-label="Après">›</button><button type="button" class="sOk" aria-label="C'est bon">✓</button></div><div class="sCorps"></div><div class="sFlot"></div>`; D.body.appendChild(pan);
    const bulle = D.createElement("div"); bulle.id = "sBulle"; bulle.textContent = "Touche ce que tu veux changer"; D.body.appendChild(bulle);
    const ferme0 = () => bulle.classList.add("part"); setTimeout(ferme0, 5000);
    /* les boutons montrent ce qu'elle a déjà (comme Bitmoji) */
    /* les 5 ronds du bas : en noir et blanc, tous pareils (Marie : « le rond des en-têtes, il est pas beau […] on devrait tout mettre en noir et blanc ») */
    const ICO = {"entete": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#4F4643\" stroke-width=\"1.6\"><rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"3\"/><path d=\"M4 11h16\"/><circle cx=\"12\" cy=\"7\" r=\"1.6\"/></svg>", "fond": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#4F4643\" stroke-width=\"1.6\"><path d=\"M5 11l6-6 7 7-6 6z\"/><path d=\"M11 5L9 3\"/><path d=\"M19 15c0 2 1.5 3 1.5 4.3a1.5 1.5 0 01-3 0C17.5 18 19 17 19 15z\"/></svg>", "bijoux": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#4F4643\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M3.5 5c3.5 6 13.5 6 17 0\"/><circle cx=\"7.5\" cy=\"9.4\" r=\"1\"/><circle cx=\"12\" cy=\"10.6\" r=\"1\"/><circle cx=\"16.5\" cy=\"9.4\" r=\"1\"/><path d=\"M12 11.6v2.4\"/><path d=\"M12 14l2.4 2.6L12 20l-2.4-3.4z\"/></svg>", "charms": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#4F4643\" stroke-width=\"1.6\" stroke-linejoin=\"round\"><path d=\"M7 4h10l4 5-9 11L3 9z\"/><path d=\"M3 9h18M9 4l3 16 3-16\"/></svg>"};   /* 28/11 nuit (Marie : « il y avait 2 A, mais pas cette typographie-là ») : les icônes des onglets d'avant (colonne.js) */
    const majBoutons = () => { const rd = k => bar.querySelector(`.sB[data-k="${k}"] .rd`);
      /* 28/11 nuit (Marie choisit la 3 de emojis-sans-couleur.html) : les emojis de sa 6, tout en ROSE POUDRÉ, sur le rond beige */
      /* 28/11 nuit (Marie : « j'aime bien comment ça fait Écriture, mais le reste, c'est pas assez en dessin ») : 4 dessins pleins et ronds, vieux rose, comme le « Aa » */
      const DES = {"entete": "<svg viewBox=\"0 0 28 28\" width=\"30\" height=\"30\"><rect x=\"6\" y=\"2.5\" width=\"16\" height=\"23\" rx=\"4.5\" fill=\"#B97A8E\"/><rect x=\"8.6\" y=\"5.6\" width=\"10.8\" height=\"8.6\" rx=\"2.4\" fill=\"#fff\"/><rect x=\"9.8\" y=\"16.6\" width=\"8.4\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\"/><rect x=\"11.2\" y=\"20.4\" width=\"5.6\" height=\"2\" rx=\"1\" fill=\"#fff\" opacity=\".8\"/></svg>", "fond": "<svg viewBox=\"0 0 28 28\" width=\"30\" height=\"30\"><rect x=\"3\" y=\"3\" width=\"22\" height=\"22\" rx=\"6\" fill=\"#B97A8E\"/><g fill=\"#fff\"><circle cx=\"9\" cy=\"9\" r=\"2.2\"/><circle cx=\"19\" cy=\"9\" r=\"2.2\"/><circle cx=\"14\" cy=\"14\" r=\"2.2\"/><circle cx=\"9\" cy=\"19\" r=\"2.2\"/><circle cx=\"19\" cy=\"19\" r=\"2.2\"/></g></svg>", "bijoux": "<svg viewBox=\"0 0 28 28\" width=\"30\" height=\"30\" fill=\"#B97A8E\"><path d=\"M11 3.5c.8 5.2 2.3 6.7 7.5 7.5-5.2.8-6.7 2.3-7.5 7.5-.8-5.2-2.3-6.7-7.5-7.5 5.2-.8 6.7-2.3 7.5-7.5z\"/><path d=\"M20.5 15c.5 3 1.3 3.8 4.3 4.3-3 .5-3.8 1.3-4.3 4.3-.5-3-1.3-3.8-4.3-4.3 3-.5 3.8-1.3 4.3-4.3z\"/></svg>", "charms": "<svg viewBox=\"0 0 28 28\" width=\"30\" height=\"30\"><circle cx=\"14\" cy=\"5\" r=\"2.6\" fill=\"none\" stroke=\"#B97A8E\" stroke-width=\"2.2\"/><path d=\"M14 25s-9-5.6-9-12.2A5.2 5.2 0 0 1 14 9.6a5.2 5.2 0 0 1 9 3.2C23 19.4 14 25 14 25z\" fill=\"#B97A8E\"/><path d=\"M9.8 12.6a2.6 2.6 0 0 1 2.6-1.8\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".85\"/></svg>"};
      ["entete", "fond", "bijoux", "charms"].forEach(k => { rd(k).className = "rd"; rd(k).innerHTML = DES[k]; });
      let fb = "'Cherry Bomb One'"; try { fb = P.famille("bonbon").replace(/"/g, "'"); } catch (x) {}
      rd("ecriture").className = "rd"; rd("ecriture").innerHTML = `<span class="aa" style="font-family:${fb};color:#B97A8E;font-size:20px">Aa</span>`; };
    const majBoutons0 = () => { const rd = k => bar.querySelector(`.sB[data-k="${k}"] .rd`);
      const bj = BIJ.find(([k]) => bijOn.has(k)); rd("bijoux").className = "rd nacre"; rd("bijoux").innerHTML = EB && bj ? EB.ic(bj[0]) : `<span class="aa" style="color:#fff">+</span>`;
      const e = entNow(); rd("entete").innerHTML = IE && GARDE_ENT.includes(e) ? IE.svg(e, "frenchnude") : (IE ? IE.svg("cadre", "frenchnude") : "");
      const v = $("#lFond .vg.on"), i = idxF(fondNow()); rd("fond").innerHTML = `<i class="vi">${v ? v.innerHTML : (i >= 0 ? P.vignetteFond(i) : "")}</i>`;
      let ff = ""; try { ff = P.famille(polNow()); } catch (x) {} rd("ecriture").innerHTML = `<span class="aa" style="font-family:${ff.replace(/"/g, "'")}">Aa</span>`;
      const po = P.poses ? P.poses() : []; rd("charms").innerHTML = po.length ? `<img src="${mini0(po[0])}" alt="">` : `<span class="aa">💎</span>`; };
    setTimeout(majBoutons, 300);   /* 29/11 soir : plus refaits toutes les 2,5 s (ils ne changent pas) — ça faisait de petits à-coups */

    /* ---- ouvrir / garder / annuler ---- */
    let ouvert = "", snap = null;
    const corps = pan.querySelector(".sCorps"), titre = pan.querySelector(".sH b");
    const HAUT = { look: 290, entete: 290, fond: 290, ecriture: 290, bijoux: 290, charms: 290 };   /* 28/11 nuit (Marie) : tout s'ouvre à la même hauteur */
    const TITRES = { look: ["Les looks", "Un toucher : tout ton site change"], entete: ["Ton en-tête", "Touche pour essayer"], fond: ["Ton fond", "Touche pour essayer"], ecriture: ["Ton écriture", "Touche pour essayer"], bijoux: ["Tes effets", "Touche = posé · retouche = enlevé"]   /* 28/11 nuit (Marie : « charms et bijoux, c'est un peu la même chose, en nom ») : « Bijoux » devient « Effets » */, charms: ["Tes charms", "Touche = posé · puis tire son rond ↻"] };
    const ORDRE = ["entete", "ecriture", "bijoux", "fond", "charms"];
    let pages = null, attenteP = 0;
    const prev = pan.querySelector(".sPrev"), next = pan.querySelector(".sNext");
    const arrive = (k, force) => { if (!force && ouvert === k) return; if (k !== "look") dernierPan = k; if (k !== "charms" && W.__kSort) W.__kSort(); ouvert = k; pan.dataset.o = k; R.classList.toggle("sCh", k === "charms"); titre.innerHTML = `${TITRES[k][0]}<small>${TITRES[k][1]}</small>`;
      const i = ORDRE.indexOf(k); prev.disabled = i <= 0; next.textContent = "›"; next.style.visibility = i === ORDRE.length - 1 ? "hidden" : "";   /* 29/11 (Marie : « je veux pas de valider ») : plus de ✓ */
      corps.querySelectorAll(".sPts i").forEach((x, j) => x.classList.toggle("on", j === i));
      if (k === "fond" || k === "charms") onglet(k);
      const T0 = $("#tel"); if (T0) { T0.classList.remove("sBond"); void T0.offsetWidth; T0.classList.add("sBond"); }
      if (vise(k)) [200, 700].forEach(t => setTimeout(() => { if (ouvert === k) vise(k); }, t)); else poseTel(); };
    const construitPages = () => { corps.innerHTML = `<div class="sPages">${ORDRE.map(k => `<div class="sPage" data-k="${k}"></div>`).join("")}</div><div class="sPts">${ORDRE.map(() => "<i></i>").join("")}</div>`;
      pages = corps.querySelector(".sPages");
      ORDRE.forEach(k => { try { VUES[k](pages.querySelector(`.sPage[data-k="${k}"]`)); } catch (e) { console.warn(e); } });
      { const fl = pan.querySelector(".sFlot"); fl.innerHTML = ""; const rd = pages.querySelector(".ePal") || pages.querySelector(".eRond"), sw = pages.querySelector(".eSw");   /* 14/12 soir : hors du panneau */
        if (rd) { const w = rd.parentElement; fl.appendChild(rd); if (w && w.classList.contains("eCoul")) w.remove(); } if (sw) fl.appendChild(sw); }
      /* le pouce glisse : on arrive sur le panneau qui s'arrête au milieu */
      pages.addEventListener("scroll", () => { clearTimeout(attenteP); attenteP = setTimeout(() => { if (!R.classList.contains("sOuv")) return;   /* 29/11 : panneau refermé → ce défilement ne rouvre rien (la caméra revenait) */ const i = Math.round(pages.scrollLeft / pages.clientWidth); if (vers >= 0 && i !== vers) return; vers = -1; if (ORDRE[i]) arrive(ORDRE[i]); }, 110); }, { passive: true }); };
    /* 29/11 (Marie : « 0 bug ») : touchées vite, les flèches suivent (on retient le panneau visé, le titre change tout de suite) */
    let vers = -1;
    const va = (k, lisse) => { const i = ORDRE.indexOf(k); if (i < 0 || !pages) return; vers = i; pages.scrollTo({ left: i * pages.clientWidth, behavior: lisse ? "smooth" : "auto" }); if (lisse) arrive(k); };
    const ici = () => vers >= 0 ? vers : ORDRE.indexOf(ouvert);
    prev.onclick = () => { const i = ici(); if (i > 0) va(ORDRE[i - 1], true); };
    next.onclick = () => { const i = ici(); if (i < ORDRE.length - 1) va(ORDRE[i + 1], true); };
    const fermeur = D.createElement("div"); fermeur.id = "sFermer"; fermeur.onclick = () => ferme(); D.body.appendChild(fermeur);   /* toucher son site au-dessus = on referme */
    /* 08/12 : sur Charms, toucher autour du téléphone ne referme plus non plus (l'écran ne doit pas bouger) */
    const ouvre = k => { ferme0(); clearTimeout(tRange); R.classList.remove("sRepos", "sRange");
      if (k !== "look") { pan.classList.remove("sSeul"); R.style.setProperty("--panH", HAUT[k] + "px");
        if (!pages || !corps.querySelector(".sPages")) construitPages();
        R.classList.add("sOuv"); W.requestAnimationFrame(() => { va(k, false); arrive(k, true); }); remini(); return; }
      pan.classList.add("sSeul"); pages = null; ouvert = k; snap = { forme: formeOn, ent: entNow(), pol: polNow(), fond: fondNow(), poses: (P.poses ? P.poses() : []).slice(), bij: new Set(bijOn) };
      R.style.setProperty("--panH", HAUT[k] + "px"); titre.innerHTML = `${TITRES[k][0]}<small>${TITRES[k][1]}</small>`;
      const T0 = $("#tel"); if (T0) { T0.classList.remove("sBond"); void T0.offsetWidth; T0.classList.add("sBond"); }
      if (vise(k)) [200, 700].forEach(t => setTimeout(() => { if (ouvert === k) vise(k); }, t)); else poseTel();
      corps.innerHTML = ""; try { VUES[k](corps); } catch (e) { console.warn(e); corps.innerHTML = `<p class="sVide">Oups, ça n'a pas marché. Ferme et réessaie.</p>`; } R.classList.add("sOuv"); remini(); };
    /* la place du téléphone : la même tout le temps, celle de l'étape Bijoux (on voit l'en-tête, le nom, le bouton ; le bas est sous le panneau) */
    const CAM = ["entete", "ecriture", "fond", "bijoux"];
    /* 29/11 (Marie : « quand tout est fermé, le téléphone plus grand et plus au milieu […] un joli mock-up design en 3D […] pas un truc qui saute ») */
    const poseTel = () => { if (CAM.includes(ouvert)) return; const T0 = $("#tel"), sc = $("#scene"); if (!T0 || !sc) return; const cs = W.getComputedStyle(sc);
      if (!ouvert) { const H = T0.offsetHeight, L = T0.offsetWidth; if (!H) return; const top0 = sc.getBoundingClientRect().top + parseFloat(cs.paddingTop);
        const bar = $("#sBar"), hautZ = 64, basZ = W.innerHeight - (bar ? bar.offsetHeight : 98) - 22,   /* la hauteur de la barre (pas sa place : elle glisse quand un panneau se ferme) */ z = Math.min((basZ - hautZ) / H, (W.innerWidth - 64) / L, 1.6);
        R.style.setProperty("--sZ", z.toFixed(3)); R.style.setProperty("--sY", Math.round(hautZ + (basZ - hautZ - H * z) / 2 - top0) + "px"); R.classList.add("sRepos"); return; }
      R.classList.remove("sRepos");
      const top0 = sc.getBoundingClientRect().top + parseFloat(cs.paddingTop), H = T0.offsetHeight; if (!H) return;
      const haut = Math.max(52, top0 - 8), bas = W.innerHeight - HAUT.bijoux - 10, z = Math.max(.6, Math.min(1, (bas - haut) / (H * .82)));
      R.style.setProperty("--sZ", z.toFixed(3)); R.style.setProperty("--sY", Math.round(haut - top0) + "px"); };
    /* il est posé AVANT d'apparaître : pas de saut au chargement */
    /* 29/11 : pincer ne zoome jamais l'écran (sinon impossible de poser un charm) — Safari ignore « user-scalable=no » */
    const sansZoom = doc => { if (!doc || doc._sansZoom) return; doc._sansZoom = true; ["gesturestart", "gesturechange", "gestureend"].forEach(t => doc.addEventListener(t, e => e.preventDefault(), { passive: false }));
      try { const st = doc.createElement("style"); st.textContent = "html,body{touch-action:pan-x pan-y;-webkit-text-size-adjust:100%}"; doc.head.appendChild(st); } catch (e) {} };
    sansZoom(D); try { sansZoom(W.parent && W.parent.document); } catch (e) {} setInterval(() => { try { sansZoom(P.D); } catch (e) {} }, 800);
    new W.MutationObserver(() => { if (!ouvert) poseTel(); }).observe($("#tel"), { attributes: true, attributeFilter: ["style"] });
    /* 30/11 : l'appli ouvre directement le bon panneau (?onglet=entete|ecriture|effets|fond|charms) */
    { let ouvreA = null; try { ouvreA = { effets: "bijoux" }[new URLSearchParams(W.location.search).get("onglet")] || new URLSearchParams(W.location.search).get("onglet"); } catch (e) {} if (!ORDRE.includes(ouvreA)) ouvreA = null;
      if (ouvreA) { const tA = setInterval(() => { if (!R.classList.contains("sPret")) return; clearInterval(tA); setTimeout(() => { const b = $(`.sB[data-k="${ouvreA}"]`); if (b) b.click(); }, 450); }, 100); } }
    /* 30/11 : son site a déjà un fond → on ne le change JAMAIS en ouvrant (Cerises disco = seulement pour un site sans fond) */
    try { if (P.W.eval("typeof BR!=='undefined'&&BR&&BR.fond||''")) R._fondD = 1; } catch (e) {}
    const fondDepart = (n = 0) => { if (R._fondD) return; try { if (fondNow() === "Cerises disco") { R._fondD = 1; return; } metFond("Cerises disco"); } catch (e) {}
      if (n < 40) setTimeout(() => fondDepart(n + 1), 150); };
    const pret = (n = 0) => { fondDepart(); const T0 = $("#tel"); poseTel(); if (T0 && T0.offsetHeight > 100) setTimeout(() => R.classList.add("sPret"), 60); else if (n < 60) setTimeout(() => pret(n + 1), 80); else R.classList.add("sPret"); };
    setTimeout(pret, 20); [400, 1200].forEach(t => setTimeout(poseTel, t)); W.addEventListener("resize", () => setTimeout(poseTel, 120));
    /* la « caméra » de l'écriture : le téléphone monte et grandit pour que son NOM soit au milieu de ce qu'on voit */
    const surLeNom = () => { const T0 = $("#tel"), sc = $("#scene"), f = $("#site"); if (!T0 || !sc || !f) return false;
      let h1 = null; try { h1 = P.D.querySelector('.ecran:not([data-rideau]) [data-s="accueil"] h1') || P.D.querySelector(".ecran:not([data-rideau]) h1"); } catch (e) {} if (!h1) return false;
      const m = /scale\(([\d.]+)\)/.exec(f.style.transform || ""), kS = m ? +m[1] : 1, r = h1.getBoundingClientRect(), yTel = (r.top + r.height / 2) * kS;
      const cs = W.getComputedStyle(sc), top0 = sc.getBoundingClientRect().top + parseFloat(cs.paddingTop), z = 1.08;
      const yc = (58 + (W.innerHeight - HAUT.ecriture)) / 2; R.style.setProperty("--sZ", z.toFixed(3)); R.style.setProperty("--sY", Math.round(yc - top0 - z * yTel) + "px"); return true; };
    /* la caméra : le téléphone avance sur ce qu'elle change — En-tête : tout le haut de son site ; Effets : la photo ; Fond : tout l'écran ; Écriture : son nom */
    const vise = k => { if (k === "ecriture") return surLeNom(); if (!CAM.includes(k)) return false;
      const T0 = $("#tel"), sc = $("#scene"), f = $("#site"); if (!T0 || !sc || !f) return false;
      const m = /scale\(([\d.]+)\)/.exec(f.style.transform || ""), kS = m ? +m[1] : 1; let yTop = 0, yBot = T0.offsetHeight;
      if (k !== "fond") { let el = null; try { const h = P.D.querySelector('.ecran:not([data-rideau]) [data-s="accueil"]'); el = (h && (h.querySelector(".wx-cad") || h.querySelector(".he-ph"))) || h; } catch (e) {}   /* En-tête et Effets : la caméra va sur la PHOTO seulement (Marie : « uniquement là où il y a l'en-tête ») */
        if (!el) return false; const r = el.getBoundingClientRect(); yTop = Math.max(0, r.top * kS); yBot = Math.min(T0.offsetHeight, r.bottom * kS); }
      const cs = W.getComputedStyle(sc), top0 = sc.getBoundingClientRect().top + parseFloat(cs.paddingTop);
      const vT = 62, vB = W.innerHeight - HAUT[k] - 8, h = Math.max(40, yBot - yTop), z = Math.max(.45, Math.min(1.1, (vB - vT) * .96 / h));
      R.style.setProperty("--sZ", z.toFixed(3)); R.style.setProperty("--sY", Math.round((vT + vB) / 2 - top0 - z * (yTop + h / 2)) + "px"); return true; };
    let tRange = 0;
    const ferme = () => { clearTimeout(tRange); tRange = setTimeout(() => { if (!R.classList.contains("sOuv")) R.classList.add("sRange"); }, 380); if (W.__kSort) W.__kSort(); ouvert = ""; poseTel(); [120, 360, 620].forEach(t => setTimeout(() => { if (!ouvert) poseTel(); }, t)); if (pan.classList.contains("sSeul")) { corps.innerHTML = ""; pages = null; } R.classList.remove("sOuv"); remini(); setTimeout(majBoutons, 400); };
    const annule = () => { const s = snap; if (!s) return ferme();
      if (s.ent && entNow() !== s.ent) metEnt(s.ent);
      if (s.forme && formeOn !== s.forme) metForme(s.forme);
      if (s.pol && polNow() !== s.pol) metPol(s.pol);
      if (s.fond && fondNow() !== s.fond) metFond(s.fond);
      try { const now = P.poses(); now.filter(n => !s.poses.includes(n)).forEach(n => P.charm(n)); s.poses.filter(n => !now.includes(n)).forEach(n => P.charm(n)); } catch (e) {}
      BIJ.forEach(([k]) => { if (bijOn.has(k) !== s.bij.has(k)) bijMet(k, s.bij.has(k)); });
      ferme(); };
    /* 29/11 soir (Marie : « quand elle met le pouce vers le bas, ça ferme le truc […] et qu'on puisse le relever, en le levant ça ouvre l'en-tête ») */
    { const tb = D.createElement("i"); tb.className = "sPoi sPoiB"; bar.prepend(tb); }
    let dernierPan = "entete", tireB = null;
    bar.addEventListener("pointerdown", e => { tireB = { y: e.clientY, t: Date.now(), fait: false }; try { bar.setPointerCapture(e.pointerId); } catch (x) {} });
    bar.addEventListener("pointermove", e => { if (!tireB || tireB.fait) return; const dy = e.clientY - tireB.y; if (dy < -28) { tireB.fait = true; ouvre(dernierPan); } });
    ["pointerup", "pointercancel"].forEach(t => bar.addEventListener(t, () => { setTimeout(() => { tireB = null; }, 0); }));
    bar.addEventListener("click", e => { if (tireB && tireB.fait) return; const b = e.target.closest(".sB"); if (b) ouvre(b.dataset.k); });
    { const poignee = D.createElement("i"); poignee.className = "sPoi"; pan.prepend(poignee);
      let g = null;
      const zone = e => !!(e.target.closest && (e.target.closest(".sPoi") || (e.target.closest(".sH") && !e.target.closest("button"))));
      pan.addEventListener("pointerdown", e => { if (!zone(e) || pan.classList.contains("sSeul")) return; g = { y: e.clientY, t: Date.now(), dy: 0, id: e.pointerId }; try { pan.setPointerCapture(e.pointerId); } catch (x) {} pan.style.transition = "none"; });
      pan.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id) return; g.dy = Math.max(0, e.clientY - g.y); pan.style.transform = `translateY(${g.dy}px)`; });
      const lache = e => { if (!g || (e && e.pointerId !== g.id)) return; const v = g.dy / Math.max(1, Date.now() - g.t), ferm = g.dy > 80 || (g.dy > 24 && v > .5); g = null;
        pan.style.transition = ""; pan.style.transform = ""; if (ferm) ferme(); };
      pan.addEventListener("pointerup", lache); pan.addEventListener("pointercancel", lache); }
    pan.querySelector(".sOk").onclick = ferme; pan.querySelector(".sX").onclick = annule;

    /* ---- le DÉFILÉ EN VEDETTE (en-têtes, écritures) : celle du milieu en grand devant, les autres plus petites derrière, de biais ;
       on glisse vite, le site suit (160 ms après l'arrêt) ---- */
    const defile = (T, cle, actuel, applique, nomDe) => { const its = [...T.querySelectorAll(".cfI")], nom = T.parentElement.querySelector(".cfNom");
      let centre = "", attente = 0, raf = 0;
      const dessine = () => { raf = 0; const tc = T.scrollLeft + T.clientWidth / 2; let best = null, bd = 1e9;
        its.forEach(b => { const d = (b.offsetLeft + b.offsetWidth / 2 - tc) / b.offsetWidth, a = Math.min(Math.abs(d), 2.4);
          b.style.transform = `translateX(${(-d * 26).toFixed(1)}px) rotateY(${Math.max(-50, Math.min(50, -d * 34)).toFixed(1)}deg) scale(${(1 - a * .2).toFixed(3)})`;
          b.style.opacity = (1 - a * .3).toFixed(2); b.style.zIndex = 20 - Math.round(a * 5);
          if (Math.abs(d) < bd) { bd = Math.abs(d); best = b; } });
        if (best && best.dataset[cle] !== centre) { centre = best.dataset[cle]; if (nom) nom.innerHTML = `${nomDe(centre)}<small>${its.indexOf(best) + 1} sur ${its.length}</small>`; }
        clearTimeout(attente); attente = setTimeout(() => { if (centre && centre !== actuel()) applique(centre); }, 160); };
      T.addEventListener("scroll", () => { if (!raf) raf = W.requestAnimationFrame(dessine); }, { passive: true });
      const vers = (b, lisse) => T.scrollTo({ left: b.offsetLeft - (T.clientWidth - b.offsetWidth) / 2, behavior: lisse ? "smooth" : "auto" });
      its.forEach(b => b.addEventListener("click", () => vers(b, true)));
      W.requestAnimationFrame(() => { const b = its.find(x => x.dataset[cle] === actuel()) || its[0]; if (!b) return; centre = b.dataset[cle]; vers(b, false); dessine(); clearTimeout(attente); }); };

    /* ---- les panneaux ---- */
    const VUES = {
      /* EN-TÊTE : le défilé en vedette */
      /* 28/11 nuit (Marie) : UNE en-tête (Photo encadrée, sa capture) ; on fait défiler les FORMES de la photo — la carte du bas ne bouge jamais */
      /* 28/11 soir (Marie : « je veux la même chose que tes effets ») : En-tête en GRILLE — chaque case montre la forme de sa photo + son nom */
      entete: c => { const FP = window.FORMES_PHOTO, CE = window.CENT_ENTETES; if (FP && CE) { const entLook = entNow() && entNow() !== "cadre" ? entNow() : (W.__entLook || "");
          /* les cases montrent SA photo (celle de son site), plus une photo d'exemple */
          let PH = (P.photoUne && P.photoUne()) || new URL("../loginail-site/exemple-dilerna/beige-coffin.webp", D.baseURI).href;
          const forme = k => { const e = CE.liste[+k.slice(1) - 1]; if (!e) return ""; const id = "hf" + k;
            return `<svg viewBox="5 8 50 60" width="44" height="52"><defs><clipPath id="${id}"><path d="${e.d}"${e.rot ? ` transform="rotate(${e.rot} 30 38)"` : ""}/></clipPath></defs><image href="${PH}" x="0" y="4" width="60" height="66" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/></svg>`; };
          /* 29/11 (Marie : « le premier carré, un petit plus, pour qu'elle mette sa photo à elle ») : 1re case « + Ta photo » → les photos de son iPhone */
          const plus = `<label class="bT hT hPlus"><input type="file" accept="image/*" hidden><span class="hPv" style="background-image:url('${PH}')"><b>+</b></span>Ta photo</label>`;
          const NOMS_ENT = { bandeau: "Bandeau", bulles: "Photo ronde", live: "En direct", xreac: "Réactions", coeurparticules: "Cœur d'étincelles", xcollier: "Collier de perles", xscint: "Scintillement", xperlecoeur: "Perles et charms", xperles: "Rideau de perles", hsans: "Sans carré", harche: "Arche", wcachet2: "Cachet" };
          const bandeau = "";   /* 29/11 soir (Marie : « enlève bandeau ») */
          const duLook = entLook && entLook !== "bandeau" ? `<button type="button" class="bT hT hLook${entNow() === entLook ? " on" : ""}" data-look="${entLook}"><span class="hPv hLk">♥</span>${NOMS_ENT[entLook] || "Celle du look"}<i class="ok">✓</i></button>` : "";
          c.innerHTML = `<div class="sVue"><div class="sGr bGr hG">${plus}${duLook}${FP.liste.map(f => `<button type="button" class="bT hT${entNow() === "cadre" && f.k === formeOn ? " on" : ""}" data-k="${f.k}">${forme(f.k)}${f.nom.replace(/^\d+ · /, "")}<i class="ok">✓</i></button>`).join("")}${bandeau}</div></div>`;
          const g = c.querySelector(".hG");
          g.querySelector(".hPlus input").addEventListener("change", async e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return;
            const pv = g.querySelector(".hPv"); pv.classList.add("charge"); let n = 0; try { n = await P.litPhotos([f]); } catch (x) {}
            setTimeout(() => { pv.classList.remove("charge"); const u = (P.photoUne && P.photoUne()) || ""; if (!n || !u) { const bu = D.getElementById("bulle"); if (bu) { bu.textContent = "Oups, cette photo n'a pas marché : essaie une autre"; bu.classList.add("on"); setTimeout(() => bu.classList.remove("on"), 2600); } return; }
              PH = u; pv.style.backgroundImage = `url('${u}')`; g.querySelectorAll(".hT image").forEach(im => im.setAttribute("href", u));
              pv.closest(".hPlus").animate([{ transform: "scale(.9)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" }); pop(); revise();
              const bu = D.getElementById("bulle"); if (bu) { bu.textContent = "Ta photo est posée : choisis sa forme"; bu.classList.add("on"); setTimeout(() => bu.classList.remove("on"), 2400); } }, 450); });
          g.addEventListener("click", e => { const b = e.target.closest(".hT"); if (!b || b.classList.contains("hPlus")) return; ferme0();
            if (b.classList.contains("hEnt")) { metEnt(b.dataset.ent); g.querySelectorAll(".hT").forEach(x => x.classList.toggle("on", x === b)); popT(b); revise(); return; }
            if (b.classList.contains("hLook")) { metEnt(b.dataset.look); g.querySelectorAll(".hT").forEach(x => x.classList.toggle("on", x === b)); popT(b); revise(); return; }
            if (entNow() !== "cadre") metEnt("cadre"); metForme(b.dataset.k); g.querySelectorAll(".hT").forEach(x => x.classList.toggle("on", x === b)); popT(b); revise(); }); return; }
        if (FP) { if (entNow() !== "cadre") metEnt("cadre");
          c.innerHTML = `<div class="sVue"><div class="cfT">${FP.liste.map(f => `<button type="button" class="cfI" data-k="${f.k}" aria-label="${f.nom}">${FP.svg(f.k)}</button>`).join("")}</div><div class="cfNom"></div></div>`;
          defile(c.querySelector(".cfT"), "k", () => formeOn, metForme, k => (FP.liste.find(f => f.k === k) || {}).nom || ""); return; }
        onglet("entete"); const L = GARDE_ENT.map(k => IE.liste.find(e => e.cle === k)).filter(Boolean);
        c.innerHTML = `<div class="sVue"><div class="cfT">${L.map(e => `<button type="button" class="cfI" data-k="${e.cle}" aria-label="${e.nom}">${IE.svg(e.cle, "frenchnude")}</button>`).join("")}</div><div class="cfNom"></div></div>`;
        defile(c.querySelector(".cfT"), "k", entNow, metEnt, k => (L.find(e => e.cle === k) || {}).nom || ""); },

      /* FOND (28/11 soir, Marie : « les fonds, pareil [que les effets], qu'il y en ait 9, c'est beaucoup plus visible direct ») :
         une grille de 3 × 3 bien visible, le haut de la rangée suivante dépasse ; on glisse vers le bas ; plus de catégories d'abord */
      fond: c => { onglet("fond"); const t = vraieCat("Tous"); if (t) t.click();
        /* 14/12 (Marie : « faut trier les fonds en haut ») : le tri n'est plus caché derrière les 3 petits traits en bas à droite ; une ligne en haut, comme les charms :
           Populaires (l'ordre de départ : les vedettes d'abord) · Couleurs · Thèmes ; un toucher = tous les fonds se rangent (le classement d'avant ne change pas) */
        c.innerHTML = `<div class="sVue"><div class="fTri">${[["", "Populaires"], ["coul", "Couleurs"], ["theme", "Thèmes"]].map(([v, n]) => `<button type="button" data-v="${v}"${v ? "" : ' class="on"'}>${n}</button>`).join("")}</div><div class="sGr g9 fG"></div></div>`; const g = c.querySelector(".fG");
        const marque = () => g.querySelectorAll(".fT").forEach(b => b.classList.toggle("on", b.dataset.f === fondNow()));
        setTimeout(() => { const L = $$("#lFond .vg[data-f]").filter(v => W.getComputedStyle(v).display !== "none");   /* 28/11 soir (Marie : « on voit tous les fonds ? ») : TOUS (484), plus de limite à 300 */
          g.innerHTML = L.map(v => `<button type="button" class="fT" data-f="${v.dataset.f.replace(/"/g, "&quot;")}" aria-label="${v.dataset.f.replace(/"/g, "&quot;")}"><i class="vi">${v.innerHTML}</i></button>`).join(""); marque(); }, 220);
        /* 28/11 soir · OUTIL « TRIER ET RECADRER LES FONDS » (Marie : « un outil pour choisir les fonds, ce que je garde et ce que je garde pas […]
           le premier fond, un nounours en grand, c'est éclaté, il faut que je te dise comment on le met […] 500, ça fait beaucoup »).
           Un fond à la fois, en grand : elle bouge le motif au doigt, le rend plus petit ou plus grand, puis « ♥ Garder » ou « ✕ Enlever » → le suivant.
           Tout reste sur son téléphone (clé lgnTriFonds) ; « Envoyer à Claude » donne un texte à coller. */
        /* 30/11 (en ligne) : le tri de Marie (tri-fonds-marie.js) vaut pour toutes ; l'outil de tri est retiré */
        const F0 = window.TRI_FONDS || { reg: {}, tri: {} }, ST = { reg: Object.assign({}, F0.reg), tri: Object.assign({}, F0.tri) }, enTri = false;
        /* le recadrage = la taille du motif (% de la case) et sa place ; sans réglage, la case garde son dessin d'origine */
        /* deux sortes de carrés : une IMAGE qui se répète (on change sa taille et sa place) ou un DESSIN fait de morceaux (oursons qui tombent…) :
           là on agrandit la case « en coulisse » puis on la réduit → les morceaux deviennent plus petits et on en voit plus */
        const estDessin = t => [...t.children].some(c => !c.classList.contains("mir"));
        const PROPS = ["background-size", "background-position", "background-repeat", "transform", "transform-origin", "--kz", "--px", "--py"];
        const pose = (vi, r) => { const t = vi && vi.querySelector(".tuile"); if (!t) return;
          PROPS.forEach(q => t.style.removeProperty(q)); if (t.dataset.o0) t.setAttribute("style", t.dataset.o0); else t.dataset.o0 = t.getAttribute("style") || "";
          if (!r) { const o0 = t.querySelector(":scope>.mir"); if (o0) o0.remove(); return; } const [x, y, z] = r, k = z / 100, im = (k2, v) => t.style.setProperty(k2, v, "important");
          /* 29/11 (Marie : « je veux pas que ça fasse un trait comme ça ») : une IMAGE ne se répète plus (les copies côte à côte faisaient des traits) :
             on l'agrandit seulement (jamais plus petite que la case) et on choisit quelle partie on voit */
          /* 29/11 (Marie : « j'arrive pas à aller en arrière […] mais je veux pas un trait ») : on peut de nouveau la rendre plus petite, SANS la répéter :
             l'image rapetisse au milieu, et tout autour, c'est la couleur du fond (pas de copie côte à côte = pas de trait) */
          const vi2 = t.closest(".vi"); if (vi2) vi2.style.removeProperty("background-color"); const old = t.querySelector(":scope>.mir"); if (old) old.remove();
          /* 29/11 (Marie : « remets-moi comme avant, c'est pas grave ») : une image plus petite = elle se répète, comme au début */
          if (!estDessin(t)) { im("background-size", `${z}% auto`); im("background-position", `${x}% ${y}%`); im("background-repeat", "repeat"); return; }
          /* un dessin : la taille de chaque morceau (--kz) et la place de l'ensemble (--px, --py) */
          t.style.setProperty("--kz", k); t.style.setProperty("--px", x); t.style.setProperty("--py", y); };
        const tous = () => [...g.querySelectorAll(".fT")];
        const habille = () => g.querySelectorAll(".fT").forEach(b => { const n = b.dataset.f; pose(b.querySelector(".vi"), ST.reg[n]); b.classList.toggle("garde", ST.tri[n] === "g" && enTri); b.classList.toggle("enleve", ST.tri[n] === "e"); b.classList.toggle("cache", ST.tri[n] === "e" && !enTri); });
        setTimeout(habille, 260);
        /* 29/11 · FILTRES « 3 petits traits » (Marie : « à la place de “Quitter le tri”, 3 petits traits pour que les filles puissent trier elles-mêmes,
           par couleur, par je sais pas quoi d'autre […] rapide, simple, efficace ») : une couleur et/ou un style, la grille se réduit tout de suite */
        const TEINTE = W.TEINTES_FONDS || {};
        const famCoul = hex => { const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(hex || ""); if (!m) return "";
          const [r, gg, b2] = [m[1], m[2], m[3]].map(x => parseInt(x, 16) / 255), mx = Math.max(r, gg, b2), mn = Math.min(r, gg, b2), l = (mx + mn) / 2, d = mx - mn;
          const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1)); let h = 0;
          if (d) { h = mx === r ? ((gg - b2) / d) % 6 : mx === gg ? (b2 - r) / d + 2 : (r - gg) / d + 4; h = (h * 60 + 360) % 360; }
          if (l < .22 && !(sat > .45 && l > .07)) return "noir"; if (l > .86 && sat < .5) return "blanc";
          if (h >= 48 && h < 80 && (l < .5 || sat < .4)) return "vert"; if (sat < .22) return l > .6 ? "blanc" : l < .35 ? "noir" : "beige";
          if (h >= 15 && h < 48 && (sat < .55 || l < .5)) return "beige";
          if (h < 12 || h >= 330) return l > .62 ? "rose" : "rouge"; if (h >= 290) return l > .55 ? "rose" : "violet";
          if (h < 48) return "jaune"; if (h < 70) return "jaune"; if (h < 165) return "vert"; if (h < 255) return "bleu"; return "violet"; };
        /* la couleur écrite dans le nom passe d'abord (« … sur jaune » = la couleur du fond derrière le motif), sinon la couleur moyenne mesurée */
        const MOTC = [["vert", /vert|émeraude|sapin|olive|menthe|pistache|kaki|sauge|anis|forêt/], ["bleu", /bleu|marine|indigo|turquoise|azur|cobalt|pervenche/], ["violet", /lilas|lavande|violet|prune|mauve|aubergine/],
          ["rouge", /rouge|rubis|bordeaux|corail|carmin/], ["rose", /rose|fuchsia|framboise|poudré/], ["jaune", /jaune|citron|moutarde|beurre|doré|or/], ["noir", /noir|charbon|nuit|ébène/],
          ["blanc", /blanc|ivoire|crème|nacre/], ["beige", /beige|sable|lin|chocolat|marron|café|caramel|camel|champagne|terracotta/]];
        const coulDe = n => { const t = n.toLowerCase(), sur = /sur (?:fond )?([^,·]+)$/.exec(t); for (const part of [sur && sur[1], t]) { if (!part) continue;
            let best = null, at = 1e9; MOTC.forEach(([k, re]) => { const m = re.exec(part); if (m && m.index < at) { at = m.index; best = k; } }); if (best) return best; }
          return famCoul(TEINTE[n]); };
        const COULEURS = [["rose", "Rose", "#F2A7C0"], ["rouge", "Rouge", "#C8323C"], ["violet", "Lilas", "#B79BE8"], ["bleu", "Bleu", "#7FA6E0"], ["vert", "Vert", "#7DBF8E"],
          ["jaune", "Jaune", "#F3CF5A"], ["beige", "Beige", "#D8BFA3"], ["blanc", "Blanc", "#FFFFFF"], ["noir", "Noir", "#1E1C1B"]];
        const STYLES = [["bouge", "Qui bougent"], ["uni", "Unis"], ["motif", "Motifs"], ["fleur", "Fleurs"], ["animal", "Animaux"], ["gourmand", "Gourmands"], ["brille", "Brillants"], ["fete", "Fêtes"]];
        const MOTS = { uni: /^uni |rose poudré|dégradé/i, motif: /damier|vichy|pois|rayure|quadrillage|carreau|losange|géométrique|mosaïque|spirale|pied-de-poule|traits|bandes|vagues|majolique|bogolan|shibori|tribal|toile de jouy|jacquard|arabesque|marbre|écailles|zèbre peint/i,
          fleur: /fleur|tulipe|marguerite|roses |muguet|lavande|printemps|olivier|pétale|bouquet|hibiscus|floral|lianes|lys/i,
          animal: /zèbre|léopard|vache|dalmatien|tigre|ourson|chat|faon|méduse|poisson|sardine|papillon|patte|crocodile|coquillage|hirondelle/i,
          gourmand: /cerise|fraise|agrume|citron|framboise|poire|bonbon|café|chocolat|croissant|gourmand|glazed/i,
          brille: /disco|paillette|strass|chrom|holo|nacre|sequin|satin|miroir|glazed|étincelle|néon|perle|verre|soie|laqué|lumière|reflet|cuir/i,
          fete: /valentin|fête|octobre rose|noël|confetti|xoxo|amour|nœud|ruban/i };
        const aStyle = (b, st) => { const n = b.dataset.f; if (st === "bouge") { const t = b.querySelector(".tuile"); return !!(t && estDessin(t)); } return MOTS[st].test(n); };
        let rangeF = "";
        const VED = (W.VEDETTES_FONDS || []).slice(), VEDi = new Map(VED.map((n, i) => [n, i]));
        const ORDC = COULEURS.map(([k]) => k), ORDS = STYLES.map(([k]) => k);
        const teinte = n => { const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(TEINTE[n] || ""); if (!m) return 0; const [r, gg, bb] = [m[1], m[2], m[3]].map(x => parseInt(x, 16)); return (r + gg + bb) / 765; };
        const cle = b => { const n = b.dataset.f;
          if (rangeF === "coul") { const i = ORDC.indexOf(coulDe(n)); return (i < 0 ? 99 : i) * 1000 + Math.round((1 - teinte(n)) * 999); }
          if (rangeF === "theme") { const i = ORDS.findIndex(st => aStyle(b, st)); return (i < 0 ? 99 : i) * 1000; }
          if (rangeF === "pop") return VEDi.has(n) ? VEDi.get(n) : 5000;
          return ""; };
        const tri = c.querySelector(".fTri");
        const range = () => { tous().forEach(b => { b.classList.remove("fHors"); b.style.order = rangeF ? cle(b) : ""; });
          tri.querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.v === rangeF)); g.scrollTop = 0; };
        tri.onclick = e => { const x = e.target.closest("button"); if (!x || x.dataset.v === rangeF) return; rangeF = x.dataset.v; range(); };
        g.addEventListener("click", e => { const b = e.target.closest(".fT"); if (!b) return;
          ferme0(); metFond(b.dataset.f); popT(b); setTimeout(marque, 150); }); },

      /* ÉCRITURE (28/11 soir, Marie : « fais coulisser aussi les écritures, pareil [que les effets] : on en voit 9, et au total 27 ; plus 3 trucs en haut ») :
         une grille de 3 × 3 bien visible, on glisse vers le bas ; en attendant ses 27 (planche ecritures-27.html), les 30 d'avant */
      ecriture: c => { const ok = new Set(P.polices().map(x => x[0]));
        const L = (window.ECRITURES_27 && window.ECRITURES_27.length ? window.ECRITURES_27 : ["chic", "elegante", "feminine", "luxe", "mode", "magazine", "couture", "moderne", "astres", "mystique",
          "manuscrite", "calligraphie", "parisienne", "romantique", "plume", "dentelle", "satin", "princesse", "montecarlo", "ballet",
          "bonbon", "pinup", "seventies", "y2k", "gothique", "feutre", "retro", "ronde", "bulle", "artdeco"]).filter(k => ok.has(k));
        { const pl = polNow(); if (pl && ok.has(pl) && !L.includes(pl)) L.unshift(pl); }   /* 29/11 soir : l'écriture d'un look reste choisissable */
        const nom = (P.nomSalon && P.nomSalon()) || "Mon salon";
        const tuileE = k => { let ff = ""; try { ff = P.famille(k).replace(/"/g, "'"); } catch (e) {}
          return `<button type="button" class="eT9${k === polNow() ? " on" : ""}" data-k="${k}"><b style="font-family:${ff}">${nom}</b><span>${nomPol(k)}</span></button>`; };
        /* 30/11 (Marie : « c'est moi qui vais les ranger, je veux pas que ce soit trié ») : plus de familles ; l'ordre = celui qu'elle a fait dans ranger-ecritures.html */
        if (!/[?&]studio/.test(W.location.search)) try { const o = JSON.parse(W.localStorage.getItem("lgnOrdreEcritures") || "null"); if (o && o.length) L.sort((a, b) => { const i = o.indexOf(a), j = o.indexOf(b); return (i < 0 ? 999 : i) - (j < 0 ? 999 : j); }); } catch (e) {}
        { const pl = polNow(); const i = L.indexOf(pl); if (i > 0 && !(window.ECRITURES_27 || []).includes(pl)) { L.splice(i, 1); L.unshift(pl); } }
        /* 14/12 (Marie : « un cercle petit de couleur chromatique tout simplement qui modifie toutes les couleurs d'une écriture, en haut à droite, hors carré ») :
           un petit rond arc-en-ciel au-dessus des écritures ; le toucher ouvre la palette de couleurs de l'iPhone ; la couleur va sur son nom (site) et sur toutes les écritures proposées */
        c.innerHTML = `<div class="sVue"><div class="eCoul"><label class="eRond" aria-label="Couleur de l'écriture"><i></i><input type="color" value="${(P.libre && P.libre.nm) || "#2B1D20"}"></label></div><div class="sGr g9 eG">${L.map(tuileE).join("")}</div></div>`;
        /* 14/12 nuit · ESSAI « VERSION APPLE » (?rond=apple, à comparer) : comme les couleurs de l'iPhone (Rappels, Annotations) :
           les couleurs qui vont avec SON fond d'abord (un toucher = posé), « Aa » = l'écriture d'origine, et le rond arc-en-ciel au bout pour les autres ;
           le choix = un contour + une coche (vidéos 12/12) */
        const RONDA = (() => { const t = /[?&]rond=apple/; try { if (t.test(window.parent.location.search)) return true; } catch (e) {} return t.test(location.search); })();
        if (RONDA) { const v = c.querySelector(".eCoul"), r0 = v.querySelector(".eRond"), pal = D.createElement("div"); pal.className = "ePal"; pal.setAttribute("aria-label", "Couleur de l'écriture"); v.appendChild(pal); pal.appendChild(r0); }
        const g = c.querySelector(".eG"), rond = c.querySelector(".eRond"), inC = rond.querySelector("input"), pal = c.querySelector(".ePal");
        const hexDe = x => { const m = String(x || "").match(/#([0-9a-f]{6})\b/i); if (m) return "#" + m[1].toLowerCase(); if (!x) return "";
          const s = D.createElement("i"); s.style.color = x; D.body.appendChild(s); const n = (D.defaultView.getComputedStyle(s).color.match(/\d+/g) || []); s.remove();
          return n.length >= 3 ? "#" + n.slice(0, 3).map(k => (+k).toString(16).padStart(2, "0")).join("") : ""; };
        const versHsl = h => { const [r, gg, b] = [1, 3, 5].map(k => parseInt(h.substr(k, 2), 16) / 255), mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2, d = mx - mn;
          let t = 0; if (d) t = mx === r ? ((gg - b) / d + 6) % 6 : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4; return [t * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
        const palette = () => { let a = ""; try { a = hexDe(P.W.accDuFond && P.W.accDuFond()); } catch (e) {}
          if (!a) try { a = hexDe(P.W.eval("(typeof INKJ!=='undefined'&&typeof BR!=='undefined'&&BR&&INKJ[BR.couleur])||''")); } catch (e) {}
          if (!a) a = "#9a5d6b"; const [t, s] = versHsl(a);
          return [...new Set([a, hexDe(`hsl(${Math.round(t)},${Math.round(Math.max(s, .35) * 100)}%,26%)`), "#1e1c1b", "#b8924a"])]; };   /* sa couleur, la même en profond, noir, doré */
        let palCle = "";
        const remplit = () => { if (!pal) return; const L2 = palette(), cle = L2.join(); if (cle === palCle) return; palCle = cle;
          pal.querySelectorAll(".ePc").forEach(b => b.remove());
          const fait = (cc, lab) => { const b = D.createElement("button"); b.type = "button"; b.className = "ePc" + (cc ? "" : " eAuto"); b.dataset.c = cc; b.setAttribute("aria-label", lab);
            if (cc) { b.style.setProperty("--c", cc); const [, , l] = versHsl(cc); b.style.setProperty("--k", l > .62 ? "#1e1c1b" : "#fff"); } else b.innerHTML = "<span>Aa</span>"; pal.insertBefore(b, rond); };
          fait("", "Écriture d'origine"); L2.forEach(cc => fait(cc, "Couleur " + cc)); teint(); };
        const teint = () => { const h = P.libre && P.libre.nm; rond.style.setProperty("--c", h || "transparent");
          if (pal) { const hx = (h || "").toLowerCase(); let pris = false;
            if (!h) try { const n = P.D.querySelector(".ecran h1, .ecran .hf-nom"), cc = n && P.W.getComputedStyle(n).color; if (cc && !/rgba\(0, 0, 0, 0\)/.test(cc)) pal.style.setProperty("--a", cc); } catch (e) {}   /* « Aa » = la couleur d'origine de son nom */ pal.querySelectorAll(".ePc").forEach(b => { const on = b.dataset.c === hx; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); if (on) pris = true; });
            rond.classList.toggle("on", !!h && !pris); }
          else rond.classList.toggle("on", !!h);
          g.querySelectorAll(".eT9 b").forEach(b => { if (h) b.style.setProperty("color", h); else b.style.removeProperty("color"); }); };
        if (pal) { pal.addEventListener("click", e => { const b = e.target.closest(".ePc"); if (!b) return; ferme0(); if (b.dataset.c) { P.couleurLibre("nm", b.dataset.c); inC.value = b.dataset.c; } else P.effaceLibre("nm"); teint(); pop(); });
          remplit(); setInterval(() => { if (pal.isConnected && pal.offsetParent) remplit(); }, 900); }   /* le fond change → ses couleurs suivent */
        inC.addEventListener("input", () => { ferme0(); P.couleurLibre("nm", inC.value); teint(); });
        inC.addEventListener("change", () => { pop(); });
        teint();
        const ajuste = () => g.querySelectorAll(".eT9 b").forEach(n => { let f = 21; n.style.fontSize = f + "px"; while (n.scrollWidth > n.parentElement.clientWidth - 10 && f > 9) { f -= 1; n.style.fontSize = f + "px"; } });
        ajuste(); [300, 1200].forEach(t => setTimeout(ajuste, t)); try { D.fonts && D.fonts.ready.then(ajuste); } catch (e) {}
        g.addEventListener("click", e => { const b = e.target.closest(".eT9"); if (!b) return; ferme0(); metPol(b.dataset.k); g.querySelectorAll(".eT9").forEach(x => x.classList.toggle("on", x === b)); popT(b); }); },

      /* CHARMS : les bijoux d'abord, puis ses charms et les familles */
      /* 29/11 · CHARMS « COMME LE CLAVIER D'EMOJIS DE L'IPHONE » (Marie : « comme l'écran d'emoji […] 7 sur 4 […] plus petit, exactement comme l'iPhone,
         en bas des petits emojis, elle clique directement dessus ») : tous les charms en petit sur 4 rangées qui glissent de gauche à droite,
         famille après famille (le nom en haut à gauche), et en bas une ligne de petites icônes, une par famille, pour y sauter. Toucher = posé (retoucher = enlevé). */
      /* 29/11 soir · CHARMS QUI DÉFILENT VERS LE BAS (Marie : « il faut pas qu'on puisse aller de gauche à droite, sinon on peut pas retourner en arrière […]
         qu'on puisse les coulisser vers le bas, fluide » ; « pas assez espacés » ; « si elle glisse le pouce sur le bas, comme iPhone, que ça glisse aussi » ;
         « une version où la barre de recherche est en haut ») : familles l'une sous l'autre (le nom reste collé en haut), 6 charms par ligne bien espacés ;
         la barre des familles : toucher = on saute à la famille, glisser le pouce dessus = on passe les familles une à une (comme le clavier emoji).
         Deux versions à comparer : ?charms=bas (loupe dans la barre du bas) ou ?charms=haut (barre de recherche + familles en haut). */
      charms: c => { onglet("charms");
        const KMODE = "haut";   /* 29/11 soir : Marie choisit la version 2, recherche en haut */
        /* les 12 couleurs des charms (groupe × 1000 de charms-couleurs.js) : des pastilles de TEXTE teintées (Marie : « les ronds de couleur, ça fait moche ») */
        const KCOUL = [[0, "Rose", "#FBDDE8"], [1, "Rouge", "#F6D0D3"], [2, "Orange", "#FCE2CC"], [3, "Jaune", "#FBF0C4"], [4, "Vert", "#D8EFDD"], [5, "Bleu", "#D7E5F7"], [6, "Violet", "#E7DDF8"],
          [7, "Marron", "#EBDDCF"], [8, "Doré", "#F3E6BD"], [9, "Noir", "#D9D5D3"], [10, "Argent", "#ECEEF1"], [11, "Multicolore", "linear-gradient(90deg,#FBDDE8,#FBF0C4,#D8EFDD,#D7E5F7,#E7DDF8)"]];
        const LOUPE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></svg>`;
        const ICO_TRI = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>`;
        const ICO_FAV = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z"/></svg>`;
        c.innerHTML = `<div class="sVue kVue k-${KMODE}"><div class="kCh"><label class="kIn">${LOUPE}<input type="search" enterkeyhint="search" autocomplete="off" placeholder="Chercher un charm"></label><button type="button" class="kX" aria-label="Fermer la recherche">✕</button></div>
          <div class="kCoulL"><div class="kCoul">${KCOUL.map(([g, nm, h]) => `<button type="button" data-g="${g}" style="--t:${h}">${nm}</button>`).join("")}</div><button type="button" class="kX kX2" aria-label="Fermer les couleurs">✕</button></div><div class="kBar"></div><div class="kDef"></div></div>`;
        const kv = c.querySelector(".kVue"), def = c.querySelector(".kDef"), bar = c.querySelector(".kBar"), inp = c.querySelector(".kIn input");
        const posee = n => (P.poses() || []).includes(n);
        const CC = W.CH_COUL || {}, coul = n => (n in CC ? CC[n] : 99999), parCoul = L => L.slice().sort((a, b) => coul(a) - coul(b));
        const CLE_K = "lgnClavierCh2:" + Object.keys(W.CH_COUL || {}).length;   /* 30/11 : de nouveaux charms → le rangement est relu */
        const CLE_FAV = "lgnFavCh"; let FAV = []; try { FAV = JSON.parse(W.localStorage.getItem(CLE_FAV) || "[]"); } catch (e) {}
        const cell = n => `<button type="button" class="kC${posee(n) ? " on" : ""}${FAV.includes(n) ? " fav" : ""}" data-n="${n}" aria-label="${(W.CHNOM && W.CHNOM[n]) || n}"><img data-s="${mini0(n)}" alt=""${(window.CH_ECHELLE || {})[n] ? ` style="scale:${window.CH_ECHELLE[n]}"` : ""}></button>`;
        /* images : seulement celles près de l'écran */
        const io = new W.IntersectionObserver(es => es.forEach(e => { const im = e.target.querySelector("img"); if (!im) return;
          if (e.isIntersecting) { if (im.getAttribute("src") !== im.dataset.s) im.src = im.dataset.s; } else if (im.hasAttribute("src")) im.removeAttribute("src"); }), { root: def, rootMargin: "400px 0px" });
        const suis = sec => sec && sec.querySelectorAll(".kC").forEach(x => io.observe(x));
        const sec = (f, nom, L) => `<section class="kSec" data-f="${f}"><b>${nom}</b><div class="kG">${L.map(cell).join("")}</div></section>`;
        const favSec = () => FAV.length ? sec("fav", "♥ Favoris", FAV) : "";
        /* les familles (Cœurs et nœuds, Fleurs et bohème…) : lues une fois sur la page, puis gardées sur le téléphone */
        const lit = () => { if (W.__clavierCh) return Promise.resolve(W.__clavierCh);
          try { const m = JSON.parse(W.localStorage.getItem(CLE_K) || "null"); if (m && m.length) { W.__clavierCh = m; return Promise.resolve(m); } } catch (e) {}
          const fams = $$("#famCh .rayonC[data-i]").filter(f => !/Vos charms|Tous les charms/.test(f.textContent)); if (!fams.length) return null;
          const out = []; let p0 = Promise.resolve();
          fams.forEach(f => { p0 = p0.then(() => new Promise(ok => { f.click(); setTimeout(() => { const im = f.querySelector("img");
            out.push({ i: f.dataset.i, nom: (f.querySelector("span") || f).textContent.trim(), ic: im ? new URL(im.getAttribute("src"), D.baseURI).href : "",
              L: parCoul($$("#lCh .ch[data-n]").filter(x => W.getComputedStyle(x).display !== "none").map(x => x.dataset.n)) }); ok(); }, 40); })); });
          return p0.then(() => { const t = $$("#famCh .rayonC[data-i]").find(f => /Tous les charms/.test(f.textContent)); if (t) t.click(); W.__clavierCh = out; try { W.localStorage.setItem(CLE_K, JSON.stringify(out)); } catch (e) {} return out; }); };
        let FAM = null;
        /* 29/11 soir (Marie : « ça prend trop une partie de l'écran […] un seul trait en haut : la loupe à gauche des familles, les 3 petits traits après la boule de billard ») */
        const barre = () => { bar.innerHTML = `<button type="button" data-f="loupe" aria-label="Chercher un charm">${LOUPE}</button>` + (FAV.length ? `<button type="button" data-f="fav" aria-label="Favoris">${ICO_FAV}</button>` : "")
          + FAM.map(f => `<button type="button" data-f="${f.i}" aria-label="${f.nom}"><img src="${f.ic}" alt=""></button>`).join(""); };
        /* 29/11 soir (Marie : « dans cœur et nœud, d'abord les cœurs, ensuite les nœuds […] et pour le reste aussi ») : chaque famille rangée par SORTE puis par COULEUR
           (charms-rangement.js) ; chaque sorte commence une nouvelle ligne, avec son petit nom */
        const RANG = window.CH_RANGEMENT || {};
        const secFam = f => { const G = RANG[f.nom]; if (!G) return sec(f.i, f.nom, f.L); const ok = new Set(f.L);
          return `<section class="kSec" data-f="${f.i}"><b>${f.nom}</b>${G.map(([g, L]) => { const L2 = L.filter(n => ok.has(n)); return L2.length ? `<i class="kSous">${g}</i><div class="kG">${L2.map(cell).join("")}</div>` : ""; }).join("")}</section>`; };
        const dessine = () => { kv.classList.remove("kCherche", "kCoulM"); def.innerHTML = `<button type="button" class="kTout" hidden>Enlever tous mes charms</button>` + favSec() + FAM.map(secFam).join(""); majTout(); def.scrollTop = 0; barre(); def.querySelectorAll(".kSec").forEach(suis); majBar(); };
        const essai = (n = 0) => { const r = lit(); if (!r) { if (n < 20) setTimeout(() => essai(n + 1), 200); return; } r.then(F => { FAM = F; dessine(); }); };
        def.innerHTML = `<p class="kVide">…</p>`; const attend = () => { if (!def.isConnected) return; if (ouvert === "charms" || W.__clavierCh || W.localStorage.getItem(CLE_K)) essai(); else setTimeout(attend, 250); }; attend();
        /* 14/12 (Marie : « il faut un truc pour enlever tous les charms ») : en haut de la liste, seulement quand elle a au moins un charm sur son site ;
           ils s'en vont l'un après l'autre (on voit le geste) ; « ‹ » / « × » les remettent, comme pour tout le reste */
        const majTout = () => { const b = def.querySelector(".kTout"); if (b) b.hidden = !(P.poses() || []).length; };
        def.addEventListener("click", e => { const b = e.target.closest(".kTout"); if (!b) return; e.stopImmediatePropagation();
          const L = [...P.D.querySelectorAll(".lgn-sticker:not(.lgn-etoile)")]; L.forEach((x, i) => setTimeout(() => { try { P.enleve(x); } catch (z) {} }, Math.min(i * 45, 600)));
          def.querySelectorAll(".kC.on").forEach(x => x.classList.remove("on")); b.hidden = true; pop(); });
        clearInterval(W.__kIv); W.__kIv = setInterval(() => { if (!def.isConnected || ouvert !== "charms") return; majTout(); const set = new Set(P.poses() || []); def.querySelectorAll(".kC.on").forEach(x => { if (!set.has(x.dataset.n)) x.classList.remove("on"); }); }, 700);
        /* l'icône de la famille qu'on regarde s'allume */
        const majBar = () => { if (kv.classList.contains("kCherche") || kv.classList.contains("kCoulM")) return; const y = def.scrollTop + 24; let on = ""; def.querySelectorAll(".kSec").forEach(s2 => { if (s2.offsetTop <= y) on = s2.dataset.f; });
          if (!on) { const s1 = def.querySelector(".kSec"); on = s1 ? s1.dataset.f : ""; } bar.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.f === on)); };
        let tB = 0; def.addEventListener("scroll", () => { cancelAnimationFrame(tB); tB = W.requestAnimationFrame(majBar); }, { passive: true });
        const va = f => { const s2 = def.querySelector(`.kSec[data-f="${f}"]`); if (s2) def.scrollTop = s2.offsetTop; majBar(); };
        /* la barre des familles : toucher OU glisser le pouce dessus */
        let glisse = false, bx0 = 0;
        const sousLeDoigt = e => { const r = bar.getBoundingClientRect(), el = D.elementFromPoint(Math.max(r.left + 2, Math.min(r.right - 2, e.clientX)), r.top + r.height / 2); return el && el.closest && el.closest(".kBar button"); };
        bar.addEventListener("pointerdown", e => { glisse = false; bx0 = e.clientX; try { bar.setPointerCapture(e.pointerId); } catch (x) {} });
        bar.addEventListener("pointermove", e => { if (!e.buttons && e.pointerType === "mouse") return; if (!glisse && Math.abs(e.clientX - bx0) < 6) return; glisse = true;
          const b = sousLeDoigt(e); if (!b || b.dataset.f === "loupe" || b.dataset.f === "coul" || b.classList.contains("on")) return; va(b.dataset.f); });
        bar.addEventListener("click", e => { if (glisse) { glisse = false; return; } const b = e.target.closest("button"); if (!b) return;
          if (b.dataset.f === "loupe") { entreRecherche(); inp.focus(); return; }   /* focus tout de suite (dans le toucher) : sinon l'iPhone n'ouvre pas le clavier */ if (b.dataset.f === "coul") { entreCouleur(); return; } va(b.dataset.f); });
        /* la recherche : un mot et/ou une couleur */
        const sansA = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
        let gC = -1, tR = 0;
        const cherche = () => { if (!FAM) return; const q = sansA(inp.value.trim()), NOM = W.CHNOM || {};
          c.querySelectorAll(".kCoul button").forEach(b => b.classList.toggle("on", +b.dataset.g === gC));
          if (!q && gC < 0) { def.innerHTML = `<p class="kVide">Écris un mot : cerise, nœud, chat…</p>`; return; }
          const vu = new Set(), L = [];
          FAM.forEach(f => f.L.forEach(n => { if (vu.has(n)) return; vu.add(n); if (gC >= 0 && Math.floor(coul(n) / 1000) !== gC) return; if (q && !sansA((NOM[n] || "") + " " + n).includes(q)) return; L.push(n); }));
          const R2 = parCoul(L).slice(0, 400);
          def.innerHTML = R2.length ? sec("res", "", R2) : `<p class="kVide">Aucun charm : essaie un autre mot</p>`;
          def.scrollTop = 0; def.scrollLeft = 0; suis(def.querySelector(".kSec")); };
        /* 29/11 soir (Marie : « quand on clique sur rechercher, ça ouvre directement le clavier, pas un grand truc blanc […] juste une ligne de charms ») */
        const PETIT = 112; let vvOn = null;
        const VV = () => { try { const v = W.parent.visualViewport; if (v) return v; } catch (e) {} return W.visualViewport; };   /* dans l'appli, la fenêtre du dessus n'est pas lisible */
        const auClavier = () => { try { const vv = VV(), Wv = vv === W.visualViewport ? W : W.parent; if (!vv) return; const kb = Math.max(0, Wv.innerHeight - vv.height - vv.offsetTop);
          R.style.setProperty("--kb", kb + "px"); } catch (e) {} };
        const entreRecherche = () => { if (!FAM || kv.classList.contains("kCherche")) return; kv.classList.remove("kCoulM"); gC = -1; kv.classList.add("kCherche");
          R.classList.add("sRech"); R.style.setProperty("--panH", PETIT + "px");
          try { const vv = VV(); if (vv && !vvOn) { vvOn = auClavier; vv.addEventListener("resize", vvOn); vv.addEventListener("scroll", vvOn); } } catch (e) {} cherche(); };
        const entreCouleur = () => { if (!FAM) return; kv.classList.remove("kCherche"); inp.value = ""; kv.classList.add("kCoulM"); cherche(); };
        const sortRecherche = () => { inp.value = ""; gC = -1; inp.blur(); R.classList.remove("sRech"); R.style.setProperty("--panH", HAUT.charms + "px"); R.style.setProperty("--kb", "0px");
          try { const vv = VV(); if (vv && vvOn) { vv.removeEventListener("resize", vvOn); vv.removeEventListener("scroll", vvOn); vvOn = null; } } catch (e) {} dessine(); };
        inp.addEventListener("focus", entreRecherche);
        inp.addEventListener("input", () => { entreRecherche(); clearTimeout(tR); tR = setTimeout(cherche, 120); });
        inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
        c.querySelectorAll(".kX").forEach(x => x.onclick = sortRecherche); W.__kSort = () => { if (kv.classList.contains("kCherche")) sortRecherche(); };
        c.querySelector(".kCoul").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; gC = gC === +b.dataset.g ? -1 : +b.dataset.g; cherche(); });
        /* rester appuyée = ♥ favori ; toucher = posé / enlevé */
        let tLong = 0, xL = 0, yL = 0, cLong = null, fait = false;
        const bulleK = (t, ms) => { const bu = D.getElementById("bulle"); if (bu) { bu.textContent = t; bu.classList.add("on"); setTimeout(() => bu.classList.remove("on"), ms); } };
        def.addEventListener("pointerdown", e => { const t = e.target.closest(".kC"); if (!t) return; clearTimeout(tLong); fait = false; cLong = t; xL = e.clientX; yL = e.clientY;
          tLong = setTimeout(() => { if (cLong !== t) return; fait = true; const n = t.dataset.n, i = FAV.indexOf(n); if (i >= 0) FAV.splice(i, 1); else FAV.unshift(n);
            try { W.localStorage.setItem(CLE_FAV, JSON.stringify(FAV)); } catch (x) {} def.querySelectorAll(`.kC[data-n="${n}"]`).forEach(x => x.classList.toggle("fav", i < 0));
            t.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 380, easing: "cubic-bezier(.3,1.6,.4,1)" });
            bulleK(i < 0 ? "Ajouté à tes favoris ♥" : "Enlevé de tes favoris", 1800);
            if (!kv.classList.contains("kCherche")) { const old = def.querySelector('.kSec[data-f="fav"]'), h0 = old ? old.offsetHeight : 0, y0 = def.scrollTop; if (old) old.remove();
              if (FAV.length) { def.insertAdjacentHTML("afterbegin", favSec()); suis(def.querySelector('.kSec[data-f="fav"]')); }
              const h1 = FAV.length ? def.querySelector('.kSec[data-f="fav"]').offsetHeight : 0; if (y0 > 0) def.scrollTop = Math.max(0, y0 + h1 - h0); barre(); majBar(); } }, 480); });
        const stopLong = e => { if (cLong && e.type === "pointermove" && Math.hypot(e.clientX - xL, e.clientY - yL) < 9) return; clearTimeout(tLong); cLong = null; };
        ["pointermove", "pointerup", "pointercancel"].forEach(ev => def.addEventListener(ev, stopLong));
        def.addEventListener("contextmenu", e => e.preventDefault());
        def.addEventListener("click", e => { const t = e.target.closest(".kC"); if (!t) return; if (fait) { fait = false; return; } const n = t.dataset.n;
          const avant = posee(n); let r = null; try { r = P.charm(n); } catch (x) {} const on = posee(n);
          if (!avant && !on && r === false) { bulleK((P.MAX || 21) + " charms maximum : enlèves-en un d'abord", 2400); return; }
          def.querySelectorAll(`.kC[data-n="${n}"]`).forEach(x => x.classList.toggle("on", on));
          t.animate([{ transform: "scale(.7)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" }); pop();
          majTout(); if (on && (P.poses() || []).length === 1) bulleK("Touche ton charm, puis tire le rond ↻ pour l'agrandir et le tourner", 2600); }); },

      /* BIJOUX : les 6, une touche = posé / enlevé */
      bijoux: c => { /* 14/12 (Marie : « que 9 apparaissent au lieu de 6 », puis « Étoiles qui brillent faut en on et off au-dessus plutôt ») :
          l'interrupteur des étoiles reste au-dessus, plus fin ; les cases moins hautes → 9 effets bien visibles en dessous */
        c.innerHTML = `<div class="sVue"><button type="button" class="eSw${bijOn.has("etoiles") ? " on" : ""}"><span>Étoiles qui brillent</span><i></i></button><div class="sGr bGr">${BIJ.filter(([k]) => k !== "etoiles").map(([k, ic, n]) => `<button type="button" class="bT${bijOn.has(k) ? " on" : ""}" data-k="${k}">${(EB && EB.ic(k, ic)) || `<span style="font-size:30px">${ic}</span>`}${n}<i class="ok">✓</i></button>`).join("")}</div></div>`;
        const gB = c.querySelector(".bGr"); gB.querySelectorAll(".bT").forEach((b, i) => b.classList.toggle("loin", i >= 6));
        c.querySelector(".eSw").addEventListener("click", e => { const sw = e.currentTarget, on = !bijOn.has("etoiles"); bijMet("etoiles", on); sw.classList.toggle("on", on); pop(); });
        gB.addEventListener("scroll", () => gB.classList.toggle("vu", gB.scrollTop > 8), { passive: true });   /* elle glisse : les flous deviennent nets */
        c.querySelector(".bGr").addEventListener("click", e => { const bj = e.target.closest(".bT"); if (!bj) return; ferme0(); const on = !bijOn.has(bj.dataset.k); bijMet(bj.dataset.k, on); bj.classList.toggle("on", on); popT(bj); pop(); }); },

      /* LOOKS : ses looks tout prêts (D53), recalés sur les 5 en-têtes */
      look: c => { const idxFond = (() => { try { return W.eval("idxFond"); } catch (e) { return idxF; } })();
        /* 29/11 soir (Marie : « il faut garder les en-têtes et les looks similaires […] faut pas les remplacer par un autre truc ») : chaque look EXACTEMENT comme elle l'a fait */
        const LK = (W.LOOKS_MARIE || []).slice();
        if (!LK.length || !W.appliqueLook) { c.innerHTML = `<p class="sVide">Pas encore de looks.</p>`; return; }
        const spots = [[8, 8], [62, 12], [56, 76]];
        c.innerHTML = `<div class="sVue"><div class="lT">${LK.map((L, i) => { const k = idxFond(L.f); let ff = ""; try { ff = P.famille(L.p).replace(/"/g, "'"); } catch (e) {}
          return `<button type="button" class="lC" data-i="${i}"><span class="lPh"><i class="vi">${k >= 0 ? P.vignetteFond(k) : ""}</i><b style="font-family:${ff}">${L.n}</b>${(L.c || []).slice(0, 3).map((n, j) => `<img src="${mini0(n)}" alt="" style="left:${spots[j][0]}%;top:${spots[j][1]}%">`).join("")}</span>${L.n}</button>`; }).join("")}</div></div>`;
        let enCours = null;
        c.querySelector(".lT").addEventListener("click", async e => { const b = e.target.closest(".lC"); if (!b || enCours) return; ferme0(); { const L0 = LK[+b.dataset.i]; W.__entLook = L0 && L0.e && L0.e !== "cadre" ? L0.e : ""; }
          c.querySelectorAll(".lC").forEach(x => x.classList.toggle("on", x === b)); pop();
          const haut = () => { try { const bx = P.D.querySelector(".defile"); if (bx) bx.scrollTo({ top: 0 }); if (P.D.scrollingElement) P.D.scrollingElement.scrollTop = 0; } catch (x) {} }, gd = setInterval(haut, 60);
          enCours = W.appliqueLook(LK[+b.dataset.i]).catch(() => {}); await enCours; enCours = null; clearInterval(gd); haut(); remini(); }); },
    };
    remini();
    /* 03/12 (D195, Mon site « tirer vers le bas ») : l'appli pose CE studio sous son site (loginail-creer/perso/glisser.js) et a besoin d'ouvrir,
       fermer, prendre une photo de ses choix et tout remettre (✕). Rien ne change pour le studio lui-même. */
    W.STUDIO_IN = { ouvre, ferme, get ouvert() { return ouvert; },
      prend: () => ({ forme: formeOn, ent: entNow(), pol: polNow(), fond: fondNow(), poses: (P.poses ? P.poses() : []).slice(), bij: new Set(bijOn) }),
      remet: s => { if (!s) return; snap = s; annule(); snap = null; }, majBoutons };
  }
  function suit(racine) { const tour = w => { try { const D = w.document; if (D.documentElement.classList.contains("col") && !D.documentElement.classList.contains("studio") && D.getElementById("onglets")) pose(D);
      for (let i = 0; i < w.frames.length; i++) tour(w.frames[i]); } catch (e) {} };
    setInterval(() => tour(racine), 300); }
  window.STUDIO = { pose, suit };
})();
