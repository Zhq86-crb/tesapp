import 'dotenv/config';
import path from 'path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { getDb } from './server/db.ts';
import { authAndMasterRouter } from './server/routes/authAndMaster.ts';
import { inventoryOpsRouter } from './server/routes/inventoryOps.ts';
import { financeAndHrRouter } from './server/routes/financeAndHr.ts';

async function startServer() {
  // Inisialisasi database SQLite lokal (saat Supabase tidak dikonfigurasi)
  getDb();

  const app = express();
  const PORT = 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '5mb' }));

  // Mount API routes
  app.use('/api', authAndMasterRouter);
  app.use('/api', inventoryOpsRouter);
  app.use('/api', financeAndHrRouter);

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, timezone: 'Asia/Jakarta', currency: 'IDR' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`INVENTORY REMPAH server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
