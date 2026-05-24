"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Budget_1 = require("../models/Budget");
const router = (0, express_1.Router)();
router.get('/', async (req, res) => {
    const { month } = req.query;
    const filter = { deviceId: req.deviceId };
    if (month)
        filter.month = new Date(month);
    const budget = await Budget_1.Budget.findOne(filter);
    res.json({ budget });
});
router.post('/', async (req, res) => {
    const existing = await Budget_1.Budget.findOne({ deviceId: req.deviceId, month: req.body.month });
    if (existing) {
        const budget = await Budget_1.Budget.findOneAndUpdate({ _id: existing._id }, req.body, { new: true });
        res.json({ budget });
        return;
    }
    const budget = await Budget_1.Budget.create({ ...req.body, deviceId: req.deviceId });
    res.status(201).json({ budget });
});
router.put('/goal', async (req, res) => {
    const { month, goal } = req.body;
    if (!month || goal === undefined) {
        res.status(400).json({ error: 'month and goal are required' });
        return;
    }
    const budget = await Budget_1.Budget.findOneAndUpdate({ deviceId: req.deviceId, month: new Date(month) }, { $set: { savingsGoal: goal } }, { upsert: true, new: true });
    res.json({ budget });
});
router.put('/:id', async (req, res) => {
    const budget = await Budget_1.Budget.findOneAndUpdate({ _id: req.params.id, deviceId: req.deviceId }, req.body, { new: true });
    if (!budget) {
        res.status(404).json({ error: 'Budget not found' });
        return;
    }
    res.json({ budget });
});
exports.default = router;
//# sourceMappingURL=budgets.js.map