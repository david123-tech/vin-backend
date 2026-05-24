import mongoose, { Schema, Document } from 'mongoose';

export interface IHabitLog extends Document {
  habitId: string;
  deviceId: string;
  loggedAt: Date;
  note: string;
  mood: number | null;
}

const HabitLogSchema = new Schema<IHabitLog>({
  habitId: { type: String, required: true, index: true },
  deviceId: { type: String, required: true, index: true },
  loggedAt: { type: Date, default: Date.now },
  note: { type: String, default: '' },
  mood: { type: Number, min: 1, max: 5, default: null },
});

HabitLogSchema.index({ deviceId: 1, loggedAt: -1 });

export const HabitLog = mongoose.model<IHabitLog>('HabitLog', HabitLogSchema);
