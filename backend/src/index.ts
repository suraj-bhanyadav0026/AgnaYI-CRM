import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import leadRoutes from './routes/lead.routes';
import propertyRoutes from './routes/property.routes';
import clientRoutes from './routes/client.routes';
import dealRoutes from './routes/deal.routes';
import communicationRoutes from './routes/communication.routes';
import webhookRoutes from './routes/webhook.routes';
import reportRoutes from './routes/report.routes';
import { initSockets } from './sockets';

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Initialize Socket.io
initSockets(httpServer);

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/communications', communicationRoutes);
app.use('/api/webhooks', webhookRoutes);
app.use('/api/reports', reportRoutes);

// Basic health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
