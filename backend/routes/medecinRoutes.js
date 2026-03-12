const express = require('express');
const router = express.Router();
const medecinController = require('../controllers/medecinController');

// Define routes for /api/medecins
router.get('/', medecinController.getAllMedecins);
router.post('/', medecinController.createMedecin);
router.put('/:id', medecinController.updateMedecin);
router.delete('/:id', medecinController.deleteMedecin);

module.exports = router;
