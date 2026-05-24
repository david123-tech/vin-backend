"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Habit_1 = require("../models/Habit");
const HabitLog_1 = require("../models/HabitLog");
const Transaction_1 = require("../models/Transaction");
const router = (0, express_1.Router)();
router.get('/weekly', async (req, res) => {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);
    const [habitLogs, habits, transactions] = await Promise.all([
        HabitLog_1.HabitLog.find({ deviceId: req.deviceId, loggedAt: { $gte: weekStart, $lt: weekEnd } }),
        Habit_1.Habit.find({ deviceId: req.deviceId }),
        Transaction_1.Transaction.find({ deviceId: req.deviceId, paidAt: { $gte: weekStart, $lt: weekEnd } }),
    ]);
    const totalHabits = habits.length || 1;
    const completedHabits = new Set(habitLogs.map(l => l.habitId)).size;
    const habitRate = Math.round((completedHabits / totalHabits) * 100);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    res.json({
        week: { start: weekStart, end: weekEnd },
        habits: { total: totalHabits, completed: completedHabits, rate: habitRate },
        finances: { expenses: totalExpenses, income: totalIncome, balance: totalIncome - totalExpenses },
    });
});
router.get('/correlations', async (req, res) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const [habits, habitLogs, transactions] = await Promise.all([
        Habit_1.Habit.find({ deviceId: req.deviceId }),
        HabitLog_1.HabitLog.find({ deviceId: req.deviceId, loggedAt: { $gte: thirtyDaysAgo } }),
        Transaction_1.Transaction.find({ deviceId: req.deviceId, paidAt: { $gte: thirtyDaysAgo }, type: 'expense' }),
    ]);
    const correlations = [];
    for (const habit of habits) {
        const logs = habitLogs.filter(l => l.habitId === habit._id.toString());
        const logDays = new Set(logs.map(l => l.loggedAt.toISOString().slice(0, 10)));
        const totalDays = 30;
        const daysWithHabit = logDays.size;
        const daysWithoutHabit = totalDays - daysWithHabit;
        const spendingWithHabit = transactions
            .filter(t => logDays.has(t.paidAt.toISOString().slice(0, 10)))
            .reduce((s, t) => s + t.amount, 0);
        const spendingWithoutHabit = transactions
            .filter(t => !logDays.has(t.paidAt.toISOString().slice(0, 10)))
            .reduce((s, t) => s + t.amount, 0);
        const avgWith = daysWithHabit > 0 ? spendingWithHabit / daysWithHabit : 0;
        const avgWithout = daysWithoutHabit > 0 ? spendingWithoutHabit / daysWithoutHabit : 0;
        correlations.push({
            habitName: habit.name,
            habitColor: habit.color,
            daysWithHabit,
            avgSpendingWith: Math.round(avgWith * 100) / 100,
            avgSpendingWithout: Math.round(avgWithout * 100) / 100,
            diff: Math.round((avgWithout - avgWith) * 100) / 100,
            saving: avgWithout > avgWith,
        });
    }
    res.json({ correlations });
});
router.get('/achievements', async (_req, res) => {
    const streaks = { current: 0, longest: 0 };
    res.json({ achievements: [], streaks });
});
exports.default = router;
//# sourceMappingURL=insights.js.map