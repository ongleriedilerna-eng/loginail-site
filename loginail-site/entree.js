/* 06/12 (D224 + D226, Marie : « Le numéro 3 en bleu foncé, c'est super, on va garder ça »)
   Animation d'entrée de loginail.fr : les 8 vrais charms chrome de l'appli tournent en orbite autour de
   « TON AGENDA. TES CLIENTES. TON SITE. », sont aspirés au centre, LOGINAIL apparaît en bleu nuit avec
   « PAS UNE PLATEFORME. TON APPLI. » dessous, puis les charms ressortent et tournent lentement autour du nom.
   Maquette qui fait foi : idees/entree-0612/intro.html?idee=9.
   - Chargé seulement par le petit script du <head> de index.html, une fois par visite (sessionStorage « loginail-entree »).
   - La page se charge derrière pendant l'animation (ce fichier est chargé en « async »).
   - Un toucher, un clic, la molette ou une touche du clavier = on passe.
   - « Moins d'animations » (réglage de l'iPhone) = seulement LOGINAIL et la phrase, en fondu (1,6 s).
   - N'anime que translate / scale / rotate / opacity (règle de docs/DESIGN.md) : le flou de la maquette est enlevé.
   Pour passer l'animation sur une autre page : copier le petit script du <head> (bloc « entree-0612 »). */
