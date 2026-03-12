const db = require('../config/database');

const Medecin = {
    // Get all medecins
    getAll: async () => {
        const result = await db.query('SELECT id, nummed AS "numMed", nom, nombre_de_jours, taux_journalier FROM medecins ORDER BY id ASC');
        return result.rows;
    },

    // Get medecin by ID
    getById: async (id) => {
        const result = await db.query('SELECT id, nummed AS "numMed", nom, nombre_de_jours, taux_journalier FROM medecins WHERE id = $1', [id]);
        return result.rows[0];
    },

    // Add a new medecin
    create: async ({ numMed, nom, nombre_de_jours, taux_journalier }) => {
        const result = await db.query(
            'INSERT INTO medecins (nummed, nom, nombre_de_jours, taux_journalier) VALUES ($1, $2, $3, $4) RETURNING id, nummed AS "numMed", nom, nombre_de_jours, taux_journalier',
            [numMed, nom, nombre_de_jours, taux_journalier]
        );
        return result.rows[0];
    },

    // Update a medecin
    update: async (id, { numMed, nom, nombre_de_jours, taux_journalier }) => {
        const result = await db.query(
            'UPDATE medecins SET nummed = $1, nom = $2, nombre_de_jours = $3, taux_journalier = $4 WHERE id = $5 RETURNING id, nummed AS "numMed", nom, nombre_de_jours, taux_journalier',
            [numMed, nom, nombre_de_jours, taux_journalier, id]
        );
        return result.rows[0];
    },

    // Delete a medecin
    delete: async (id) => {
        const result = await db.query('DELETE FROM medecins WHERE id = $1 RETURNING *', [id]);
        return result.rows[0];
    }
};

module.exports = Medecin;
