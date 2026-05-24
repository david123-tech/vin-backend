import mongoose, { Document } from 'mongoose';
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
export declare const Habit: mongoose.Model<IHabit, {}, {}, {}, mongoose.Document<unknown, {}, IHabit, {}, {}> & IHabit & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Habit.d.ts.map