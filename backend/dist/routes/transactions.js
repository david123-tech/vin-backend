"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Transaction_1 = require("../models/Transaction");
const router = (0, express_1.Router)();
router.get('/summary', async (req, res) => {
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const monthEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
    const [allTx, monthTx] = await Promise.all([
        Transaction_1.Transaction.find({ deviceId: req.deviceId }),
        Transaction_1.Transaction.find({ deviceId: req.deviceId, paidAt: { $gte: monthStart, $lt: monthEnd } }),
    ]);
    const totalIncome = allTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = allTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const monthIncome = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const monthExpenses = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    res.json({
        totalIncome,
        totalExpenses,
        balance: totalIncome - totalExpenses,
        monthIncome,
        monthExpenses,
        monthBalance: monthIncome - monthExpenses,
    });
});
router.get('/monthly-summary', async (req, res) => {
    const months = parseInt(req.query.months) || 6;
    const now = new Date();
    const results = [];
    for (let i = months - 1; i >= 0; i--) {
        const year = now.getUTCFullYear();
        const month = now.getUTCMonth() - i;
        const m = new Date(Date.UTC(year, month, 1));
        const mEnd = new Date(Date.UTC(year, month + 1, 1));
        const label = `${year}-${String(month + 1).padStart(2, '0')}`;
        const tx = await Transaction_1.Transaction.find({
            deviceId: req.deviceId,
            paidAt: { $gte: m, $lt: mEnd },
        });
        const income = tx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const expenses = tx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        results.push({ month: label, income, expenses, balance: income - expenses });
    }
    res.json({ summaries: results });
});
router.get('/', async (req, res) => {
    const { month, type, categoryId } = req.query;
    const filter = { deviceId: req.deviceId };
    if (type)
        filter.type = type;
    if (categoryId)
        filter.categoryId = categoryId;
    if (month) {
        const d = new Date(month + 'T00:00:00.000Z');
        filter.paidAt = { $gte: d, $lt: new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)) };
    }
    const transactions = await Transaction_1.Transaction.find(filter).sort({ paidAt: -1 });
    res.json({ transactions });
});
router.post('/', async (req, res) => {
    const transaction = await Transaction_1.Transaction.create({ ...req.body, deviceId: req.deviceId });
    res.status(201).json({ transaction });
});
router.put('/:id', async (req, res) => {
    const transaction = await Transaction_1.Transaction.findOneAndUpdate({ _id: req.params.id, deviceId: req.deviceId }, req.body, { new: true });
    if (!transaction) {
        res.status(404).json({ error: 'Transaction not found' });
        return;
    }
    res.json({ transaction });
});
router.delete('/:id', async (req, res) => {
    const transaction = await Transaction_1.Transaction.findOneAndDelete({ _id: req.params.id, deviceId: req.deviceId });
    if (!transaction) {
        res.status(404).json({ error: 'Transaction not found' });
        return;
    }
    res.json({ success: true });
});
exports.default = router;
//# sourceMappingURL=transactions.js.map