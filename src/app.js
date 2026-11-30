import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow connections from frontend dev server
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root healthcheck & API info
app.get('/', (req, res) => {
  res.json({
    club: 'Seme Football Club (Seme FC)',
    motto: 'Your Club. Your Identity. Your Community.',
    status: 'online',
    version: '1.0.0',
    documentation: '/api'
  });
});

// Mount modular API router
app.use('/api', apiRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

export default app;
