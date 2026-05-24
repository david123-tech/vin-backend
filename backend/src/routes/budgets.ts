import { Router, Request, Response } from 'express';
import { Budget } from '../models/Budget';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { month } = req.query;
  const filter: any = { deviceId: req.deviceId };
  if (month) filter.month = new Date(month as string);
  const budget = await Budget.findOne(filter);
  res.json({ budget });
});

router.post('/', async (req: Request, res: Response) => {
  const existing = await Budget.findOne({ deviceId: req.deviceId, month: req.body.month });
  if (existing) {
    const budget = await Budget.findOneAndUpdate(
      { _id: existing._id },
      req.body,
      { new: true }
    );
    res.json({ budget });
    return;
  }
  const budget = await Budget.create({ ...req.body, deviceId: req.deviceId });
  res.status(201).json({ budget });
});

router.put('/goal', async (req: Request, res: Response) => {
  const { month, goal } = req.body;
  if (!month || goal === undefined) {
    res.status(400).json({ error: 'month and goal are required' });
    return;
  }
  const budget = await Budget.findOneAndUpdate(
    { deviceId: req.deviceId, month: new Date(month) },
    { $set: { savingsGoal: goal } },
    { upsert: true, new: true }
  );
  res.json({ budget });
});

router.put('/:id', async (req: Request, res: Response) => {
  const budget = await Budget.findOneAndUpdate(
    { _id: req.params.id, deviceId: req.deviceId },
    req.body,
    { new: true }
  );
  if (!budget) { res.status(404).json({ error: 'Budget not found' }); return; }
  res.json({ budget });
});

export default router;
