const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.static(path.join(__dirname, 'public')));

// Catálogo completo com miniaturas reais e direcionadas para cada conteúdo/atriz
const catalogoCompleto = [
  { 
    id: "1", 
    title: "Bianquinha Replay - fudendo com dois seguranças do Daki", 
    duration: "18:20", 
    xvId: "hcmtbtm8c66", 
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Mia_Khalifa_2019_%28cropped%29.jpg/800px-Mia_Khalifa_2019_%28cropped%29.jpg" 
  },
  { 
    id: "2", 
    title: "Bianquinha Replay - sendo arregaçada pelo frentista do Valdemarin", 
    duration: "12:40", 
    xvId: "hppatci4870", 
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Mia_Khalifa_2019_%28cropped%29.jpg/800px-Mia_Khalifa_2019_%28cropped%29.jpg" 
  },
  { 
    id: "3", 
    title: "Rubinato em - Primeira Ejaculação na Piscina", 
    duration: "22:10", 
    xvId: "omvileu9f27", 
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Mia_Khalifa_2019_%28cropped%29.jpg/800px-Mia_Khalifa_2019_%28cropped%29.jpg" 
  },
  { 
    id: "4", 
    title: "Safadas do gaspar se divertem quando o professor sai", 
    duration: "15:05", 
    xvId: "hatuivb6b02", 
    thumb: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "5", 
    title: "Andressinha e Alice Nespoli - Lésbicas Peitudas", 
    duration: "14:50", 
    xvId: "ilmkotd40bf", 
    thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "6", 
    title: "Jovem de Iperó com Seios Enormes Recebe Massagem no Portal", 
    duration: "19:30", 
    xvId: "uvfdefv6465", 
    thumb: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "7", 
    title: "Macarena - Safada Lubrifica Seios para levar leitada", 
    duration: "16:40", 
    xvId: "uvifcid5420", 
    thumb: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "8", 
    title: "Leticia Citrangulo - Casting Marley Videos", 
    duration: "18:15", 
    xvId: "umfoccm2553", 
    thumb: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "9", 
    title: "Sex Selector - Peguei 2 putas no ginasio e trouxe pra casa", 
    duration: "25:00", 
    xvId: "umfpbkm6d7b", 
    thumb: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "10", 
    title: "Transou Sem Querér com a Macarena após o café - ", 
    duration: "21:15", 
    xvId: "omedibpad79", 
    thumb: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "11", 
    title: "Sozinha em Casa com a Meia-Irmã - Lola Grant", 
    duration: "17:50", 
    xvId: "olkuhei33bc", 
    thumb: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "12", 
    title: "Acidente com Ejaculação na Meia-Irmã - Aubry Babcock", 
    duration: "14:10", 
    xvId: "oocfkkfdacf", 
    thumb: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "13", 
    title: "Step Brother e Step Sister - Riley Jean", 
    duration: "16:00", 
    xvId: "kmihapbcfa0", 
    thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "14", 
    title: "Fazer Cócegas na Meia-Irmã a Deixou Excitada", 
    duration: "12:00", 
    xvId: "okdvhdm44be", 
    thumb: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "15", 
    title: "MILF Divide a Cama com o Enteado", 
    duration: "20:30", 
    xvId: "ucvmiudf2f9", 
    thumb: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "16", 
    title: "Transei com a Meia-Irmã Lavando Roupa", 
    duration: "15:20", 
    xvId: "oipapufe360", 
    thumb: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "17", 
    title: "MILF Branca Gostosa se Masturba em Público", 
    duration: "13:45", 
    xvId: "oiplcffb9b1", 
    thumb: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "18", 
    title: "Sexo a Três com Ângela White e Angel Youngs", 
    duration: "24:10", 
    xvId: "uekihakcbd8", 
    thumb: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Angela_White_2019_%28cropped%29.jpg/800px-Angela_White_2019_%28cropped%29.jpg" 
  },
  { 
    id: "19", 
    title: "Busty Addisson Dá uma Punheta Saltitante", 
    duration: "10:30", 
    xvId: "kfdlklf34c6", 
    thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "20", 
    title: "Fodendo os Seios Grandes da Minha Vó - Ivana", 
    duration: "17:15", 
    xvId: "kehkhbke9ad", 
    thumb: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60" 
  },
  { 
    id: "21", 
    title: "Cumblast for the Busty MILF", 
    duration: "14:00", 
    xvId: "abflil0b89", 
    thumb: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=60" 
  }
];

app.get('/api/videos', (req, res) => {
  const pagina = Number.parseInt(req.query.page, 10);

  if (!Number.isInteger(pagina) || pagina < 1) {
    return res.status(400).json({ error: 'Número de página inválido.' });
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
    thumb: vid.thumb
  }));

  res.json({
    videos: videosDaPagina,
    paginaAtual: pagina,
    totalPaginas,
    temMais,
    total
  });
});

app.listen(PORT, () => {
  console.log(`🚀 MarleyVideos rodando em: http://localhost:${PORT}`);
});