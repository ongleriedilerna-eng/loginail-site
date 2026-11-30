/* 28/11 · Les BIJOUX en EMOJIS RETRAVAILLÉS (Marie : « je préférais quand c'était en emoji, juste faut les retravailler ») :
   on garde les emojis (plus parlants et plus gais que les icônes dessinées), mais mis en scène : un rond nacré derrière,
   et pour le bracelet et les charms suspendus, de vrais petits fils / une chaîne dorée avec 3 charms emoji, qui bougent doucement.
   EMOJI_BIJOUX.ic(cle) → le petit dessin ; EMOJI_BIJOUX.avant(cle) → l'emoji seul d'avant ; EMOJI_BIJOUX.css → à poser dans la page. */
(() => {
  const AVANT = { xperles: "📿", xbracelet: "🔗", xsusp: "🎐", zdisco: "🪩", zbulles: "🫧", etoiles: "⭐" };
  const css = `
.bjI{position:relative;display:block;width:60px;height:56px;margin:0 auto}
.bjI::before{content:"";position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 30%,#FBE3EC 60%,#EBDDF7 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 6px 12px -8px rgba(150,60,100,.5)}
.bjI>*{position:absolute;font-style:normal;line-height:1;filter:drop-shadow(0 2px 2px rgba(120,50,80,.25))}
.bjI .bjGros{left:50%;top:50%;font-size:30px;transform:translate(-50%,-50%);animation:bjFlotte 3.2s ease-in-out infinite}
.bjI .bjPetit{font-size:12px;animation:bjBrille 1.8s ease-in-out infinite}
@keyframes bjFlotte{0%,100%{translate:0 0}50%{translate:0 -2.5px}}
@keyframes bjBrille{0%,100%{opacity:.35;scale:.75}50%{opacity:1;scale:1.1}}
@keyframes bjBal{0%,100%{rotate:-7deg}50%{rotate:7deg}}
/* bracelet : une chaîne dorée en arc, 3 charms qui pendent */
.bjI .bjArc{left:9px;right:9px;top:12px;height:18px;border-bottom:2px dotted #D9B46A;border-radius:0 0 50% 50%;filter:none}
.bjI .bjCh{font-size:14px;transform-origin:50% -4px;animation:bjBal 2.6s ease-in-out infinite}
/* charms suspendus : 3 fils fins de longueurs différentes */
.bjI .bjFil{top:2px;width:14px;margin-left:-7px;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;animation:bjBal 3s ease-in-out infinite}
.bjI .bjFil::before{content:"";width:1px;height:var(--l);background:linear-gradient(#C9B7BE,#E8D7DE)}
.bjI .bjFil i{font-style:normal;font-size:14px;line-height:1;margin-top:-1px}
@media (prefers-reduced-motion:reduce){.bjI *{animation:none!important}}`;
  const ic = (k, fb) => {
    if (k === "xperles") return `<span class="bjI"><i class="bjGros">📿</i><i class="bjPetit" style="right:6px;top:6px">✨</i></span>`;
    if (k === "xbracelet") return `<span class="bjI"><i class="bjArc"></i><i class="bjCh" style="left:12px;top:24px">🍒</i><i class="bjCh" style="left:23px;top:32px;animation-delay:-.8s">💗</i><i class="bjCh" style="left:35px;top:24px;animation-delay:-1.6s">⭐</i></span>`;
    if (k === "xsusp") return `<span class="bjI"><i class="bjFil" style="left:18px;--l:16px"><i>💗</i></i><i class="bjFil" style="left:30px;--l:28px;animation-delay:-1s"><i>🍒</i></i><i class="bjFil" style="left:42px;--l:10px;animation-delay:-2s"><i>⭐</i></i></span>`;
    if (k === "zdisco") return `<span class="bjI"><i class="bjGros">🪩</i><i class="bjPetit" style="right:5px;top:5px">✨</i><i class="bjPetit" style="left:6px;bottom:7px;animation-delay:-.9s">✨</i></span>`;
    if (k === "zbulles") return `<span class="bjI"><i class="bjGros">🫧</i><i class="bjPetit" style="left:27px;top:25px;font-size:11px;animation:none;opacity:.95">💗</i></span>`;
    if (k === "etoiles") return `<span class="bjI"><i class="bjGros">✨</i><i class="bjPetit" style="right:6px;top:6px">⭐</i><i class="bjPetit" style="left:7px;bottom:8px;animation-delay:-.7s">✨</i></span>`;
    if (fb) return `<span class="bjI"><i class="bjGros">${fb}</i><i class="bjPetit" style="right:6px;top:6px">✨</i></span>`;   /* 28/11 nuit : les effets ajoutés */
    return "";
  };
  window.EMOJI_BIJOUX = { css, ic, avant: k => AVANT[k] || "" };
})();
