import mongoose from 'mongoose';
import { env } from './env';

export async function connectDB(): Promise<void> {
  const opts = {
    serverSelectionTimeoutMS: 15000,
    connectTimeoutMS: 15000,
    tlsAllowInvalidCertificates: true,
  };

  try {
    await mongoose.connect(env.MONGODB_URI, opts);
    console.log('✅ Atlas connected');
  } catch (err: any) {
    console.error('MongoDB Atlas connection failed:', err?.message);
    throw err;
  }
}
