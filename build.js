const fs = require('node:fs');
fs.mkdirSync('dist', {recursive: true});
for (const file of ['index.html', 'player.html', 'catalogo.json']) {
  fs.copyFileSync(file, 'dist/' + file);
}
