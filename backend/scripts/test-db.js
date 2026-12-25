import pg from 'pg';

const { Client } = pg;

const client = new Client({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

try {
    await client.connect();
    const resultat = await client.query('SELECT count(*) AS nombre FROM station');
    console.log('Connexion réussie. Stations en base :', resultat.rows[0].nombre);
    await client.end();
} catch (erreur) {
    console.error('Échec :', erreur.message);
    process.exit(1);
}