import { useState } from "react";
import { Copy, RefreshCw, Sparkles } from "lucide-react";
import { NeoBadge, NeoButton, NeoCard } from "./NeoComponents";

interface GanhoTemplate {
  tipo: string;
  descricao: string;
  templates: (palavra: string) => string[];
  exemplo: string;
}

const GANHO_TEMPLATES: GanhoTemplate[] = [
  {
    tipo: "Lista Numerada",
    descricao: "3 coisas, 5 dicas, 7 erros",
    templates: (palavra) => [
      `3 SEGREDOS DE ${palavra} QUE O TIKTOK AMA`,
      `5 DICAS DE ${palavra} PARA CRESCER RÁPIDO`,
      `7 ERROS DE ${palavra} QUE DESTROEM TUDO`,
      `3 TRUQUES DE ${palavra} QUE NINGUÉM FALA`,
      `5 ESTRATÉGIAS DE ${palavra} QUE FUNCIONAM`,
    ],
    exemplo: "3 COISAS QUE O TIKTOK AMA",
  },
  {
    tipo: "Pergunta Direta",
    descricao: "Resolve dúvida comum",
    templates: (palavra) => [
      `${palavra}: VERDADE OU MITO?`,
      `COMO CRESCER COM ${palavra}?`,
      `${palavra} FUNCIONA MESMO?`,
      `VOCÊ ESTÁ USANDO ${palavra} ERRADO?`,
      `QUAL É O MELHOR JEITO DE ${palavra}?`,
    ],
    exemplo: "DEPOIS DE POSTAR: SAIR OU FICAR?",
  },
  {
    tipo: "Afirmação Polêmica",
    descricao: "Gera curiosidade",
    templates: (palavra) => [
      `NINGUÉM FALA A VERDADE SOBRE ${palavra}`,
      `${palavra} NÃO FUNCIONA COMO DIZEM`,
      `VOCÊ ESTÁ FAZENDO ${palavra} COMPLETAMENTE ERRADO`,
      `${palavra} É UMA MENTIRA QUE VENDEM`,
      `PARE DE ACREDITAR EM MITOS SOBRE ${palavra}`,
    ],
    exemplo: "NINGUÉM QUER VER SUA ROTINA",
  },
  {
    tipo: "Revelação de Ferramenta",
    descricao: "Hack ou aba secreta",
    templates: (palavra) => [
      `FUNÇÃO SECRETA DE ${palavra} QUE NINGUÉM USA`,
      `${palavra}: O TIKTOK NÃO QUER QUE VOCÊ SAIBA`,
      `ABA ESCONDIDA PARA DOMINAR ${palavra}`,
      `TRUQUE DE ${palavra} QUE MULTIPLICA RESULTADOS`,
      `COMO USAR ${palavra} CORRETAMENTE (POUCAS PESSOAS SABEM)`,
    ],
    exemplo: "ABA SECRETA / O TIKTOK TE FALA",
  },
  {
    tipo: "Urgência/Medo",
    descricao: "Cria senso de urgência",
    templates: (palavra) => [
      `FAÇA ISSO COM ${palavra} AGORA OU SERÁ TARDE`,
      `${palavra}: VOCÊ ESTÁ ATRASADO`,
      `ANTES QUE SEJA TARDE: ${palavra}`,
      `ÚLTIMAS 24H PARA DOMINAR ${palavra}`,
      `SE VOCÊ NÃO FIZER ${palavra}, SERÁ TARDE DEMAIS`,
    ],
    exemplo: "FAÇA ISSO AGORA OU SERÁ TARDE",
  },
  {
    tipo: "Curiosidade",
    descricao: "Promessa de revelação",
    templates: (palavra) => [
      `VOCÊ NÃO SABE O QUE É ${palavra}`,
      `DESCOBRI O SEGREDO DE ${palavra}`,
      `${palavra}: O QUE NINGUÉM CONTA`,
      `A VERDADE SOBRE ${palavra} TE SURPREENDERÁ`,
      `${palavra}: VOCÊ ESTAVA COMPLETAMENTE ERRADO`,
    ],
    exemplo: "DESCOBRI O SEGREDO",
  },
];

