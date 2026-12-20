// Serve only the local Expo web export, including refreshes of app routes.
const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
const routes = ['/', '/book', '/dish', '/bookings', '/menu'];
const types = { '.png': 'image/png', '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css' };
const port = Number(process.env.PORT || 8130);

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    if (url.pathname === '/favicon.ico') return response.writeHead(204).end();
    const file = routes.includes(url.pathname) ? '/index.html' : decodeURIComponent(url.pathname);
    const location = path.resolve(root, '.' + file);
    const type = types[path.extname(location)];
    if (!location.startsWith(root + path.sep) || !type) throw new Error('Unknown file');
    const bytes = await readFile(location);
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    response.end(bytes);
  } catch {
    response.writeHead(404).end('Missing web file. Run npm run build:web first.');
  }
}).listen(port, '127.0.0.1', () => console.log('Silk Road Kitchen on http://127.0.0.1:' + port));
