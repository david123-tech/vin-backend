import dotenv from 'dotenv';
dotenv.config();

const USER = 'davidrojas20210_db_user';
const PASS = 'iybTpb6duoXCWrZp';
const DB = 'vin';

export const env = {
  PORT: parseInt(process.env.PORT || '3001', 10),
  MONGO_USER: USER,
  MONGO_PASS: PASS,
  MONGO_DB: DB,
  MONGODB_URI: process.env.MONGODB_URI ||
    `mongodb://${USER}:${PASS}@ac-6yegokx-shard-00-00.lvn6lsn.mongodb.net:27017/${DB}?ssl=true&retryWrites=true&w=majority&authSource=admin`,
  NODE_ENV: process.env.NODE_ENV || 'development',
};
