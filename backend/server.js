import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';

import authRoutes from './routes/auth.js';
import listingRoutes from './routes/listings.js';

const app = express();

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Успешно свързване с MongoDB (ESM)!'))
  .catch(err => console.error('❌ Грешка при свързване:', err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`🚀 Сървърът стартира на порт ${PORT}`));
