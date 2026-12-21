export interface PromptTemplate {
  id: string
  stepBadge: string
  title: string
  whenToUse: string
  category: 'sdd' | 'setup' | 'workflow'
  sectionId: string
  template: string
  supportsVariables?: boolean
}

export interface PromptVariables {
  idea: string
  stack: string
  projectDir: string
}

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'sdd-step-1',
    stepBadge: 'Etapa 1 · Descoberta',
    title: 'Entrevista guiada para descoberta de escopo',
    whenToUse:
      'Use no início de um projeto novo para evitar prompts vagos e alinhar requisitos, casos de borda e stack técnica antes de gerar qualquer código.',
    category: 'sdd',
    sectionId: 'etapa-1-conduzir-uma-entrevista-guiada-de-descoberta',
    supportsVariables: true,
    template: `Atue como um engenheiro de software sênior especializado em arquitetura de produtos.
Vamos estruturar juntos a especificação técnica e funcional (PRD) de um novo projeto.

<regras_obrigatorias>
- Faça apenas UMA pergunta por vez.
- Formule cada nova pergunta considerando cuidadosamente as respostas anteriores.
- Aprofunde-se nos detalhes críticos de negócio, regras de borda, usabilidade, dados e restrições técnicas antes de avançar.
- Se eu não especificar preferências técnicas abaixo, proponha ao final a stack mais simples, madura e adequada ao projeto, justificando cada escolha de forma clara.
- Não escreva código nem proponha a solução final até eu sinalizar que a descoberta terminou.
</regras_obrigatorias>

<ideia_inicial>
{{IDEA}}
</ideia_inicial>

<preferencias_tecnicas>
{{STACK}}
</preferencias_tecnicas>`
  },
  {
    id: 'sdd-step-2',
    stepBadge: 'Etapa 2 · Especificação',
    title: 'Consolidação das descobertas em um PRD estruturado',
    whenToUse:
      'Envie na mesma conversa assim que terminar a rodada de perguntas e respostas da Etapa 1 para gerar o arquivo docs/especificacao.md.',
    category: 'sdd',
    sectionId: 'etapa-2-consolidar-as-descobertas-em-um-prd-estruturado',
    template: `Com base em tudo o que definimos na conversa, consolide as decisões em um
Documento de Requisitos de Produto (PRD) bem estruturado em formato Markdown.

Organize o documento exatamente nas seguintes seções:
1. Visão geral e objetivo do projeto
2. Requisitos essenciais (funcionais e não funcionais)
3. Funcionalidades principais e critérios de aceite
4. Componentes centrais e desenho arquitetural
5. Fluxos principais do usuário / da aplicação
6. Stack tecnológica e justificativas
7. Estratégia geral de implementação em fases`
  },
  {
    id: 'sdd-step-3',
    stepBadge: 'Etapa 3 · Git',
    title: 'Inicializar repositório e pasta de documentação',
    whenToUse:
      'Execute no terminal antes da primeira linha de código para versionar o PRD, as tarefas e cada entrega do agente.',
    category: 'setup',
    sectionId: 'etapa-3-inicializar-o-repositório-e-versionar-a-especificação',
    supportsVariables: true,
    template: `mkdir {{PROJECT_DIR}}
cd {{PROJECT_DIR}}
git init
mkdir docs`
  },
  {
    id: 'sdd-step-4',
    stepBadge: 'Etapa 4 · Planejamento',
    title: 'Transformar o PRD em plano executável de tarefas',
    whenToUse:
      'Use logo após salvar o PRD para gerar docs/tarefas.md com itens numerados, subtarefas em checklist e dependências explícitas.',
    category: 'sdd',
    sectionId: 'etapa-4-transformar-a-especificação-em-um-plano-executável-de-tarefas',
    template: `A partir do PRD consolidado, elabore um plano detalhado e progressivo para
construir este projeto do zero até a entrega funcional.

Estruture o trabalho em tarefas principais que evoluam de forma incremental
e divida cada tarefa em subtarefas executáveis. Cada item deve ser pequeno o
suficiente para ser implementado e validado em um ciclo isolado, mas coeso o
bastante para gerar progresso concreto.

<requisitos_do_plano>
- Formate todo o plano em Markdown usando listas de verificação (\`- [ ]\`).
- Aplique boas práticas de engenharia de software e gestão técnica, evitando saltos bruscos de complexidade.
- Atribua um identificador numérico único a cada tarefa (ex.: T1, T2, T3...).
- Liste explicitamente os IDs das tarefas das quais cada item depende, garantindo uma sequência lógica sem tarefas desconectadas ou órfãs.
- Inclua contexto técnico suficiente em cada tarefa para que um desenvolvedor ou agente consiga executá-la sem ambiguidade.
</requisitos_do_plano>`
  },
  {
    id: 'sdd-step-6-agents',
    stepBadge: 'Etapa 6 · AGENTS.md',
    title: 'Modelo base de arquivo AGENTS.md na raiz do projeto',
    whenToUse:
      'Salve na raiz do repositório para orientar qualquer agente (Claude Code, Codex, Cursor, Copilot, OpenCode) sobre arquitetura, stack e comandos.',
    category: 'setup',
    sectionId: 'etapa-6-criar-o-manual-do-projeto-para-agentes-agentsmd',
    supportsVariables: true,
    template: `# AGENTS.md

## Visão do Projeto
{{IDEA}}

## Stack e Ferramentas Fixas
- Stack: {{STACK}}
- Não troque gerenciador de pacotes, ORM ou framework sem aprovação explícita.

## Documentação de Referência
- Especificação (PRD): \`docs/especificacao.md\`
- Plano de tarefas: \`docs/tarefas.md\`

## Comandos Essenciais
- Instalar dependências: \`npm install\`
- Rodar localmente: \`npm run dev\`
- Executar testes: \`npm test\`
- Verificar tipos / build: \`npm run build\`

## Regras de Engenharia
- Respeite a separação entre domínio, camada de dados e interface.
- Nunca insira credenciais ou chaves fixas no código-fonte.
- Escreva ou atualize testes antes de marcar qualquer tarefa como concluída.`
  },
  {
    id: 'sdd-step-7',
    stepBadge: 'Etapa 7 · Execução',
    title: 'Execução iterativa controlada tarefa por tarefa',
    whenToUse:
      'Envie ao agente de código na raiz do repositório para implementar uma entrega por vez, com testes e validação humana a cada ciclo.',
    category: 'sdd',
    sectionId: 'etapa-7-executar-de-forma-iterativa-validar-e-revisar',
    template: `Atue como engenheiro de software sênior responsável por esta implementação.
Leia primeiro @AGENTS.md e @docs/especificacao.md para compreender a arquitetura
e as convenções do projeto.

Em seguida, consulte @docs/tarefas.md e implemente a próxima tarefa pendente
cujas dependências já estejam satisfeitas.

<regras_de_execucao>
- Implemente apenas uma tarefa por vez, respeitando rigorosamente a ordem de dependências.
- Escreva ou atualize os testes correspondentes e execute a verificação local antes de concluir.
- Somente após confirmar que tudo funciona, marque a tarefa e suas subtarefas como concluídas em @docs/tarefas.md.
- Apresente um resumo breve do que foi alterado e aguarde minha validação antes de iniciar a próxima etapa.
</regras_de_execucao>`
  },
  {
    id: 'workflow-brownfield',
    stepBadge: 'Bônus · Base Existente',
    title: 'Mini-especificação focada para repositório já existente',
    whenToUse:
      'Use em projetos em andamento (Brownfield) para atuar no nível de ticket/funcionalidade sem causar reformas indesejadas no restante do código.',
    category: 'workflow',
    sectionId: 'projetos-novos-greenfield-vs-bases-existentes-brownfield',
    template: `Vamos implementar uma alteração pontual neste repositório existente.

<objetivo>
[Descreva em 2-3 frases o comportamento desejado e o motivo de negócio]
</objetivo>

<escopo_e_limites>
- Arquivos/módulos principais envolvidos: [liste os caminhos conhecidos]
- Respeite rigorosamente as convenções já adotadas no projeto.
- Não refatore módulos fora do escopo desta tarefa.
</escopo_e_limites>

<criterios_de_aceite>
1. [Comportamento verificável 1]
2. [Comportamento verificável 2]
3. Testes existentes continuam passando e novos testes cobrem o cenário adicionado.
</criterios_de_aceite>

Antes de editar arquivos, apresente um plano breve das mudanças propostas e aguarde confirmação.`
  },
  {
    id: 'workflow-debug',
    stepBadge: 'Bônus · Depuração',
    title: 'Diagnóstico de causa raiz antes de aplicar correção',
    whenToUse:
      'Use quando um bug persistir para impedir que o agente aplique remendos superficiais sem entender a origem real do erro.',
    category: 'workflow',
    sectionId: 'depuração-eficiente-e-feedback-automatizado',
    template: `Estou enfrentando o erro abaixo. Antes de editar qualquer código, investigue
os arquivos relevantes e apresente o diagnóstico da causa raiz.

<comando_ou_fluxo>
[Como reproduzir o erro passo a passo]
</comando_ou_fluxo>

<erro_observado>
[Cole aqui o stack trace completo e as mensagens de log]
</erro_observado>

<comportamento_esperado>
[Descreva o que deveria acontecer]
</comportamento_esperado>

Liste as hipóteses mais prováveis, confirme a causa raiz com evidências do código
e proponha a correção mínima junto com um teste automatizado que evite regressão.`
  }
]

export function renderPromptText(prompt: PromptTemplate, vars: PromptVariables): string {
  if (!prompt.supportsVariables) {
    return prompt.template
  }

  const ideaVal =
    vars.idea.trim() ||
    '[Descreva aqui sua ideia, o problema que deseja resolver e quem vai usar o sistema]'
  const stackVal =
    vars.stack.trim() ||
    '[Opcional: informe linguagens, frameworks ou banco de dados que você já conhece ou exige — ex.: "Frontend em React/TypeScript, backend em Python/FastAPI, banco SQLite". Se for leigo ou não tiver preferência, deixe "A definir em conjunto".]'
  const dirVal = vars.projectDir.trim() || 'meu-projeto'

  return prompt.template
    .replaceAll('{{IDEA}}', ideaVal)
    .replaceAll('{{STACK}}', stackVal)
    .replaceAll('{{PROJECT_DIR}}', dirVal)
}
