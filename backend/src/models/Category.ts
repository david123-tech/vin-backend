import mongoose, { Schema, Document } from 'mongoose';

export interface ICategory extends Document {
  deviceId: string;
  name: string;
  icon: string;
  color: string;
  type: 'income' | 'expense';
  bucket: 'needs' | 'wants' | 'savings';
  budget: number | null;
  sortOrder: number;
  isDefault: boolean;
}

const CategorySchema = new Schema<ICategory>({
  deviceId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  icon: { type: String, default: 'category-default' },
  color: { type: String, default: '#10B981' },
  type: { type: String, enum: ['income', 'expense'], required: true },
  bucket: { type: String, enum: ['needs', 'wants', 'savings'], default: 'needs' },
  budget: { type: Number, default: null },
  sortOrder: { type: Number, default: 0 },
  isDefault: { type: Boolean, default: false },
});

export const Category = mongoose.model<ICategory>('Category', CategorySchema);
