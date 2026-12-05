const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3456;
const APP_DIR = __dirname;
const PARENT_DIR = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function resolveFile(urlPath) {
  let clean = decodeURIComponent(urlPath.split('?')[0]);
  if (clean === '/' || clean === '') clean = '/index.html';

  // 1. Try inside APP_DIR
  const appCandidate = path.resolve(APP_DIR, '.' + clean);
  if (appCandidate.startsWith(APP_DIR) && fs.existsSync(appCandidate) && fs.statSync(appCandidate).isFile()) {
    return appCandidate;
  }

  // 2. For .mp3/.wav audio files, also allow direct files in the parent N5 study folder
  const ext = path.extname(clean).toLowerCase();
  if (ext === '.mp3' || ext === '.wav') {
    const base = path.basename(clean);
    const parentCandidate = path.resolve(PARENT_DIR, base);
    if (parentCandidate.startsWith(PARENT_DIR) && fs.existsSync(parentCandidate) && fs.statSync(parentCandidate).isFile()) {
      return parentCandidate;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFile(req.url || '/');
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);

  // Support HTTP Range headers for smooth audio seeking & A-B looping
  const range = req.headers.range;
  if (range && (ext === '.mp3' || ext === '.wav')) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Accept-Ranges': 'bytes'
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Minna N5 Studio dang chay tai: http://localhost:${PORT}`);
});
