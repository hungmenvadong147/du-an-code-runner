import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS cho tất cả origins
app.use(express.json({ limit: '10mb' })); // Parse JSON body với limit 10MB
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req: Request, res: Response, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    message: 'E-Learning Backend is running',
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api', routes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 E-Learning Backend Server');
  console.log('='.repeat(50));
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`⚡ Judge0 API: ${process.env.JUDGE0_API_URL || 'Not configured'}`);
  console.log('='.repeat(50));
  
  // Cảnh báo nếu chưa cấu hình Judge0
  if (!process.env.JUDGE0_API_KEY && process.env.JUDGE0_API_URL?.includes('rapidapi')) {
    console.warn('⚠️  WARNING: JUDGE0_API_KEY is not set!');
    console.warn('   Please configure Judge0 API in .env file');
    console.warn('   See .env.example for instructions');
  }
});

export default app;
