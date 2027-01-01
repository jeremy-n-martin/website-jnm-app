// Alètheia, fil partagé. Tout texte venu du fil passe par textContent, jamais par innerHTML.
// Téléphones dont le navigateur n'a plus été mis à jour (Android 11 d'origine, iPhone avant iOS 14).
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...n) { while (this.lastChild) this.lastChild.remove(); this.append(...n); };
const $ = (s, r = document) => r.querySelector(s);
const APPLI = window.Natif || null;      // la même page sert dans l'appli Android, qui va chercher et garde le fil elle-même
const FIL = APPLI ? 'fil.js' : 'https://dl.jnm.app/aletheia-fil/fil.js';
const TRACES = {
  une: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', direct: 'M13 2 4 14h7l-1 8 9-12h-7z', gardes: 'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z',
  cherche: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4', reglages: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4v6M8 14v6', sortir: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  envoyer: 'M12 15V3M7.5 7.500 12 3l4.500 4.500M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7', plus: 'M12 3.500l1.900 5.100 5.100 1.900-5.100 1.900L12 17.500l-1.900-5.100L5 10.500l5.100-1.900zM19 16v5M16.500 18.500h5', relire: 'M20 11a8 8 0 1 0-2 6M20 5v6h-6', fil: 'M8 6h12M8 12h12M8 18h12M4 6v.01M4 12v.01M4 18v.01',
};
const VUES = [['une', 'À la une'], ['direct', 'En direct'], ['cherche', 'Chercher'], ['gardes', 'Enregistrés'], ['reglages', 'Réglages']];
const IA = ['modeles', 'agents', 'recherche', 'puces', 'ia_societe'];
const TAGS = { modeles: ['Modèles', 'Sorties et capacités des modèles'], agents: ['Agents', 'IA qui agit : code, robots'], recherche: ['Recherche', "Découvertes et méthodes de l'IA"], puces: ['Puces', 'Semi-conducteurs, centres de données'], ia_societe: ['Société', "Lois, emploi, argent, dérives de l'IA"],
  principia: ['Principia', 'Maths, physique, quantique, matériaux'], vivant: ['Vivant', 'Biologie, chimie, médecine'], cosmos: ['Cosmos', 'Astronomie et espace'], terre: ['Terre', 'Climat, géologie, océans, énergie'],
  numerique: ['Numérique', 'Technologie et cybersécurité'], geopolitique: ['Géopolitique', 'Guerres et diplomatie'], france: ['France', 'Politique et vie en France'], economie: ['Économie', 'Marchés, entreprises, emploi'],
  monde: ['Monde', "Faits à l'étranger"], culture: ['Culture', 'Arts, cinéma, livres, musique'], jeux: ['Jeux', 'Jeux vidéo'], sport: ['Sport', 'Toutes disciplines'] };
const RANG = [['ia', 'IA'], ...Object.entries(TAGS).filter(([k]) => !IA.includes(k)).map(([k, v]) => [k, v[0]])];
const MODULE = { plus: 1.6, normal: 1, moins: .5, jamais: 0 };
const LANGUES = { en: "de l'anglais", de: "de l'allemand", es: "de l'espagnol", it: "de l'italien", pt: 'du portugais', ru: 'du russe', ja: 'du japonais', nl: 'du néerlandais', tr: 'du turc', ca: 'du catalan', ar: "de l'arabe", zh: 'du chinois', uk: "de l'ukrainien", pl: 'du polonais', ko: 'du coréen' };
const famille = (t) => IA.includes(t) ? 'ia' : ['principia', 'vivant', 'cosmos', 'terre'].includes(t) ? t : 'x';
const nomTag = (t) => (IA.includes(t) ? 'IA · ' : '') + (TAGS[t]?.[0] || 'Divers');

// Tout ce que le lecteur règle reste dans son navigateur.
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem('aletheia.' + k)) ?? d; } catch { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem('aletheia.' + k, JSON.stringify(v)); return true; } catch { dire('Ce navigateur ne permet pas de garder tes choix.'); return false; } };
let poids = lire('poids', {}), gardes = lire('gardes', []), choix = new Set(lire('choix', []));
let fil = null, souci = '', vue = 'une', montrees = 30, mot = '', neuf = null;

