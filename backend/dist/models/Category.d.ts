import mongoose, { Document } from 'mongoose';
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
export declare const Category: mongoose.Model<ICategory, {}, {}, {}, mongoose.Document<unknown, {}, ICategory, {}, {}> & ICategory & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Category.d.ts.map