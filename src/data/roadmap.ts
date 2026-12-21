export type RoadmapBranchKind = 'essential' | 'recommended'

export interface RoadmapTopic {
  id: string
  title: string
  kind: RoadmapBranchKind
  summary: string
  keyPoints: string[]
  sectionId: string
  promptIds?: string[]
  resources?: { label: string; url: string }[]
}

export interface RoadmapStage {
  id: string
  number: string
  title: string
  subtitle: string
  summary: string
  keyPoints: string[]
  sectionId: string
  leftTopics: RoadmapTopic[]
  rightTopics: RoadmapTopic[]
  promptIds?: string[]
  resources?: { label: string; url: string }[]
}

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1-fundamentos',
    number: '01',
    title: 'Fundamentos & Mentalidade',
    subtitle: 'Espectro de autonomia no código com IA',
    summary:
      'Entenda a diferença prática entre usar IA como copiloto, explorar protótipos com Vibe Coding e conduzir ciclos estruturados de Engenharia Agêntica.',
    keyPoints: [
      'Copiloto: ideal para sistemas críticos, legados e regras sensíveis com revisão linha a linha.',
      'Vibe Coding: excelente para provas de conceito rápidas e validação de ideias.',
      'Engenharia Agêntica: autonomia guiada por especificações, contexto e testes automatizados.',
      'Regra de calibração: quanto maior a criticidade e a vida útil do sistema, menor a delegação cega.'
    ],
    sectionId: '1-fundamentos-o-espectro-do-desenvolvimento-com-ia',
    resources: [
      { label: 'Google DORA — AI-assisted Software Development', url: 'https://dora.dev/ai' },
      { label: 'METR — Productivity Study (arXiv)', url: 'https://arxiv.org/abs/2507.09089' }
    ],
    leftTopics: [
      {
        id: 't1-copiloto-vibe',
        title: 'Copiloto vs. Vibe Coding',
        kind: 'essential',
        summary:
          'Saiba quando manter o controle manual do teclado usando a IA como acelerador e quando delegar a criação inteira em linguagem natural.',
        keyPoints: [
          'Use o modo copiloto para código de produção compartilhado em equipe.',
          'Reserve o Vibe Coding para protótipos descartáveis e descoberta visual.',
          'Evite acumular dívida técnica opaca que ninguém sabe manter meses depois.'
        ],
        sectionId: '1-fundamentos-o-espectro-do-desenvolvimento-com-ia'
      }
    ],
    rightTopics: [
      {
        id: 't1-engenharia-agentica',
        title: 'Engenharia Agêntica & Autonomia',
        kind: 'essential',
        summary:
          'Na engenharia agêntica, o humano projeta a especificação, o ambiente de verificação e audita entregas enquanto o agente executa em ciclos.',
        keyPoints: [
          'O papel humano migra de digitar sintaxe para especificar, revisar e testar.',
          'Autonomia confiável depende de testes rápidos e contratos claros.',
          'Transite entre delegação e controle manual conforme a complexidade cresce.'
        ],
        sectionId: 'como-calibrar-o-nível-de-autonomia'
      }
    ]
  },
  {
    id: 'stage-2-ambiente-modelos',
    number: '02',
    title: 'Ambiente, Modelos & Privacidade',
    subtitle: 'Ferramentas, LLMs, custos e LGPD',
    summary:
      'Escolha o ambiente certo para o seu nível, entenda as famílias proprietárias e open-weight (como Kimi, DeepSeek, Qwen e GLM) e proteja custos e dados.',
    keyPoints: [
      'Iniciantes podem começar no navegador (Lovable, Bolt, v0); devs em produção ganham controle em IDEs/CLIs.',
      'Combine modelos de raciocínio forte para planejamento com modelos rápidos/abertos para tarefas bem definidas.',
      'Use Prompt Caching e tetos de API para manter previsibilidade financeira.',
      'Em empresas (LGPD), exija Zero Data Retention ou hospedagem privada/local.'
    ],
    sectionId: '2-primeiros-passos-ambiente-modelos-custos-e-privacidade',
    resources: [
      { label: 'SWE-bench Leaderboard', url: 'https://www.swebench.com/' },
      { label: 'Artificial Analysis', url: 'https://artificialanalysis.ai/' },
      { label: 'OpenRouter — Programação', url: 'https://openrouter.ai/models?categories=programming&fmt=table' }
    ],
    leftTopics: [
      {
        id: 't2-ambientes',
        title: 'IDEs, CLIs & Apps Web',
        kind: 'essential',
        summary:
          'Selecione entre plataformas web sem setup, editores com agente integrado (Cursor, VS Code, Windsurf, Zed) ou agentes de terminal (Claude Code, Codex, OpenCode).',
        keyPoints: [
          'Webapps eliminam configuração inicial, mas limitam backends complexos.',
          'Agentes de IDE e CLI dão controle completo de Git, testes e arquitetura.',
          'Opções open source (OpenCode, Continue, Goose, Aider) evitam aprisionamento.'
        ],
        sectionId: 'escolhendo-por-onde-começar'
      },
      {
        id: 't2-modelos-abertos',
        title: 'Proprietários vs. Open-Weight (Kimi, DeepSeek...)',
        kind: 'essential',
        summary:
          'Compare famílias proprietárias (Claude, GPT, Gemini) com modelos de pesos abertos de alta performance (Kimi, DeepSeek, Qwen, GLM, MiniMax e Devstral).',
        keyPoints: [
          'Kimi, DeepSeek, Qwen-Coder e GLM competem de frente em tarefas agênticas.',
          'Modelos open-weight reduzem drasticamente custos via API e permitem auto-hospedagem.',
          'Diferencie usar via provedor de API vs. rodar os pesos na própria infraestrutura.'
        ],
        sectionId: 'famílias-proprietárias-vs-modelos-de-pesos-abertos-open-weight'
      }
    ],
    rightTopics: [
      {
        id: 't2-custos-cache',
        title: 'Benchmarks, Prompt Caching & Rate Limits',
        kind: 'recommended',
        summary:
          'Acompanhe rankings reais de engenharia, estruture contexto estável para aproveitar cache de prefixo e mantenha plano B contra limites de taxa.',
        keyPoints: [
          'Consulte SWE-bench, LiveCodeBench, Artificial Analysis e Aider Leaderboards.',
          'Mantenha regras estáveis no topo do contexto para ativar Prompt Caching.',
          'Tenha modelos alternativos ou OpenRouter prontos ao atingir rate limits.'
        ],
        sectionId: 'assinaturas-custos-de-api-prompt-caching-e-limites-de-taxa-rate-limits'
      },
      {
        id: 't2-privacidade-lgpd',
        title: 'Privacidade, LGPD & Modelos Locais',
        kind: 'recommended',
        summary:
          'Proteja código proprietário e dados pessoais com contratos ZDR, anonimização rigorosa e inferência local/privada via Ollama, LM Studio ou vLLM.',
        keyPoints: [
          'Nunca cole dados pessoais reais ou credenciais de produção em prompts.',
          'Verifique retenção de dados e opt-out de treinamento em cada plano.',
          'Use Ollama, LM Studio ou vLLM quando o código não puder sair da rede interna.'
        ],
        sectionId: 'privacidade-lgpd-e-modelos-locais-ou-auto-hospedados'
      }
    ]
  },
  {
    id: 'stage-3-fluxo-sdd',
    number: '03',
    title: 'Passo a Passo: Fluxo SDD',
    subtitle: 'Da ideia ao código controlado em 7 etapas',
    summary:
      'O núcleo prático do guia: substitua prompts vagos por descoberta guiada, PRD versionado, lista de tarefas com dependências, AGENTS.md e execução iterativa.',
    keyPoints: [
      'Nunca peça o sistema inteiro em uma frase só — conduza primeiro uma entrevista guiada.',
      'Consolide requisitos e stack em docs/especificacao.md antes de codar.',
      'Quebre o PRD em tarefas pequenas numeradas e com dependências explícitas.',
      'Execute uma tarefa por ciclo, valide com testes e faça commits limpos.'
    ],
    sectionId: '3-passo-a-passo-fluxo-prático-baseado-em-especificações-sdd',
    promptIds: ['sdd-step-1', 'sdd-step-2', 'sdd-step-4', 'sdd-step-7'],
    resources: [
      { label: 'Understanding Spec-Driven Development (Martin Fowler)', url: 'https://martinfowler.com/articles/exploring-gen-ai/spec-driven-development.html' },
      { label: 'GitHub Spec Kit', url: 'https://github.com/github/spec-kit' }
    ],
    leftTopics: [
      {
        id: 't3-etapas-1-2',
        title: 'Etapas 1–2: Entrevista & PRD',
        kind: 'essential',
        summary:
          'Faça o modelo conduzir uma pergunta por vez para mapear regras, bordas e preferências técnicas; em seguida, compile tudo em um PRD estruturado.',
        keyPoints: [
          'Informe sua stack preferida já na Etapa 1 se tiver familiaridade técnica.',
          'Se for leigo, peça ao agente que sugira e justifique a stack mais simples.',
          'Gere um PRD em 7 seções padronizadas antes de escrever qualquer código.'
        ],
        sectionId: 'etapa-1-conduzir-uma-entrevista-guiada-de-descoberta',
        promptIds: ['sdd-step-1', 'sdd-step-2']
      },
      {
        id: 't3-etapas-3-5',
        title: 'Etapas 3–5: Git & Plano de Tarefas',
        kind: 'essential',
        summary:
          'Inicialize o repositório Git, salve o PRD em docs/especificacao.md e desdobre o plano em tarefas numeradas com checklist e dependências em docs/tarefas.md.',
        keyPoints: [
          'git init desde o minuto zero garante histórico e reversão segura.',
          'Cada tarefa deve ter ID único (T1, T2...) e dependências explícitas.',
          'Evite saltos bruscos de complexidade ou tarefas desconectadas.'
        ],
        sectionId: 'etapa-3-inicializar-o-repositório-e-versionar-a-especificação',
        promptIds: ['sdd-step-3', 'sdd-step-4']
      }
    ],
    rightTopics: [
      {
        id: 't3-etapa-6',
        title: 'Etapa 6: Manual AGENTS.md',
        kind: 'essential',
        summary:
          'Crie o README voltado para agentes na raiz do projeto, consolidando arquitetura, stack fixa, comandos de teste/build e caminhos dos documentos.',
        keyPoints: [
          'Mantenha AGENTS.md como fonte única e referencie-o em CLAUDE.md se necessário.',
          'Inclua comandos exatos de instalação, execução local, lint e testes.',
          'Documente restrições para o agente não trocar bibliotecas por conta própria.'
        ],
        sectionId: 'etapa-6-criar-o-manual-do-projeto-para-agentes-agentsmd',
        promptIds: ['sdd-step-6-agents']
      },
      {
        id: 't3-etapa-7',
        title: 'Etapa 7: Execução Iterativa & Commits',
        kind: 'essential',
        summary:
          'Aponte o agente para AGENTS.md, especificação e lista de tarefas, exigindo uma entrega por vez, verificação local e revisão humana antes de avançar.',
        keyPoints: [
          'Implemente uma tarefa por vez respeitando a ordem de dependências.',
          'Exija testes rodando e passando antes de marcar o item como concluído.',
          'Faça um git commit limpo ao final de cada ciclo revisado.'
        ],
        sectionId: 'etapa-7-executar-de-forma-iterativa-validar-e-revisar',
        promptIds: ['sdd-step-7']
      }
    ]
  },
  {
    id: 'stage-4-contexto-harness',
    number: '04',
    title: 'Contexto, Skills & Harness',
    subtitle: 'Agente = Modelo + Harness',
    summary:
      'Controle o que entra na janela de atenção para evitar context rot, modularize procedimentos com Agent Skills e automatize guardrails via hooks determinísticos.',
    keyPoints: [
      'Contexto enxuto e de alto sinal supera despejar dezenas de arquivos no chat.',
      'Agent Skills (SKILL.md) carregam instruções detalhadas sob demanda.',
      'Hooks determinísticos garantem formatação, lint e type-check fora do controle probabilístico do LLM.',
      'Use sessões limpas por tarefa e evals reproduzíveis para medir melhorias reais.'
    ],
    sectionId: '4-engenharia-de-contexto-skills-harness-e-memória',
    resources: [
      { label: 'Effective Context Engineering (Anthropic)', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
      { label: 'Agent Skills Standard (SKILL.md)', url: 'https://agentskills.io' },
      { label: 'Harness Engineering (Martin Fowler)', url: 'https://martinfowler.com/articles/harness-engineering/' }
    ],
    leftTopics: [
      {
        id: 't4-regras',
        title: 'Regras Persistentes & Diário de Decisões',
        kind: 'essential',
        summary:
          'Configure convenções versionadas (AGENTS.md, .cursor/rules, copilot-instructions.md) e registre decisões críticas para preservar a intenção arquitetural.',
        keyPoints: [
          'Documente fronteiras de camadas, bibliotecas aprovadas e antipadrões.',
          'Mantenha o arquivo de regras objetivo para não disputar atenção com a tarefa.',
          'Registre decisões e descobertas importantes em um diário técnico ou ADRs.'
        ],
        sectionId: 'configurando-regras-persistentes-por-projeto-e-globais'
      },
      {
        id: 't4-skills',
        title: 'Agent Skills (SKILL.md)',
        kind: 'essential',
        summary:
          'Empacote fluxos especializados em pastas com SKILL.md e scripts opcionais usando carregamento progressivo (~100 tokens na inicialização).',
        keyPoints: [
          'Evita inflar o AGENTS.md com manuais que só servem para tarefas específicas.',
          'O agente carrega o corpo completo apenas quando a tarefa combina com a descrição.',
          'Formato aberto portável entre Claude Code, Cursor, Copilot, Gemini CLI e outros.'
        ],
        sectionId: 'agent-skills-skillmd-e-carregamento-progressivo'
      }
    ],
    rightTopics: [
      {
        id: 't4-harness-hooks',
        title: 'Harness & Hooks Determinísticos',
        kind: 'essential',
        summary:
          'Construa sensores automáticos ao redor do modelo usando hooks de ciclo de vida e pre-commit em vez de depender de lembretes textuais.',
        keyPoints: [
          'Automatize formatador, linter, verificação de tipos e bloqueio de comandos perigosos.',
          'Erros determinísticos rápidos criam um ciclo de autocorreção confiável.',
          'Trate o ambiente do repositório como parte central do desempenho do agente.'
        ],
        sectionId: 'engenharia-de-harness-hooks-determinísticos-higiene-de-sessão-e-evals'
      },
      {
        id: 't4-sessao-evals',
        title: 'Higiene de Sessão & Evals',
        kind: 'recommended',
        summary:
          'Adote uma sessão limpa por tarefa coerente e valide alterações em regras, skills ou modelos com um conjunto pequeno e reproduzível de avaliações.',
        keyPoints: [
          'Reinicie ou compacte a conversa assim que o histórico começar a degradar.',
          'Teste mudanças em AGENTS.md ou SKILL.md contra tarefas reais do repositório.',
          'Meça taxa de sucesso, qualidade do diff e custo em vez de ajustar no achismo.'
        ],
        sectionId: 'engenharia-de-harness-hooks-determinísticos-higiene-de-sessão-e-evals'
      }
    ]
  },
  {
    id: 'stage-5-arquitetura-stack',
    number: '05',
    title: 'Arquitetura, Stack & Dados',
    subtitle: 'Design em camadas, tecnologias e depuração',
    summary:
      'Saiba conduzir projetos novos ou legados, induzir boa arquitetura pela sequência dos prompts, escolher frontend/backend/banco no momento certo e depurar sem loops.',
    keyPoints: [
      'Em bases existentes, trabalhe por mini-especificações focadas em cada ticket.',
      'Implemente primeiro domínio e contratos, depois núcleo testado, depois UI/API.',
      'Se conhece uma linguagem, escolha-a para revisar e corrigir detalhes com facilidade.',
      'Escolha a persistência proporcional: arquivos locais, SQLite, PostgreSQL ou NoSQL.'
    ],
    sectionId: '5-arquitetura-e-estratégias-por-cenário',
    promptIds: ['workflow-brownfield', 'workflow-debug'],
    leftTopics: [
      {
        id: 't5-greenfield-brownfield',
        title: 'Greenfield vs. Brownfield',
        kind: 'essential',
        summary:
          'Use starter kits enxutos em projetos novos e atue no nível de ticket focado em bases existentes, recortando apenas o contexto relevante.',
        keyPoints: [
          'Instrua o agente a respeitar a estrutura do boilerplate em vez de reinventá-la.',
          'Nunca peça reformas amplas e vagas em repositórios grandes.',
          'Use Repomix ou files-to-prompt apenas para recortes seletivos de contexto.'
        ],
        sectionId: 'projetos-novos-greenfield-vs-bases-existentes-brownfield',
        promptIds: ['workflow-brownfield']
      },
      {
        id: 't5-camadas-depuracao',
        title: 'Design em Camadas & Depuração',
        kind: 'essential',
        summary:
          'Separe domínio, serviços e interface pela ordem dos prompts; ao depurar, envie evidências completas e conecte Playwright para fechar o loop visual.',
        keyPoints: [
          'Escreva esqueletos de interfaces/contratos e deixe o agente preencher o núcleo.',
          'Use mocks tipados no frontend até estabilizar os contratos reais da API.',
          'Peça diagnóstico de causa raiz antes de permitir edições em bugs difíceis.'
        ],
        sectionId: 'induzindo-boa-arquitetura-pela-sequência-dos-prompts',
        promptIds: ['workflow-debug']
      }
    ],
    rightTopics: [
      {
        id: 't5-stack-front-back',
        title: 'Stack Frontend & Backend',
        kind: 'essential',
        summary:
          'Defina tecnologias na descoberta (Etapa 1), feche no PRD e trave no AGENTS.md — priorizando familiaridade humana, maturidade e tipagem forte.',
        keyPoints: [
          'Frontend: TypeScript + React (Next.js, TanStack Start, Vite), Vue/Svelte ou HTML/JS puro.',
          'Backend: TypeScript (Node/Bun), Python (FastAPI/Django) ou Go/C#/Java.',
          'Leigos podem delegar a sugestão ao agente; quem já programa ganha autonomia escolhendo.'
        ],
        sectionId: 'escolha-de-stack-técnica-frontend-backend-persistência-e-o-momento-certo-de-decidir'
      },
      {
        id: 't5-persistencia',
        title: 'Persistência: Arquivo vs. Banco de Dados',
        kind: 'essential',
        summary:
          'Evite complexidade prematura escolhendo entre JSON/CSV/Markdown, SQLite embarcado, PostgreSQL de produção ou NoSQL — sempre com migrações versionadas.',
        keyPoints: [
          'Arquivos locais: ideais para scripts, CLIs e ferramentas individuais simples.',
          'SQLite: melhor custo-benefício para apps locais, MVPs e projetos pequenos/médios.',
          'PostgreSQL: padrão ouro para produção multiusuário e integridade relacional.'
        ],
        sectionId: 'persistência-de-dados-armazenamento-em-arquivo-vs-banco-de-dados'
      }
    ]
  },
  {
    id: 'stage-6-qualidade-seguranca',
    number: '06',
    title: 'Qualidade, Testes & Segurança',
    subtitle: 'Revisão, TDD e proteção contra ataques agênticos',
    summary:
      'Enfrente o novo gargalo da revisão de PRs, transforme testes em critério objetivo do agente e proteja tanto o código produzido quanto o ambiente de execução.',
    keyPoints: [
      'Regra de ouro: nunca abra um PR cujo diff você não entendeu ou não sabe explicar.',
      'Combine TDD (Red-Green-Refactor) com Property-Based Testing e audite as asserções.',
      'Automatize segurança no CI com Semgrep, Gitleaks e Trivy.',
      'Quebre a "tríade letal" para mitigar Indirect Prompt Injection e MCP Tool Poisoning.'
    ],
    sectionId: '6-qualidade-revisão-de-código-testes-e-segurança',
    resources: [
      { label: 'OWASP Secure Coding with AI Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html' },
      { label: 'OWASP MCP Security Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html' },
      { label: 'The Lethal Trifecta (Simon Willison)', url: 'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/' }
    ],
    leftTopics: [
      {
        id: 't6-revisao-slop',
        title: 'Revisão de PRs & Anti-AI Slop',
        kind: 'essential',
        summary:
          'Evite fadiga de revisão e código inchado mantendo PRs pequenos e aplicando revisão em três camadas (CI determinístico, triagem assistida e revisão humana).',
        keyPoints: [
          'Uma tarefa do plano deve corresponder a um PR enxuto e focado.',
          'Use revisão automatizada para triagem, mas foque o olhar humano em arquitetura e negócio.',
          'Rejeite abstrações desnecessárias e código duplicado gerado por volume.'
        ],
        sectionId: 'o-novo-gargalo-revisão-de-código-ai-slop-e-governança-de-prs'
      },
      {
        id: 't6-testes-tdd',
        title: 'TDD & Property-Based Testing',
        kind: 'essential',
        summary:
          'Use testes automatizados como rede de segurança e guia objetivo do agente — auditando sempre para evitar testes frágeis ou hardcoded.',
        keyPoints: [
          'Escreva ou especifique testes antes de implementar (ciclo Red-Green-Refactor).',
          'Use Hypothesis (Python) ou fast-check (JS/TS) para testar faixas inteiras de entradas.',
          'Nunca avance para a próxima tarefa com testes anteriores quebrando.'
        ],
        sectionId: 'por-que-testes-são-ainda-mais-críticos-com-ia'
      }
    ],
    rightTopics: [
      {
        id: 't6-seguranca-codigo',
        title: 'Checklist de Segurança do Código',
        kind: 'essential',
        summary:
          'A responsabilidade em produção é sempre humana: elimine segredos hardcoded, valide entradas, cheque pacotes contra slopsquatting e rode scanners no CI.',
        keyPoints: [
          'Zero chaves/tokens no código-fonte; use variáveis de ambiente e cofres de segredos.',
          'Confirme que todo pacote sugerido pelo agente existe e é legítimo.',
          'Integre Semgrep (SAST), Gitleaks (segredos) e Trivy (dependências).'
        ],
        sectionId: 'segurança-do-código-gerado-checklist-essencial'
      },
      {
        id: 't6-seguranca-agentica',
        title: 'Segurança Agêntica (Tríade Letal & MCP)',
        kind: 'essential',
        summary:
          'Proteja sua máquina e credenciais contra Indirect Prompt Injection e MCP Tool Poisoning aplicando menor privilégio e aprovação humana em efeitos colaterais.',
        keyPoints: [
          'Cuidado ao combinar dados privados + entradas externas não confiáveis + acesso a shell/rede.',
          'Audite e fixe versões de servidores MCP de terceiros para evitar rug pulls.',
          'Exija confirmação humana para ações destrutivas, rede externa ou instalação de pacotes.'
        ],
        sectionId: 'segurança-do-ambiente-agêntico-indirect-prompt-injection-e-mcp-tool-poisoning'
      }
    ]
  },
  {
    id: 'stage-7-protocolos-multiagentes',
    number: '07',
    title: 'Protocolos, Isolamento & Multiagentes',
    subtitle: 'MCP, A2A, sandboxes e paralelismo seguro',
    summary:
      'Conecte agentes a ferramentas e outros agentes com pragmatismo (MCP vs. CLI), isole o raio de impacto em 3 níveis e saiba quando a orquestração multiagente compensa.',
    keyPoints: [
      'MCP padroniza agente ↔ ferramentas; A2A padroniza agente ↔ agente.',
      'Não plugue dezenas de MCPs sem critério — CLIs maduras costumam gastar menos tokens.',
      'Isole execução paralela ou autônoma com Git Worktrees, Dev Containers ou MicroVMs.',
      'Só adote multiagentes em tarefas comprovadamente modulares e paralelizáveis.'
    ],
    sectionId: '7-protocolos-isolamento-de-execução-e-orquestração-multiagente',
    resources: [
      { label: 'Model Context Protocol (MCP)', url: 'https://modelcontextprotocol.io/' },
      { label: 'Agent2Agent (A2A) — Linux Foundation', url: 'https://github.com/a2aproject/A2A' },
      { label: 'Building Effective Agents (Anthropic)', url: 'https://www.anthropic.com/engineering/building-effective-agents' }
    ],
    leftTopics: [
      {
        id: 't7-mcp-a2a',
        title: 'Tool Calling, MCP vs. CLI & A2A',
        kind: 'essential',
        summary:
          'Entenda como Tool Calling, MCP e A2A se complementam e aplique critério técnico para escolher entre servidores MCP e ferramentas de linha de comando.',
        keyPoints: [
          'MCP brilha com autenticação gerenciada, contexto estruturado (Context7) e browser (Playwright MCP).',
          'Excesso de ferramentas MCP infla o prompt e degrada o orçamento de atenção.',
          'A2A coordena comunicação padronizada entre agentes independentes.'
        ],
        sectionId: 'tool-calling-mcp-e-a2a'
      },
      {
        id: 't7-isolamento',
        title: 'Escada de Isolamento (Worktrees → MicroVMs)',
        kind: 'essential',
        summary:
          'Contenha riscos de agentes autônomos e paralelos subindo de Git Worktrees (arquivos) para Dev Containers/Sandboxes de SO até MicroVMs (kernel isolado).',
        keyPoints: [
          'Nível 1 (Git Worktrees): paralelismo local de branches sem conflito de diretório.',
          'Nível 2 (Sandboxes / Dev Containers): isola disco, toolchain e egress de rede.',
          'Nível 3 (MicroVMs): obrigatório para agentes remotos e execução não confiável.'
        ],
        sectionId: 'escada-de-isolamento-git-worktrees-devcontainers-sandboxes-e-microvms'
      }
    ],
    rightTopics: [
      {
        id: 't7-multiagentes',
        title: 'Orquestração Multiagente',
        kind: 'recommended',
        summary:
          'Divida trabalho complexo em um coordenador e subagentes com janelas limpas, mantendo controle estrito de custos de tokens e fronteiras de arquivos.',
        keyPoints: [
          'Subagentes isolam ruído e devolvem apenas resumos concisos ou diffs delimitados.',
          'Agentes paralelos multiplicam consumo de tokens e podem gerar conflitos de merge.',
          'Comece sempre com um único agente bem estruturado antes de orquestrar vários.'
        ],
        sectionId: 'orquestração-multiagente-quando-usar-e-o-que-observar'
      },
      {
        id: 't7-construir-agente',
        title: 'Construindo seu Próprio Agente',
        kind: 'recommended',
        summary:
          'Entenda a anatomia essencial de um agente de código (loop de raciocínio + listar, ler, editar e executar comandos) para dominar qualquer ferramenta comercial.',
        keyPoints: [
          'O núcleo de um agente real é mais simples do que parece: loop + ferramentas enxutas.',
          'Estude Anthropic Building Effective Agents, Google ADK, OpenAI Agents SDK e Thorsten Ball.',
          'Conhecer o funcionamento interno melhora drasticamente seu controle em produção.'
        ],
        sectionId: 'entendendo-e-construindo-seu-próprio-agente-de-código'
      }
    ]
  },
  {
    id: 'stage-8-ecossistema',
    number: '08',
    title: 'Ecossistema & Ferramentas',
    subtitle: 'Catálogo curado pronto para consulta',
    summary:
      'Consulte a seleção organizada de IDEs, agentes CLI, plataformas web, agentes assíncronos, runtimes de modelos locais e utilitários de contexto e segurança.',
    keyPoints: [
      'IDEs e editores: Cursor, VS Code + Copilot, Windsurf, Zed, Cline/Roo Code, Continue.',
      'Agentes CLI: Claude Code, OpenAI Codex CLI, Gemini CLI, OpenCode, Goose, Aider, Pi.',
      'Infraestrutura local: Ollama, LM Studio e vLLM.',
      'Qualidade e contexto: GitHub Spec Kit, Agent Skills, Context7, Playwright MCP, Semgrep, Gitleaks e Trivy.'
    ],
    sectionId: '8-catálogo-curado-de-ferramentas',
    leftTopics: [
      {
        id: 't8-editores-clis',
        title: 'IDEs, CLIs, Web & Agentes Remotos',
        kind: 'recommended',
        summary:
          'Explore as ferramentas mais sólidas para codificação interativa, terminal, prototipagem rápida no navegador e revisão automatizada de PRs.',
        keyPoints: [
          'Escolha 1 editor/CLI principal e domine seus atalhos, regras e hooks.',
          'Use plataformas web (Lovable, Bolt, v0) para prototipar interfaces rapidamente.',
          'Avalie agentes assíncronos (OpenHands, Devin, CodeRabbit) para triagem e backlog.'
        ],
        sectionId: 'ides-editores-e-extensões'
      }
    ],
    rightTopics: [
      {
        id: 't8-locais-utilitarios',
        title: 'Modelos Locais & Utilitários Essenciais',
        kind: 'recommended',
        summary:
          'Monte sua caixa de ferramentas complementar para inferência privada, especificação, documentação atualizada, testes visuais e segurança automatizada.',
        keyPoints: [
          'Ollama, LM Studio e vLLM viabilizam privacidade total com modelos open-weight.',
          'Context7 e Playwright MCP elevam precisão e reduzem erros de integração.',
          'Semgrep, Gitleaks e Trivy fecham o ciclo de segurança no repositório.'
        ],
        sectionId: 'modelos-locais-e-infraestrutura-privada'
      }
    ]
  }
]

