const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getAllProducts(req, res) {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getProductById(req, res) {
  try {
    const product = await prisma.product.findUnique({
      where: { upc: req.params.id },
    });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function createProduct(req, res) {
  try {
    const product = await prisma.product.create({
      data: req.body,
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create product', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function updateProduct(req, res) {
  try {
    const product = await prisma.product.update({
      where: { upc: req.params.id },
      data: req.body,
    });
    res.json(product);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update product', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function deleteProduct(req, res) {
  try {
    await prisma.product.delete({
      where: { upc: req.params.id },
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete product', details: error.message });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
