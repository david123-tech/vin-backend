import mongoose, { Schema, Document } from 'mongoose';

export interface IBudget extends Document {
  deviceId: string;
  month: Date;
  totalIncome: number;
  totalExpense: number;
  savingsGoal: number;
  rules: Record<string, boolean>;
  categoryLimits: { categoryId: string; limit: number; spent: number }[];
  createdAt: Date;
}

const BudgetSchema = new Schema<IBudget>({
  deviceId: { type: String, required: true, index: true },
  month: { type: Date, required: true },
  totalIncome: { type: Number, default: 0 },
  totalExpense: { type: Number, default: 0 },
  savingsGoal: { type: Number, default: 0 },
  rules: { type: Schema.Types.Mixed, default: {} },
  categoryLimits: { type: [{ categoryId: String, limit: Number, spent: Number }], default: [] },
  createdAt: { type: Date, default: Date.now },
});

BudgetSchema.index({ deviceId: 1, month: 1 }, { unique: true });

export const Budget = mongoose.model<IBudget>('Budget', BudgetSchema);
