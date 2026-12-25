# Schéma de la base de données

Trois tables : `station` (ce qui change peu), `prix` (le prix actuel de chaque carburant dans chaque station) et `prix_historique` (tous les prix relevés au fil du temps).

## Table `station` : une ligne par station

| Colonne | Type | Remarque |
|---|---|---|
| `id` | `BIGINT` | **Clé primaire**, identifiant du flux officiel |
| `adresse` | `TEXT NOT NULL` | |
| `ville` | `TEXT NOT NULL` | |
| `cp` | `TEXT NOT NULL` | Texte, pas nombre : « 01000 » perdrait son zéro |
| `code_departement` | `TEXT` | Pour filtrer |
| `pop` | `TEXT` | `R` = route, `A` = autoroute (valeur déclarée dans le flux, indicative) |
| `position` | `GEOGRAPHY(Point, 4326) NOT NULL` | Construite à partir de `geom` (longitude d'abord, puis latitude) |
| `services` | `TEXT[]` | Tableau de services (`services_service` du flux) |
| `horaires` | `JSONB` | Texte brut du flux, non exploité en V1 |
| `importe_le` | `TIMESTAMPTZ NOT NULL DEFAULT now()` | Dernier import qui a vu cette station |

Index : un index **GIST** sur `position`, pour les recherches « à moins de X km ».

## Table `prix` : une ligne par station et par carburant

| Colonne | Type | Remarque |
|---|---|---|
| `station_id` | `BIGINT NOT NULL` | **Clé étrangère** vers `station(id)` |
| `carburant` | `TEXT NOT NULL` | `gazole`, `sp95`, `e85`, `gplc`, `e10` ou `sp98` |
| `prix` | `NUMERIC(5,3) NOT NULL` | Exemple : 1,899, sans erreur d'arrondi |
| `maj_le` | `TIMESTAMPTZ NOT NULL` | Date de mise à jour **de la source** |

Clé primaire : le couple (`station_id`, `carburant`).
Une station qui ne vend pas un carburant n'a simplement pas de ligne pour lui.

## Table `prix_historique` : tous les relevés

| Colonne | Type | Remarque |
|---|---|---|
| `id` | `BIGINT GENERATED ALWAYS AS IDENTITY` | **Clé primaire** |
| `station_id` | `BIGINT NOT NULL` | Clé étrangère vers `station(id)` |
| `carburant` | `TEXT NOT NULL` | |
| `prix` | `NUMERIC(5,3) NOT NULL` | |
| `releve_le` | `TIMESTAMPTZ NOT NULL` | Date de mise à jour de la source |

Contrainte d'unicité sur (`station_id`, `carburant`, `releve_le`) : un même relevé n'est jamais enregistré deux fois.

## Choix de conception

- **Une cellule, une valeur** : les carburants sont des lignes, pas une liste dans une colonne.
- **Les 133 stations sans prix** restent dans `station` et n'ont aucune ligne dans `prix` : on les exclut naturellement des recherches de prix.
- **Doublons à l'import** : `id` est la clé primaire, on mettra à jour au lieu de réinsérer (`INSERT ... ON CONFLICT`).
- **Historique** : on ajoute une ligne quand le prix d'un carburant change. Il alimentera un futur graphique des prix.
- **Pas de nom ni d'enseigne** : le flux n'en contient pas.

## Reporté à plus tard

- Ruptures (type, date) : pas de ligne dans `prix` suffit en V1.
- Horaires : stockés bruts, à exploiter plus tard.
- Noms et enseignes des stations.