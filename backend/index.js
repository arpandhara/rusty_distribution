import path from 'node:path';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5000;
const DOWNLOADS_DIR = path.join(__dirname, 'downloads');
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

const PLATFORMS = Object.freeze({
  windows: Object.freeze({
    fileName: 'rusty.exe',
    envVar: 'WINDOWS_URL',
    contentType: 'application/octet-stream',
  }),
  linux: Object.freeze({
    fileName: 'rusty-linux-x86_64.tar.gz',
    envVar: 'LINUX_URL',
    contentType: 'application/gzip',
  }),
});

const fileMetaCache = new Map();

function getExternalUrl(envVar) {
  const raw = process.env[envVar];
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function computeSha256(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256');
    const stream = fs.createReadStream(filePath);
    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
}

async function getPlatformInfo(key) {
  const spec = PLATFORMS[key];
  const externalUrl = getExternalUrl(spec.envVar);

  if (externalUrl) {
    return {
      available: true,
      fileName: spec.fileName,
      sizeBytes: null,
      sha256: null,
      url: `/download/${key}`,
    };
  }

  const filePath = path.join(DOWNLOADS_DIR, spec.fileName);

  try {
    const stats = await fsp.stat(filePath);
    if (!stats.isFile()) {
      return {
        available: false,
        fileName: spec.fileName,
        sizeBytes: null,
        sha256: null,
        url: null,
      };
    }

    const cached = fileMetaCache.get(key);
    let sha256;
    if (cached && cached.mtimeMs === stats.mtimeMs && cached.size === stats.size) {
      sha256 = cached.sha256;
    } else {
      sha256 = await computeSha256(filePath);
      fileMetaCache.set(key, {
        mtimeMs: stats.mtimeMs,
        size: stats.size,
        sha256,
      });
    }

    return {
      available: true,
      fileName: spec.fileName,
      sizeBytes: stats.size,
      sha256,
      url: `/download/${key}`,
    };
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      fileMetaCache.delete(key);
      return {
        available: false,
        fileName: spec.fileName,
        sizeBytes: null,
        sha256: null,
        url: null,
      };
    }
    throw err;
  }
}

const app = express();
app.disable('x-powered-by');

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/api/downloads', async (req, res, next) => {
  try {
    const [windows, linux] = await Promise.all([
      getPlatformInfo('windows'),
      getPlatformInfo('linux'),
    ]);

    res.setHeader('Cache-Control', 'no-store');
    res.json({ windows, linux });
  } catch (err) {
    next(err);
  }
});

app.get('/download/:platform', async (req, res, next) => {
  try {
    const platform = req.params.platform;
    if (!Object.prototype.hasOwnProperty.call(PLATFORMS, platform)) {
      res.status(404).json({ error: 'Unknown platform. Use "windows" or "linux".' });
      return;
    }

    const spec = PLATFORMS[platform];
    const externalUrl = getExternalUrl(spec.envVar);
    if (externalUrl) {
      res.redirect(302, externalUrl);
      return;
    }

    const filePath = path.join(DOWNLOADS_DIR, spec.fileName);
    let stats;
    try {
      stats = await fsp.stat(filePath);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        res.status(404).json({
          error: `${spec.fileName} is not available yet.`,
        });
        return;
      }
      throw err;
    }

    if (!stats.isFile()) {
      res.status(404).json({
        error: `${spec.fileName} is not available yet.`,
      });
      return;
    }

    res.setHeader('Content-Type', spec.contentType);
    res.setHeader('Cache-Control', 'no-store');
    res.download(filePath, spec.fileName, (err) => {
      if (err && !res.headersSent) {
        next(err);
      }
    });
  } catch (err) {
    next(err);
  }
});

// Unknown API or download routes return JSON 404 rather than index.html
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

app.use('/download', (req, res) => {
  res.status(404).json({ error: 'Unknown platform. Use "windows" or "linux".' });
});

if (fs.existsSync(FRONTEND_DIST_DIR)) {
  app.use(express.static(FRONTEND_DIST_DIR));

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
