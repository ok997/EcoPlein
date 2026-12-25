//Récupère la fonction de lecture de fichier de Node
import { readFile } from 'node:fs/promises';

const texte = await readFile('data/stations.json', 'utf8');
const stations = JSON.parse(texte);

Object.keys(stations[0]);
console.log(stations[0]);

const ids = new Set(stations.map(s => s.id));
console.log('ids distincts :', ids.size, 'sur', stations.length);

const sansGeom = stations.filter(s => s.geom?.lat == null || s.geom?.lon == null).length;
console.log('Stations sans coordonnées utilisables :', sansGeom);

const carburants = ['gazole', 'sp95', 'e85', 'gplc', 'e10', 'sp98'];
const sansPrix = stations.filter(s =>
    carburants.every(c => s[c + '_prix'] === null)
).length;

console.log('Stations sans aucun prix :', sansPrix);

const compte = {};
for (const s of stations) {
    compte[s.pop] = (compte[s.pop] ?? 0) + 1;
}
console.log(compte);

const autoroutes = stations.filter(s => s.pop === 'A').slice(0, 3);
console.log(autoroutes.map(s => s.adresse + ', ' + s.ville));

const suspectes = stations.filter(s => s.pop === 'R' && s.adresse.toUpperCase().includes('AUTOROUTE'));
console.log(suspectes.length);