"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Habit_1 = require("../models/Habit");
const router = (0, express_1.Router)();
router.get('/', async (req, res) => {
    const habits = await Habit_1.Habit.find({ deviceId: req.deviceId }).sort({ sortOrder: 1 });
    res.json({ habits });
});
router.post('/', async (req, res) => {
    const habit = await Habit_1.Habit.create({ ...req.body, deviceId: req.deviceId });
    res.status(201).json({ habit });
});
router.get('/:id', async (req, res) => {
    const habit = await Habit_1.Habit.findOne({ _id: req.params.id, deviceId: req.deviceId });
    if (!habit) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    res.json({ habit });
});
router.put('/:id', async (req, res) => {
    const habit = await Habit_1.Habit.findOneAndUpdate({ _id: req.params.id, deviceId: req.deviceId }, { ...req.body, updatedAt: new Date() }, { new: true });
    if (!habit) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    res.json({ habit });
});
router.delete('/:id', async (req, res) => {
    const habit = await Habit_1.Habit.findOneAndDelete({ _id: req.params.id, deviceId: req.deviceId });
    if (!habit) {
        res.status(404).json({ error: 'Habit not found' });
        return;
    }
    res.json({ success: true });
});
exports.default = router;
//# sourceMappingURL=habits.js.map