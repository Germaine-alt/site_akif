// tools/serve.js
// Petit serveur statique pour exécuter le site AKIF en local.
// Aucune dépendance externe : utilise uniquement les modules natifs de Node.
//
// Usage :
//   node tools/serve.js
// puis ouvrir http://localhost:5500/

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5500;

// Racine du site = dossier parent de "tools" (donc le dossier AKIF/)
const ROOT = path.join(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
};

const server = http.createServer((req, res) => {
  // Nettoie l'URL (retire les query strings) et empêche de sortir de ROOT
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  const filePath = path.normalize(path.join(ROOT, urlPath));

  // Sécurité : interdit de sortir du dossier racine
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end(`404 Not Found: ${urlPath}`);
      return;
    }

    // Si c'est un dossier, tente index.html dedans
    const finalPath = stats.isDirectory()
      ? path.join(filePath, 'index.html')
      : filePath;

    fs.readFile(finalPath, (readErr, data) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end(`404 Not Found: ${urlPath}`);
        return;
      }
      const ext = path.extname(finalPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(data);
    });
  });
});

server.listen(PORT, () => {
  console.log(`✅ Serveur AKIF lancé : http://localhost:${PORT}/`);
  console.log('   (Ctrl+C pour arrêter)');
});