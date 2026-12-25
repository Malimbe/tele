// Verification de nuit de MONSSIO : teste chaque adresse et, si l'adresse principale d'une chaine est coupee
// alors qu'une adresse de secours marche, met le secours en premier. Revient a l'adresse d'origine des qu'elle remarche.
// Aucune chaine n'est jamais supprimee. Une adresse que GitHub n'a jamais pu lire (chaine reservee a certains pays)
// n'est pas consideree comme en panne : elle peut tres bien marcher a la maison.
const fs = require('fs');
const LISTE = process.env.LISTE || 'monssio/chaines.json', ETAT = process.env.ETAT || 'monssio/etat.json';
const PAUSE = +(process.env.PAUSE || 240) * 1000, ESSAIS = +(process.env.ESSAIS || 3), LARGEUR = 16;
const UA = 'Mozilla/5.0 (SMART-TV; Linux; Tizen 4.0) AppleWebKit/538.1 (KHTML, like Gecko) Version/4.0 TV Safari/538.1';
const dormir = ms => new Promise(f => setTimeout(f, ms));

async function lire(u, octets) { // debut d'une adresse : { url finale, donnees }
  const a = new AbortController(), g = setTimeout(() => a.abort(), 15000);
  try {
    const r = await fetch(u, { headers: { 'User-Agent': UA, ...(octets ? { Range: 'bytes=0-' + (octets - 1) } : {}) }, signal: a.signal });
    if (!r.ok) throw Error('code ' + r.status);
    const l = r.body.getReader(), m = []; let n = 0;
    for (;;) { const { done, value } = await l.read(); if (done) break; m.push(value); n += value.length; if (n >= (octets || 2e6)) { l.cancel().catch(() => {}); break; } }
    return { url: r.url, d: Buffer.concat(m) };
  } finally { clearTimeout(g); }
}
const lignes = t => t.split(/\r?\n/).map(x => x.trim()).filter(x => x && !x.startsWith('#'));
async function tester(c, u) { // rend '' si l'adresse marche, sinon la raison
  try {
    if (c.film) return (await lire(u, 20000)).d.length > 10000 ? '' : 'film vide';
    let r = await lire(u), t = r.d.toString();
    if (!t.includes('#EXTM3U')) return 'pas une liste video';
    for (let i = 0; i < 3 && /#EXT-X-STREAM-INF/.test(t); i++) { const v = lignes(t)[0]; if (!v) return 'liste vide'; r = await lire(new URL(v, r.url).href); t = r.d.toString(); }
    const s = lignes(t); if (!s.length) return 'aucune video';
    if ((await lire(new URL(s[s.length - 1], r.url).href, 4000)).d.length < 1000) return 'video vide';
    if (/#EXT-X-ENDLIST/.test(t)) return '';
    // Un direct doit avancer : la liste change en trois fois la duree d'un morceau
    const pas = Math.min(20, +((t.match(/TARGETDURATION:(\d+)/) || [])[1] || 8)) * 1000;
    for (let i = 0; i < 4; i++) { await dormir(pas); if ((await lire(r.url)).d.toString() !== t) return ''; }
    return 'image figee';
  } catch (e) { return e.name === 'AbortError' ? 'trop lent' : String(e.message + (e.cause ? ' ' + (e.cause.code || '') : '')).slice(0, 60); }
}
async function enParallele(l, f) { let i = 0; await Promise.all(Array.from({ length: LARGEUR }, async () => { while (i < l.length) await f(l[i++]); })); }

// Decide, sans rien lire sur Internet : ok = Map(adresse -> marche), etat.vues = adresses deja lues avec succes par GitHub
function decider(chaines, ok, etat) {
  const changes = [];
  for (const c of chaines) {
    if (c.youtube || !c.s || !c.s.length) { delete etat.echanges[c.n]; continue; }
    let e = etat.echanges[c.n];
    if (e && (e.vers !== c.u || !c.s.includes(e.de))) { delete etat.echanges[c.n]; e = null; } // liste republiee entre-temps
    const mettre = u => { c.s = c.s.filter(x => x !== u).concat(c.u); c.u = u; };
    if (e && ok.get(e.de)) { mettre(e.de); delete etat.echanges[c.n]; changes.push(c.n + ' : retour a l\'adresse normale'); continue; }
    if (ok.get(c.u) || !etat.vues[c.u]) continue;
    const u = c.s.find(x => ok.get(x)); if (!u) continue;
    const de = e ? e.de : c.u; mettre(u); etat.echanges[c.n] = { de, vers: u }; changes.push(c.n + ' : passage sur l\'adresse de secours');
  }
  return changes;
}
const bonne = d => d && typeof d.version === 'number' && Array.isArray(d.chaines) && d.chaines.length >= 50 && d.chaines.every(c => c.n && c.g && /^https:\/\//.test(c.u) && (!c.s || c.s.every(u => /^https:\/\//.test(u))));

async function principal() {
  const d = JSON.parse(fs.readFileSync(LISTE, 'utf8')); if (!bonne(d)) throw Error('liste illisible : rien n\'est change');
  let etat = { vues: {}, echanges: {} }; try { etat = Object.assign(etat, JSON.parse(fs.readFileSync(ETAT, 'utf8'))); } catch (e) {}
  const nb = d.chaines.length, noms = d.chaines.map(c => c.n).sort().join('|');
  let l = []; for (const c of d.chaines) if (!c.youtube) for (const u of [c.u, ...(c.s || [])]) l.push({ c, u });
  const total = l.length, ok = new Map(), raison = new Map();
  for (let i = 0; i < ESSAIS && l.length; i++) { // une adresse n'est coupee que si tous les essais espaces echouent
    if (i) await dormir(PAUSE);
    await enParallele(l, async x => { const r = await tester(x.c, x.u); ok.set(x.u, !r); raison.set(x.u, r); });
    l = l.filter(x => !ok.get(x.u)); console.log('essai ' + (i + 1) + ' : ' + (total - l.length) + ' adresses sur ' + total + ' marchent');
  }
  const connues = [...ok.keys()].filter(u => etat.vues[u]), tombees = connues.filter(u => !ok.get(u));
  const jour = new Date().toISOString().slice(0, 10); let changes = [], note = '';
  if (tombees.length > Math.max(5, connues.length * 0.3)) note = 'Trop de coupures d\'un coup : probleme chez GitHub plutot que chez les chaines. Rien n\'est change.';
  else {
    changes = decider(d.chaines, ok, etat);
    const v = {}; for (const [u, b] of ok) if (b) v[u] = jour; else if (etat.vues[u]) v[u] = etat.vues[u]; etat.vues = v;
  }
  if (changes.length) {
    d.version = Math.max(d.version + 1, +new Date().toISOString().replace(/\D/g, '').slice(0, 12));
    if (!bonne(d) || d.chaines.length !== nb || d.chaines.map(c => c.n).sort().join('|') !== noms) throw Error('resultat incorrect : rien n\'est ecrit');
    fs.writeFileSync(LISTE, JSON.stringify(d));
  }
  const dire = c => c.n + ' (' + raison.get(c.u) + ')', ko = d.chaines.filter(c => !c.youtube && !ok.get(c.u));
  etat.date = new Date().toISOString(); etat.note = note; etat.changements = changes;
  etat.coupees = ko.filter(c => etat.vues[c.u]).map(dire); etat.invisiblesDepuisGitHub = ko.filter(c => !etat.vues[c.u]).map(dire);
  fs.writeFileSync(ETAT, JSON.stringify(etat, null, 1));
  const bilan = ['## Verification du ' + jour, '', (total - l.length) + ' adresses sur ' + total + ' marchent.', note, '', '**Changements** : ' + (changes.join(' ; ') || 'aucun'), '', '**Coupees cette nuit** : ' + (etat.coupees.join(' ; ') || 'aucune'), '', '**Jamais lisibles depuis GitHub** (peuvent marcher a la maison) : ' + etat.invisiblesDepuisGitHub.length].join('\n');
  console.log(bilan); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, bilan + '\n');
}
module.exports = { decider, tester };
if (require.main === module) principal().then(() => process.exit(0), e => { console.error(e.message); process.exit(1); });
