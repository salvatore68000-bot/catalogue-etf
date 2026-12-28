# Catalogue d'ETF

`catalogue.json` décrit des indices et les ETF qui les suivent, pour des projections.

- `indices` : rendements annuels en %, en euros, dividendes nets réinvestis, à partir de l'année `depuis`. `lien` : lien avec la tendance commune des marchés, de 0 à 1. `graine` : identifiant des tirages, à ne pas changer.
- `etfs` : code EODHD, ISIN, indice suivi, compte proposé. `dividende` : part du cours versée par an, en moyenne. `calendrier` : derniers versements par part, [mois, montant].

- `volatilite` : écart-type des rendements annuels, en %, sur le nombre d'années indiqué (25).
- `dividendes`, pour les ETF distribuants :
  - `versements` : [date de détachement, euros par part, dollars par part], avant impôts. Les euros sont convertis au cours de clôture EUR/USD du jour de détachement.
  - `annuels` : totaux par année de détachement, [euros, dollars], de `completDepuis` à `completJusque`.
  - `augmentation` : augmentation moyenne par an entre ces deux années, en %.

`volatilite`, `annuels` et `augmentation` sont calculés par `node outils/calculer.mjs`, à relancer après chaque ajout.

Sources des versements : Vanguard, getquin et DivvyDiary. Cours EUR/USD : EODHD.

Certaines années anciennes sont des estimations. Les rendements passés ne préjugent pas des rendements futurs.
