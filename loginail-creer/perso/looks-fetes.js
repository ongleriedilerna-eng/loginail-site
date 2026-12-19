/* 18/12 · D340 — les 5 looks de fête (Marie : Saint-Valentin, printemps, été, Halloween, Noël ; c'est TOUT, jamais la Fête des mères ni le Nouvel An).
   Même format que looks-marie.js (f fond, co v nc couleurs, c charms, pos { charm: [x %, y %, taille, inclinaison, miroir] }, et étoiles).
   Son en-tête, sa photo et son écriture restent : seuls le fond, les couleurs et les charms changent.
   Copie de maquettes/studio-apple-1212/studio-v2.js (LOOK_SV, LOOK_NOEL, LOOK_HAL, LOOK_ETE, LOOK_PRI). Utilisé par l'aperçu « Choisir un look » de l'appli (look-apercu.js). */
(function () {
  const W = window;
  /* 12/12 soir : le look de Noël (maquette « changer souvent ») : SON en-tête et SON écriture restent, seuls le fond, les couleurs et les charms changent */
  const PN = { sapin: [3, 58, 96, -6, 1], boulenoel: [76, 14, 70, 12, 1], chaussettenoel: [80, 60, 84, 8, 1], maisonpainepices: [40, 64, 78, -2, 1], sucreorge: [6, 80, 70, 14, 1], cadeau: [78, 80, 70, -8, 1], flocon: [8, 14, 52, 0, 1] };
  /* 17/12 : le look de la Saint-Valentin (même règle : son en-tête et son écriture restent) */
  const PSV = { coeurrouge: [76, 14, 70, 12, 1], lettreamour: [3, 58, 90, -8, 1], coeurgeleerose: [80, 60, 80, 10, 1], oursongeleerouge: [40, 64, 74, -2, 1], levresverre: [6, 80, 66, 12, 1], coeurdisco: [78, 80, 70, -8, 1], poudrierbisou: [8, 14, 60, 0, 1] };
  W.LOOK_SV = { n: "Saint-Valentin", d: "Bisous rouges, cœurs, lettre d'amour", f: "Bisous rouges", c: Object.keys(PSV), pos: PSV, et: [[64, 45, 30], [24, 40, 18]] };
  /* 18/12 (Marie : « tu peux mettre Halloween, tu peux mettre aussi l'été ») */
  const PH = { citrouille: [3, 58, 92, -6, 1], chauvesouris: [76, 14, 70, 12, 1], fantomerose: [80, 60, 82, 8, 1], chapeausorciere: [40, 64, 76, -4, 1], chaudron: [6, 80, 70, 10, 1], potionviolette: [78, 80, 66, -8, 1], araignee: [8, 14, 56, 0, 1] };
  W.LOOK_HAL = { n: "Halloween", d: "Dentelle noire, citrouille, fantôme", f: "Dentelle noire", co: "noir", v: "orange", nc: "noir", c: Object.keys(PH), pos: PH, et: [[64, 45, 30], [24, 40, 18]] };
  const PE = { pasteque: [3, 58, 90, -6, 1], soleil: [76, 14, 72, 10, 1], cornetglace: [80, 60, 82, 8, 1], coquillage: [40, 64, 72, -2, 1], lunettesorange: [6, 80, 74, 10, 1], cocktailananas: [78, 80, 70, -8, 1], ballonplage: [8, 14, 58, 0, 1] };
  W.LOOK_ETE = { n: "Été", d: "Mer et soleil, pastèque, glace", f: "Mer et soleil", c: Object.keys(PE), pos: PE, et: [[64, 45, 30], [24, 40, 18]] };
  const PP = { tulipe: [3, 58, 90, -6, 1], branchecerisier: [76, 14, 80, 12, 1], margueriteblanche: [80, 60, 78, 8, 1], arrosoirrosefleur: [40, 64, 74, -2, 1], pivoine: [6, 80, 72, 10, 1], muguet: [78, 80, 68, -8, 1], fleurcerisier: [8, 14, 56, 0, 1] };
  W.LOOK_PRI = { n: "Printemps", d: "Fleurs, tulipe, cerisier", f: "Printemps", c: Object.keys(PP), pos: PP, et: [[64, 45, 30], [24, 40, 18]] };
  W.LOOK_NOEL = { n: "Noël", d: "Tricot rouge, sapin, sucre d'orge", f: "Tricot rouge et menthe", c: Object.keys(PN), pos: PN, et: [[64, 45, 30], [50, 28, 15], [24, 40, 18]] };
  W.LOOKS_FETES = [W.LOOK_SV, W.LOOK_PRI, W.LOOK_ETE, W.LOOK_HAL, W.LOOK_NOEL];
})();
