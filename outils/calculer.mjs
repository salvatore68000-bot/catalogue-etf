// Recalcule dans catalogue.json les valeurs déduites des données : volatilité des indices, dividendes par année et augmentation moyenne.
// À lancer après chaque ajout : node outils/calculer.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const FICHIER = new URL('../catalogue.json', import.meta.url);
const ANNEES_VOLATILITE = 25;
const ANNEES_AUGMENTATION = 10;
const arrondi = (x, n) => +x.toFixed(n);
const somme = (l) => l.reduce((a, x) => a + x, 0);

const catalogue = JSON.parse(readFileSync(FICHIER, 'utf8'));

for (const indice of Object.values(catalogue.indices)) {
  // Écart-type des rendements annuels.
  const l = indice.annuels.slice(-ANNEES_VOLATILITE), moyenne = somme(l) / l.length;
  indice.volatilite = { annees: l.length, valeur: arrondi(Math.sqrt(somme(l.map((x) => (x - moyenne) ** 2)) / (l.length - 1)), 1) };
}

for (const { dividendes: d } of Object.values(catalogue.etfs)) {
  if (!d) continue;
  d.annuels = {};
  for (const [date, euros, dollars] of d.versements) {
    const annee = date.slice(0, 4);
    if (+annee < d.completDepuis || +annee > d.completJusque) continue;
    const t = (d.annuels[annee] ??= [0, 0]);
    t[0] += euros;
    t[1] += dollars;
  }
  for (const t of Object.values(d.annuels)) t.forEach((x, k) => { t[k] = arrondi(x, 4); });
  const a = d.completJusque, de = Math.max(d.completDepuis, a - ANNEES_AUGMENTATION);
  const parAn = (k) => arrondi(((d.annuels[a][k] / d.annuels[de][k]) ** (1 / (a - de)) - 1) * 100, 1);
  d.augmentation = { de, a, euros: parAn(0), dollars: parAn(1) };
}

// Une ligne par tableau, pour garder un fichier lisible.
const texte = JSON.stringify(catalogue, null, 2)
  .replace(/\[[^[\]]*\]/g, (m) => m.replace(/\s+/g, ' ').replace('[ ', '[').replace(' ]', ']'));
writeFileSync(FICHIER, texte + '\n');
