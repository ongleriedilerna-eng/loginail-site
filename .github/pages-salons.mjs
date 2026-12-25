/* 18/11 (Marie : « une page par salon ») — fabrique loginail.fr/nom-du-salon/ pour chaque site EN LIGNE.
   09/12 (Marie : « je veux que leur site aide à être trouvée sur Google ») : cette page EST maintenant le site du salon.
   - Sans JavaScript (Google au premier passage, WhatsApp, iMessage, Bing…), elle contient en texte tout ce que la pro a rempli :
     « Prothésiste ongulaire à Ville », adresse, téléphone, horaires, prestations et prix, présentation, photo,
     et une fiche cachée « salon d'ongles » (schema.org NailSalon) que Google lit.
   - Avec JavaScript, elle affiche le vrai site (loginail-creer/pret.html) À CETTE ADRESSE, sans partir ailleurs :
     avant, elle envoyait vers pret.html, qui interdit à Google de le ranger (noindex) → aucun salon n'était trouvable.
   - La photo devient un vrai fichier (nom-du-salon/photo.jpg) : avant, elle était collée dans la page (950 Ko, aperçu cassé).
   - sitemap-salons.xml : la liste des salons donnée à Google (annoncée dans robots.txt).
   Lancé par .github/workflows/pages-salons.yml (toutes les 10 minutes, ou à la main). */
import fs from "node:fs";
import path from "node:path";

const RACINE = process.cwd();
const API = "https://scfhaombuptmrlkdhcsl.supabase.co/rest/v1/rpc/";
const CLE = "sb_publishable_lYx1ZH0k3EFrUhZ3v0W8gw_yhGPOhbq";   /* la clé publique, déjà écrite dans le site */
const MARQUE = '<meta name="loginail-page-salon" content="1">';  /* seules les pages qui portent cette marque peuvent être effacées */
const NOTRE = /^(index\.html|photo\.(jpg|png|webp))$/;            /* les seuls fichiers que le robot met dans le dossier d'un salon */

const rpc = async (nom, corps) => { const r = await fetch(API + nom, { method: "POST", headers: { apikey: CLE, "Content-Type": "application/json" }, body: JSON.stringify(corps || {}) });
  if (!r.ok) throw new Error(nom + " : " + r.status + " " + (await r.text())); return r.json(); };
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const court = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };
const absolue = u => !u ? "" : /^https?:\/\//.test(u) ? u : "https://loginail.fr/" + String(u).replace(/^(\.\.\/|\.\/|\/)+/, "");
const euros = p => { const n = Number(p); return (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ",")) + " €"; };
const heure = h => { const [a, b] = String(h).split(":"); return +a + " h" + (b && b !== "00" ? " " + b : ""); };
const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const JOURS_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const ecrire = (fic, contenu) => { if (fs.existsSync(fic) && Buffer.compare(fs.readFileSync(fic), Buffer.from(contenu)) === 0) return false; fs.writeFileSync(fic, contenu); return true; };

/* les créneaux d'un jour : [["08:00","12:00"],["14:00","18:30"]] (pd/pf = la pause du midi) */
const creneaux = j => !j || !j.d || !j.f ? [] : j.pd && j.pf ? [[j.d, j.pd], [j.pf, j.f]] : [[j.d, j.f]];

/* la photo principale : un vrai fichier dans le dossier du salon */
function photo(b, dos) {
  const ph = (b.photos || [])[+b.principale || 0] || (b.photos || [])[0], u = ph && ph.url;
  const m = /^data:image\/(jpeg|jpg|png|webp);base64,(.+)$/.exec(u || "");
  if (m) { const ext = m[1] === "jpeg" ? "jpg" : m[1], nom = "photo." + ext; return { nom, octets: Buffer.from(m[2], "base64") }; }
  return u && !/^data:/.test(u) ? { url: absolue(u) } : null;
}