function h(tag, at = {}, ...enfants) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...enfants.flat(3).filter((x) => x != null && x !== false && x !== ''));
  return e;
}
function ico(n) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'i'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', TRACES[n]); s.append(p); return s; }
const pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;
function depuis(s) { const m = Math.max(0, Math.round((Date.now() / 1000 - s) / 60)); return m < 1 ? "à l'instant" : m < 60 ? `${m} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} j`; }
const ilya = (s) => { const d = depuis(s); return d.startsWith('à') ? d : 'il y a ' + d; };
let minuteur; function dire(t) { const m = $('#mot'); m.textContent = t; m.hidden = false; clearTimeout(minuteur); minuteur = setTimeout(() => { m.hidden = true; }, 3200); }
const lien = (u) => /^https?:\/\//i.test(u) ? u : '#';
const simple = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ');

// ---------- données ----------
window.recevoirFil = (d) => { if (d && Array.isArray(d.sujets)) neuf = d; };
function charger() {
  return new Promise((fini) => {
    const s = document.createElement('script'), fin = () => { s.remove(); clearTimeout(t); fini(); };
    const t = setTimeout(() => { souci = 'Le fil met trop de temps à arriver.'; fin(); }, 20000);
    neuf = null; s.src = FIL + '?' + Math.floor(Date.now() / 120000);
    s.onload = () => { if (neuf) { fil = neuf; souci = ''; } else souci = "Le fil est illisible pour l'instant."; fin(); };
    s.onerror = () => { souci = 'Pas de connexion, ou fil indisponible.'; fin(); };
    document.head.append(s);
  });
}
const dansChoix = (x) => !choix.size || choix.has(IA.includes(x.g) ? 'ia' : x.g);
const note = (x) => x.s * MODULE[poids[x.g] || 'normal'];
function liste() {
  if (vue === 'gardes') return gardes;
  let L = fil?.sujets || [];
  if (vue === 'cherche') {
    const M = simple(mot).split(/\s+/).filter((m) => m.length > 1);
    return M.length ? L.filter((x) => { const t = simple([x.t, x.d, x.n, nomTag(x.g), ...(x.r?.p || []), ...(x.x || []).flatMap((a) => [a.t, a.n])].join(' ')); return M.every((m) => t.includes(m)); }).sort((a, b) => b.h - a.h) : [];
  }
  L = L.filter(dansChoix);
  return vue === 'direct' ? [...L].sort((a, b) => b.h - a.h) : L.filter((x) => choix.size || note(x) > 0).sort((a, b) => note(b) - note(a));
}

