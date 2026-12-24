const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

const pagina = require('./pagina');
for (const file of ['index.html', 'player.html', 'catalogo.json']) {
  app.get('/' + file, (req, res) => res.sendFile(path.join(__dirname, file)));
}
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/api/videos', (req, res) => {
  const result = pagina(req.query.page);
  res.status(result.error ? 400 : 200).json(result);
});

const { capa } = require('./capa');
app.get('/api/capa', async (req, res) => {
  const result = await capa(req.query.id);
  res.status(result.statusCode).set(result.headers).end();
});

app.listen(PORT, () => {
  console.log(`🚀 MarleyVideos rodando em: http://localhost:${PORT}`);
});
