import mongoose, { Document } from 'mongoose';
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
export declare const Transaction: mongoose.Model<ITransaction, {}, {}, {}, mongoose.Document<unknown, {}, ITransaction, {}, {}> & ITransaction & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Transaction.d.ts.map