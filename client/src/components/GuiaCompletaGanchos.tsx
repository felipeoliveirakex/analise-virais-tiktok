import { NeoBadge, NeoCard, NeoButton } from "./NeoComponents";
import { ChevronDown, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";
import { useState } from "react";

interface GuiaGancho {
  nome: string;
  descricao: string;
  exemplo_real: string;
  curtidas_exemplo: number;
  por_que_funciona: string;
  taxa_sucesso: number;
  como_criar: string[];
  faca: string[];
  nao_faca: string[];
  ideias_temas: string[];
  cor: string;
}

const GUIAS_COMPLETOS: GuiaGancho[] = [
  {
    nome: "Lista Numerada",
    descricao: "Vídeos que começam com um número específico (3, 5, 7) e listam itens. Exemplo: '3 COISAS QUE O TIKTOK AMA' ou '5 ERROS QUE VOCÊ COMETE'.",
    exemplo_real: "3 COISAS QUE O TIKTOK AMA",
    curtidas_exemplo: 46200,
    por_que_funciona: "Números específicos prendem atenção. Promessa clara de conteúdo estruturado. Fácil de acompanhar.",
    taxa_sucesso: 95,
    como_criar: [
      "1. Escolha um número (3, 5 ou 7 são os melhores)",
      "2. Escreva em LETRAS GIGANTES no primeiro frame: '[NÚMERO] [COISA] QUE [SUJEITO] [AÇÃO]'",
      "3. Dedique 15-20 segundos para cada item",
      "4. Use transições rápidas entre itens",
      "5. Termine com um resumo ou call-to-action"
    ],
    faca: [
      "✓ Use números ímpares (3, 5, 7) - funcionam melhor",
      "✓ Deixe o gancho em CAPS LOCK e bem grande",
      "✓ Cada item deve ser prático e acionável",
      "✓ Use exemplos específicos, não genéricos",
      "✓ Termine com uma dica bônus ou resumo"
    ],
    nao_faca: [
      "✗ Não use números pares (4, 6, 8)",
      "✗ Não faça itens muito longos (máx 2-3 linhas)",
      "✗ Não misture temas diferentes na mesma lista",
      "✗ Não esqueça de deixar o gancho legível",
      "✗ Não termine sem um call-to-action"
    ],
    ideias_temas: [
      "3 coisas que o TikTok ama",
      "5 erros que destroem seu crescimento",
      "7 frases que viralizam",
      "3 métricas que realmente importam",
      "5 horários ideais para postar",
      "3 tipos de conteúdo que funcionam",
      "5 erros de iniciantes"
    ],
    cor: "bg-primary"
  },
  {
    nome: "Pergunta Direta",
    descricao: "Vídeos que começam com uma pergunta que resolve dúvida real. Exemplo: 'DEPOIS DE POSTAR: SAIR OU FICAR?' ou 'COMO CRESCER SEM POSTAR TODOS OS DIAS?'",
    exemplo_real: "DEPOIS DE POSTAR: SAIR OU FICAR?",
    curtidas_exemplo: 13700,
    por_que_funciona: "Pergunta resolve dúvida comum. Pessoas clicam para descobrir a resposta. Gera curiosidade.",
    taxa_sucesso: 85,
    como_criar: [
      "1. Identifique uma dúvida comum do seu público",
      "2. Formule como pergunta clara (use '?' no final)",
      "3. Deixe a pergunta em CAPS no primeiro frame",
      "4. Responda de forma prática nos próximos 30 segundos",
      "5. Ofereça 2-3 opções ou soluções"
    ],
    faca: [
      "✓ Faça perguntas que seu público realmente tem",
      "✓ Deixe a pergunta bem visível e legível",
      "✓ Responda de forma rápida e direta",
      "✓ Ofereça soluções práticas e acionáveis",
      "✓ Use dados ou exemplos para comprovar"
    ],
    nao_faca: [
      "✗ Não faça perguntas muito óbvias",
      "✗ Não demore para responder",
      "✗ Não ofereça soluções genéricas",
      "✗ Não deixe a pergunta confusa",
      "✗ Não termine sem responder claramente"
    ],
    ideias_temas: [
      "Sair ou ficar no app após postar?",
      "Postar 1 ou 3 vídeos por dia?",
      "Usar hashtags ou não?",
      "Seguir tendências ou criar próprio conteúdo?",
      "Fazer vídeos longos ou curtos?",
      "Responder comentários ou focar em novos vídeos?",
      "Qual é a melhor hora para postar?"
    ],
    cor: "bg-secondary"
  },
  {
    nome: "Revelação de Ferramenta",
    descricao: "Vídeos que revelam um 'hack' ou recurso secreto. Exemplo: 'ABA SECRETA DO TIKTOK' ou 'FUNÇÃO QUE NINGUÉM USA'.",
    exemplo_real: "ABA SECRETA / O TIKTOK TE FALA",
    curtidas_exemplo: 8275,
    por_que_funciona: "Promessa de segredo + ferramenta prática. Muito acionável. Pessoas salvam para usar depois.",
    taxa_sucesso: 82,
    como_criar: [
      "1. Encontre uma função pouco conhecida da plataforma",
      "2. Comece com: 'FUNÇÃO SECRETA' ou 'ABA ESCONDIDA'",
      "3. Mostre exatamente onde está (passo a passo visual)",
      "4. Explique para que serve",
      "5. Mostre o resultado prático"
    ],
    faca: [
      "✓ Use palavras como 'secreto', 'escondido', 'poucos sabem'",
      "✓ Mostre exatamente onde clicar (use setas)",
      "✓ Explique o benefício prático",
      "✓ Use exemplos reais de resultado",
      "✓ Deixe fácil de replicar"
    ],
    nao_faca: [
      "✗ Não revele funções que todos já conhecem",
      "✗ Não seja confuso nas instruções",
      "✗ Não exagere nos benefícios",
      "✗ Não deixe de mostrar visualmente",
      "✗ Não termine sem deixar claro o passo final"
    ],
    ideias_temas: [
      "Aba secreta do TikTok",
      "Função escondida de analytics",
      "Como ver quem visitou seu perfil",
      "Truque para aparecer no FYP",
      "Função de rascunho que poucos usam",
      "Como usar Creator Fund corretamente",
      "Função de dueto que ninguém conhece"
    ],
    cor: "bg-primary"
  },
  {
    nome: "Afirmação Polêmica",
    descricao: "Vídeos com frases controversas que desafiam crenças. Exemplo: 'NINGUÉM QUER VER SUA ROTINA' ou 'VISUALIZAÇÕES NÃO IMPORTAM'.",
    exemplo_real: "NINGUÉM QUER VER SUA ROTINA",
    curtidas_exemplo: 4070,
    por_que_funciona: "Polêmica gera curiosidade e comentários. Pessoas querem debater e discordar.",
    taxa_sucesso: 75,
    como_criar: [
      "1. Escolha uma crença comum que é FALSA",
      "2. Comece com afirmação forte: '[CRENÇA] é [VERDADE OPOSTA]'",
      "3. Deixe em CAPS gigantes no primeiro frame",
      "4. Explique por que a crença é falsa",
      "5. Ofereça a verdade com exemplos"
    ],
    faca: [
      "✓ Escolha crenças que muitos têm",
      "✓ Seja polêmico mas verdadeiro",
      "✓ Explique com dados ou exemplos",
      "✓ Deixe espaço para comentários",
      "✓ Responda aos comentários"
    ],
    nao_faca: [
      "✗ Não seja falso ou enganoso",
      "✗ Não ataque pessoas",
      "✗ Não exagere na polêmica",
      "✗ Não deixe de explicar",
      "✗ Não ignore comentários críticos"
    ],
    ideias_temas: [
      "Ninguém quer ver sua rotina",
      "Visualizações não importam",
      "Seguidores não garantem renda",
      "Postar todo dia não funciona",
      "Tendências são para perdedores",
      "Qualidade não vence quantidade",
      "Você não precisa de equipamento caro"
    ],
    cor: "bg-accent"
  },
  {
    nome: "Templates/Frases Prontas",
    descricao: "Vídeos que oferecem frases, textos ou estruturas prontas para copiar. Exemplo: 'COPIE ESTAS FRASES' ou 'GATILHOS MENTAIS QUE FUNCIONAM'.",
    exemplo_real: "GANCHOS - FRASES - GATILHO MENTAL",
    curtidas_exemplo: 19900,
    por_que_funciona: "Remove fricção criativa. Pessoas salvam para usar depois. Muito prático.",
    taxa_sucesso: 70,
    como_criar: [
      "1. Crie 3-5 frases ou templates úteis",
      "2. Comece com: 'COPIE ESTAS FRASES' ou 'TEMPLATES PRONTOS'",
      "3. Mostre cada frase de forma clara",
      "4. Deixe espaço para as pessoas copiarem",
      "5. Explique quando usar cada uma"
    ],
    faca: [
      "✓ Ofereça frases realmente úteis",
      "✓ Deixe fácil de copiar (texto grande)",
      "✓ Mostre exemplos de uso",
      "✓ Explique quando usar cada frase",
      "✓ Ofereça permissão para copiar"
    ],
    nao_faca: [
      "✗ Não ofereça frases genéricas",
      "✗ Não deixe o texto pequeno",
      "✗ Não misture temas diferentes",
      "✗ Não seja confuso",
      "✗ Não ofereça mais de 5 frases"
    ],
    ideias_temas: [
      "Ganchos que funcionam",
      "Frases para comentários",
      "Textos para descrição de vídeo",
      "Perguntas para engajar",
      "Respostas para comentários negativos",
      "Call-to-actions que convertem",
      "Frases de gatilho mental"
    ],
    cor: "bg-white"
  }
];

export default function GuiaCompletaGanchos() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="mb-20">
      <h2 className="text-3xl md:text-4xl font-display font-black uppercase mb-12 flex items-center gap-3">
        <Lightbulb className="w-8 h-8 stroke-[3px]" />
        Guia Completo: Como Criar Cada Tipo de Gancho
      </h2>

      <div className="space-y-6">
        {GUIAS_COMPLETOS.map((guia, index) => (
          <div key={index}>
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className={`w-full text-left p-6 border-2 border-black transition-all ${guia.cor} hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-grow">
                  <h3 className="font-display font-black text-2xl uppercase mb-2">{guia.nome}</h3>
                  <p className="font-medium text-base">{guia.descricao}</p>
                </div>
                <ChevronDown 
                  className={`w-6 h-6 flex-shrink-0 transition-transform ${expandedIndex === index ? 'rotate-180' : ''}`}
                />
              </div>
            </button>

            {expandedIndex === index && (
              <NeoCard className="border-t-0 rounded-t-none space-y-6">
                {/* Exemplo Real */}
                <div className="bg-gray-100 p-6 border-2 border-black">
                  <p className="text-xs font-bold uppercase text-gray-600 mb-2">📊 Exemplo Real que Funcionou</p>
                  <p className="font-display font-black text-xl mb-2">{guia.exemplo_real}</p>
                  <div className="flex items-center gap-2">
                    <span className="bg-primary text-white px-3 py-1 border border-black font-bold text-sm">
                      {(guia.curtidas_exemplo / 1000).toFixed(1)}K curtidas
                    </span>
                    <span className="bg-accent px-3 py-1 border border-black font-bold text-sm">
                      {guia.taxa_sucesso}% eficácia
                    </span>
                  </div>
                </div>

                {/* Por Que Funciona */}
                <div>
                  <h4 className="font-display font-black uppercase text-lg mb-3">🎯 Por Que Funciona</h4>
                  <p className="font-medium text-base bg-primary text-white p-4 border-2 border-black">
                    {guia.por_que_funciona}
                  </p>
                </div>

                {/* Como Criar - Passo a Passo */}
                <div>
                  <h4 className="font-display font-black uppercase text-lg mb-4">📝 Passo a Passo: Como Criar</h4>
                  <div className="space-y-3">
                    {guia.como_criar.map((passo, i) => (
                      <div key={i} className="flex gap-4 p-4 bg-gray-100 border-2 border-black">
                        <div className="w-8 h-8 bg-primary text-white border-2 border-black flex items-center justify-center font-display font-black flex-shrink-0">
                          {i + 1}
                        </div>
                        <p className="font-medium text-base">{passo}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Faça e Não Faça */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-display font-black uppercase text-lg mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 stroke-[3px]" />
                      Faça
                    </h4>
                    <div className="space-y-2">
                      {guia.faca.map((item, i) => (
                        <div key={i} className="p-3 bg-green-50 border-2 border-green-500 font-medium text-sm">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-black uppercase text-lg mb-4 flex items-center gap-2">
                      <AlertCircle className="w-6 h-6 stroke-[3px]" />
                      Não Faça
                    </h4>
                    <div className="space-y-2">
                      {guia.nao_faca.map((item, i) => (
                        <div key={i} className="p-3 bg-red-50 border-2 border-red-500 font-medium text-sm">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ideias de Temas */}
                <div>
                  <h4 className="font-display font-black uppercase text-lg mb-4">💡 Ideias de Temas para Usar Este Gancho</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {guia.ideias_temas.map((ideia, i) => (
                      <div key={i} className="p-4 bg-yellow-50 border-2 border-yellow-400 font-medium text-sm">
                        • {ideia}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-black text-white p-6 border-2 border-black text-center">
                  <p className="font-display font-black text-lg mb-4">Pronto para criar seu primeiro vídeo com este gancho?</p>
                  <NeoButton variant="secondary" className="w-full">
                    Usar Gerador de Ganchos
                  </NeoButton>
                </div>
              </NeoCard>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