export function getAllRoadmapNodeIds(): string[] {
  const ids: string[] = []
  for (const stage of ROADMAP_STAGES) {
    ids.push(stage.id)
    for (const t of stage.leftTopics) ids.push(t.id)
    for (const t of stage.rightTopics) ids.push(t.id)
  }
  return ids
}

export interface FlattenedRoadmapNode {
  id: string
  title: string
  stageNumber: string
  stageTitle: string
  isStage: boolean
  kind: 'core' | RoadmapBranchKind
  summary: string
  keyPoints: string[]
  sectionId: string
  promptIds?: string[]
  resources?: { label: string; url: string }[]
}

export function getAllRoadmapNodes(): FlattenedRoadmapNode[] {
  const list: FlattenedRoadmapNode[] = []
  for (const stage of ROADMAP_STAGES) {
    list.push({
      id: stage.id,
      title: stage.title,
      stageNumber: stage.number,
      stageTitle: stage.title,
      isStage: true,
      kind: 'core',
      summary: stage.summary,
      keyPoints: stage.keyPoints,
      sectionId: stage.sectionId,
      promptIds: stage.promptIds,
      resources: stage.resources
    })
    for (const t of [...stage.leftTopics, ...stage.rightTopics]) {
      list.push({
        id: t.id,
        title: t.title,
        stageNumber: stage.number,
        stageTitle: stage.title,
        isStage: false,
        kind: t.kind,
        summary: t.summary,
        keyPoints: t.keyPoints,
        sectionId: t.sectionId,
        promptIds: t.promptIds,
        resources: t.resources
      })
    }
  }
  return list
}