export default function GanhoGenerator() {
  const [selectedType, setSelectedType] = useState<string>(GANHO_TEMPLATES[0].tipo);
  const [customInput, setCustomInput] = useState<string>("");
  const [generatedGanchos, setGeneratedGanchos] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const selectedTemplate = GANHO_TEMPLATES.find((t) => t.tipo === selectedType);

  const generateGanchos = () => {
    if (!customInput.trim() || !selectedTemplate) return;

    // Converter para maiúsculas e limpar
    const palavra = customInput.trim().toUpperCase();
    
    // Gerar ganchos usando os templates
    const ganchos = selectedTemplate.templates(palavra);
    setGeneratedGanchos(ganchos);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      generateGanchos();
    }
  };

  return (
    <section className="mb-20">
      <div className="flex items-center justify-center mb-12">
        <h2 className="text-4xl md:text-5xl font-display font-black uppercase flex items-center gap-4">
          <Sparkles className="w-10 h-10 stroke-[3px]" />
          Gerador de Ganchos
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Painel de Configuração */}
        <div className="lg:col-span-1">
          <NeoCard className="h-full">
            <h3 className="text-xl font-display font-black uppercase mb-6">
              1. Escolha o Tipo
            </h3>

            <div className="space-y-3 mb-8">
              {GANHO_TEMPLATES.map((template) => (
                <button
                  key={template.tipo}
                  onClick={() => setSelectedType(template.tipo)}
                  className={`w-full text-left p-4 border-2 border-black transition-all ${
                    selectedType === template.tipo
                      ? "bg-primary text-white"
                      : "bg-white hover:bg-gray-100"
                  }`}
                >
                  <div className="font-bold uppercase text-sm">{template.tipo}</div>
                  <div className="text-xs text-gray-600 mt-1">{template.descricao}</div>
                </button>
              ))}
            </div>

            {selectedTemplate && (
              <div className="bg-accent p-4 border-2 border-black">
                <p className="text-xs font-bold uppercase text-gray-600 mb-2">
                  Exemplo
                </p>
                <p className="font-display font-bold text-lg">
                  {selectedTemplate.exemplo}
                </p>
              </div>
            )}
          </NeoCard>
        </div>

        {/* Painel de Entrada */}
        <div className="lg:col-span-2">
          <NeoCard className="h-full">
            <h3 className="text-xl font-display font-black uppercase mb-6">
              2. Digite Sua Ideia
            </h3>

            <div className="mb-6">
              <label className="block text-sm font-bold uppercase mb-3">
                Qual é o tema ou palavra-chave?
              </label>
              <textarea
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ex: crescimento, monetização, TikTok Shop, algoritmo, constância, conteúdo viral..."
                className="w-full p-4 border-2 border-black font-mono text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-gray-600 mt-2">💡 Dica: Digite um tema ou palavra-chave e veja ganchos REAIS sendo gerados!</p>
            </div>

            <NeoButton
              variant="primary"
              onClick={generateGanchos}
              disabled={!customInput.trim()}
              className="w-full mb-8 py-3"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Gerar Ganchos
            </NeoButton>

            {/* Ganchos Gerados */}
            {generatedGanchos.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-display font-black uppercase text-lg">
                  Seus Ganchos Gerados:
                </h4>

                {generatedGanchos.map((gancho, index) => (
                  <div
                    key={index}
                    className="bg-gray-100 p-4 border-2 border-black group hover:bg-primary hover:text-white transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-grow">
                        <div className="text-xs font-bold uppercase text-gray-600 group-hover:text-gray-200 mb-2">
                          Opção {index + 1}
                        </div>
                        <p className="font-display font-bold text-lg leading-tight">
                          {gancho}
                        </p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(gancho, index)}
                        className="flex-shrink-0 p-2 bg-black text-white hover:bg-primary border border-black transition-all"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    {copiedIndex === index && (
                      <div className="text-xs font-bold uppercase mt-2 text-green-600 group-hover:text-green-300">
                        ✓ Copiado!
                      </div>
                    )}
                  </div>
                ))}

                <div className="bg-accent p-4 border-2 border-black mt-6">
                  <p className="text-xs font-bold uppercase mb-2">💡 Próximo Passo</p>
                  <p className="text-sm font-medium">
                    1. Copie o gancho que mais gostou<br/>
                    2. Adapte para seu estilo e público<br/>
                    3. Crie o vídeo com este gancho<br/>
                    4. Poste e veja o resultado!<br/>
                    5. Teste outros ganchos e compare
                  </p>
                </div>
              </div>
            )}
          </NeoCard>
        </div>
      </div>
    </section>
  );
}
