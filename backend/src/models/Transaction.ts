import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  deviceId: string;
  amount: number;
  type: 'income' | 'expense' | 'transfer';
  categoryId: string;
  description: string;
  paidAt: Date;
  isRecurring: boolean;
  createdAt: Date;
}

const TransactionSchema = new Schema<ITransaction>({
  deviceId: { type: String, required: true, index: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['income', 'expense', 'transfer'], required: true },
  categoryId: { type: String, required: true },
  description: { type: String, default: '' },
  paidAt: { type: Date, default: Date.now },
  isRecurring: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

TransactionSchema.index({ deviceId: 1, paidAt: -1 });

export const Transaction = mongoose.model<ITransaction>('Transaction', TransactionSchema);
