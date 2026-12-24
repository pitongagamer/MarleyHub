const catalogoCompleto = require('./catalogo.json');

module.exports = function paginaDeVideos(valor = '1') {
  const pagina = Number(valor);
  if (!/^[1-9]\d*$/.test(valor) || !Number.isSafeInteger(pagina)) {
    return { error: 'Número de página inválido.' };
  }

  const itensPorPagina = 10;
  const inicio = (pagina - 1) * itensPorPagina;
  const fim = inicio + itensPorPagina;

  const total = catalogoCompleto.length;
  const totalPaginas = Math.ceil(total / itensPorPagina);
  const temMais = pagina < totalPaginas;

  const videosDaPagina = catalogoCompleto.slice(inicio, fim).map(vid => ({
    id: vid.id,
    title: vid.title,
    duration: vid.duration,
    xvId: vid.xvId,
    url: `https://www.xvideos.com/video.${vid.xvId}/`,
    categoria: vid.categoria,
    thumb: vid.thumb
  }));

  return {
    videos: videosDaPagina,
    paginaAtual: pagina,
    totalPaginas,
    temMais,
    total
  };
};

