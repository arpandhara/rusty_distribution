import path from 'node:path';
import fs from 'node:fs';
import { installers } from './installers.js';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5000;
const FRONTEND_DIST_DIR = path.resolve(__dirname, '../frontend/dist');

function formatTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

const useColor = Boolean(process.stdout.isTTY);
const logger = {
  info(message) {
    const tag = useColor ? '\x1b[32m[info]\x1b[0m' : '[info]';
    console.log(`${formatTimestamp()} ${tag}: ${message}`);
  },
  error(message, detail) {
    const tag = useColor ? '\x1b[31m[error]\x1b[0m' : '[error]';
    if (detail !== undefined) {
      console.error(`${formatTimestamp()} ${tag}: ${message}`, detail);
    } else {
      console.error(`${formatTimestamp()} ${tag}: ${message}`);
    }
  },
};

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/health', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({ status: 'ok' });
});

app.get('/api/downloads', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const files = await installers();
  if (!files) return res.status(503).json({ error: 'Installers temporarily unavailable.' });
  res.json(Object.fromEntries([...files].map(([key, file]) => [key, file.info])));
});

app.get('/download/:platform', async (req, res) => {
  const files = await installers();
  if (!files) return res.status(503).json({ error: 'Installers temporarily unavailable.' });
  const file = files.get(req.params.platform);
  if (!file) return res.status(404).json({ error: 'Unknown platform.' });
  res.setHeader('Cache-Control', 'no-store');
  if (file.redirect) return res.redirect(302, file.redirect);
  res.attachment(file.info.fileName).send(file.data);
});

// Unknown API or download routes return JSON 404 rather than index.html
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

app.use('/download', (req, res) => {
  res.status(404).json({ error: 'Unknown platform.' });
});

if (fs.existsSync(FRONTEND_DIST_DIR)) {
  app.use(
    express.static(FRONTEND_DIST_DIR, {
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (path.basename(filePath) === 'index.html') {
          res.setHeader('Cache-Control', 'no-cache');
        }
      },
    })
  );

  // Express 5 compatible SPA fallback (do not use app.get('*'))
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    if (path.extname(req.path)) {
      res.status(404).end();
      return;
    }
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(FRONTEND_DIST_DIR, 'index.html'));
  });
}

app.use((err, req, res, _next) => {
  logger.error('Server error:', err);
  if (res.headersSent) return;
  res.status(500).json({ error: 'Internal server error.' });
});

const server = app.listen(PORT, (err) => {
  if (err) {
    if (err.code === 'EADDRINUSE') {
      logger.error(
        `Port ${PORT} is already in use. Stop the existing server or set a different PORT.`
      );
    } else {
      logger.error('Failed to start server:', err);
    }
    process.exit(1);
  }
  logger.info(`Server is running successfully at port ${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    logger.error(
      `Port ${PORT} is already in use. Stop the existing server or set a different PORT.`
    );
  } else {
    logger.error('Server error:', err);
  }
  process.exit(1);
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    logger.info(`Received ${signal}, shutting down gracefully...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
