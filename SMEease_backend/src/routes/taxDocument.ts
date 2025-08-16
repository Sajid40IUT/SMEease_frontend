const express = require('express');
const router = express.Router();
const taxDocumentController = require('../controllers/taxDocumentController');

router.get('/', taxDocumentController.getAllTaxDocuments);
router.get('/:id', taxDocumentController.getTaxDocumentById);
router.post('/', taxDocumentController.createTaxDocument);
router.put('/:id', taxDocumentController.updateTaxDocument);
router.delete('/:id', taxDocumentController.deleteTaxDocument);

module.exports = router;
