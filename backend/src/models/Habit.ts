import mongoose, { Schema, Document } from 'mongoose';

export interface IHabit extends Document {
  deviceId: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  goalType: 'daily' | 'weekly' | 'custom';
  goalValue: number;
  timeBlock: string | null;
  isPinned: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const HabitSchema = new Schema<IHabit>({
  deviceId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  category: { type: String, default: 'salud' },
  icon: { type: String, default: 'habit-default' },
  color: { type: String, default: '#6366F1' },
  goalType: { type: String, enum: ['daily', 'weekly', 'custom'], default: 'daily' },
  goalValue: { type: Number, default: 1 },
  timeBlock: { type: String, default: null },
  isPinned: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Habit = mongoose.model<IHabit>('Habit', HabitSchema);
