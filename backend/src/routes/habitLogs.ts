import { Router, Request, Response } from 'express';
import { HabitLog } from '../models/HabitLog';

const router = Router();

router.get('/:habitId/logs', async (req: Request, res: Response) => {
  const { month } = req.query;
  const filter: any = { habitId: req.params.habitId, deviceId: req.deviceId };
  if (month) {
    const d = new Date(month as string);
    filter.loggedAt = { $gte: d, $lt: new Date(d.getFullYear(), d.getMonth() + 1, 1) };
  }
  const logs = await HabitLog.find(filter).sort({ loggedAt: -1 });
  res.json({ logs });
});

router.post('/:habitId/logs', async (req: Request, res: Response) => {
  const log = await HabitLog.create({
    ...req.body,
    habitId: req.params.habitId,
    deviceId: req.deviceId,
  });
  res.status(201).json({ log });
});

router.delete('/:habitId/logs/:logId', async (req: Request, res: Response) => {
  const log = await HabitLog.findOneAndDelete({ _id: req.params.logId, deviceId: req.deviceId });
  if (!log) { res.status(404).json({ error: 'Log not found' }); return; }
  res.json({ success: true });
});

export default router;
