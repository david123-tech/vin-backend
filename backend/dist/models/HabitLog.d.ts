import mongoose, { Document } from 'mongoose';
export interface IHabitLog extends Document {
    habitId: string;
    deviceId: string;
    loggedAt: Date;
    note: string;
    mood: number | null;
}
export declare const HabitLog: mongoose.Model<IHabitLog, {}, {}, {}, mongoose.Document<unknown, {}, IHabitLog, {}, {}> & IHabitLog & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=HabitLog.d.ts.map