"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const db_1 = require("./config/db");
const env_1 = require("./config/env");
const deviceAuth_1 = require("./middleware/deviceAuth");
const errorHandler_1 = require("./middleware/errorHandler");
const habits_1 = __importDefault(require("./routes/habits"));
const habitLogs_1 = __importDefault(require("./routes/habitLogs"));
const transactions_1 = __importDefault(require("./routes/transactions"));
const categories_1 = __importDefault(require("./routes/categories"));
const budgets_1 = __importDefault(require("./routes/budgets"));
const insights_1 = __importDefault(require("./routes/insights"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, morgan_1.default)('dev'));
app.use('/api/habits', deviceAuth_1.deviceAuth, habits_1.default);
app.use('/api/habits', deviceAuth_1.deviceAuth, habitLogs_1.default);
app.use('/api/transactions', deviceAuth_1.deviceAuth, transactions_1.default);
app.use('/api/categories', deviceAuth_1.deviceAuth, categories_1.default);
app.use('/api/budgets', deviceAuth_1.deviceAuth, budgets_1.default);
app.use('/api/insights', deviceAuth_1.deviceAuth, insights_1.default);
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
app.use(errorHandler_1.errorHandler);
async function start() {
    await (0, db_1.connectDB)();
    app.listen(env_1.env.PORT, () => {
        console.log(`VIN API running on port ${env_1.env.PORT}`);
    });
}
start();
//# sourceMappingURL=index.js.map