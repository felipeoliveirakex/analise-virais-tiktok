import { NeoBadge, NeoButton, NeoCard } from "@/components/NeoComponents";
import GanhoGenerator from "@/components/GanhoGenerator";
import GuiaCompletaGanchos from "@/components/GuiaCompletaGanchos";
import { ArrowRight, Zap, TrendingUp } from "lucide-react";
import { useState } from "react";

// Importar dados dos 30 vídeos
const videosData = [
  {
    ranking: 1,
    gancho: "3 COISAS QUE O TIKTOK AMA",
    curtidas: 46200,
    engajamento: 14.2,
    por_que_viralizou: "Lista numerada revela segredos do algoritmo. Promessa clara + curiosidade.",
    modelo: "3 [COISA] que o TikTok [AÇÃO]\n1. [ITEM 1]\n2. [ITEM 2]\n3. [ITEM 3]",
    tipo: "Lista Numerada",
    categoria: "Algoritmo"
  },
  {
    ranking: 2,
    gancho: "GANCHOS - FRASES - GATILHO MENTAL",
    curtidas: 19900,
    engajamento: 12.5,
    por_que_viralizou: "Templates prontos para copiar. Evergreen + alta taxa de salvamento.",
    modelo: "COPIE ESTAS FRASES:\n• [FRASE 1]\n• [FRASE 2]\n• [FRASE 3]",
    tipo: "Templates",
    categoria: "Ganchos"
  },
  {
    ranking: 3,
    gancho: "DEPOIS DE POSTAR: SAIR OU FICAR?",
    curtidas: 13700,
    engajamento: 8.9,
    por_que_viralizou: "Pergunta direta resolve dúvida comum. Resposta prática e acionável.",
    modelo: "PERGUNTA: [DÚVIDA COMUM]?\nRESPOSTA: [SOLUÇÃO PRÁTICA]",
    tipo: "Pergunta Direta",
    categoria: "Estratégia"
  },
  {
    ranking: 4,
    gancho: "3 COISAS QUE O TIKTOK ODEIA",
    curtidas: 8859,
    engajamento: 7.2,
    por_que_viralizou: "Complementa vídeo anterior. Formato de lista + conteúdo preventivo.",
    modelo: "3 [COISA] que o TikTok ODEIA:\n1. [ERRO 1]\n2. [ERRO 2]\n3. [ERRO 3]",
    tipo: "Lista Numerada",
    categoria: "Algoritmo"
  },
  {
    ranking: 5,
    gancho: "ABA SECRETA / O TIKTOK TE FALA",
    curtidas: 8275,
    engajamento: 9.1,
    por_que_viralizou: "Revelação de ferramenta 'secreta'. Prática + remove fricção criativa.",
    modelo: "FERRAMENTA SECRETA:\nVá em [CAMINHO] → [AÇÃO] → [RESULTADO]",
    tipo: "Revelação de Ferramenta",
    categoria: "Ferramentas"
  },
  {
    ranking: 6,
    gancho: "IDEIAS DE VÍDEOS PRA VOCÊ POSTAR",
    curtidas: 4332,
    engajamento: 5.8,
    por_que_viralizou: "Oferece soluções prontas. Remove bloqueio criativo.",
    modelo: "IDEIAS PRONTAS:\n1. [IDEIA 1]\n2. [IDEIA 2]\n3. [IDEIA 3]",
    tipo: "Templates",
    categoria: "Ideias"
  },
  {
    ranking: 7,
    gancho: "NINGUÉM QUER VER SUA ROTINA",
    curtidas: 4070,
    engajamento: 4.1,
    por_que_viralizou: "Afirmação polêmica gera curiosidade. Desmistifica crença comum.",
    modelo: "AFIRMAÇÃO POLÊMICA:\n[CRENÇA COMUM] é [VERDADE OPOSTA]",
    tipo: "Afirmação Polêmica",
    categoria: "Mindset"
  },
  {
    ranking: 8,
    gancho: "COPIE MINHAS FRASES PRA TER MAIS VIS.",
    curtidas: 2029,
    engajamento: 5.2,
    por_que_viralizou: "Permissão para copiar + elemento de 'sinal'. Alta taxa de salvamento.",
    modelo: "COPIE E ADAPTE:\n[FRASE 1] → Mude para [CONTEXTO]\n[FRASE 2] → Mude para [CONTEXTO]",
    tipo: "Templates + Emocional",
    categoria: "Frases"
  },
  {
    ranking: 9,
    gancho: "GANCHOS IMPOSSÍVEIS DE SEREM IGNORADOS",
    curtidas: 1941,
    engajamento: 7.2,
    por_que_viralizou: "Gancho direto e provocador. Promessa clara de resultado.",
    modelo: "GANCHO PROVOCADOR:\n[AFIRMAÇÃO FORTE] que [PROMESSA]",
    tipo: "Afirmação Provocadora",
    categoria: "Ganchos"
  },
  {
    ranking: 10,
    gancho: "3 VÍDEOS POR DIA",
    curtidas: 766,
    engajamento: 4.2,
    por_que_viralizou: "Número específico + elemento pessoal. Foco em constância.",
    modelo: "[NÚMERO] [AÇÃO] POR [PERÍODO]\nPorque [JUSTIFICATIVA]",
    tipo: "Estratégia Pessoal",
    categoria: "Constância"
  },
];



