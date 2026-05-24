import { Router, Request, Response } from 'express';
import { Habit } from '../models/Habit';
import { HabitLog } from '../models/HabitLog';
import { Transaction } from '../models/Transaction';

const router = Router();

router.get('/weekly', async (req: Request, res: Response) => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  weekStart.setHours(0, 0, 0, 0);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);

  const [habitLogs, habits, transactions] = await Promise.all([
    HabitLog.find({ deviceId: req.deviceId, loggedAt: { $gte: weekStart, $lt: weekEnd } }),
    Habit.find({ deviceId: req.deviceId }),
    Transaction.find({ deviceId: req.deviceId, paidAt: { $gte: weekStart, $lt: weekEnd } }),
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

router.get('/correlations', async (req: Request, res: Response) => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [habits, habitLogs, transactions] = await Promise.all([
    Habit.find({ deviceId: req.deviceId }),
    HabitLog.find({ deviceId: req.deviceId, loggedAt: { $gte: thirtyDaysAgo } }),
    Transaction.find({ deviceId: req.deviceId, paidAt: { $gte: thirtyDaysAgo }, type: 'expense' }),
  ]);

  const correlations: any[] = [];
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

router.get('/achievements', async (_req: Request, res: Response) => {
  const streaks = { current: 0, longest: 0 };
  res.json({ achievements: [], streaks });
});

export default router;
