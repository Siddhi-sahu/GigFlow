import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import leadRoutes from './routes/lead.routes';  

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes)

// Health check
app.get('/api/health', (_, res) => {
    res.json({ success: true, message: 'API is running' });
});

// 404 handler
app.use((_, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

export default app;