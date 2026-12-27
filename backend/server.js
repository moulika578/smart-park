import './env.js'; // must be first
import express from 'express';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import parkingRoutes from './routes/parkingRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import { connectDB } from './config/mongo.js';
import { seedIfEmpty } from './config/seed.js';

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
  console.log(`${new Date().toISOString()}  ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', service: 'smart-parking-api', time: new Date().toISOString() })
);
app.use('/api/auth', authRoutes);
app.use('/api/parking', parkingRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

app.use((err, _req, res, _next) => {
  console.error('[error]', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

try {
  await connectDB();
  await seedIfEmpty();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Parking API listening on http://localhost:${PORT}`);
  });
} catch (err) {
  console.error('Startup failed:', err);
  process.exit(1);
}