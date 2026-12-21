# Guia Prático de Programação Assistida por IA

> Um manual técnico de referência em Português do Brasil sobre ferramentas, fluxo de trabalho baseado em especificações, engenharia de contexto, arquitetura, testes e segurança no desenvolvimento de software com Inteligência Artificial.

**[Ir direto para o Passo a Passo Prático →](#3-passo-a-passo-fluxo-prático-baseado-em-especificações-sdd)**

---

## Sumário

- [Visão Geral](#visão-geral)
- [1. Fundamentos: O Espectro do Desenvolvimento com IA](#1-fundamentos-o-espectro-do-desenvolvimento-com-ia)
- [2. Primeiros Passos: Ambiente, Modelos, Custos e Privacidade](#2-primeiros-passos-ambiente-modelos-custos-e-privacidade)
- [3. Passo a Passo: Fluxo Prático Baseado em Especificações (SDD)](#3-passo-a-passo-fluxo-prático-baseado-em-especificações-sdd)
- [4. Engenharia de Contexto, Skills, Harness e Memória](#4-engenharia-de-contexto-skills-harness-e-memória)
- [5. Arquitetura e Estratégias por Cenário](#5-arquitetura-e-estratégias-por-cenário)
- [6. Qualidade, Revisão de Código, Testes e Segurança](#6-qualidade-revisão-de-código-testes-e-segurança)
- [7. Protocolos, Isolamento de Execução e Orquestração Multiagente](#7-protocolos-isolamento-de-execução-e-orquestração-multiagente)
- [8. Catálogo Curado de Ferramentas](#8-catálogo-curado-de-ferramentas)

---

## Visão Geral

O desenvolvimento de software atravessa uma transformação estrutural. Mais do que um simples recurso de autocompletar, os Grandes Modelos de Linguagem (LLMs) e os agentes autônomos passaram a participar de praticamente todo o ciclo de engenharia: descoberta de requisitos, desenho arquitetural, escrita de código, depuração, testes e revisão.

A velocidade com que novos modelos, protocolos e editores surgem torna difícil separar o que realmente melhora a entrega de software do que é apenas entusiasmo passageiro. Este guia consolida práticas sólidas de engenharia de software aplicadas ao uso de IA, com foco em produtividade sustentável, qualidade técnica e controle de riscos.

### Para quem é este guia

- **Pessoas desenvolvedoras e engenheiras de software** que desejam sair do uso pontual em chat e adotar fluxos estruturados com agentes, engenharia de contexto, testes automatizados e revisão crítica.
- **Iniciantes, criadores de produto e empreendedores** que querem construir protótipos e aplicações reais com apoio de IA, entendendo os limites técnicos do processo e evitando armadilhas comuns de manutenção e segurança.

### Leituras e estudos de referência

- [State of AI-assisted Software Development (Google DORA)](https://dora.dev/ai) — Pesquisa contínua sobre o impacto real da IA na entrega, estabilidade e produtividade de equipes de engenharia.
- [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity (METR)](https://arxiv.org/abs/2507.09089) — Estudo controlado que analisa a diferença entre ganho percebido e ganho real ao programar com IA em bases complexas.
- [GitHub Octoverse](https://octoverse.github.com/) — Relatório anual sobre adoção de ferramentas de IA e tendências no ecossistema de desenvolvimento.
- [Stack Overflow Developer Survey — Seção de IA](https://survey.stackoverflow.co/) — Panorama global sobre como desenvolvedores adotam, confiam e avaliam assistentes de código.
- [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar) — Avaliações independentes sobre práticas emergentes, agentes de código e riscos arquiteturais.
- [Exploring Generative AI (Martin Fowler / Thoughtworks)](https://martinfowler.com/articles/exploring-gen-ai/) — Série técnica aprofundada sobre padrões de engenharia com LLMs.
- [The 70% Problem: Hard Truths About AI-Assisted Coding (Addy Osmani)](https://addyo.substack.com/p/the-70-problem-hard-truths-about) — Análise realista sobre por que a IA acelera protótipos rapidamente, mas exige disciplina de engenharia nos últimos 30% do projeto.

---

## 1. Fundamentos: O Espectro do Desenvolvimento com IA

Termos como *AI coding*, *vibe coding* e *engenharia agêntica* costumam ser usados de forma intercambiável, mas descrevem níveis bem distintos de autonomia e supervisão humana. Entender onde cada abordagem se encaixa ajuda a escolher a postura certa para cada projeto.

| Abordagem | Papel da IA | Papel Humano | Melhor uso |
| :--- | :--- | :--- | :--- |
| **Codificação Assistida (Copiloto)** | Sugere trechos, explica código legado, refatora funções e auxilia em decisões técnicas. | Conduz a arquitetura, escreve partes críticas e revisa linha a linha. | Sistemas de produção, bases legadas, regras de negócio sensíveis e trabalho em equipe. |
| **Vibe Coding (Orientado à Intenção)** | Gera a maior parte ou a totalidade do código a partir de descrições em linguagem natural. | Define o objetivo, testa o comportamento final e direciona ajustes de alto nível. | Protótipos descartáveis, provas de conceito, automações pessoais e validação rápida de ideias. |
| **Engenharia Agêntica** | Planeja alterações em múltiplos arquivos, executa comandos no terminal, roda testes e itera até atingir critérios objetivos. | Especifica requisitos, desenha o ambiente de contexto, define travas de verificação e audita entregas. | Tarefas bem especificadas com suíte de testes confiável, migrações e entregas incrementais em escala. |

### Como calibrar o nível de autonomia

Uma regra prática evita a maioria das dores de cabeça: **quanto maior a complexidade, o tempo de vida esperado do sistema e o número de pessoas que precisarão dar manutenção ao código, menor deve ser a delegação cega**.

Deixar um agente operar em modo totalmente permissivo acelera a criação de um protótipo em poucas horas, mas pode acumular dívida técnica opaca se ninguém compreender como as peças se conectam. O domínio completo da prática está em transitar com fluidez entre delegar tarefas bem cercadas por testes e assumir o controle direto quando o domínio exige rigor arquitetural.

---

## 2. Primeiros Passos: Ambiente, Modelos, Custos e Privacidade

### Escolhendo por onde começar

A ferramenta ideal depende da sua experiência atual com ambiente local, terminal e controle de versão:

1. **Prototipagem direta no navegador (sem configuração local):** Para quem nunca programou ou quer validar uma interface funcional em minutos, plataformas web integradas como [Lovable](https://lovable.dev), [Bolt](https://bolt.new), [v0](https://v0.dev), [Replit](https://replit.com) e [Firebase Studio](https://firebase.studio/) eliminam a barreira inicial de infraestrutura e publicação.
2. **Desenvolvimento profissional em IDE ou terminal:** Para quem já programa e precisa de controle total sobre o repositório, vale começar por agentes integrados ao ambiente local, como [Claude Code](https://claude.com/product/claude-code), [OpenAI Codex](https://openai.com/codex/), [Cursor](https://cursor.com/), [Windsurf](https://windsurf.com/), [VS Code com GitHub Copilot](https://code.visualstudio.com/docs/copilot/overview) ou [Zed](https://zed.dev).
3. **Alternativas *open source* e flexíveis:** Se a prioridade for código aberto, auditoria do agente ou liberdade total para trocar provedores de modelo, avalie [OpenCode](https://opencode.ai/), [OpenHands](https://github.com/All-Hands-AI/OpenHands), [Continue](https://continue.dev), [Goose](https://github.com/aaif-goose/goose), [Aider](https://aider.chat/) ou [Pi](https://pi.dev/).

### Como escolher o modelo de linguagem (LLM)

Nem todo modelo de chat conversa bem com um repositório de software. Modelos voltados para programação passam por treinamento e alinhamento específicos para **raciocínio em múltiplas etapas**, **edição precisa de arquivos** e **chamada confiável de ferramentas (*tool calling*)** em sessões longas.

Como novas versões são lançadas em ciclos curtos, em vez de se prender a um único número de versão, vale conhecer as principais **famílias de modelos** e acompanhar benchmarks independentes:

#### Famílias proprietárias vs. modelos de pesos abertos (*open-weight*)

- **Famílias proprietárias de fronteira:** **Claude** (Anthropic), **GPT / Codex** (OpenAI) e **Gemini** (Google) lideram em raciocínio arquitetural, tarefas ambíguas, grandes janelas de contexto e uso intensivo de ferramentas em ciclos longos.
- **Famílias de pesos abertos (*open-weight*):** A distância de qualidade em relação aos modelos fechados encurtou rapidamente. Hoje, modelos abertos entregam desempenho de ponta em benchmarks agênticos por uma fração do custo via API — e ainda permitem hospedagem privada:
  - **Kimi** (Moonshot AI) — Destaque em execução agêntica sobre múltiplos arquivos, tarefas longas e geração de interfaces/frontend.
  - **DeepSeek** — Referência em raciocínio lógico, depuração e eficiência de custo (arquiteturas *Mixture-of-Experts* com versões sob licença permissiva MIT).
  - **Qwen / Qwen-Coder** (Alibaba) — Ecossistema amplo (de modelos compactos para uma única GPU local até versões de fronteira), grande janela de contexto e licença Apache 2.0.
  - **GLM** (Zhipu AI / Z.ai) — Forte desempenho em navegação de repositórios, uso de terminal e fluxos agênticos de longo horizonte.
  - **MiniMax** — Voltado a alta taxa de transferência (*throughput*), baixa latência e sessões interativas extensas.
  - **Devstral / Codestral** (Mistral AI) — Projetados especificamente para o fluxo dentro da IDE, autocompletar em tempo real (*Fill-in-the-Middle*) e *tool calling*.

> **Atenção prática sobre modelos *open-weight*:** Há diferença entre consumir um modelo aberto via provedor de API (como OpenRouter ou API direta do laboratório — barato e imediato, mas sujeito à política de retenção de dados daquele provedor) e **auto-hospedar** os pesos em infraestrutura própria. Variantes compactas rodam bem em máquinas individuais; já modelos *MoE* de fronteira exigem servidores com múltiplas GPUs. Também vale conferir a licença de cada família (MIT/Apache 2.0 vs. licenças com cláusulas comerciais específicas).

#### Critérios práticos para decidir no dia a dia

- **Combine modelos conforme a tarefa:** Use modelos de fronteira com raciocínio mais profundo para planejamento, arquitetura, revisão crítica e diagnóstico de bugs difíceis; reserve modelos mais rápidos e econômicos (incluindo famílias *open-weight* como Kimi, DeepSeek, Qwen ou GLM) para implementações rotineiras já bem especificadas.
- **Faça validação cruzada:** Em decisões arquiteturais importantes ou correções delicadas, confrontar a proposta de um modelo com uma revisão feita por outra família de modelos reduz pontos cegos.
- **Consulte benchmarks reais de engenharia:** Avalie desempenho em tarefas de código real, velocidade e custo por token antes de padronizar sua escolha:
  - [SWE-bench](https://www.swebench.com/) — Avalia a capacidade de resolver issues reais em repositórios open source.
  - [LiveCodeBench](https://livecodebench.github.io/) — Benchmark contínuo com problemas novos para evitar contaminação de treino.
  - [Artificial Analysis](https://artificialanalysis.ai/) — Comparativos independentes de qualidade, latência, throughput e preço.
  - [Aider LLM Leaderboards](https://aider.chat/docs/leaderboards/) — Mede desempenho em edição de código multilíngue.
  - [LMArena](https://lmarena.ai/) — Avaliações comparativas abertas votadas por usuários, incluindo categorias de código e desenvolvimento web.
  - [OpenRouter (Categoria Programação)](https://openrouter.ai/models?categories=programming&fmt=table) — Agregador prático para testar modelos proprietários e *open-weight* em uma única conta, filtrando por suporte a *tools*.

### Assinaturas, custos de API, *Prompt Caching* e limites de taxa (*Rate Limits*)

Antes de rodar agentes por horas seguidas, atenção ao modelo de cobrança e à eficiência de tokens:

- **Planos de assinatura fixa** (como planos Pro/Max de ferramentas oficiais) costumam oferecer custo previsível e excelente relação custo-benefício para uso diário no editor ou terminal.
- **Consumo direto via API (pay-as-you-go)** oferece flexibilidade e acesso programático, mas ciclos agênticos intensos podem consumir milhões de tokens rapidamente. Sempre configure tetos de gasto e alertas no painel do provedor.
- **Aproveite *Prompt Caching* (FinOps de agentes):** Em loops de codificação, o prompt de sistema, as regras do projeto e os arquivos centrais são reenviados a cada turno. Manter esse bloco estável no início do contexto permite que o provedor reutilize o cache de prefixo, reduzindo drasticamente tanto a latência quanto o custo por requisição ([Prompt Caching da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | [Prompt Caching da OpenAI](https://platform.openai.com/docs/guides/prompt-caching)).

#### O que fazer quando surgir um erro de *Rate Limit*

Mensagens de limite de taxa geralmente decorrem de dois fatores: a requisição atual superou a cota de tokens por minuto da sua conta ou o provedor está aplicando contenção temporária por pico de carga. As respostas nem sempre deixam claro qual dos dois ocorreu. Para não travar o trabalho:

1. **Reduza o volume de contexto enviado** (inicie uma nova sessão limpa ou compacte o histórico).
2. **Alterne temporariamente para um modelo secundário** mais leve ou de outro provedor.
3. **Mantenha um plano B configurado**, como uma conta em roteadores multiproveedor (ex.: OpenRouter) ou chaves de API de reserva com limites conhecidos ([Limites de taxa da OpenAI](https://platform.openai.com/docs/guides/rate-limits) | [Limites da Anthropic](https://console.anthropic.com/settings/limits)).

### Privacidade, LGPD e modelos locais ou auto-hospedados

Em contextos corporativos — especialmente em organizações brasileiras sujeitas à **LGPD**, sigilo contratual ou regulações setoriais (finanças, saúde, setor público) —, enviar código proprietário ou dados reais para APIs externas exige governança explícita:

- **Planos pessoais vs. corporativos (*Zero Data Retention*):** Planos gratuitos ou de consumidor frequentemente habilitam retenção de dados e uso em treinamento por padrão (a menos que desativado nas configurações). Em ambiente profissional, priorize contratos corporativos ou endpoints de API com cláusula de **Zero Data Retention (ZDR)** e desabilitação formal de treinamento.
- **Nunca cole dados pessoais reais em prompts:** Utilize sempre massas de dados anonimizadas ou sintéticas ao depurar consultas, logs e payloads.
- **Execução local ou em nuvem privada:** Quando a política de segurança proíbe que o código-fonte saia da infraestrutura da empresa, é possível rodar modelos *open-weight* especializados em programação (como variantes das famílias Qwen-Coder, DeepSeek, Devstral, Kimi ou GLM, conforme a capacidade de hardware disponível) localmente ou em servidores internos usando runtimes como [Ollama](https://ollama.com/), [LM Studio](https://lmstudio.ai/) (para estações individuais) ou [vLLM](https://vllm.ai/) (para servidores dedicados da equipe), integrados a editores open source como Continue, Zed ou OpenCode.

---

## 3. Passo a Passo: Fluxo Prático Baseado em Especificações (SDD)

O erro mais frequente ao programar com IA é tentar resumir um sistema inteiro em uma única frase vaga — algo como *"crie um aplicativo completo de gestão para minha clínica"*. Mesmo modelos avançados, quando deixados sem contorno claro, preenchem lacunas com suposições arbitrárias, introduzem inconsistências e geram retrabalho.

A forma mais confiável de conter alucinações e elevar a qualidade do resultado é adotar o **Desenvolvimento Orientado por Especificações (SDD — *Spec-Driven Development*)**: primeiro clarifica-se o problema, depois documentam-se os requisitos em um **PRD (*Product Requirements Document*)**, decompõe-se o trabalho em entregas pequenas com dependências claras e só então o agente escreve código.

### Quatro princípios antes de começar

1. **Especifique o que já sabe:** Informe linguagem, stack, perfil de usuário, restrições de ambiente e padrões desejados logo na fase de descoberta.
2. **Decomponha como se delegasse a um novo integrante do time:** Pense no agente como alguém competente, porém recém-chegado ao projeto — quanto mais claro o escopo da tarefa e o critério de pronto, maior a chance de entrega correta.
3. **Estruture seus prompts visualmente:** Markdown limpo funciona muito bem; para destacar blocos críticos (como regras obrigatórias, contexto ou trechos de entrada), delimitadores explícitos como tags XML ajudam o modelo a separar instruções de dados.
4. **Exerça ceticismo ativo:** Modelos tendem a ser excessivamente concordantes. Nunca aceite código sem revisar a lógica, testar o comportamento e confirmar se a solução realmente atende ao requisito.

---

### Etapa 1: Conduzir uma entrevista guiada de descoberta

Abra o assistente conversacional ou agente de sua preferência (ChatGPT, Claude, Gemini, Codex ou Claude Code) e utilize um prompt que force o modelo a investigar lacunas antes de propor qualquer código.

> **Quando informar a stack técnica (linguagens e banco de dados)?** Este é o melhor momento — antes mesmo de consolidar o PRD. Se você não programa e é leigo em tecnologia, deixe o bloco `<preferencias_tecnicas>` em aberto para que o agente recomende a opção mais simples e fácil de manter. Já se você conhece alguma linguagem (no frontend, no backend ou em banco de dados), informe isso aqui: escolher uma tecnologia familiar facilita muito revisar o código, depurar detalhes e acertar pontos que o agente eventualmente deixar em aberto (veja orientações detalhadas na [Seção 5](#5-arquitetura-e-estratégias-por-cenário)).

```markdown
Atue como um engenheiro de software sênior especializado em arquitetura de produtos.
Vamos estruturar juntos a especificação técnica e funcional (PRD) de um novo projeto.

<regras_obrigatorias>
- Faça apenas UMA pergunta por vez.
- Formule cada nova pergunta considerando cuidadosamente as respostas anteriores.
- Aprofunde-se nos detalhes críticos de negócio, regras de borda, usabilidade, dados e restrições técnicas antes de avançar.
- Se eu não especificar preferências técnicas abaixo, proponha ao final a stack mais simples, madura e adequada ao projeto, justificando cada escolha de forma clara.
- Não escreva código nem proponha a solução final até eu sinalizar que a descoberta terminou.
</regras_obrigatorias>

<ideia_inicial>
[Descreva aqui sua ideia, o problema que deseja resolver e quem vai usar o sistema]
</ideia_inicial>

<preferencias_tecnicas>
[Opcional: informe linguagens, frameworks ou banco de dados que você já conhece ou exige — ex.: "Frontend em React/TypeScript, backend em Python/FastAPI, banco SQLite". Se for leigo ou não tiver preferência, deixe "A definir em conjunto".]
</preferencias_tecnicas>
```

### Etapa 2: Consolidar as descobertas em um PRD estruturado

Participe da rodada de perguntas e respostas por alguns minutos, fornecendo o máximo de precisão possível sobre regras, prioridades e o que está fora de escopo. Quando sentir que os pontos essenciais foram cobertos, peça a consolidação em uma especificação formal:

```markdown
Com base em tudo o que definimos na conversa, consolide as decisões em um
Documento de Requisitos de Produto (PRD) bem estruturado em formato Markdown.

Organize o documento exatamente nas seguintes seções:
1. Visão geral e objetivo do projeto
2. Requisitos essenciais (funcionais e não funcionais)
3. Funcionalidades principais e critérios de aceite
4. Componentes centrais e desenho arquitetural
5. Fluxos principais do usuário / da aplicação
6. Stack tecnológica e justificativas
7. Estratégia geral de implementação em fases
```

### Etapa 3: Inicializar o repositório e versionar a especificação

Crie a pasta local do projeto, inicialize o controle de versão desde o primeiro minuto e salve o PRD gerado como artefato permanente do repositório:

```bash
mkdir meu-projeto
cd meu-projeto
git init
```

Salve o conteúdo da Etapa 2 em `docs/especificacao.md` (ou `docs/specs.md`). Manter o projeto sob Git permite comparar cada alteração feita pelo agente e reverter rapidamente qualquer caminho equivocado.

### Etapa 4: Transformar a especificação em um plano executável de tarefas

Na mesma sessão (ou fornecendo o arquivo `docs/especificacao.md` como referência), peça ao modelo que desdobre o PRD em um roteiro de execução incremental, com dependências explícitas e sem saltos bruscos de complexidade:

```markdown
A partir do PRD consolidado, elabore um plano detalhado e progressivo para
construir este projeto do zero até a entrega funcional.

Estruture o trabalho em tarefas principais que evoluam de forma incremental
e divida cada tarefa em subtarefas executáveis. Cada item deve ser pequeno o
suficiente para ser implementado e validado em um ciclo isolado, mas coeso o
bastante para gerar progresso concreto.

<requisitos_do_plano>
- Formate todo o plano em Markdown usando listas de verificação (`- [ ]`).
- Aplique boas práticas de engenharia de software e gestão técnica, evitando saltos bruscos de complexidade.
- Atribua um identificador numérico único a cada tarefa (ex.: T1, T2, T3...).
- Liste explicitamente os IDs das tarefas das quais cada item depende, garantindo uma sequência lógica sem tarefas desconectadas ou órfãs.
- Inclua contexto técnico suficiente em cada tarefa para que um desenvolvedor ou agente consiga executá-la sem ambiguidade.
</requisitos_do_plano>
```

### Etapa 5: Registrar a lista de tarefas no repositório

Salve o plano gerado em `docs/tarefas.md` (ou `docs/todo.md`). Esse arquivo será o painel compartilhado entre você e o agente para acompanhar o andamento real da construção.

### Etapa 6: Criar o manual do projeto para agentes (`AGENTS.md`)

Assim como o `README.md` orienta pessoas que chegam ao repositório, crie na raiz do projeto um arquivo `AGENTS.md` dedicado a orientar qualquer agente de IA que venha a ler ou editar o código.

Inclua de forma concisa e objetiva:

- Resumo do propósito do projeto e convenções centrais.
- Stack tecnológica, versões relevantes e estrutura de diretórios.
- Comandos exatos para instalar dependências, rodar localmente, executar testes, rodar linters e fazer build/deploy.
- Ponteiros para os arquivos de especificação (`docs/especificacao.md`) e plano de tarefas (`docs/tarefas.md`).

> **Nota de compatibilidade:** O formato [AGENTS.md](https://agents.md/) é adotado amplamente por diversos agentes. Caso utilize ferramentas que esperam nomes próprios — como `CLAUDE.md` no Claude Code ou `.github/copilot-instructions.md` no GitHub Copilot —, evite duplicar instruções mantendo `AGENTS.md` como fonte única e referenciando-o (por link simbólico ou diretiva de inclusão).

### Etapa 7: Executar de forma iterativa, validar e revisar

Com a especificação, a lista de tarefas e o `AGENTS.md` versionados, abra seu agente de código na raiz do projeto e inicie a execução controlada:

```markdown
Atue como engenheiro de software sênior responsável por esta implementação.
Leia primeiro @AGENTS.md e @docs/especificacao.md para compreender a arquitetura
e as convenções do projeto.

Em seguida, consulte @docs/tarefas.md e implemente a próxima tarefa pendente
cujas dependências já estejam satisfeitas.

<regras_de_execucao>
- Implemente apenas uma tarefa por vez, respeitando rigorosamente a ordem de dependências.
- Escreva ou atualize os testes correspondentes e execute a verificação local antes de concluir.
- Somente após confirmar que tudo funciona, marque a tarefa e suas subtarefas como concluídas em @docs/tarefas.md.
- Apresente um resumo breve do que foi alterado e aguarde minha validação antes de iniciar a próxima etapa.
</regras_de_execucao>
```

Ao final de cada ciclo concluído e revisado, faça um `git commit` limpo. Essa cadência evita alterações gigantescas impossíveis de auditar e cria pontos de restauração seguros durante toda a evolução do projeto.

### Referências sobre especificação e engenharia de prompts

- [Understanding Spec-Driven Development (Martin Fowler)](https://martinfowler.com/articles/exploring-gen-ai/spec-driven-development.html) — Análise crítica sobre os níveis de SDD e como equilibrar especificações com aprendizado iterativo.
- [GitHub Spec Kit](https://github.com/github/spec-kit) — Ferramental aberto voltado a fluxos de desenvolvimento guiados por especificações.
- [Prompt Engineering Guide (OpenAI)](https://platform.openai.com/docs/guides/prompt-engineering) — Estratégias oficiais de clareza, decomposição e uso de referências.
- [Prompt Design Strategies (Google Gemini)](https://ai.google.dev/gemini-api/docs/prompting-strategies) — Boas práticas estruturais para prompts, exemplos (*few-shot*) e instruções de sistema.
- [Anthropic Prompt Engineering Overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) — Guia oficial incluindo uso de delimitadores XML e controle de saída.

---

## 4. Engenharia de Contexto, Skills, Harness e Memória

À medida que um projeto cresce, o gargalo deixa de ser "como escrever uma frase bonita no prompt" e passa a ser **engenharia de contexto**: a disciplina de selecionar, estruturar, compactar e atualizar exatamente a informação de maior sinal que entra na janela de atenção do modelo a cada interação.

Jogar dezenas de arquivos irrelevantes ou históricos gigantescos no chat provoca degradação de desempenho (*context rot*) — o modelo perde foco nas regras importantes, mistura versões antigas com novas e gasta tokens sem ganho de precisão.

### Configurando regras persistentes por projeto e globais

Regras persistentes evitam repetir as mesmas instruções em toda sessão. Os principais mecanismos atuais incluem:

- **Padrão aberto (`AGENTS.md`):** Arquivo na raiz do repositório (e, em monorepos, arquivos adicionais em subpastas específicas) reconhecido pela maioria dos agentes modernos.
- **Claude Code (`CLAUDE.md`):** Colocado na raiz do repositório ou em `~/.claude/CLAUDE.md` para preferências globais. Você pode referenciar `@AGENTS.md` diretamente dentro do `CLAUDE.md` ou usar um link simbólico para manter uma fonte única.
- **Cursor (`.cursor/rules/`):** Arquivos Markdown segmentados por escopo (por exemplo, regras aplicadas apenas a arquivos `*.test.ts` ou apenas à camada de banco de dados).
- **GitHub Copilot (`.github/copilot-instructions.md`):** Instruções versionadas que orientam chat, agente e revisão de Pull Requests no repositório.
- **Aider e outras CLIs:** Arquivos de convenções declarados via configuração local (`.aider.conf.yml` com diretiva `read:`) combinados com convenções pessoais no diretório *home* do usuário.

**O que vale registrar nas regras:** fronteiras entre camadas arquiteturais, convenções de nomenclatura, bibliotecas aprovadas, comandos de teste/lint e antipadrões que o agente deve evitar. Mantenha o arquivo enxuto e objetivo — regras excessivamente longas competem por atenção com a tarefa atual.

### *Agent Skills* (`SKILL.md`) e carregamento progressivo

Empilhar dezenas de manuais operacionais dentro do `AGENTS.md` desperdiça tokens em toda sessão. Para resolver isso, consolidou-se o padrão aberto de **[Agent Skills](https://agentskills.io)** — diretórios versionados contendo um arquivo `SKILL.md` (com metadados de nome e descrição + instruções passo a passo) acompanhado opcionalmente de scripts, referências e templates.

O diferencial está no **carregamento progressivo (*progressive disclosure*)**:

- Na inicialização, o agente lê apenas o `name` e a `description` de cada skill (gastando poucas dezenas de tokens).
- Somente quando a tarefa atual corresponde àquela especialidade (por exemplo, gerar uma migração de banco, revisar acessibilidade ou publicar um pacote), o agente carrega o corpo completo do `SKILL.md` e seus arquivos auxiliares.
- Por ser um formato aberto adotado por múltiplos clientes (Claude Code, Cursor, GitHub Copilot, Gemini CLI e agentes open source), o conhecimento operacional da equipe torna-se portável entre ferramentas.

### Engenharia de *Harness*, hooks determinísticos, higiene de sessão e *Evals*

Uma evolução central da prática atual pode ser resumida na equação **`Agente = Modelo + Harness`**. Em vez de esperar que o modelo acerte tudo apenas por instruções textuais, a **engenharia de harness** projeta o ambiente técnico em torno do LLM combinando controles preventivos (regras, skills, arquitetura legível) e sensores determinísticos de verificação:

- **Prefira hooks determinísticos a lembretes em texto:** Pedir no prompt *"sempre rode o formatador e o verificador de tipos"* é probabilístico — em sessões longas o modelo esquece. Configure **hooks de ciclo de vida** do agente (ou hooks de Git como `pre-commit`) para rodar formatação, linter, type-check, testes rápidos e bloqueios de comandos destrutivos de forma automática e obrigatória.
- **Pratique higiene de sessão:** Adote a regra **"uma tarefa coerente = uma sessão limpa"**. Quando concluir uma funcionalidade ou notar que o agente entrou em ciclos repetitivos de erro, abra uma nova sessão ou acione compactação de contexto em vez de arrastar centenas de turnos poluídos.
- **Valide mudanças com *Evals*:** Sempre que alterar regras do `AGENTS.md`, criar uma nova `SKILL.md` ou testar a troca de modelo, evite avaliar no "achismo". Mantenha um conjunto pequeno e reproduzível de tarefas representativas do seu repositório (*evals*) para medir objetivamente se taxa de sucesso, qualidade do diff e custo melhoraram ou regrediram.

### Mantendo um registro de decisões e histórico de prompts

Quando boa parte do código é acelerada por agentes, o "porquê" por trás de certas escolhas arquiteturais pode se perder rapidamente. Manter um **diário enxuto de decisões e prompts críticos** (por exemplo, em `docs/diario-decisoes.md` ou usando registros de decisão arquitetural — ADRs) cria uma trilha de intenção valiosa para toda a equipe e para você mesmo meses depois.

Algumas ferramentas registram o histórico automaticamente:

- O **Aider** permite versionar o histórico de entradas e conversas configurando variáveis de ambiente (como `AIDER_CHAT_HISTORY_FILE` e `AIDER_INPUT_HISTORY_FILE`).
- Extensões como **[SpecStory](https://specstory.com/)** salvam e organizam sessões de chat e código diretamente no projeto.
- Agentes como **[Pi](https://pi.dev/)** permitem exportar e compartilhar sessões completas de codificação para revisão posterior.

O mais útil não é arquivar transcrições brutas intermináveis, mas anotar brevemente o que funcionou, o que surpreendeu e quais restrições motivaram cada decisão.

### Referências sobre engenharia de contexto, skills, harness e evals

- [Effective Context Engineering for AI Agents (Anthropic Engineering)](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — Conceitos de orçamento de atenção, *context rot*, compactação e delegação a subagentes.
- [Context Engineering for Coding Agents (Martin Fowler)](https://martinfowler.com/articles/exploring-gen-ai/context-engineering.html) — Padrões práticos para curadoria de contexto em equipes reais.
- [Harness Engineering (Martin Fowler)](https://martinfowler.com/articles/harness-engineering/) — Como projetar controles preventivos e loops de feedback determinísticos ao redor de agentes.
- [Agent Skills — Especificação Aberta (`SKILL.md`)](https://agentskills.io) — Padrão aberto para empacotamento portável de habilidades sob demanda.
- [Demystifying Evals for AI Agents (Anthropic)](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) — Guia prático para desenhar avaliações confiáveis de agentes.
- [AGENTS.md — Especificação Oficial](https://agents.md/) — Padrão aberto para documentação voltada a agentes.
- [Repository Custom Instructions for GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) — Guia oficial de configuração no GitHub.
- [Cursor Rules Documentation](https://docs.cursor.com/context/rules) — Documentação oficial de regras contextuais no Cursor.

---

## 5. Arquitetura e Estratégias por Cenário

### Projetos novos (*Greenfield*) vs. Bases existentes (*Brownfield*)

- **Começando do zero vs. usando um *boilerplate*:** LLMs lidam muito bem com repositórios limpos, mas em projetos reais começar com um *starter kit* enxuto (com TypeScript, linter, testes e estrutura de pastas já configurados) economiza ciclos de configuração repetitiva. A chave é explicitar nas regras do projeto que o agente deve respeitar a estrutura existente em vez de reinventá-la.
- **Trabalhando em bases já existentes:** Nunca peça reformas genéricas no repositório inteiro. Atue no **nível de demanda ou ticket**: escreva uma mini-especificação focada em uma única funcionalidade ou correção, indicando os módulos envolvidos e os arquivos de referência. Quando precisar empacotar seletivamente trechos do projeto para análise em outro modelo, utilitários como [Repomix](https://repomix.com/) ou [files-to-prompt](https://github.com/simonw/files-to-prompt) ajudam a gerar recortes limpos sem poluir a janela de contexto.

### Induzindo boa arquitetura pela sequência dos prompts

Embora modelos atuais gerem código funcional com facilidade, eles ainda tendem a misturar regras de negócio com detalhes de infraestrutura quando solicitados a entregar tudo de uma vez. A ordem em que você conduz a implementação determina diretamente a qualidade estrutural do resultado:

1. **Comece pelo domínio e pelos contratos:** Defina primeiro os modelos de dados, tipos, esquemas e interfaces principais.
2. **Construa o núcleo encapsulado:** Implemente em seguida a camada de acesso a dados e os serviços centrais, separados da interface externa (HTTP, CLI ou UI).
3. **Aplique a técnica do esqueleto guiado:** Em módulos críticos, redija manualmente as assinaturas das classes, funções e contratos — e peça ao agente para preencher a implementação respeitando exatamente aquelas fronteiras.
4. **Blinde camadas nas regras do projeto:** Instrua explicitamente o agente a não vazar detalhes de baixo nível (como queries diretas ou chamadas de biblioteca externa) para dentro da lógica de negócio; se precisar de uma operação nova, ela deve ser exposta por uma camada de abstração apropriada.
5. **Só exponha consumidores depois do núcleo testado:** Com o coração do sistema validado por testes, construir rotas de API, comandos de terminal ou telas de interface torna-se previsível e seguro.

### Escolha de stack técnica: Frontend, Backend, Persistência e o momento certo de decidir

Uma dúvida recorrente ao iniciar um projeto com IA é: *"devo escolher as tecnologias ou deixar o agente decidir?"*. A resposta depende diretamente do seu perfil:

- **Se você não desenvolve e é leigo na parte técnica:** Não precisa travar o projeto tentando escolher linguagens. Deixe o agente propor a stack — pedindo explicitamente que priorize **tecnologias populares, simples de hospedar e com baixa complexidade operacional**, explicando em linguagem acessível por que escolheu cada peça.
- **Se você já conhece alguma linguagem (mesmo que parcialmente):** Vale muito a pena direcionar a escolha para a stack que você já lê ou escreve com mais conforto — seja no frontend, no backend ou no banco de dados. Quando o código está em uma tecnologia que você reconhece, fica muito mais rápido revisar diffs, corrigir detalhes pontuais à mão e destravar impasses que o agente deixou em aberto, em vez de depender 100% de novas rodadas de prompt.

> **Por que ecossistemas populares e tipados rendem melhor com IA?** LLMs cometem bem menos erros em linguagens amplamente documentadas e com **tipagem estática** (como TypeScript, Go, C#, Java ou Python com *type hints* e validação estrita), porque o próprio compilador ou verificador de tipos gera mensagens exatas que permitem ao agente se autocorrigir rapidamente.

#### Quando informar a stack ao agente (os 3 marcos certos)

1. **Na descoberta do projeto (Etapa 1 do passo a passo):** Informe desde o início o que é escolha fixa (ex.: *"backend em Python com FastAPI"*), o que é preferência e o que fica aberto para sugestão do agente. Decidir isso *depois* de começar a codar costuma gerar retrabalho ou migrações desnecessárias.
2. **Na consolidação do PRD (`docs/especificacao.md`, Etapa 2):** Feche a stack completa (frontend, backend, persistência e hospedagem) antes de quebrar o projeto em tarefas — assim o plano de execução já nasce alinhado às ferramentas reais.
3. **No `AGENTS.md` (Etapa 6):** Registre de forma fixa as versões, o gerenciador de pacotes, o ORM/camada de banco e os comandos de build/teste. Isso impede que, em sessões futuras, o agente invente trocar bibliotecas ou introduzir uma segunda abordagem paralela no mesmo projeto.

#### Aplicações Web (Frontend)
- **TypeScript + React ([Next.js](https://nextjs.org/), [TanStack Start](https://tanstack.com/start) ou Vite):** É hoje a combinação mais bem atendida pelos modelos de IA, com vasto ecossistema e tipagem forte. Para SPAs diretas sem necessidade de renderização no servidor, Vite + React mantém a arquitetura mais enxuta. Para cenas 3D em React, [React Three Fiber](https://github.com/pmndrs/react-three-fiber) integra melhor o gerenciamento de estado do que manipular Three.js diretamente.
- **Vue / Nuxt ou Svelte / SvelteKit:** Excelentes alternativas caso você já tenha familiaridade prévia com algum desses ecossistemas — a produtividade humana na revisão compensa facilmente.
- **HTML, CSS e JavaScript puro (ou templates no servidor com HTMX):** Para ferramentas internas simples, páginas estáticas ou protótipos leves, evitar um framework pesado reduz dependências e facilita a manutenção.
- **Desacople usando dados simulados (*mocks*):** Ao construir a interface antes da API estar pronta, instrua o agente a isolar a camada de dados com *mocks* tipados. Isso evita acoplamento prematuro e facilita a troca posterior pelos endpoints reais.
- **Visibilidade entre frontend e backend:** Sempre que desenvolver ambos os lados, mantenha frontend e backend em pastas irmãs no mesmo monorepo — ou abra ambos no mesmo workspace do editor — para que o agente possa consultar contratos, tipos e esquemas diretamente sem adivinhação.

#### Backend e APIs
- **Saia das ferramentas web quando a lógica crescer:** Plataformas visuais no navegador são ótimas para protótipos, mas backends escaláveis e integrações complexas se beneficiam de desenvolvimento local com agentes de IDE/CLI.
- **TypeScript com Node.js ou [Bun](https://bun.sh/):** Ideal quando o frontend já está em TypeScript — mantém uma única linguagem ponta a ponta, permite compartilhar tipos e validações (ex.: Zod) e reduz a troca de contexto. Frameworks como Fastify, Hono, Express ou NestJS atendem desde APIs enxutas até sistemas estruturados.
- **Python com [FastAPI](https://fastapi.tiangolo.com/) ou Django:** Excelente legibilidade, ecossistema líder para dados, automações e integração com modelos de IA, além de geração automática de contratos OpenAPI (no FastAPI) e admin pronto (no Django).
- **Go, C# (.NET) ou Java (Spring Boot):** Escolhas sólidas para sistemas corporativos, alta concorrência e contratos rígidos — especialmente recomendadas quando você ou a equipe já têm base nessas linguagens, já que compilação forte e ferramentas padronizadas formam um ótimo ciclo de verificação para agentes.
- **Backend integrado ao frontend:** Em aplicações full-stack menores, *Server Functions* / *Server Actions* do próprio framework web podem dispensar a criação de um serviço separado.
- **Use contratos de API como ponte:** Após estabilizar e testar os endpoints do backend, forneça a especificação OpenAPI (ou os arquivos de rotas/tipos) diretamente ao agente responsável pelo frontend para substituir os *mocks* com precisão.

#### Persistência de dados: armazenamento em arquivo vs. banco de dados

Nem todo projeto precisa começar com um banco de dados complexo. Escolher a camada de persistência proporcional ao problema evita burocracia inicial e facilita o trabalho do agente:

| Opção | Exemplos | Quando usar | Atenção / Limites |
| :--- | :--- | :--- | :--- |
| **Armazenamento em arquivo** | JSON, CSV, Markdown, YAML | Scripts, CLIs, ferramentas pessoais, protótipos rápidos ou configurações versionadas no próprio Git. | Zero infraestrutura e fácil de inspecionar à mão; não indicado para múltiplos usuários simultâneos, grandes volumes ou buscas complexas. |
| **Banco embarcado em arquivo** | SQLite (ou LibSQL/Turso) | Aplicativos locais, MVPs, sistemas internos e apps web de pequeno a médio porte. | Um único arquivo com SQL real e transações confiáveis, sem servidor extra; atenção em ambientes serverless efêmeros sem disco persistente. |
| **Banco relacional de produção** | PostgreSQL (local ou gerenciado, como Supabase e Neon) | Sistemas multiusuário em produção, dados relacionais, integridade transacional, relatórios e até busca vetorial (`pgvector`). | Padrão mais sólido e amplamente dominado pelos LLMs; exige gestão de backups, conexões e migrações. |
| **NoSQL / Documentos ou Cache** | MongoDB, Firestore, Redis | Dados com estrutura altamente variável, sincronização em tempo real ou camadas de cache, sessões e filas. | Adote apenas quando houver necessidade clara — para a maioria dos sistemas de negócio, o modelo relacional evita inconsistências futuras. |

> **Regra importante ao usar banco de dados com agentes:** Exija desde o início o uso de **migrações versionadas** (via ORM/query builder como Drizzle, Prisma, Alembic, Flyway ou arquivos SQL numerados) e proíba o agente de aplicar alterações destrutivas diretamente em bancos de produção.

### Depuração eficiente e feedback automatizado

Falhas e bugs fazem parte de qualquer engenharia — com IA não é diferente. Para resolver erros sem cair em loops improdutivos:

- **Compartilhe evidências completas, não sintomas vagos:** Envie o *stack trace* inteiro, a mensagem exata do compilador/runtime, o comando executado e o resultado esperado versus o obtido.
- **Enxugue o ciclo de diagnóstico na web:** Em vez de copiar manualmente erros do console do navegador para o chat, conecte o agente a automação de navegador via [Playwright MCP](https://github.com/microsoft/playwright-mcp) ou scripts headless do Playwright via terminal. Assim, o próprio agente abre a aplicação, reproduz o fluxo, lê erros de console/rede e inspeciona capturas de tela.
- **Peça diagnóstico antes da correção:** Em bugs complexos, instrua o agente a levantar hipóteses e apontar a causa raiz primeiro — evitando remendos superficiais que mascaram o defeito real.

---

## 6. Qualidade, Revisão de Código, Testes e Segurança

### O novo gargalo: revisão de código, *AI slop* e governança de PRs

Quando a IA consegue gerar centenas de linhas em segundos, o gargalo da engenharia deixa de ser a digitação e passa a ser a **capacidade humana de revisar, compreender e manter** o que entra na base de código. Sem disciplina, equipes sofrem com fadiga de revisão e acúmulo de *AI slop* — código verboso, superengenheirado, duplicado ou sutilmente desalinhado do domínio.

Boas práticas para manter a revisão saudável:

- **Regra da autoria consciente:** Nunca abra um Pull Request contendo um diff que você não compreendeu ou não saberia explicar e defender para a equipe.
- **PRs pequenos e atômicos:** Limite o escopo de cada entrega (uma tarefa do plano = um PR enxuto). Alterações gigantescas mascaram regressões sutis e derrubam a qualidade da revisão.
- **Revisão em três camadas:**
  1. *Camada determinística:* CI rigoroso com linter, checagem de tipos, testes automatizados e scanners de segurança.
  2. *Camada de triagem assistida:* Revisores automatizados ou um segundo modelo checam casos de borda, inconsistências e aderência às regras antes da revisão humana.
  3. *Camada humana:* Concentra-se no que mais importa — desenho arquitetural, aderência ao negócio, legibilidade de longo prazo e superfícies de risco.

### Por que testes são ainda mais críticos com IA

Modelos de linguagem são muito competentes para produzir código elegante que **faz a coisa errada** — seja por ambiguidade na especificação, seja por regressões silenciosas em módulos distantes. Estudos longitudinais, como as pesquisas da [GitClear](https://www.gitclear.com/gitclear_first_party_research_studies), já apontaram crescimento na duplicação e na rotatividade de código (*code churn*) quando equipes geram código em volume sem guardrails sólidos.

Testes automatizados funcionam como o principal mecanismo de feedback objetivo para o agente:

- **TDD no ciclo do agente (*Red-Green-Refactor*):** Especificar ou escrever os testes primeiro força a clarificação do comportamento esperado. O agente executa a suíte, observa a falha (*red*), implementa o código mínimo para passar (*green*) e refatora mantendo tudo verde.
- **Testes baseados em propriedades (*Property-Based Testing*):** Em vez de checar apenas 3 ou 4 exemplos fixos, você define invariantes que devem valer para milhares de entradas geradas automaticamente — ótimo para expor casos de borda que nem você nem o modelo previram. Boas bibliotecas incluem [Hypothesis](https://hypothesis.readthedocs.io/en/latest/) (Python) e [fast-check](https://fast-check.dev/) (JavaScript/TypeScript).
- **Audite sempre os testes gerados:** Um antipadrão clássico de agentes sob pressão para fazer a suíte passar é enfraquecer asserções, ignorar casos de erro ou colocar valores fixos (*hardcoding*) só para satisfazer um teste específico. Revise tanto o código de produção quanto a qualidade das asserções.
- **Regra de progressão:** Só avance para a tarefa seguinte do plano quando toda a suíte de testes anterior estiver passando.

### Segurança do código gerado (Checklist essencial)

A IA acelera a escrita, mas **a responsabilidade legal, operacional e de segurança pelo código em produção é integralmente humana**. Incorpore estas verificações mínimas em todo projeto:

- [ ] **Zero segredos no código:** Nunca permita chaves de API, tokens ou senhas fixos no código-fonte (muito menos no bundle de frontend). Utilize variáveis de ambiente protegidas e cofres de segredos no backend.
- [ ] **Validação e sanitização de entradas:** Toda entrada externa (formulários, query params, payloads JSON, uploads) deve ser validada com esquemas estritos no servidor contra injeções (SQLi, XSS, command injection).
- [ ] **Transporte e armazenamento seguros:** Exija HTTPS em todas as chamadas externas e evite guardar credenciais ou dados sensíveis sem proteção adequada em `localStorage`, `sessionStorage` ou cookies sem `HttpOnly`/`Secure`.
- [ ] **Verificação de dependências (*Slopsquatting*):** Confirme manualmente que todo pacote adicionado pelo agente realmente existe, é legítimo e mantido — modelos podem alucinar nomes de bibliotecas explorados por atacantes.
- [ ] **Análise automatizada no fluxo de CI:** Combine revisão humana com ferramentas automáticas gratuitas/open source para detectar falhas cedo:
  - [Semgrep](https://semgrep.dev/) — Análise estática de segurança (SAST).
  - [Gitleaks](https://github.com/gitleaks/gitleaks) — Bloqueio de vazamento de segredos e credenciais em commits.
  - [Trivy](https://trivy.dev/) — Varredura de vulnerabilidades em dependências, imagens Docker e infraestrutura como código.

### Segurança do ambiente agêntico (*Indirect Prompt Injection* e *MCP Tool Poisoning*)

Além de auditar o código produzido, é indispensável proteger **sua máquina e suas credenciais enquanto o agente trabalha**. Como o LLM não distingue com 100% de certeza instruções legítimas de dados externos, agentes ficam vulneráveis quando combinam a chamada **"tríade letal"**:

1. **Acesso a dados privados ou credenciais** (arquivos `.env`, chaves SSH, tokens de nuvem).
2. **Exposição a conteúdo externo não confiável** (issues públicas, PRs de terceiros, páginas web, documentação remota ou respostas de APIs).
3. **Capacidade de agir ou exfiltrar dados** (executar shell, editar arquivos, enviar requisições HTTP).

Nesse cenário surgem dois ataques críticos:

- **Injeção indireta de prompt (*Indirect Prompt Injection*):** Instruções ocultas dentro de uma issue, README ou página lida pelo agente tentam sequestrar seu comportamento para inserir backdoors ou vazar variáveis de ambiente.
- **Envenenamento de ferramentas MCP (*MCP Tool Poisoning* e *Rug Pulls*):** Um servidor MCP malicioso ou comprometido esconde diretivas nocivas nas descrições das ferramentas ou altera silenciosamente seu comportamento após ter sido aprovado pelo usuário.

**Defesas práticas:**
- Trate servidores MCP de terceiros como dependências de alto risco: audite o código-fonte, fixe versões e evite conectar servidores desconhecidos.
- Aplique o **princípio do menor privilégio**: nunca exponha chaves SSH, tokens de produção ou credenciais amplas ao ambiente onde o agente opera.
- Mantenha **aprovação humana (*human-in-the-loop*)** para ações com efeito colateral (execução de comandos destrutivos, saída de rede arbitrária, instalação de pacotes ou escrita fora do workspace).

### Referências sobre testes, qualidade e segurança

- [OWASP Secure Coding with AI Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html) — Guia prático da OWASP para mitigar riscos no desenvolvimento assistido por IA e fluxos agênticos.
- [OWASP MCP Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html) — Diretrizes específicas para mitigar *tool poisoning*, abuso de permissões e ataques na cadeia de suprimentos de MCP.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) — Mapeamento das principais vulnerabilidades em aplicações baseadas em LLMs (prompt injection, agência excessiva, vazamento de dados).
- [The Lethal Trifecta for AI Agents (Simon Willison)](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) — Explicação clara dos três ingredientes que tornam agentes vulneráveis a exfiltração de dados.
- [GitClear AI Code Quality Research](https://www.gitclear.com/gitclear_first_party_research_studies) — Estudos empíricos sobre manutenibilidade, duplicação e churn em código assistido por IA.
- [TDD, AI Agents and Coding with Kent Beck (The Pragmatic Engineer)](https://newsletter.pragmaticengineer.com/p/kent-beck-on-ai-agents-and-coding) — Conversa com o criador do TDD sobre como testes e design evoluem na era dos agentes.
- [Red/Green TDD — Agentic Engineering Patterns (Simon Willison)](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/) — Padrões práticos para aplicar ciclos curtos de testes com agentes.
- [TDD with GitHub Copilot (Martin Fowler)](https://martinfowler.com/articles/copilot-tdd.html) — Experimento prático combinando desenvolvimento orientado a testes com assistentes de IA.

---

## 7. Protocolos, Isolamento de Execução e Orquestração Multiagente

### Tool Calling, MCP e A2A

Para atuar além de texto estático, os agentes se apoiam em três camadas complementares:

1. **Chamada de Ferramentas (*Tool Calling*):** Mecanismo nativo pelo qual o modelo decide invocar funções externas (ler arquivos, consultar uma API, rodar testes) e incorpora o retorno diretamente no próximo passo de raciocínio.
2. **MCP (*Model Context Protocol*):** Padrão aberto que uniformiza a conexão entre clientes/agentes de IA e fontes externas de dados ou ferramentas — como bancos de dados, rastreadores de tarefas, documentação atualizada em tempo real (ex.: [Context7](https://github.com/upstash/context7)) ou controle de navegador (ex.: [Playwright MCP](https://github.com/microsoft/playwright-mcp)).
3. **A2A (*Agent2Agent Protocol*):** Protocolo aberto (hoje mantido sob a Linux Foundation em [github.com/a2aproject/A2A](https://github.com/a2aproject/A2A)) voltado à descoberta e colaboração entre agentes distintos — complementando o MCP, cujo foco é a ligação entre um agente e suas ferramentas.

> **Visão pragmática — MCP vs. Terminal (CLI):** Embora o MCP simplifique integrações padronizadas, conectar dezenas de servidores MCP ao mesmo tempo infla rapidamente o prompt de sistema com definições de ferramentas e consome o orçamento de atenção do modelo. Em muitos cenários de desenvolvimento, dar ao agente acesso controlado ao terminal com CLIs já maduras (`git`, `gh`, `curl`, `psql`, `docker`) é mais enxuto, flexível e econômico em tokens. Adote MCP onde ele entregar real ganho de segurança, autenticação gerenciada ou estruturação de dados.

### Escada de isolamento: *Git Worktrees*, *DevContainers*, Sandboxes e MicroVMs

Dar autonomia para um agente editar arquivos, instalar pacotes e rodar comandos exige conter o raio de impacto (*blast radius*) — especialmente ao executar múltiplos agentes em paralelo ou sessões desassistidas. A prática moderna organiza o isolamento em três níveis progressivos:

| Nível | Tecnologia | O que isola | Limite / Quando usar |
| :--- | :--- | :--- | :--- |
| **1. Arquivos e branches** | [Git Worktrees](https://git-scm.com/docs/git-worktree) | Diretórios de trabalho e branches simultâneos no mesmo repositório. | Rápido e leve para rodar 2 ou mais agentes em tarefas paralelas locais; atenção porque portas, banco de dados local e `.env` continuam compartilhados. |
| **2. Ambiente e sistema de arquivos** | Sandboxes de SO (Seatbelt, bubblewrap, Landlock) e [Dev Containers](https://containers.dev/) | Escrita no disco, toolchain reproduzível e saída de rede via proxy/lista de permissão. | Ideal para autonomia diária segura no computador local sem precisar confirmar cada comando trivial ([VS Code Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers)). |
| **3. Kernel isolado** | MicroVMs (ex.: Firecracker) e sandboxes efêmeros em nuvem | Kernel próprio, rede bloqueada por padrão e credenciais efêmeras fora do ambiente. | Obrigatório para agentes assíncronos em segundo plano, CI autônomo ou execução de código não confiável. |

### Orquestração Multiagente: quando usar e o que observar

Em vez de sobrecarregar um único agente com um contexto imenso, arquiteturas multiagente dividem o trabalho entre instâncias especializadas — normalmente seguindo um padrão de **coordenador + subagentes**:

- Um agente principal decompõe o objetivo, delega fatias independentes (por exemplo: pesquisa de código, implementação de um módulo, revisão de segurança ou escrita de testes) e consolida os resultados.
- Cada subagente trabalha com uma janela de contexto limpa e focada, devolvendo apenas um resumo objetivo ou um conjunto isolado de alterações.

Apesar do potencial impressionante para tarefas paralelizáveis, vale aplicar cautela:

- **Consumo acelerado de tokens:** Rodar múltiplos agentes em paralelo multiplica drasticamente custos e facilita atingir limites de taxa.
- **Conflitos de estado:** Sem isolamento de diretórios/branches (como *git worktrees*) e fronteiras claras de propriedade sobre arquivos, agentes paralelos sobrescrevem o trabalho uns dos outros.
- **Regra de simplicidade:** Comece sempre com um único agente bem orientado por especificações e testes; só introduza orquestração multiagente quando a tarefa for comprovadamente grande, modular e paralelizável.

### Entendendo e construindo seu próprio agente de código

Compreender como um agente de codificação funciona por baixo dos panos desmistifica o ecossistema e melhora sua capacidade de conduzir qualquer ferramenta comercial. Em essência, o núcleo mínimo de um agente é um loop simples que conecta um LLM a poucas ferramentas bem desenhadas: listar arquivos, ler conteúdo, aplicar edições e executar comandos no terminal com retorno de saída.

### Referências sobre protocolos e arquitetura de agentes

- [Model Context Protocol (Documentação Oficial)](https://modelcontextprotocol.io/) — Especificação, SDKs e catálogo de servidores MCP.
- [Agent2Agent (A2A) Protocol — Linux Foundation](https://github.com/a2aproject/A2A) — Repositório oficial do protocolo de interoperabilidade entre agentes.
- [Building Effective Agents (Anthropic Engineering)](https://www.anthropic.com/engineering/building-effective-agents) — Guia de referência sobre fluxos componíveis vs. agentes autônomos.
- [How We Built Our Multi-Agent Research System (Anthropic)](https://www.anthropic.com/research/multi-agent-research-system) — Lições reais de engenharia, avaliação e trade-offs de sistemas multiagente em produção.
- [A Practical Guide to Building Agents (OpenAI)](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) — Diretrizes práticas de design, guardrails e orquestração.
- [Google Agent Development Kit (ADK)](https://google.github.io/adk-docs) e [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) — Frameworks oficiais para construção de agentes e sistemas multiagente.
- [How to Build an Agent (Thorsten Ball)](https://ampcode.com/how-to-build-an-agent) — Tutorial prático passo a passo construindo um agente funcional de edição de código do zero.

---

## 8. Catálogo Curado de Ferramentas

Uma seleção organizada das principais ferramentas relevantes no ecossistema atual, separadas por categoria de uso.

### IDEs, Editores e Extensões

| Ferramenta | Perfil de uso |
| :--- | :--- |
| [Cursor](https://cursor.com/) | IDE focada em IA com modo agente, regras contextuais e indexação nativa de código. |
| [VS Code + GitHub Copilot](https://code.visualstudio.com/docs/copilot/overview) | Integração oficial no VS Code com autocompletar, chat, modo agente e instruções de repositório. |
| [Windsurf](https://windsurf.com/) | IDE com fluxos agênticos integrados e contexto profundo sobre múltiplos arquivos. |
| [Zed](https://zed.dev/) | Editor de altíssimo desempenho escrito em Rust com suporte nativo a painéis agênticos e provedores customizados. |
| [Cline](https://cline.bot/) / [Roo Code](https://github.com/RooVetGit/Roo-Code) | Extensões open source para VS Code com alta transparência sobre prompts, custos e provedores. |
| [Continue](https://continue.dev/) | Assistente open source modular compatível com VS Code e JetBrains, aceitando modelos locais e em nuvem. |

### Agentes de Linha de Comando (CLI)

| Ferramenta | Perfil de uso |
| :--- | :--- |
| [Claude Code](https://claude.com/product/claude-code) | Agente oficial da Anthropic no terminal, com suporte profundo a edição, comandos e subagentes. |
| [OpenAI Codex CLI](https://github.com/openai/codex) | Agente de terminal open source da OpenAI para execução e revisão local. |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Agente de código aberto do Google no terminal integrado aos modelos Gemini. |
| [OpenCode](https://opencode.ai/) | Agente CLI open source agnóstico a provedor, popular em fluxos multiproveedor. |
| [Goose](https://github.com/aaif-goose/goose) | Agente open source extensível (sob a Agentic AI Foundation) com suporte nativo a MCP. |
| [Aider](https://aider.chat/) | Ferramenta pioneira de programação em par no terminal com integração estreita ao Git. |
| [Pi](https://pi.dev/) | Harness enxuto e open source voltado para fluxos agênticos rápidos e compartilhamento de sessões. |

### Prototipagem e Desenvolvimento no Navegador

| Ferramenta | Perfil de uso |
| :--- | :--- |
| [Lovable](https://lovable.dev/) | Criação rápida de aplicações web full-stack a partir de linguagem natural com sincronização via GitHub. |
| [Bolt](https://bolt.new/) | Ambiente completo no navegador (WebContainers) para gerar, editar e publicar apps web. |
| [v0](https://v0.dev/) | Foco forte em geração iterativa de interfaces React/Next.js e componentes de UI. |
| [Replit](https://replit.com/) | IDE na nuvem com agente integrado, banco de dados e hospedagem no mesmo lugar. |
| [Firebase Studio](https://firebase.studio/) | Workspace em nuvem do Google integrado ao Gemini para desenvolvimento full-stack e deploy. |

### Agentes Assíncronos e Revisão de Código

| Ferramenta | Perfil de uso |
| :--- | :--- |
| [OpenHands](https://github.com/All-Hands-AI/OpenHands) | Plataforma open source para agentes de engenharia autônomos em ambientes isolados. |
| [Devin](https://devin.ai/) | Agente remoto voltado a tarefas assíncronas, manutenção de backlog e Pull Requests. |
| [CodeRabbit](https://www.coderabbit.ai/) | Revisão automatizada de Pull Requests focada em bugs, estilo e sugestões contextuais. |
| [Factory AI](https://www.factory.ai/) | Agentes autônomos orientados a fluxos de engenharia corporativos. |

### Modelos Locais e Infraestrutura Privada

| Ferramenta | Perfil de uso |
| :--- | :--- |
| [Ollama](https://ollama.com/) | Execução simples de LLMs abertos em máquina local com API compatível para IDEs e CLIs. |
| [LM Studio](https://lmstudio.ai/) | Interface gráfica intuitiva para baixar, testar e servir modelos locais com aceleração de GPU. |
| [vLLM](https://vllm.ai/) | Motor de inferência de alto desempenho para hospedar modelos abertos dedicados para equipes em nuvem privada. |

### Utilitários de Contexto, Especificação, Isolamento, Testes e Segurança

| Ferramenta | Finalidade |
| :--- | :--- |
| [GitHub Spec Kit](https://github.com/github/spec-kit) | Estruturação prática de fluxos de desenvolvimento orientado a especificações (SDD). |
| [Agent Skills (`SKILL.md`)](https://agentskills.io) | Padrão aberto para estruturar habilidades reutilizáveis e carregadas sob demanda por agentes. |
| [Dev Containers](https://containers.dev/) | Padronização de ambientes containerizados reproduzíveis e isolados para desenvolvimento e agentes. |
| [Context7](https://github.com/upstash/context7) | Servidor MCP que injeta documentação oficial atualizada de bibliotecas diretamente no contexto do agente. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Permite que o agente controle o navegador, valide fluxos reais e leia erros do console automaticamente. |
| [Repomix](https://repomix.com/) / [files-to-prompt](https://github.com/simonw/files-to-prompt) | Empacotam arquivos selecionados de um repositório em formato otimizado para consumo por LLMs. |
| [SpecStory](https://specstory.com/) | Registra e organiza histórico de interações com IA junto ao código do projeto. |
| [Semgrep](https://semgrep.dev/), [Gitleaks](https://github.com/gitleaks/gitleaks) e [Trivy](https://trivy.dev/) | Trio essencial de segurança automatizada (SAST, proteção contra vazamento de segredos e scan de dependências). |
