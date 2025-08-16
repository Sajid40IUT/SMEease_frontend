const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getAllPayslips(req, res) {
  try {
    const payslips = await prisma.payslip.findMany();
    res.json(payslips);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch payslips' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getPayslipById(req, res) {
  try {
    const payslip = await prisma.payslip.findUnique({
      where: { payslip_id: Number(req.params.id) },
    });
    if (!payslip) return res.status(404).json({ error: 'Payslip not found' });
    res.json(payslip);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch payslip' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function createPayslip(req, res) {
  try {
    const payslip = await prisma.payslip.create({
      data: req.body,
    });
    res.status(201).json(payslip);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create payslip', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function updatePayslip(req, res) {
  try {
    const payslip = await prisma.payslip.update({
      where: { payslip_id: Number(req.params.id) },
      data: req.body,
    });
    res.json(payslip);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update payslip', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function deletePayslip(req, res) {
  try {
    await prisma.payslip.delete({
      where: { payslip_id: Number(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete payslip', details: error.message });
  }
}

module.exports = {
  getAllPayslips,
  getPayslipById,
  createPayslip,
  updatePayslip,
  deletePayslip,
};
