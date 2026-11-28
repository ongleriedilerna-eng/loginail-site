import json, re, unicodedata, sys
SC = "C:/Users/marie/AppData/Local/Temp/claude/039bdee1e712074e/8040aea8-d258-48e0-a570-6db3db9b9143/scratchpad/"
d = json.load(open(SC + "familles.json", encoding="utf-8"))
cc = open("C:/Users/marie/Documents/Loginail/site-perso-d127/loginail-creer/perso/charms-couleurs.js", encoding="utf-8").read()
COUL = json.loads(cc[cc.index("{", cc.index("CH_COUL")):cc.index("}", cc.index("CH_COUL")) + 1])
def sa(t): return unicodedata.normalize("NFD", t.replace("œ", "oe").replace("Œ", "oe")).encode("ascii", "ignore").decode().lower()

# l'ordre des sous-groupes de chaque famille (le 1er mot-clé trouvé gagne ; « Autres » à la fin)
R = {
 "Cœurs et nœuds": [("Cœurs", r"coeur|cur\b|curs"), ("Nœuds", r"noeud|nud|ruban")],
 "Fleurs et bohème": [("Fleurs", r"fleur|hibiscus|orchidee|lotus|\blys|\brose|tournesol|marguerite|nenuphar|tulipe|pavot|bouquet|pivoine|lavande|camelia|jasmin|frangipan|magnolia|iris|coquelicot|cerisier|sakura|lilas|muguet|dahlia|anemone|gerbera|violette|passiflore"),
   ("Plantes et jardin", r"cactus|monstera|feuille|branche|plante|terrarium|bambou|palmier|fougere|lierre|bonsai|olivier|succulente|aloe|herbe|trefle|eucalyptus|arbre|ficus|sapin|dionee|gland|pomme de pin|pot|arros|tuyau|treillage|nichoir|serre|graine|jardin|nain|sabot|brouette|sachet|panier"),
   ("Champignons", r"champignon|amanite"), ("Bohème", r"boho|macrame|plume|crochet|kilim|attrape|corde|pompon|tasse|vase|soleil|lune|spirale|coquille|renard|lievre|montagne|vague|etoile|tapis|bougie|encens|cristal|pierre")],
 "Gourmand et maison": [("Fruits et légumes", r"litchi|mure\b|cerise|fraise|citron|raisin|peche|fruit|pomme|poire|ananas|banane|framboise|myrtille|kiwi|pasteque|orange|mangue|grenade|figue|abricot|agrume|cassis|melon|prune|noix|olive|avocat|tomate|carotte|legume|radis|aubergine|poivron|courge|citrouille|groseille|papaye|physalis|piment|brocoli|artichaut|petitspois|petits pois|cosse|chataigne"),
   ("Douceurs", r"chou a la creme|affogato|milkshake|granite|croissant|macaron|glace|cupcake|bonbon|sucette|biscuit|guimauve|tarte|gateau|part\b|donut|beignet|chocolat|patisserie|eclair|cookie|gaufre|crepe|muffin|madeleine|brioche|miel|confiture|sucre|caramel|pudding|meringue|cake|tiramisu|churros|praline|nougat|dragee|sundae|taiyaki|cannelle|truffe|clafoutis|flan|cannolo|palmier|yaourt|gelee|chantilly|popcorn"),
   ("Plats", r"sandwich|pizza|burger|frite|sushi|maki|ramen|nouille|oeuf|fromage|saucisse|hot|taco|pates|spaghetti|soupe|riz|dim sum|poke|focaccia|bao|burrata|bretzel|baguette|pain"),
   ("Boissons", r"tasse|cafe|expresso|cocktail|martini|the\b|lait|jus|bouteille|verre|coupe|vin|champagne|limonade|soda|canette|thermos|mug|theiere|cafetiere|matcha|boba|bubble"),
   ("Cuisine", r"machine|cocotte|moulin|casserole|poele|toque|fouet|rouleau|grille|four|frigo|mixeur|bol|assiette|couvert|cuillere|fourchette|couteau|cuisine|tablier|planche|epice|sel\b|poivre|huile|conserve|bocal|boite|pot\b|passoire|gaufrier|beurrier|glacon|biberon"),
   ("Maison", r"bibliotheque|banquette|interphone|clochette|lampadaire|cle|cadenas|serrure|coussin|pouf|lampe|lanterne|veilleuse|escalier|fenetre|balcon|chaise|fauteuil|canape|lit\b|miroir|horloge|reveil|vase|bougie|tapis|rideau|maison|panier|cadre|etagere|tiroir|commode|baignoire|savon|linge|fer\b|aspirateur|balai|seau|ventilateur|bouillotte|extincteur|briquet|sablier|vide|banc|cadran|chariot|ascenseur|sonnette|caisse|tente"),
   ("Bureau et loisirs", r"agenda|bloc|de a coudre|tambour|devidoir|stylo|crayon|carnet|cahier|calculatrice|marque|ciseaux|agrafe|trombone|regle|gomme|post|bobine|fil\b|aiguille|tricot|laine|pelote|couture|tisser|epingle|metre|peinture|peintre|pinceau|encrier|craie|tampon|cachet|punaise|perforatrice|origami|niveau|marteau|perles|embosser|presse|morse|jukebox|cabine|telephone|radio|television|appareil|lettre|enveloppe|timbre|journal|globe")],
 "Animaux": [("Chats", r"chat\b|chaton|chat |minou"), ("Chiens", r"chien|teckel|berger|bouledogue|carlin|caniche|cocker|chihuahua|golden|husky|labrador|spitz|shiba|corgi|beagle|yorkshire|bichon|dalmatien|collie|patte|os\b|niche|laisse"),
   ("Mer", r"poisson|meduse|hippocampe|raie|etoile|oursin|carpe|koi|bernard|homard|pieuvre|poulpe|tortue|axolotl|dauphin|baleine|requin|crabe|crevette|phoque|loutre|corail|coquillage|calamar|narval|morse|pingouin|manchot|otarie|nautile|anemone"),
   ("Papillons et insectes", r"papillon|coccinelle|abeille|libellule|escargot|chenille|fourmi|scarabee|guepe|luciole|araignee|bourdon|criquet|sauterelle|mante|phasme|cigale|ver\b"),
   ("Oiseaux", r"oiseau|flamant|perroquet|perruche|colibri|hirondelle|hibou|chouette|cygne|canard|poussin|colombe|pigeon|paon|toucan|merle|moineau|aigle|faucon|autruche|poule|coq\b|pelican"),
   ("Animaux fantastiques", r"licorne|dragon|phenix|pegase|sirene|griffon|kraken|yeti"),
   ("Autres animaux", r"ours|nounours|lapin|lievre|renard|fennec|panda|capybara|grenouille|belier|mouton|agneau|suricate|ornithorynque|pangolin|souris|hamster|ecureuil|herisson|koala|singe|lemurien|elephant|girafe|zebre|lion|tigre|leopard|panthere|cheval|poney|vache|cochon|biche|cerf|faon|loup|raton|paresseux|alpaga|lama|chevre|okapi|wombat|tapir|serpent|cameleon|gecko|lezard|bebe|couple|animal")],
 "Vacances": [("Mer et plage", r"coquillage|coquille|conque|vague|huitre|corail|oursin|parasol|bouee|ballon|plage|sable|serviette|maillot|short|tong|lunettes|creme|seau|pelle|pedalo|surf|palmier|ile\b|perle|nautile|ammonite|etoile de mer|sous-?marin|bateau|voilier|ancre|phare|dune|glaciere|transat|crabe|tuba|palme|bouteille|sirene|pirate|trident|piscine|nageur|sauveteur|raie|pieuvre|poisson|anemone|sardine|gouvernail|limace|pelican|gecko|chapeau|boho|etanche|frangipanier"),
   ("Voyage", r"etiquette de bagage|caravane|tramway|dirigeable|motel|valise|passeport|boussole|carte|globe|billet|carnet|montgolfiere|parachute|taxi|scooter|moto|van\b|train|locomotive|bus|voiture|velo|appareil|coffre|pompe|panneau|camping|tente|sac a dos|route|plan\b|guide|jumelles|thermos|clehotel|cle hotel|telecabine|telepherique|cabine"),
   ("Monuments et villes", r"tour\b|tour |chateau|pyramide|sphinx|torii|arche|amphore|gratte|paris|annecy|immeuble|monument|statue|colisee|pont|eglise|cathedrale|rosace|ville|borne"),
   ("Régions de France", r"bretagne|rochelle|corse|arcachon|marseille|nice|biarritz|provence|alpes|lyon|bordeaux|bourgogne|nord|nantes|alsace|mayotte|basque|loire|lille|dijon|nancy|jura|menton|etretat|antilles|auvergne|chartres|limoges|manche|normandie"),
   ("Montagne et hiver", r"flocon|bonnet|luge|ski|snowboard|neige|sapin|chalet|montagne|raquette|patin|moufle|echarpe|bonhomme|igloo"),
   ("Douceurs d'été", r"glace|sorbet|cocktail|limonade|pasteque|fruit|ananas|coco|queue")],
 "Beauté et onglerie": [("Ongles", r"vernis|ongle|lampe|nuancier|lime|capsule|pince\b|cuticule|polissoir|faux ongle|gel\b|top coat|press"),
   ("Maquillage", r"levre|rouge|gloss|poudrier|houppette|palette|pinceau|mascara|recourbe|eyeliner|fard|blush|crayon|eponge|fond de teint|correcteur|ombre|cils|sourcil|maquillage|roll"),
   ("Cheveux", r"pince|brosse|peigne|seche|sechoir|lisseur|bigoudi|barrette|chouchou|bandeau|serre|boucleur|fer\b|ciseaux|perruque|elastique|cheveu"),
   ("Soins et spa", r"parfum|creme|serum|huile|goutte|ampoule|masque|rouleau|gua|flacon|pot\b|tube|savon|bain|baignoire|lavabo|brumisateur|distributeur|spa|pierres|bougie|brule|jade|lotion|spray|coton|bonnet|douche|serviette|trousse|miroir|vanity")],
 "Mode et bijoux": [("Sacs", r"sac|pochette|bourse|cabas|vanity|trousse|portefeuille|porte-?monnaie|cartable|minaudiere"),
   ("Chaussures", r"botte|bottine|basket|escarpin|sandale|mule|ballerine|babies|espadrille|claquette|pantoufle|chausson|pointes|tong|chaussure|talon|derby|mocassin|sabot"),
   ("Bijoux", r"bague|collier|bracelet|boucle|perle|diamant|pierre|cabochon|broche|epingle|pendentif|chaine|maillon|gourmette|jonc|chevaliere|anneau|piercing|puce|earcuff|diademe|couronne|tiare|montre|medaillon|camee|opale|ambre|cristal|strass|marquise|verre de mer|verredemer|torsade|oeil de chat|oeildechat|goutte|spirale|bijou|rubis|saphir|emeraude"),
   ("Accessoires", r"lunettes|chapeau|casquette|eventail|masque|casque|barrette|peigne|gant|echarpe|etole|foulard|cache-?oreilles|ceinture|parapluie|ombrelle|noeud|serre-tete|cravate|bretelle|bonnet|beret|voile"),
   ("Vêtements", r"robe|tutu|jupe|corset|veste|manteau|doudoune|pull|t-shirt|top|chemise|pantalon|jean|short|lingerie|maillot|kimono|peignoir|pyjama|chaussette|ras de cou|rasdecou|tablier|serviette|cintre|mannequin|machine"),
   ("Imprimés animaux", r"leopard|zebre|zebr|dalmatien|faon|ecaille|serpent|python|croco")],
 "Y2K": [("Musique", r"cassette|baladeur|vinyle|casque|ecouteur|walkman|disque|cd\b|radio|micro|enceinte|dictaphone|boombox|ipod|mp3|platine"),
   ("Jeux vidéo", r"manette|console|borne|flipper|jeu\b|joystick|game|arcade|pistolet"),
   ("Téléphones et ordinateurs", r"telephone|smartphone|bipeur|talkie|ordinateur|ecran|tele\b|petitetele|souris|curseur|clavier|disquette|webcam|camera|cle\b|clapet|portable|imprimante|fenetre|dossier|chargeur|cable|batterie|prise|bulle de message"),
   ("Photo", r"appareil|visionneuse|polaroid|photo|camescope|pellicule|flash"),
   ("Jouets et déco", r"fauteuil|canape|gonflable|ardoise|morpion|boulier|animal virtuel|animalvirtuel|tamagotchi|yoyo|toupie|robot|lampe|lave|stickers|bombe|combine|sablier"),
   ("Néon", r"neon"), ("Pixel", r"pixel"), ("Chrome et cyber", r"cyber|chrome|tribal|tourbillon|ressort|epine|belier")],
 "Nuit et magie": [("Étoiles et ciel", r"etoile|etincelle|comete|meteorite|constellation|soleil|nuage|eclair|arc\b|arc-en|arc "),
   ("Lune et planètes", r"lune|planete|saturne|venus|neptune|mercure|mars\b|jupiter|terre|galaxie|eclipse"),
   ("Espace", r"fusee|navette|astronaute|rover|capsule|satellite|ovni|alien|martien|telescope|casque|station|spatial|soucoupe"),
   ("Magie et sorcellerie", r"potion|grimoire|chaudron|baguette|cristal|amethyste|geode|boule|tarot|carte|parchemin|balai|chapeau|sorci|fee\b|magie|runes|pendule|bougie|chandelier|plume|sablier|ange|angelot|aile|trefle|doigts|scarabee"),
   ("Signes et symboles", r"cancer|scorpion|taureau|capricorne|verseau|gemeaux|sagittaire|croix|yin|\bom\b|oeil|\bil\b|main\b|cachet|spirale|infini|signe|vierge|balance|zodiaque|dollar|point|tribal|ailes|fer\b|hieroglyphe|pharaon|canope|buste|esperluette|hashtag|cible"),
   ("Gothique", r"fantome|crane|dague|poignard|lame|rasoir|cercueil|chauve|vampire|araignee|toile|flamme|goutte|larme|coeur|rose|maison|roue|serpent|epee|epine|chaine|cadenas|couronne|vitrail|grille|miroir|clous|monstre|emo|brise|casse|dechire|rock|velours|tete")],
 "Fête et lettres": [("Lettres", r"lettre"), ("Chiffres", r"chiffre"),
   ("Drapeaux et fiertés", r"drapeau|pride|fierte|trans\b|\bbi\b|lesbien|queer|pronom|binaire|intersexe|genderfluid|asexuel|agenre|romantique|arc-en-ciel|amour libre|nos droits|gay"),
   ("Fête", r"boule|disco|projecteur|ballon|confetti|cotillon|gateau|bougie|cadeau|champagne|coupe|guirlande|chapeau|masque|serpentin|ticket|capsule|surprise|tapis|badge|plaque|jeton|\bdes?\b|derose|derouge|dominos?|carre d|klaxon|langue|bulle|lunettes|cocotte|programme|coeur"),
   ("Fête foraine et cinéma", r"manege|grande roue|granderoue|chapiteau|popcorn|pop-corn|peche|pince|machine|autotamponneuse|cinema|bobine|photomaton|potelets|appareil photo|projecteur"),
   ("Musique", r"micro|guitare|vinyle|note|mediator|maracas|synthe|gramophone|platine|kalimba|harpe|saxophone|harmonica|xylophone|metronome|boite a musique|boiteamusique|enceinte|piano|tambour|batterie|violon|danse|danseuse"),
   ("Sport", r"haltere|muscu|patin|chaussure|basket|corde|gourde|quille|monocycle|cavalier|selle|boomerang|curling|baseball|croquet|hockey|badminton|volant|natation|cerceau|chronometre|medaille|trophee|raquette|velo|skate|roller|ballon")],
}
def range_famille(f):
    regles = R.get(f["nom"], []); G = [(nom, re.compile(rx), []) for nom, rx in regles]; autres = []
    for n, nom in f["L"]:
        t = sa((nom or "") + " " + n)
        for gn, rx, L in G:
            if rx.search(t): L.append(n); break
        else: autres.append(n)
    col = lambda n: COUL.get(n, 99999)
    noms = {n: (nom or n) for n, nom in f["L"]}
    def alpha(L, mot):   # lettres A→Z et chiffres 0→9, style par style (le style le plus rose d'abord)
        import re as _re
        def cle(n):
            m = _re.match(r"\s*" + mot + r"\s+(\S)\s*(.*)", sa(noms[n]))
            return (m.group(2), m.group(1)) if m else ("~" + sa(noms[n]), "")
        st = {}
        for n in L: k = cle(n)[0]; st[k] = min(st.get(k, 99999), col(n))
        return sorted(L, key=lambda n: (st[cle(n)[0]], cle(n)[0], cle(n)[1]))
    out = [(gn, alpha(L, "lettre") if gn == "Lettres" else alpha(L, "chiffre") if gn == "Chiffres" else sorted(L, key=col)) for gn, rx, L in G if L]
    if autres: out.append(("Autres", sorted(autres, key=col)))
    return out
if __name__ == "__main__":
    res = {}
    for f in d:
        r = range_famille(f); res[f["nom"]] = r
        print(f["nom"], " | ".join(f"{g}:{len(L)}" for g, L in r))
        if len(sys.argv) > 1:
            au = dict(r).get("Autres", []); noms = {n: nom for n, nom in f["L"]}
            print("   autres:", ", ".join((noms[n] or n) for n in au[:80]))
    if "--ecrit" in sys.argv:
        open("C:/Users/marie/Documents/Loginail/site-perso-d127/idees/creer-dans-appli-2611/charms-rangement.js", "w", encoding="utf-8").write(
          "/* 29/11 soir (Marie : « dans cœur et nœud, d'abord les cœurs, ensuite les nœuds […] et pour le reste aussi ; mieux c'est trié, plus les gens comprendront ») :\n"
          "   dans chaque famille, les charms par SORTE (d'après leur nom), puis par COULEUR dans chaque sorte (charms-couleurs.js). Fabriqué par rangement.py. */\n"
          "window.CH_RANGEMENT = " + json.dumps({k: [[g, L] for g, L in v] for k, v in res.items()}, ensure_ascii=False, separators=(",", ":")) + ";\n")
        print("écrit")
