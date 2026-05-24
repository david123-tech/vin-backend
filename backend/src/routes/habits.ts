import { Router, Request, Response } from 'express';
import { Habit } from '../models/Habit';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const habits = await Habit.find({ deviceId: req.deviceId }).sort({ sortOrder: 1 });
  res.json({ habits });
});

router.post('/', async (req: Request, res: Response) => {
  const habit = await Habit.create({ ...req.body, deviceId: req.deviceId });
  res.status(201).json({ habit });
});

router.get('/:id', async (req: Request, res: Response) => {
  const habit = await Habit.findOne({ _id: req.params.id, deviceId: req.deviceId });
  if (!habit) { res.status(404).json({ error: 'Habit not found' }); return; }
  res.json({ habit });
});

router.put('/:id', async (req: Request, res: Response) => {
  const habit = await Habit.findOneAndUpdate(
    { _id: req.params.id, deviceId: req.deviceId },
    { ...req.body, updatedAt: new Date() },
    { new: true }
  );
  if (!habit) { res.status(404).json({ error: 'Habit not found' }); return; }
  res.json({ habit });
});

router.delete('/:id', async (req: Request, res: Response) => {
  const habit = await Habit.findOneAndDelete({ _id: req.params.id, deviceId: req.deviceId });
  if (!habit) { res.status(404).json({ error: 'Habit not found' }); return; }
  res.json({ success: true });
});

export default router;
