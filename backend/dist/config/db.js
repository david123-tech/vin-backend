"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
async function connectDB() {
    const opts = {
        serverSelectionTimeoutMS: 15000,
        connectTimeoutMS: 15000,
        tlsAllowInvalidCertificates: true,
    };
    try {
        await mongoose_1.default.connect(env_1.env.MONGODB_URI, opts);
        console.log('✅ Atlas connected');
    }
    catch (err) {
        console.error('MongoDB Atlas connection failed:', err?.message);
        throw err;
    }
}
//# sourceMappingURL=db.js.map