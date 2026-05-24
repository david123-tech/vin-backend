import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './config/db';
import { env } from './config/env';
import { deviceAuth } from './middleware/deviceAuth';
import { errorHandler } from './middleware/errorHandler';
import habitsRouter from './routes/habits';
import habitLogsRouter from './routes/habitLogs';
import transactionsRouter from './routes/transactions';
import categoriesRouter from './routes/categories';
import budgetsRouter from './routes/budgets';
import insightsRouter from './routes/insights';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/habits', deviceAuth, habitsRouter);
app.use('/api/habits', deviceAuth, habitLogsRouter);
app.use('/api/transactions', deviceAuth, transactionsRouter);
app.use('/api/categories', deviceAuth, categoriesRouter);
app.use('/api/budgets', deviceAuth, budgetsRouter);
app.use('/api/insights', deviceAuth, insightsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

async function start() {
  await connectDB();
  app.listen(env.PORT, () => {
    console.log(`VIN API running on port ${env.PORT}`);
  });
}

start();
