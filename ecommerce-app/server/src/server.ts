import 'dotenv/config';
import { validateEnv } from './config/validateEnv';
validateEnv();

import http from 'http';
import { Server } from 'socket.io';
import { createClient } from 'ioredis';
import { createAdapter } from '@socket.io/redis-adapter';
import app from './app';
import { connectDB } from './config/database';
import { initFirebase } from './config/firebase';
import initSocket from './socket';
import { startTrackingSync } from './cron/trackingSync';
import { startPaymentSync } from './cron/paymentSync';
import { startOrderAutoCancel } from './cron/orderAutoCancel';

const PORT = process.env.PORT || 5000;
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  },
  pingInterval: 10000,
  pingTimeout: 5000,
});

// Redis adapter for horizontal scaling
const redisHost = process.env.REDIS_HOST || 'localhost';
const redisPort = Number(process.env.REDIS_PORT) || 6379;
const redisPassword = process.env.REDIS_PASSWORD || undefined;

const pubClient = new createClient({ host: redisHost, port: redisPort, password: redisPassword });
const subClient = pubClient.duplicate();

Promise.all([pubClient.connect(), subClient.connect()])
  .then(() => {
    io.adapter(createAdapter(pubClient, subClient));
    console.log('✅ Redis adapter connected');
  })
  .catch((err) => {
    console.warn('⚠️  Redis not available, running without adapter:', err.message);
  });

// Make io accessible in controllers
app.set('io', io);

// Init socket handlers
initSocket(io);

async function bootstrap() {
  await connectDB();
  initFirebase();

  // Start cron jobs
  startTrackingSync();
  startPaymentSync();
  startOrderAutoCancel();

  httpServer.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📚 API Docs: http://localhost:${PORT}/api-docs`);
    console.log(`🔌 Socket.io ready`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