function fiche(b, url, img, prestas) {   /* schema.org : la carte d'identité du salon pour Google */
  const f = { "@context": "https://schema.org", "@type": "NailSalon", name: b.nom, url, description: `Prothésiste ongulaire${b.ville ? " à " + b.ville : ""}.` };
  if (img) f.image = img;
  if (b.telephone) f.telephone = b.telephone.replace(/\s+/g, " ").trim();
  if (!b.adresseCachee && (b.rue || b.ville)) f.address = { "@type": "PostalAddress", streetAddress: b.rue || undefined, postalCode: b.cp || undefined, addressLocality: b.ville || undefined, addressCountry: "FR" };
  else if (b.ville) f.address = { "@type": "PostalAddress", addressLocality: b.ville, addressCountry: "FR" };
  if (!b.adresseCachee && b.position && b.position.latitude) f.geo = { "@type": "GeoCoordinates", latitude: b.position.latitude, longitude: b.position.longitude };
  const h = (b.horaires || []).flatMap((j, i) => creneaux(j).map(([o, c]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: JOURS_EN[i], opens: o, closes: c })));
  if (h.length) f.openingHoursSpecification = h;
  const prix = prestas.map(p => Number(p.prix)).filter(n => n > 0);
  if (prix.length) f.priceRange = `${euros(Math.min(...prix))} – ${euros(Math.max(...prix))}`;
  if (prestas.length) f.hasOfferCatalog = { "@type": "OfferCatalog", name: "Prestations", itemListElement: prestas.map(p => {
    const o = { "@type": "Offer", itemOffered: { "@type": "Service", name: p.nom, ...(p.detail ? { description: court(p.detail, 200) } : {}) } };
    if (Number(p.prix) > 0) o.priceSpecification = { "@type": "PriceSpecification", price: Number(p.prix), priceCurrency: "EUR", ...(p.typePrix === "des" ? { minPrice: Number(p.prix) } : {}) };
    return o; }) };
  const memes = [b.lienGoogle, b.insta && "https://www.instagram.com/" + String(b.insta).replace(/^@/, "")].filter(Boolean);
  if (memes.length) f.sameAs = memes;
  f.potentialAction = { "@type": "ReserveAction", target: url };
  return JSON.stringify(f).replace(/</g, "\\u003c");
}

