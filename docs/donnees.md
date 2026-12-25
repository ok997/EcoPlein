# Données de prix des carburants

## Source

- Jeu de données : « Prix des carburants en France - Flux instantané - v2 », data.economie.gouv.fr
- Licence : Licence Ouverte 2.0 (Etalab). Il faut citer la source et la date de mise à jour.
- Fichier téléchargé le 22 décembre 2026, au format JSON.

## Nombre de stations

- Le fichier contient **9 849 enregistrements** (vérifié avec le script).
- Chaque enregistrement correspond à une station si `id` est unique : [à vérifier].
- Ce nombre change avec le temps (ouvertures et fermetures).

## Structure d'une station

- 47 champs par station : localisation, prix, ruptures, services, horaires.
- Aucun champ pour le nom ou l'enseigne de la station : on identifie une station par son adresse et sa ville.
- Certaines informations existent en double : sous forme de texte JSON (`prix`, `rupture`, `services`, `horaires`) et en champs directement utilisables (`gazole_prix`, `services_service`, etc.). On utilise les champs directement utilisables.

## Géolocalisation

- `latitude` et `longitude` sont du **texte**, avec la valeur multipliée par 100 000 (exemple à Sens : `'4818763'` pour 48,18763).
- `geom` contient déjà les coordonnées en **nombres, en degrés** (`{ lon: 3.304, lat: 48.18763 }`) : c'est ce champ qu'on utilise pour la carte.
- Observé sur la station de Sens. Pour les autres stations, [à vérifier : `latitude / 100000` égale `geom.lat`, et nombre de `geom` vides].

## Carburants

- Six carburants : gazole, SP95, E85, GPLc, E10, SP98.
- Pour chacun, deux champs : `<carburant>_prix` (nombre) et `<carburant>_maj` (date avec fuseau horaire).
- Si la station ne vend pas le carburant, les deux valent `null` (exemple à Sens : SP95 et GPLc, en rupture définitive).
- La date de mise à jour varie beaucoup d'une station à l'autre et d'un carburant à l'autre : à Sens, le prix de l'E85 date du 10 novembre alors que les autres sont de décembre. Il faut donc afficher cette date.

## Dates

- Les champs `*_maj` sont au format ISO avec fuseau (`2026-12-18T11:08:17+01:00`).
- Le texte JSON de `prix` donne les mêmes dates sans fuseau, apparemment en UTC : à éviter.

## À vérifier

- [ ] `id` unique ? Résultat : ...
- [ ] Nombre de stations avec `geom` vide : ...
- [ ] Nombre de stations sans aucun prix : ...
- [ ] Valeurs de `pop` (probablement route et autoroute) : ...
- [ ] Contenu de `horaires` sur d'autres stations : ...