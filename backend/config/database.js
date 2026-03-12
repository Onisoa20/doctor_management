const { Pool } = require('pg');

// Database connection configuration
// Replace with your actual PostgreSQL credentials or set them via environment variables
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'medecins',
    password: 'oni', // default password, change if necessary
    port: 5432,
});

pool.on('error', (err, client) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

// Initialize the database table
const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS medecins (
                id SERIAL PRIMARY KEY,
                numMed VARCHAR(50) UNIQUE NOT NULL,
                nom VARCHAR(255) NOT NULL,
                nombre_de_jours INTEGER NOT NULL,
                taux_journalier REAL NOT NULL
            );
        `);
        console.log('Connected to the PostgreSQL database and ensured table exists.');
    } catch (err) {
        console.error('Error initializing database table:', err.message);
    }
};

initDB();

module.exports = {
    query: (text, params) => pool.query(text, params),
};
