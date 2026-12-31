const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.use(express.static(__dirname));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'HUH' });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`HUH running at http://localhost:${PORT}`);
});
