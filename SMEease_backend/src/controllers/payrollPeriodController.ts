const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getAllPayrollPeriods(req, res) {
  try {
    const periods = await prisma.payrollPeriod.findMany();
    res.json(periods);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch payroll periods' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function getPayrollPeriodById(req, res) {
  try {
    const period = await prisma.payrollPeriod.findUnique({
      where: { period_id: Number(req.params.id) },
    });
    if (!period) return res.status(404).json({ error: 'Payroll period not found' });
    res.json(period);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch payroll period' });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function createPayrollPeriod(req, res) {
  try {
    const period = await prisma.payrollPeriod.create({
      data: req.body,
    });
    res.status(201).json(period);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create payroll period', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function updatePayrollPeriod(req, res) {
  try {
    const period = await prisma.payrollPeriod.update({
      where: { period_id: Number(req.params.id) },
      data: req.body,
    });
    res.json(period);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update payroll period', details: error.message });
  }
}

/** @param {import('express').Request} req @param {import('express').Response} res */
async function deletePayrollPeriod(req, res) {
  try {
    await prisma.payrollPeriod.delete({
      where: { period_id: Number(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete payroll period', details: error.message });
  }
}

module.exports = {
  getAllPayrollPeriods,
  getPayrollPeriodById,
  createPayrollPeriod,
  updatePayrollPeriod,
  deletePayrollPeriod,
};
