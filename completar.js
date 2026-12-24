const fs = require('node:fs');
const lista = require('./catalogo.json');
const ids = new Set(lista.map(v => v.xvId));
const titulos = new Set(lista.map(v => v.title.toLowerCase()));

function texto(s) {
  return s.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
    .replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

function duracao(s) {
  const tempo = s.match(/\b(?:\d+:)?\d{1,3}:\d{2}\b/);
  if (tempo) return tempo[0];
  const h = Number(s.match(/(\d+)\s*h/i)?.[1] || 0);
  const m = Number(s.match(/(\d+)\s*m/i)?.[1] || 0);
  const seg = Number(s.match(/(\d+)\s*s/i)?.[1] || 0);
  if (h || m || seg) return (60*h+m) + ':' + String(seg).padStart(2,'0');
}

function importar(html) {
  const links = [...html.matchAll(/<a\b[^>]*\bhref=["'](?:https:\/\/www\.xvideos\.com)?\/video\.([a-z0-9]+)\/[^"']*["'][^>]*>/gi)];
  for (let i = 0; i < links.length && lista.length < 100; i++) {
    const link = links[i], xvId = link[1];
    if (ids.has(xvId)) continue;
    let fim = i+1;
    while (links[fim]?.[1] === xvId) fim++;
    const bloco = html.slice(link.index, Math.min(link.index+7000, links[fim]?.index ?? html.length));
    const title = texto(bloco.match(/\btitle="([^"]+)"/i)?.[1] ||
      bloco.match(/<p[^>]*class="title[^"]*"[^>]*>(.*?)<\/p>/is)?.[1] || '');
    const duration = duracao(texto(bloco.match(/class=["'][^"']*\bduration\b[^"']*["'][^>]*>([^<]+)/i)?.[1] || ''));
    if (!title || !duration || titulos.has(title.toLowerCase())) continue;
    if (/teen|young|child|minor|school|kid|underage|rape|forced|hidden cam|leak|incest|barely|novinha|menor|colegial|vazad|estupro|dormindo|drunk|sleeping|bestial|zoophil/i.test(title)) continue;
    ids.add(xvId);
    titulos.add(title.toLowerCase());
    lista.push({id:String(lista.length+1),title,duration,xvId,thumb:'/api/capa?id='+xvId});
  }
}

async function completar() {
  for (let n=0; n<6 && lista.length<100; n++) {
    const res = await fetch('https://www.xvideos.com/' + (n ? 'new/' + n : ''), {
      signal:AbortSignal.timeout(8000), headers:{Accept:'text/html'}
    });
    if (!res.ok) throw Error('Fonte indisponível: HTTP ' + res.status);
    importar(await res.text());
    console.log('Itens únicos:', lista.length);
  }
  if (lista.length !== 100 || ids.size !== 100) throw Error('Catálogo incompleto. Publicação cancelada.');
  fs.writeFileSync('catalogo.json', JSON.stringify(lista,null,2)+'\n');
}
if (require.main === module) completar().catch(e => {console.error(e.message);process.exitCode=1;});