// ---------- affichage ----------
function initiales(n) { const t = [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 6; return h('span', { class: 'avatar t' + t, 'aria-hidden': 'true' }, n.replace(/^(Le|La|Les|L'|The) ?/i, '').slice(0, 1).toUpperCase()); }
const estGarde = (x) => gardes.some((g) => g.u === x.u);
function carte(x) {
  const autres = (x.x || []), bs = h('button', { class: 'acte', 'aria-pressed': String(estGarde(x)), 'aria-label': 'Enregistrer', title: 'Enregistrer' }, ico('gardes'));
  bs.addEventListener('click', () => {
    const avant = gardes; gardes = estGarde(x) ? gardes.filter((g) => g.u !== x.u) : [{ ...x }, ...gardes].slice(0, 300);
    if (!ecrire('gardes', gardes)) gardes = avant;
    bs.setAttribute('aria-pressed', String(estGarde(x))); dire(estGarde(x) ? 'Enregistré sur cet appareil.' : 'Retiré des enregistrés.');
  });
  const versions = h('ul', { class: 'versions', hidden: true }, autres.map((a) => h('li', {}, h('a', { href: lien(a.u), target: '_blank', rel: 'noopener noreferrer' }, h('b', {}, a.n), h('small', {}, ' · ' + depuis(a.h)), h('span', {}, a.t)))));
  const ouvre = autres.length > 0 && h('button', { class: 'acte', 'aria-expanded': 'false', onclick: (e) => { const b = e.currentTarget, o = versions.hidden; versions.hidden = !o; b.setAttribute('aria-expanded', String(o)); } }, ico('fil'), pl(autres.length + 1, 'rédaction'));
  const u = lien(x.u), r = x.r && Array.isArray(x.r.p) && x.r.p.length ? x.r : null;
  // Le texte du bouton est arrivé avec le fil : il s'ouvre sur place, même sans réseau ni PC allumé.
  const plus = r && h('div', { class: 'plus', hidden: true, id: 'r' + x.i }, h('ul', {}, r.p.map((p) => h('li', {}, p))),
    r.m && h('p', { class: 'terme' }, h('b', {}, r.m[0]), ' : ' + r.m[1]),
    h('p', { class: 'note' }, (r.de ? `Résumé écrit par une IA à partir de l'article de ${r.de}.` : 'Résumé écrit par une IA à partir des présentations publiées par les journaux.') + ' Elle peut se tromper.'),
    h('a', { class: 'bouton clair', href: u, target: '_blank', rel: 'noopener noreferrer' }, "Lire l'article sur " + x.n, ico('sortir')));
  const bp = r && h('button', { class: 'savoir', 'aria-expanded': 'false', 'aria-controls': 'r' + x.i }, ico('plus'), h('span', {}, 'En savoir plus'));
  const deplier = () => { const o = plus.hidden; plus.hidden = !o; bp.setAttribute('aria-expanded', String(o)); bp.lastChild.textContent = o ? 'Réduire' : 'En savoir plus'; };
  if (bp) bp.addEventListener('click', deplier);
  return h('article', { class: 'carte f-' + famille(x.g) }, initiales(x.n), h('div', {},
    h('p', { class: 'qui' }, h('b', {}, x.n), h('span', {}, ' · ' + depuis(x.h)), x.l && x.l !== 'fr' && h('span', { class: 'langue' }, 'Traduit ' + (LANGUES[x.l] || ''))),
    h('h2', { class: 'titre' }, r ? h('button', { onclick: deplier }, x.t) : h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, x.t)),
    x.d && h('p', { class: 'chapeau' }, x.d), bp, plus,
    h('div', { class: 'actes' }, h('span', { class: 'marque-tag' }, nomTag(x.g)), ouvre, h('span', { class: 'pousse' }), bs,
      h('button', { class: 'acte', 'aria-label': 'Partager', title: 'Partager', onclick: () => partager(x) }, ico('envoyer')),
      h('a', { class: 'acte', href: u, target: '_blank', rel: 'noopener noreferrer', 'aria-label': "Lire l'original", title: "Lire l'original" }, ico('sortir'))), versions));
}
async function partager(x) {
  const d = x ? { title: x.t, text: x.t, url: x.u } : { title: 'Alètheia', text: "L'information du monde entier, en français.", url: 'https://jnm.app/aletheia/' };
  if (APPLI) return APPLI.partager(d.title, x ? `${x.t}\n${x.u}` : `${d.text}\n${d.url}`);
  try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(x ? `${x.t}\n${x.u}` : d.url); dire('Lien copié.'); } } catch (e) { if (e.name !== 'AbortError') dire("Le partage n'a pas marché."); }
}
const vide = (t, p, ...b) => h('div', { class: 'vide' }, h('h2', {}, t), h('p', {}, p), b);

function rang() {
  const bouton = (k, nom) => h('button', { class: 'tag f-' + (k === 'ia' ? 'ia' : k ? famille(k) : 'x'), 'aria-pressed': String(k ? choix.has(k) : !choix.size), onclick: () => {
    if (!k) choix.clear(); else choix.has(k) ? choix.delete(k) : choix.add(k);
    ecrire('choix', [...choix]); montrees = 30; const g = $('.rang').scrollLeft; rendre(); $('.rang').scrollLeft = g; scrollTo(0, 0);
  } }, nom);
  return h('div', { class: 'rang', role: 'group', 'aria-label': 'Tags' }, bouton('', 'Tout'), RANG.map(([k, n]) => bouton(k, n)));
}
function etatFil() {
  if (!fil) return '';
  const age = Date.now() / 1000 - fil.fait;
  return h('p', { class: 'maj' + (age > 3 * 3600 ? ' vieux' : '') }, age > 3 * 3600 ? `Le fil n'a pas été mis à jour depuis ${depuis(fil.fait)}. Il reprendra tout seul.` : `Mis à jour ${ilya(fil.fait)}`);
}
function rendre() {
  const nom = VUES.find((v) => v[0] === vue)[1];
  document.title = vue === 'une' ? 'Alètheia' : nom + ' · Alètheia';
  $('#menu').replaceChildren(h('a', { class: 'marque', href: '#une' }, h('img', { src: 'logo.svg', alt: '', width: 32, height: 32 }), 'Alètheia'),
    ...VUES.map(([k, n]) => h('a', { class: 'lien', href: '#' + k, 'aria-current': k === vue && 'page', title: n }, ico(k), h('span', {}, n))));
  const droite = h('div', { class: 'droite' }, h('button', { class: 'rond', 'aria-label': 'Partager Alètheia', title: 'Partager Alètheia', onclick: () => partager() }, ico('envoyer')), h('button', { class: 'rond', 'aria-label': 'Actualiser', title: 'Actualiser', onclick: actualiser }, ico('relire')));
  const tete = h('header', { class: 'tete' }, h('div', { class: 'haut' }, h('div', {}, h('h1', {}, nom), ['une', 'direct'].includes(vue) && etatFil()), droite), ['une', 'direct'].includes(vue) && rang());
  const centre = $('#centre');
  if (vue === 'reglages') return centre.replaceChildren(tete, ...reglages());
  const zone = h('div', { id: 'zone' });
  if (vue === 'cherche') {
    const q = h('input', { type: 'search', placeholder: 'Un nom, un pays, un sujet…', 'aria-label': 'Chercher dans le fil', value: mot, oninput: () => { mot = q.value; montrees = 30; remplir(zone); } });
    centre.replaceChildren(tete, h('div', { class: 'loupe' }, ico('cherche'), q), zone); remplir(zone); q.focus({ preventScroll: true }); return;
  }
  centre.replaceChildren(tete, zone); remplir(zone);
}
function remplir(zone) {
  const L = liste();
  zone.replaceChildren(...L.slice(0, montrees).map(carte));
  if (L.length > montrees) zone.append(h('button', { class: 'bouton clair suite', onclick: () => { montrees += 30; const y = scrollY; remplir(zone); scrollTo(0, y); } }, 'Voir la suite'));
  if (L.length) return;
  if (vue === 'gardes') zone.append(vide('Rien pour le moment', 'Touche le signet sous un article pour le retrouver ici. Il reste sur cet appareil.'));
  else if (!fil) zone.append(souci ? vide('Le fil ne répond pas', souci, h('button', { class: 'bouton', onclick: actualiser }, 'Réessayer')) : h('p', { class: 'attente', role: 'status' }, 'Chargement du fil…'));
  else if (vue === 'cherche') zone.append(mot.trim().length > 1 ? vide('Aucun résultat', 'La recherche porte sur les deux derniers jours.') : vide('Cherche dans le fil', 'La recherche porte sur les titres des deux derniers jours.'));
  else zone.append(vide('Rien ici', 'Aucune nouvelle avec ces tags ces deux derniers jours.'));
}
async function actualiser() { const b = $('.rond[aria-label=Actualiser]'); b?.classList.add('tourne'); const avant = fil?.fait; await charger(); rendre(); if (souci) dire(souci); else if (window.filGarde) dire('Pas de connexion. Voici le dernier fil gardé.'); else if (fil.fait === avant) dire('Rien de nouveau depuis ' + depuis(fil.fait).replace("à l'instant", "l'instant") + '.'); }

function reglages() {
  const ligne = (k) => h('div', { class: 'poids f-' + famille(k) }, h('div', {}, h('b', {}, nomTag(k)), h('small', {}, TAGS[k][1])), h('div', { class: 'segments', role: 'group', 'aria-label': nomTag(k) },
    [['plus', 'Plus'], ['normal', 'Normal'], ['moins', 'Moins'], ['jamais', 'Jamais']].map(([v, n]) => h('button', { 'aria-pressed': String((poids[k] || 'normal') === v), onclick: (e) => { poids = { ...poids, [k]: v }; ecrire('poids', poids); for (const b of e.currentTarget.parentElement.children) b.setAttribute('aria-pressed', String(b === e.currentTarget)); } }, n))));
  let theme = ''; try { theme = localStorage.getItem('aletheia.theme') || ''; } catch {}
  const apparence = h('div', { class: 'segments', role: 'group', 'aria-label': 'Apparence' }, [['', "Comme l'appareil"], ['clair', 'Claire'], ['sombre', 'Sombre']].map(([v, n]) => h('button', { 'aria-pressed': String(theme === v), onclick: () => {
    try { v ? localStorage.setItem('aletheia.theme', v) : localStorage.removeItem('aletheia.theme'); } catch {} habiller(); rendre(); } }, n)));
  const iphone = /iPhone|iPad/.test(navigator.userAgent);
  return [
    !APPLI && !matchMedia('(display-mode: standalone)').matches && !navigator.standalone && h('section', { class: 'bloc' }, h('h2', {}, 'En faire une appli'), h('p', {}, iphone ? 'Dans Safari, touche le bouton Partager, puis « Sur l\'écran d\'accueil ».' : 'Sur Android, ouvre le menu ⋮ de Chrome, puis « Ajouter à l\'écran d\'accueil ». Sur iPhone, dans Safari, touche Partager, puis « Sur l\'écran d\'accueil ».')),
    h('section', { class: 'bloc' }, h('h2', {}, 'Ma balance'), h('p', { class: 'note' }, 'Ce qui pèse dans « À la une ». Au départ, les sciences et l\'IA passent devant. « Jamais » retire le tag.'), h('div', { class: 'balance' }, Object.keys(TAGS).map(ligne))),
    h('section', { class: 'bloc' }, h('h2', {}, 'Apparence'), apparence),
    APPLI && h('section', { class: 'bloc' }, h('h2', {}, 'Alètheia sur ton PC'), h('p', {}, APPLI.associe() ? 'Ce téléphone est associé à ton PC.' : "Facultatif. Si tu as installé la version Windows, associe ce téléphone pour lire aussi ses articles complets."), h('a', { class: 'bouton clair', href: '/index.html' }, APPLI.associe() ? 'Ouvrir le fil de mon PC' : 'Associer mon PC')),
    h('section', { class: 'bloc' }, h('h2', {}, 'À savoir'),
      h('p', {}, "Les titres étrangers sont traduits, et les phrases et les résumés sont écrits par une IA. Elle peut se tromper : pour une information qui compte, ouvre l'original."),
      h('p', {}, 'Les articles appartiennent à leurs journaux. Alètheia affiche un titre, une phrase, parfois un court résumé, et le lien. Quand un journal refuse que les IA lisent ses articles, le résumé ne se sert que de la présentation qu\'il diffuse lui-même.'),
      h('p', {}, 'Tes tags, tes réglages et tes articles enregistrés restent sur cet appareil. Aucun compte, aucune pub, aucun suivi.'),
      h('p', {}, h('a', { class: 'souligne', href: 'https://jnm.app/jeux/ameliorations/?jeu=aletheia#proposer' }, 'Signaler une erreur ou demander un retrait')))].filter(Boolean);
}

function aller() { const v = location.hash.slice(1); vue = VUES.some((x) => x[0] === v) ? v : 'une'; montrees = 30; rendre(); scrollTo(0, 0); }
addEventListener('hashchange', aller);
// Retour sur la page après un moment : on reprend le fil, sans bouger ce qui est en train d'être lu.
let vuLe = Date.now();
document.addEventListener('visibilitychange', async () => { if (document.hidden) { vuLe = Date.now(); return; } if (Date.now() - vuLe > 600000) { await charger(); if (scrollY < 300) rendre(); } });
if (!APPLI && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
aller(); charger().then(rendre);
