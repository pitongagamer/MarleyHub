const ids = new Set(require('./catalogo.json').map(video => video.xvId));

function imagemPermitida(valor) {
  try {
    const url = new URL(valor.replaceAll('&amp;', '&').replaceAll('\\/', '/'), 'https://www.xvideos.com');
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return;
    if (!/(^|\.)(xvideos\.com|xvideos-cdn\.com|xv-cdn\.net|xvideos\.red)$/i.test(url.hostname)) return;
    if (!/\.(jpg|jpeg|png|webp|avif)$/i.test(url.pathname)) return;
    return url.href;
  } catch { return; }
}

function extrairCapa(html) {
  const imagens = [];
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if (!/\b(?:name|property)\s*=\s*["'](?:og:image(?::secure_url)?|twitter:image(?::src)?)["']/i.test(tag)) continue;
    imagens.push(tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i)?.[1]);
  }
  for (const match of html.matchAll(/(?:\.setThumbUrl(?:169|Slide)?\s*\(\s*|\bposter\s*=\s*|"thumbnailUrl"\s*:\s*\[?\s*)["']([^"']+)["']/gi)) {
    imagens.push(match[1]);
  }
  return imagens.filter(Boolean).map(imagemPermitida).find(Boolean);
}

async function capa(id, solicitar = fetch) {
  const falha = {statusCode: 404, headers: {'Cache-Control': 'public, max-age=60'}, body: ''};
  if (!ids.has(id)) return falha;
  for (const path of ['embedframe/' + id, 'video.' + id + '/']) {
    try {
      const res = await solicitar('https://www.xvideos.com/' + path, {
        redirect: 'manual', signal: AbortSignal.timeout(3500), headers: {Accept: 'text/html'}
      });
      if (res.status === 403 || res.status === 429) break;
      if (!res.ok) continue;
      const imagem = extrairCapa(await res.text());
      if (imagem) return {
        statusCode: 302,
        headers: { Location: imagem, 'Cache-Control': 'public, max-age=3600',
          'Netlify-CDN-Cache-Control': 'public, s-maxage=21600' },
        body: ''
      };
    } catch { /* A página do vídeo também pode fornecer a capa. */ }
  }
  return falha;
}

module.exports = { capa, extrairCapa };
