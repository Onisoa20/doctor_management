const Medecin = require('../models/medecinModel');

// Get all medecins
const getAllMedecins = async (req, res) => {
    try {
        const medecins = await Medecin.getAll();
        res.json(medecins);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add a new medecin
const createMedecin = async (req, res) => {
    const { numMed, nom, nombre_de_jours, taux_journalier } = req.body;

    if (!numMed || !nom || nombre_de_jours == null || taux_journalier == null) {
        return res.status(400).json({ error: 'Please provide numMed, nom, nombre_de_jours, and taux_journalier.' });
    }

    try {
        const newMedecin = await Medecin.create({ numMed, nom, nombre_de_jours, taux_journalier });
        res.status(201).json(newMedecin);
    } catch (error) {
        // Handle unique constraint error for numMed
        if (error.code === '23505') {
            return res.status(409).json({ error: 'numMed already exists.' });
        }
        res.status(500).json({ error: error.message });
    }
};

// Update a medecin
const updateMedecin = async (req, res) => {
    const { id } = req.params;
    const { numMed, nom, nombre_de_jours, taux_journalier } = req.body;

    // We can allow partial updates or require all fields depending on requirements, here we require them
    if (!numMed || !nom || nombre_de_jours == null || taux_journalier == null) {
        return res.status(400).json({ error: 'Please provide numMed, nom, nombre_de_jours, and taux_journalier.' });
    }

    try {
        const updatedMedecin = await Medecin.update(id, { numMed, nom, nombre_de_jours, taux_journalier });
        if (!updatedMedecin) {
            return res.status(404).json({ error: 'Medecin not found.' });
        }
        res.json({ message: 'Medecin updated successfully', medecin: updatedMedecin });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({ error: 'numMed already exists.' });
        }
        res.status(500).json({ error: error.message });
    }
};

// Delete a medecin
const deleteMedecin = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedMedecin = await Medecin.delete(id);
        if (!deletedMedecin) {
            return res.status(404).json({ error: 'Medecin not found.' });
        }
        res.json({ message: 'Medecin deleted successfully', medecin: deletedMedecin });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllMedecins,
    createMedecin,
    updateMedecin,
    deleteMedecin
};
