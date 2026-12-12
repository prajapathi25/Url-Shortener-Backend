
// server.js
import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Route files
import urlRoutes from './routes/urls.js';
import indexRoutes from './routes/index.js';
import authRoutes from './routes/auth.js';
import linkRoutes from './routes/links.js';

// Error handler
import errorHandler from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();


// CORS middleware
app.use(cors({
  origin: 'https://urlcraft-studio.netlify.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-auth-token']
}));

// Body parser middleware
app.use(express.json());

// Mount routers
app.use('/api/shorten', urlRoutes);
app.use('/', indexRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/links', linkRoutes);

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start server only after MongoDB connects
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
