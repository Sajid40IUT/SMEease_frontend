const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getAllSuppliers(req, res) {
  try {
    const suppliers = await prisma.supplier.findMany();
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch suppliers' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getSupplierById(req, res) {
  try {
    const supplier = await prisma.supplier.findUnique({
      where: { supplier_id: Number(req.params.id) },
    });
    if (!supplier) return res.status(404).json({ error: 'Supplier not found' });
    res.json(supplier);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch supplier' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function createSupplier(req, res) {
  try {
    const supplier = await prisma.supplier.create({
      data: req.body,
    });
    res.status(201).json(supplier);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create supplier', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function updateSupplier(req, res) {
  try {
    const supplier = await prisma.supplier.update({
      where: { supplier_id: Number(req.params.id) },
      data: req.body,
    });
    res.json(supplier);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update supplier', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function deleteSupplier(req, res) {
  try {
    await prisma.supplier.delete({
      where: { supplier_id: Number(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete supplier', details: error.message });
  }
}

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
};
