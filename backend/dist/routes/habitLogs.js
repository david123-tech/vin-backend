"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const HabitLog_1 = require("../models/HabitLog");
const router = (0, express_1.Router)();
router.get('/:habitId/logs', async (req, res) => {
    const { month } = req.query;
    const filter = { habitId: req.params.habitId, deviceId: req.deviceId };
    if (month) {
        const d = new Date(month);
        filter.loggedAt = { $gte: d, $lt: new Date(d.getFullYear(), d.getMonth() + 1, 1) };
    }
    const logs = await HabitLog_1.HabitLog.find(filter).sort({ loggedAt: -1 });
    res.json({ logs });
});
router.post('/:habitId/logs', async (req, res) => {
    const log = await HabitLog_1.HabitLog.create({
        ...req.body,
        habitId: req.params.habitId,
        deviceId: req.deviceId,
    });
    res.status(201).json({ log });
});
router.delete('/:habitId/logs/:logId', async (req, res) => {
    const log = await HabitLog_1.HabitLog.findOneAndDelete({ _id: req.params.logId, deviceId: req.deviceId });
    if (!log) {
        res.status(404).json({ error: 'Log not found' });
        return;
    }
    res.json({ success: true });
});
exports.default = router;
//# sourceMappingURL=habitLogs.js.map