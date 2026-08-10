import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { seedDatabase } from './seed/seedData.js';
import apiRouter from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRouter);

// Start Server
const startServer = async () => {
  const isConnected = await connectDB();
  await seedDatabase(isConnected);

  app.listen(PORT, () => {
    console.log(`[AutoUPI Server Running]: http://localhost:${PORT}`);
  });
};

startServer();