(function () {
  'use strict';
  var html = document.documentElement;
  /* arrivé trop tard (plus de 2,5 s, réseau lent) : la visiteuse regarde déjà la page, on ne joue rien */
  if (!html.classList.contains('entree-on') || document.querySelector('div.entree')) return;
  var CHARMS = ['coeurchromemou', 'noeudargent', 'couronnechrome', 'croissantchrome', 'spiralechrome', 'maillonchrome', 'bullechrome', 'flammechrome'];
  var DOSSIER = 'loginail-site/charms/';
  var DUREE = 8300, DUREE_CALME = 1600, FONDU = 600;

  var CSS =
    '.entree{position:fixed;inset:0;z-index:2147483000;overflow:hidden;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;' +
      'color:#1C2B4B;background:radial-gradient(70% 50% at 50% 42%,#E2F2FE,#F8FBFE 75%)}' +
    /* sur ordinateur, index.html cache tout sauf « Télécharge l'appli » (html body>*:not(.ordi-seul)) : l'écran d'entrée passe quand même */
    'html body>div.entree.entree{display:block!important}' +
    '.entree *{pointer-events:none}' +
    '.entree.out{animation:entreeOut .6s cubic-bezier(.4,0,.2,1) both}' +
    '@keyframes entreeOut{to{opacity:0;scale:1.04}}' +
    /* les charms : placés image par image par orbite() (transform + opacity) */
    '.entree .oc{position:absolute;left:0;top:0;width:min(25vmin,150px);height:auto;opacity:0;will-change:transform,opacity;filter:drop-shadow(0 12px 14px rgba(28,43,75,.2))}' +
    /* les 3 mots du milieu */
    '.entree .mots{position:absolute;left:0;right:0;top:44%;z-index:8;text-align:center;font:700 clamp(20px,6.2vmin,40px)/1 Titre,Jost,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;' +
      'text-shadow:0 0 14px #F8FBFE,0 0 26px #F8FBFE,0 0 40px #F8FBFE}' +
    '.entree .mots i{position:absolute;left:0;right:0;font-style:normal;opacity:0;translate:0 -50%}' +
    '.entree.play .mots i{animation:entreeMot 1.25s ease-in-out both}' +
    '.entree.play .mots i:nth-child(1){animation-delay:1.05s}' +
    '.entree.play .mots i:nth-child(2){animation-delay:2.2s}' +
    '.entree.play .mots i:nth-child(3){animation-delay:3.35s}' +
    '@keyframes entreeMot{0%{opacity:0;translate:0 calc(-50% + 14px)}18%,84%{opacity:1;translate:0 -50%}100%{opacity:0;translate:0 calc(-50% - 12px)}}' +
    /* l'onde bleu ciel quand le nom apparaît */
    '.entree .onde{position:absolute;left:50%;top:44%;z-index:7;width:40vmin;aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:3px solid #C8E6FC;opacity:0}' +
    '.entree.play .onde{animation:entreeOnde 1s ease-out 4.75s both}' +
    '@keyframes entreeOnde{0%{opacity:0;scale:.3}10%{opacity:.9}100%{opacity:0;scale:2.6}}' +
    /* LOGINAIL lettre par lettre + la phrase collée dessous, tout en General Sans 700 bleu nuit */
    '.entree .fin{position:absolute;left:0;right:0;top:44%;z-index:8;translate:0 -50%;text-align:center;padding:0 24px;text-shadow:0 0 14px #F8FBFE,0 0 26px #F8FBFE}' +
    '.entree .fin b{display:flex;justify-content:center;gap:.01em;font:700 clamp(34px,10.5vmin,76px)/1 Titre,Jost,system-ui,sans-serif;letter-spacing:.04em}' +
    '.entree .fin b i{font-style:normal;opacity:0}' +
    '.entree.play .fin b i{animation:entreeLettre .6s cubic-bezier(.2,1.5,.4,1) calc(4.75s + var(--k) * .08s) both}' +
    '@keyframes entreeLettre{from{opacity:0;translate:0 -36px;scale:.3}to{opacity:1;translate:0 0;scale:1}}' +
    '.entree .fin p{margin-top:6px;font:700 clamp(11px,3.2vmin,17px)/1.2 Titre,Jost,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;opacity:0}' +
    '.entree.play .fin p{animation:entreeTxt .6s cubic-bezier(.2,.8,.2,1) 5.5s both}' +
    '@keyframes entreeTxt{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}' +
    /* « Moins d'animations » : seulement le nom et la phrase, en fondu */
    '.entree.calme .oc,.entree.calme .mots,.entree.calme .onde{display:none}' +
    '.entree.calme .fin b i{animation:none!important;opacity:1}' +
    '.entree.calme .fin{opacity:0;animation:entreeFondu .5s ease-out both}' +
    '.entree.calme .fin p{animation:none!important;opacity:1}' +
    '.entree.calme.out{animation-name:entreeFondu;animation-direction:reverse}' +
    '@keyframes entreeFondu{from{opacity:0}to{opacity:1}}';

  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var style = document.createElement('style');
  style.id = 'entree-0612-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  var intro = document.createElement('div');
  intro.className = 'entree' + (calme ? ' calme' : '');
  intro.setAttribute('aria-hidden', 'true');   /* décoratif : les lecteurs d'écran lisent la page */
  var nom = 'LOGINAIL'.split('').map(function (c, k) { return '<i style="--k:' + k + '">' + c + '</i>'; }).join('');
  intro.innerHTML = (calme ? '' : CHARMS.map(function (n) {
      return '<img class="oc" src="' + DOSSIER + n + '.webp" alt="" decoding="async" fetchpriority="high">';
    }).join('') +
    '<div class="mots"><i>Ton agenda.</i><i>Tes clientes.</i><i>Ton site.</i></div><div class="onde"></div>') +
    '<div class="fin"><b>' + nom + '</b><p>Pas une plateforme. Ton appli.</p></div>';

  function pose() {
    if (!html.classList.contains('entree-on')) { style.remove(); return; }   /* page trop lente : le cache est déjà parti */
    (document.body || html).appendChild(intro);
    html.classList.add('entree-prise');   /* le cache du <head> peut partir : l'écran d'entrée est là */
    demarre();
  }

  /* ---------- le manège des charms (copie de orbite() de la maquette, retour = true) ---------- */
  var imgs = [], raf = 0, t0 = 0, t1 = 0, t2 = 0, fini = false;
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function orbite(t) {
    var W = intro.clientWidth, H = intro.clientHeight, cx = W / 2, cy = H * .44;
    var rx = Math.min(W * .41, 420), ry = rx * .62;
    var pull = t > 4.3 ? Math.pow(clamp((t - 4.3) / .6), 2) : 0, tour = pull * 3;
    if (t > 4.9) {   /* les charms ressortent et tournent lentement autour du nom (≈ 0,16 radian/s) */
      pull = Math.pow(1 - clamp((t - 5.05) / 1.6), 3); tour = 3 - pull * .4 - (t - 4.9) * .49;
      rx = Math.min(W * .47, 470); ry = Math.min(rx * .72, H * .34);
    }
    var ouvre = 1 - Math.pow(1 - clamp(t / 1.6), 3), n = imgs.length;
    for (var i = 0; i < n; i++) {
      var el = imgs[i];
      var app = 1 - Math.pow(1 - clamp((t - .1 - i * .05) / .5), 3);
      var a = i * 2 * Math.PI / n + t * .65 + tour - Math.PI / 2;
      var f = (.72 + .28 * ouvre) * (1 - pull);
      var x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * f;
      var prof = (Math.sin(a) + 1) / 2;   /* 0 = derrière les mots, 1 = devant */
      var s = (.68 + .45 * prof) * (.4 + .6 * app) * (1 - .85 * pull);
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + s.toFixed(3) + ') rotate(' + (Math.sin(t * 1.4 + i) * 9).toFixed(1) + 'deg)';
      el.style.opacity = (app * (.5 + .5 * prof) * (1 - pull)).toFixed(3);
      el.style.zIndex = Math.sin(a) > 0 ? 6 : 4;
    }
  }
  function boucle(now) {
    var t = (now - t0) / 1000;
    orbite(t);
    if (t < 8.5 && !fini) raf = requestAnimationFrame(boucle);
  }

  function lance() {
    if (fini || intro.classList.contains('play')) return;
    void intro.offsetWidth;
    intro.classList.add('play');
    if (!calme) {
      t0 = performance.now();
      orbite(0);
      raf = requestAnimationFrame(boucle);
    }
    t1 = setTimeout(sortie, calme ? DUREE_CALME : DUREE);
  }
  function demarre() {
    if (calme) { lance(); return; }
    imgs = [].slice.call(intro.querySelectorAll('.oc'));
    orbite(0);
    /* on attend que les charms et l'écriture soient prêts (0,7 s au plus) pour qu'ils arrivent tous ensemble */
    var prets = imgs.map(function (im) { return im.decode ? im.decode().catch(function () {}) : null; });
    if (document.fonts && document.fonts.load) prets.push(document.fonts.load('700 20px Titre').catch(function () {}));
    var attente = setTimeout(lance, 700);
    Promise.all(prets).then(function () { clearTimeout(attente); lance(); });
  }

  function sortie() {
    if (fini) return;
    fini = true;
    clearTimeout(t1);
    html.classList.remove('entree-on');
    intro.classList.add('out');
    t2 = setTimeout(function () {
      cancelAnimationFrame(raf);
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      if (style.parentNode) style.parentNode.removeChild(style);
      html.classList.remove('entree-prise');
    }, FONDU);
    ['pointerdown', 'wheel', 'keydown'].forEach(function (ev) { window.removeEventListener(ev, passe, true); });
  }
  /* un toucher n'importe où (ou la molette, ou une touche) = on passe */
  function passe() { sortie(); }
  ['pointerdown', 'wheel', 'keydown'].forEach(function (ev) { window.addEventListener(ev, passe, { capture: true, passive: true }); });
  intro.addEventListener('click', passe);

  /* en dernier : toutes les variables ci-dessus sont prêtes */
  if (document.body) pose(); else document.addEventListener('DOMContentLoaded', pose);
})();
