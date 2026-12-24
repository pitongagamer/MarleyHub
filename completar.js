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

function importar(html, meta, categoria) {
  const links = [...html.matchAll(/<a\b[^>]*\bhref=["'](?:https:\/\/www\.xvideos\.com)?\/video\.([a-z0-9]+)\/[^"']*["'][^>]*>/gi)];
  for (let i = 0; i < links.length && lista.length < meta; i++) {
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
    if (categoria && !/\b(?:busty|buxom|bigtits|bigboobs|bigbreasts|tetonas?|peitudas?|(?:big|huge|large|massive|giant|jumbo|enormous|gigantic|biggest|mega|oversized)[\s-]+(?:\w+[\s-]+){0,3}(?:boobs?|tits?|breasts?|titties|knockers|melons|bust|jugs))\b/i.test(title)) continue;
    if (categoria && /petite teen|preteen|loli|jailbait|non.consensual|unconscious|blackmail|spycam|revenge|molest|abuse|voyeur|candid|passed out|drugged|secretly|hidden|highschool|daughter|step.?sis|sister|mommy|brother|father|daddy|stepson|schoolgirl|missing|stolen|incapacitated|desmaiada|escondid|flagra|infantil/i.test(title)) continue;
    ids.add(xvId);
    titulos.add(title.toLowerCase());
    lista.push({id:String(lista.length+1),title,duration,xvId,thumb:'/api/capa?id='+xvId, categoria});
  }
}

async function completar() {
  for (const [meta, categoria] of [[100, undefined], [200, 'Big Boobs']]) {
    for (let n=0; n<10 && lista.length<meta; n++) {
      const url = new URL('https://www.xvideos.com/');
      if (categoria) {
        url.searchParams.set('k', categoria.toLowerCase());
        if (n) url.searchParams.set('p', n);
      } else if (n) url.pathname = '/new/' + n;
      const res = await fetch(url, {
        signal:AbortSignal.timeout(8000), headers:{Accept:'text/html'}
      });
      if (!res.ok) throw Error('Fonte indisponível: HTTP ' + res.status);
      importar(await res.text(), meta, categoria);
      console.log('Itens únicos:', lista.length);
    }
    if (lista.length < meta) throw Error('Catálogo incompleto. Publicação cancelada.');
  }
  if (lista.length !== 200 || ids.size !== 200 || titulos.size !== 200 ||
      lista.filter(v => v.categoria === 'Big Boobs').length !== 100) {
    throw Error('Quantidade ou categoria inválida.');
  }
  fs.writeFileSync('catalogo.json', JSON.stringify(lista,null,2)+'\n');
}
if (require.main === module) completar().catch(e => {console.error(e.message);process.exitCode=1;});
