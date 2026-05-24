import mongoose, { Document } from 'mongoose';
export interface IBudget extends Document {
    deviceId: string;
    month: Date;
    totalIncome: number;
    totalExpense: number;
    savingsGoal: number;
    rules: Record<string, boolean>;
    categoryLimits: {
        categoryId: string;
        limit: number;
        spent: number;
    }[];
    createdAt: Date;
}
export declare const Budget: mongoose.Model<IBudget, {}, {}, {}, mongoose.Document<unknown, {}, IBudget, {}, {}> & IBudget & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Budget.d.ts.map