function page(slug, b, img) {
  const nom = court(b.nom || slug, 60), ville = court(b.ville, 40);
  const titre = ville ? `${nom} · Prothésiste ongulaire à ${ville}` : `${nom} · Prothésiste ongulaire`;
  /* 20/12 (Marie) : seulement la note Google, plus jamais celle de Booksy ou Planity */
  const avis = b.note && b.nbAvis && (!b.sourceAvis || b.sourceAvis === "Google") ? ` ${String(b.note).replace(".", ",")}/5 sur Google (${b.nbAvis} avis).` : "";
  const prestas = (b.prestations || []).filter(p => p && p.nom && p.cachee !== true);   /* 17/12 : « Pas sur mon site » = absente de la page Google aussi */
  const quelques = prestas.filter(p => p.famille !== "plus").slice(0, 3).map(p => p.nom.toLowerCase()).join(", ");
  const desc = court(`${nom}, prothésiste ongulaire${ville ? " à " + ville : ""}.${quelques ? " " + quelques.charAt(0).toUpperCase() + quelques.slice(1) + "." : ""}${avis} Réservez en ligne 24 h/24.`, 160);
  const url = `https://loginail.fr/${slug}/`, vers = `/loginail-creer/pret.html?public&s=${slug}`;
  const adresse = !b.adresseCachee && (b.rue || b.cp || b.ville) ? [b.rue, [b.cp, b.ville].filter(Boolean).join(" ")].filter(Boolean).join(", ") : "";
  const tel = b.telephone ? String(b.telephone).replace(/\s+/g, " ").trim() : "";
  const lignePrix = p => Number(p.prix) > 0 ? (p.typePrix === "des" ? "à partir de " : "") + euros(p.prix) : "";
  const listeP = fam => prestas.filter(fam).map(p => `<li>${esc(p.nom)}${lignePrix(p) ? ` : ${esc(lignePrix(p))}` : ""}${p.detail ? `<br><small>${esc(court(p.detail, 200))}</small>` : ""}</li>`).join("\n");
  const horaires = (b.horaires || []).length ? JOURS.map((j, i) => { const c = creneaux((b.horaires || [])[i]); return `<li>${j} : ${c.length ? c.map(([o, f]) => heure(o) + " – " + heure(f)).join(", ") : "fermé"}</li>`; }).join("\n") : "";
  const insta = b.insta ? String(b.insta).replace(/^@/, "") : "";
  /* le contenu lisible par Google : il est remplacé par le vrai site dès que le JavaScript tourne (même chose pour tout le monde) */
  const corps = `<main class="seo">
<h1>${esc(nom)}, prothésiste ongulaire${ville ? " à " + esc(ville) : ""}</h1>
${avis ? `<p>${esc(avis.trim())}</p>` : ""}
<p><a href="${vers}">Réserver en ligne chez ${esc(nom)}</a></p>
${adresse || tel ? `<h2>Adresse et contact</h2>\n<p>${adresse ? esc(adresse) : ""}${adresse && tel ? "<br>" : ""}${tel ? `<a href="tel:${esc(tel.replace(/[^0-9+]/g, ""))}">${esc(tel)}</a>` : ""}</p>` : ""}
${horaires ? `<h2>Horaires</h2>\n<ul>\n${horaires}\n</ul>` : ""}
${prestas.some(p => p.famille !== "plus") ? `<h2>Prestations et prix</h2>\n<ul>\n${listeP(p => p.famille !== "plus")}\n</ul>` : ""}
${prestas.some(p => p.famille === "plus") ? `<h2>En plus</h2>\n<ul>\n${listeP(p => p.famille === "plus")}\n</ul>` : ""}
${b.presentation ? `<h2>Qui suis-je</h2>\n<p>${esc(b.presentation)}</p>` : ""}
${img ? `<img src="${esc(img.replace("https://loginail.fr", ""))}" alt="${esc(`Ongles réalisés par ${nom}${ville ? ", prothésiste ongulaire à " + ville : ""}`)}" width="600" loading="lazy">` : ""}
${insta ? `<p>Instagram : <a href="https://www.instagram.com/${esc(insta)}">@${esc(insta)}</a></p>` : ""}
</main>`;
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${MARQUE}
<title>${esc(titre)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(nom)}">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="fr_FR">
${img ? `<meta property="og:image" content="${esc(img)}">\n<meta name="twitter:image" content="${esc(img)}">\n` : ""}<meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${esc(titre)}">
<meta name="twitter:description" content="${esc(desc)}">
<script type="application/ld+json">${fiche(b, url, img, prestas)}</script>
<style>html.js .seo{visibility:hidden}body{margin:0;background:#F6F3EF;color:#1E1C1B;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}.seo{max-width:640px;margin:0 auto;padding:24px 18px}.seo img{width:100%;height:auto;border-radius:16px}.seo small{color:#6b645e}a{color:inherit}</style>
<script>
/* le vrai site du salon, affiché ICI (même adresse) : on lit loginail-creer/pret.html et on l'écrit à la place de cette page */
(function(){
  var S=${JSON.stringify(slug)},V=${JSON.stringify(vers)};
  document.documentElement.className+=" js";
  var r="";try{r=document.referrer&&new URL(document.referrer).hostname!==location.hostname?"&r="+encodeURIComponent(new URL(document.referrer).hostname):""}catch(e){}
  var plus=location.search.replace(/^\\?/,"");   /* ce qui suit l'adresse (retour de paiement…) : on le garde */
  var repli=function(){location.replace(V+(plus?"&"+plus:"")+r+location.hash)};   /* si quelque chose échoue : l'ancienne façon (on part vers le vrai site) */
  if(!window.fetch||!history.replaceState)return repli();
  fetch("/loginail-creer/pret.html",{credentials:"same-origin"}).then(function(x){if(!x.ok)throw 0;return x.text()}).then(function(h){
    var tete=document.querySelectorAll('head > meta[name="description"], head > link[rel="canonical"], head > meta[property^="og:"], head > meta[name^="twitter:"], head > script[type="application/ld+json"]');
    var garde="";for(var i=0;i<tete.length;i++)garde+=tete[i].outerHTML;
    h=h.replace(/<meta name="robots" content="noindex">/i,"")
       .replace(/<head>/i,'<head><base href="/loginail-creer/">'+garde)
       .replace(/<title>[\\s\\S]*?<\\/title>/i,"<title>"+document.title.replace(/</g,"&lt;")+"</title>");
    var q="?"+plus;if(!/(^|&)public(&|=|$)/.test(plus))q="?public"+(plus?"&"+plus:"");if(!/(^|&)s=/.test(plus))q+="&s="+S;if(!/(^|&)r=/.test(plus))q+=r;
    history.replaceState(null,"","/"+S+"/"+q+location.hash);
    document.open();document.write(h);document.close();
  }).catch(repli);
})();
</script>
</head>
<body>
${corps}
</body>
</html>
`;
}

