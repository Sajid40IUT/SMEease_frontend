const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getAllTaxDocuments(req, res) {
  try {
    const taxDocuments = await prisma.taxDocument.findMany();
    res.json(taxDocuments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tax documents' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getTaxDocumentById(req, res) {
  try {
    const taxDocument = await prisma.taxDocument.findUnique({
      where: { tax_doc_id: Number(req.params.id) },
    });
    if (!taxDocument) return res.status(404).json({ error: 'Tax document not found' });
    res.json(taxDocument);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tax document' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function createTaxDocument(req, res) {
  try {
    const taxDocument = await prisma.taxDocument.create({
      data: req.body,
    });
    res.status(201).json(taxDocument);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create tax document', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function updateTaxDocument(req, res) {
  try {
    const taxDocument = await prisma.taxDocument.update({
      where: { tax_doc_id: Number(req.params.id) },
      data: req.body,
    });
    res.json(taxDocument);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update tax document', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function deleteTaxDocument(req, res) {
  try {
    await prisma.taxDocument.delete({
      where: { tax_doc_id: Number(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete tax document', details: error.message });
  }
}

module.exports = {
  getAllTaxDocuments,
  getTaxDocumentById,
  createTaxDocument,
  updateTaxDocument,
  deleteTaxDocument,
};