export default function Home() {
  const [expandedVideo, setExpandedVideo] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F0F0F0] font-body text-black pb-20">
      {/* Hero Section */}
      <header className="bg-primary border-b-4 border-black py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <NeoBadge className="mb-4 bg-white text-black">Análise de Dados</NeoBadge>
              <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-tight drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                ANÁLISE DE <br />
                <span className="text-accent text-stroke-black">VIRAIS TIKTOK</span>
              </h1>
              <p className="text-xl md:text-2xl text-white font-bold mb-8 max-w-xl border-l-4 border-black pl-4 bg-black/10 py-2">
                30 vídeos mapeados. Ganchos, insights e modelos prontos para viralizar.
              </p>
              <div className="flex gap-4 flex-wrap">
                <NeoButton variant="secondary" onClick={() => document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' })}>
                  Ver Análise
                </NeoButton>
                <NeoButton variant="outline" onClick={() => document.getElementById('gerador')?.scrollIntoView({ behavior: 'smooth' })}>
                  <Zap className="w-4 h-4 mr-2" />
                  Gerar Gancho
                </NeoButton>
              </div>
            </div>
            
            {/* Stats Card */}
            <NeoCard className="w-full md:w-auto min-w-[300px] rotate-2">
              <div className="text-center">
                <div className="text-6xl font-display font-black text-primary mb-2">30</div>
                <p className="text-sm font-bold uppercase text-gray-600 mb-4">Vídeos Analisados</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-primary text-white p-3 border-2 border-black">
                    <p className="text-xs font-bold">Curtidas Média</p>
                    <p className="text-lg font-display font-black">9.2K</p>
                  </div>
                  <div className="bg-accent p-3 border-2 border-black">
                    <p className="text-xs font-bold">Engajamento</p>
                    <p className="text-lg font-display font-black">7.1%</p>
                  </div>
                </div>
              </div>
            </NeoCard>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 -mt-10 relative z-20" id="videos">
        {/* Ticker Tape */}
        <div className="bg-accent border-2 border-black py-3 mb-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-marquee font-display font-bold text-lg uppercase tracking-widest">
            Ganchos Virais • Modelos Prontos • Insights de Sucesso • 30 Vídeos • Análise Completa • Ganchos Virais •
          </div>
        </div>

        {/* Guia Completa de Ganchos */}
        <GuiaCompletaGanchos />

        {/* Top 10 Vídeos - Layout Simplificado */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-8">
            Top 10 Vídeos Virais
          </h2>

          <div className="space-y-4">
            {videosData.map((video) => (
              <NeoCard 
                key={video.ranking}
                className="cursor-pointer hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
                onClick={() => setExpandedVideo(expandedVideo === video.ranking ? null : video.ranking)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-grow">
                    {/* Gancho Principal */}
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary text-white border-2 border-black flex items-center justify-center font-display font-black flex-shrink-0">
                        #{video.ranking}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-display font-black text-xl uppercase text-primary mb-1">
                          {video.gancho}
                        </h3>
                        <div className="flex gap-2 flex-wrap">
                          <NeoBadge className="bg-white text-black text-xs">{video.tipo}</NeoBadge>
                          <NeoBadge className="bg-accent text-black text-xs">{video.categoria}</NeoBadge>
                        </div>
                      </div>
                    </div>

                    {/* Métricas */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-gray-100 p-3 border border-black">
                        <p className="text-xs font-bold uppercase text-gray-600">Curtidas</p>
                        <p className="text-lg font-display font-black">{(video.curtidas / 1000).toFixed(1)}K</p>
                      </div>
                      <div className="bg-gray-100 p-3 border border-black">
                        <p className="text-xs font-bold uppercase text-gray-600">Engajamento</p>
                        <p className="text-lg font-display font-black">{video.engajamento}%</p>
                      </div>
                    </div>

                    {/* Expandido */}
                    {expandedVideo === video.ranking && (
                      <div className="space-y-4 pt-4 border-t-2 border-black">
                        {/* Por Que Viralizou */}
                        <div className="bg-primary text-white p-4 border-2 border-black">
                          <p className="text-xs font-bold uppercase mb-2">🚀 Por Que Viralizou</p>
                          <p className="font-medium">{video.por_que_viralizou}</p>
                        </div>

                        {/* Modelo */}
                        <div className="bg-accent p-4 border-2 border-black">
                          <p className="text-xs font-bold uppercase mb-2">📋 Modelo para Replicar</p>
                          <pre className="font-mono text-sm whitespace-pre-wrap break-words">
                            {video.modelo}
                          </pre>
                        </div>

                        <NeoButton variant="outline" className="w-full" onClick={(e) => {
                          e.stopPropagation();
                          navigator.clipboard.writeText(video.modelo);
                        }}>
                          Copiar Modelo
                        </NeoButton>
                      </div>
                    )}
                  </div>

                  <div className="flex-shrink-0">
                    <ArrowRight className={`w-6 h-6 transition-transform ${expandedVideo === video.ranking ? 'rotate-90' : ''}`} />
                  </div>
                </div>
              </NeoCard>
            ))}
          </div>
        </section>

        {/* Gerador de Ganchos */}
        <div id="gerador">
          <GanhoGenerator />
        </div>

        {/* Footer CTA */}
        <section className="bg-black text-white p-8 md:p-16 text-center border-t-4 border-accent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-display font-black uppercase mb-6 text-accent">
              Pronto para Viralizar?
            </h2>
            <p className="text-xl mb-10 text-gray-300">
              Use estes ganchos, insights e modelos para criar seu próximo vídeo de sucesso. Teste, adapte e domine o algoritmo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NeoButton variant="secondary" className="text-lg px-8 py-4" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Explorar Dados Novamente
              </NeoButton>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
