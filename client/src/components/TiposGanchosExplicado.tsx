import { NeoBadge, NeoCard } from "./NeoComponents";
import { CheckCircle2, Zap } from "lucide-react";

interface TipoGancho {
  nome: string;
  descricao: string;
  exemplo: string;
  por_que_funciona: string;
  taxa_sucesso: number;
  curtidas_media: number;
  cor: string;
}

const TIPOS_GANCHOS: TipoGancho[] = [
  {
    nome: "Lista Numerada",
    descricao: "Vídeos que começam com '3 coisas', '5 dicas' ou '7 erros'",
    exemplo: "3 COISAS QUE O TIKTOK AMA",
    por_que_funciona: "Números específicos prendem a atenção. Promessa clara de conteúdo estruturado.",
    taxa_sucesso: 95,
    curtidas_media: 27500,
    cor: "bg-primary"
  },
  {
    nome: "Pergunta Direta",
    descricao: "Vídeos que fazem uma pergunta que as pessoas querem responder",
    exemplo: "DEPOIS DE POSTAR: SAIR OU FICAR?",
    por_que_funciona: "Pergunta resolve dúvida real. Pessoas clicam para descobrir a resposta.",
    taxa_sucesso: 85,
    curtidas_media: 13700,
    cor: "bg-secondary"
  },
  {
    nome: "Revelação de Ferramenta",
    descricao: "Vídeos que revelam um 'hack' ou recurso secreto da plataforma",
    exemplo: "ABA SECRETA / O TIKTOK TE FALA",
    por_que_funciona: "Promessa de segredo + ferramenta prática. Muito acionável.",
    taxa_sucesso: 82,
    curtidas_media: 8275,
    cor: "bg-primary"
  },
  {
    nome: "Afirmação Polêmica",
    descricao: "Vídeos com frases controversas que desafiam crenças comuns",
    exemplo: "NINGUÉM QUER VER SUA ROTINA",
    por_que_funciona: "Polêmica gera curiosidade e comentários. Pessoas querem debater.",
    taxa_sucesso: 75,
    curtidas_media: 6470,
    cor: "bg-accent"
  },
  {
    nome: "Templates/Frases",
    descricao: "Vídeos que oferecem frases prontas para copiar e usar",
    exemplo: "GANCHOS - FRASES - GATILHO MENTAL",
    por_que_funciona: "Remove fricção criativa. Pessoas salvam para usar depois.",
    taxa_sucesso: 70,
    curtidas_media: 3181,
    cor: "bg-white"
  }
];

export default function TiposGanchosExplicado() {
  return (
    <section className="mb-20">
      <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-12 flex items-center gap-3">
        <Zap className="w-8 h-8 stroke-[3px]" />
        Quais Tipos de Ganchos Funcionam?
      </h2>

      <div className="space-y-6">
        {TIPOS_GANCHOS.map((tipo, index) => (
          <NeoCard key={index} className={`${tipo.cor} border-2 border-black`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Coluna 1: O que é */}
              <div className="md:border-r-2 md:border-black md:pr-6">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 flex-shrink-0 stroke-[3px]" />
                  <h3 className="font-display font-black text-xl uppercase">{tipo.nome}</h3>
                </div>
                <p className="font-medium text-base leading-relaxed">
                  {tipo.descricao}
                </p>
              </div>

              {/* Coluna 2: Por que funciona */}
              <div className="md:border-r-2 md:border-black md:pr-6">
                <p className="text-xs font-bold uppercase text-gray-700 mb-3">Por Que Funciona?</p>
                <p className="font-medium text-base leading-relaxed mb-4">
                  {tipo.por_que_funciona}
                </p>
                <div className="bg-black/10 p-3 border border-black">
                  <p className="text-xs font-bold uppercase text-gray-700 mb-1">Exemplo Real</p>
                  <p className="font-display font-black text-sm">
                    {tipo.exemplo}
                  </p>
                </div>
              </div>

              {/* Coluna 3: Métricas */}
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase text-gray-700 mb-3">Taxa de Sucesso</p>
                  <div className="mb-6">
                    <div className="flex items-end gap-2 mb-2">
                      <div className="text-3xl font-display font-black">{tipo.taxa_sucesso}%</div>
                      <div className="text-xs font-bold uppercase text-gray-700">Eficácia</div>
                    </div>
                    <div className="w-full bg-black/20 border border-black h-3">
                      <div 
                        className="bg-black h-full transition-all"
                        style={{ width: `${tipo.taxa_sucesso}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-black text-white p-4 border-2 border-black">
                  <p className="text-xs font-bold uppercase mb-2">Curtidas Média</p>
                  <p className="text-2xl font-display font-black">
                    {(tipo.curtidas_media / 1000).toFixed(1)}K
                  </p>
                </div>
              </div>
            </div>
          </NeoCard>
        ))}
      </div>

      {/* Resumo Final */}
      <div className="mt-12 bg-black text-white p-8 border-2 border-black">
        <h3 className="font-display font-black text-2xl uppercase mb-4">🎯 Resumo Rápido</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-bold uppercase text-gray-300 mb-2">Melhor para Crescimento Rápido</p>
            <p className="text-xl font-display font-black text-primary">LISTA NUMERADA (95% eficácia)</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase text-gray-300 mb-2">Melhor para Engajamento</p>
            <p className="text-xl font-display font-black text-accent">PERGUNTA DIRETA (85% eficácia)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