const liste = await rpc("sites_en_ligne");
const enLigne = new Set(), plan = [];
let ecrites = 0, effacees = 0, sautees = [];
for (const { slug } of liste) {
  if (!/^[a-z0-9-]{3,40}$/.test(slug)) continue;
  const dos = path.join(RACINE, slug), fic = path.join(dos, "index.html");
  /* une adresse déjà prise par le site Loginail lui-même (dossier ou fichier) : on n'y touche jamais */
  if ((fs.existsSync(dos) && !(fs.existsSync(fic) && fs.readFileSync(fic, "utf8").includes(MARQUE))) || fs.existsSync(dos + ".html")) { sautees.push(slug); continue; }
  let b; try { b = await rpc("lire_site", { s: slug }); } catch (e) { console.log("lecture impossible", slug, e.message); enLigne.add(slug); continue; }
  if (!b || typeof b !== "object" || Array.isArray(b) || !b.nom) continue;
  enLigne.add(slug);
  fs.mkdirSync(dos, { recursive: true });
  const ph = photo(b, dos);
  let img = "";
  if (ph && ph.octets) { if (ecrire(path.join(dos, ph.nom), ph.octets)) ecrites++; img = `https://loginail.fr/${slug}/${ph.nom}`; }
  else if (ph && ph.url) img = ph.url.split("#")[0];   // 25/12 : « #p » (la petite photo existe) ne va pas dans l'aperçu
  for (const f of fs.readdirSync(dos)) if (/^photo\./.test(f) && !(ph && ph.nom === f)) fs.rmSync(path.join(dos, f));   /* l'ancienne photo, si elle a changé de format */
  if (ecrire(fic, page(slug, b, img))) ecrites++;
  plan.push(`  <url><loc>https://loginail.fr/${slug}/</loc><changefreq>weekly</changefreq></url>`);
}
/* un site qui n'est plus en ligne : sa page s'en va (l'adresse retombe sur 404.html, comme avant) */
for (const d of fs.readdirSync(RACINE, { withFileTypes: true })) {
  if (!d.isDirectory() || enLigne.has(d.name)) continue;
  const dos = path.join(RACINE, d.name), fic = path.join(dos, "index.html");
  if (fs.existsSync(fic) && fs.readFileSync(fic, "utf8").includes(MARQUE) && fs.readdirSync(dos).every(f => NOTRE.test(f))) { fs.rmSync(dos, { recursive: true }); effacees++; }
}
/* la liste des salons pour Google (robots.txt l'annonce) */
plan.sort();
if (ecrire(path.join(RACINE, "sitemap-salons.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${plan.join("\n")}${plan.length ? "\n" : ""}</urlset>\n`)) ecrites++;
console.log(`${liste.length} site(s) en ligne · ${ecrites} fichier(s) écrit(s) · ${effacees} effacée(s)` + (sautees.length ? ` · adresses déjà prises : ${sautees.join(", ")}` : ""));
