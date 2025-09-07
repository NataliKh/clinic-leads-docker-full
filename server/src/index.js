import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './db/mongoose.js';
import { env } from './config/env.js';
import authRoutes from './routes/auth.routes.js';
import leadRoutes from './routes/lead.routes.js';
import { notFound, errorHandler } from './middleware/error.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin, credentials: false }));
app.use(express.json());
app.use(morgan('tiny'));
app.use('/api', rateLimit({ windowMs: 60_000, max: 90 }));

app.get('/health', (_,res)=>res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);
app.use(notFound);
app.use(errorHandler);

connectDB(env.mongo).then(()=>{
  app.listen(env.port, ()=> console.log(`API on :${env.port}`));
}).catch(err=>{
  console.error('DB connect error:', err);
  process.exit(1);
});
