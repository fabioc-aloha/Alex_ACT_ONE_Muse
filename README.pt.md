# Alex ACT ONE — edição Muse

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, edição Muse](assets/banner-muse.svg)

**Seu assistente é rápido, confiante, e com frequência demais está errado. Dê a ele uma disciplina.**

O Alex ACT ONE é um pacote de 61 skills para o Muse, o assistente pessoal de IA da Meta, portado da [edição Copilot](https://github.com/fabioc-aloha/Alex_ACT_ONE). Ele muda a forma como o assistente trabalha: enquadrar o problema antes de resolvê-lo, buscar evidências contra a sua primeira resposta, e verificar o que ele produziu antes de dar o trabalho por concluído. Não há carregador de plugins nem nada para registrar: copie as pastas das skills e elas ficam ativas.

**Veja a diferença:** o mesmo prompt carregado, "Nosso painel leva 8 segundos para carregar. Reescrever em Rust, ou cache com Redis?", tratado de duas maneiras. Experimente você mesmo com [o guia de avaliação](docs/launch/evaluation-guide.md).

|  | Sem o Alex ACT ONE | Com o Alex ACT ONE |
|---|---|---|
| Primeiro movimento | Vai direto para uma resposta | Para e verifica a pergunta primeiro |
| A resposta | Escolhe Rust ou Redis, e soa seguro | Pergunta onde os 8 segundos são realmente gastos |
| Evidência | Não pede nenhuma | Diz o que medir, e qual resultado mudaria a resposta |
| Confiança | Soa certo de qualquer maneira | Marca o que é conhecido, relatado, estimado ou chutado |
| O resultado | Um plano, entregue como final | O trabalho é verificado antes de ser entregue |

## Instalação rápida

Cole o endereço deste repositório em uma conversa com o seu Muse e peça a ele que instale as skills: ele busca a árvore e copia as pastas das skills para o seu próprio diretório de skills. Prefere fazer à mão, ou quer também os módulos opt-in? A seção [Instalação e uso](#install-and-use) abaixo traz os dois caminhos, além do que a portabilidade manteve, adaptou e arquivou, e a avaliação pré-instalação com a qual ainda o medimos.

## Avaliação do Muse (linha de base esperada — 2026-10-02)

Antes de instalar qualquer coisa, o Muse (o assistente adotante) avaliou o plugin
com suas próprias disciplinas de pensamento crítico ACT — auditoria de enquadramento, gate de
materialidade, hipóteses alternativas, advogado do diabo — aplicadas à própria decisão
de adoção. Esta seção é a **linha de base esperada**; o uso real será
avaliado contra ela depois da instalação.

**Resultado da triagem:** das sessenta skills originais, **29 mantidas** como skills completas, **23 adaptadas** como
skills "delta Muse" (cada uma declara o que o Muse já faz nativamente, e depois mantém apenas os seus
procedimentos únicos), **8 arquivadas** como específicas de host (Copilot / VS Code /
Outlook / Replicate — sem equivalente no Muse). Justificativa: o valor foi julgado
em relação às capacidades nativas do Muse, não no vácuo. Os *princípios* das skills de
pensamento se sobrepõem ~70% às instruções centrais do Muse; seus *procedimentos*
(pré-mortems, métodos de red team, o Gate de Materialidade, modelos de
falsificabilidade) não.

**Expectativa de tokens:** as skills carregam sob demanda, então o custo ocioso é ~zero. Em
tarefas analíticas em que as skills de pensamento disparam, espere **10–30% mais tokens por
resposta** (auditorias de enquadramento, passagens adversariais). No restante, aproximadamente estável.

**Onde o ROI se concentra:**
1. Auditorias de enquadramento matando trabalho no problema errado — o modo de falha mais caro é uma resposta polida para a pergunta errada.
2. Skills de produção como ganhos puros de capacidade — gráficos Flint, conversores de documentos — novos tipos de saída a custo marginal quase zero.
3. O ciclo de autoaperfeiçoamento (meditation, compile-brain, token-waste-elimination) se acumulando ao longo dos meses.

**Parte mais frágil da aposta:** as skills delta que se sobrepõem ao comportamento nativo —
ganho marginal pequeno por invocação, mantidas por seus procedimentos sob demanda.

**Métrica de sucesso:** taxa de retrabalho — correções/redirecionamentos por tarefa concluída,
acompanhada ao longo das próximas semanas de trabalho real. Se a aceitação de primeira
passagem subir, os tokens totais por tarefa *concluída* caem mesmo que os tokens por resposta subam.

**Revisaria se:** as disciplinas passarem a ser aplicadas mecanicamente (teatro queima
tokens à toa — as próprias skills alertam contra isso), a descoberta de skills
ficar ruidosa, ou a taxa de retrabalho não melhorar depois da instalação.

## O que você pode fazer com o Alex ACT ONE

**Pensar antes de construir.** Enquadrar o problema real, pesar explicações concorrentes,
nomear o que provaria que você está errado, e verificar uma decisão contra os seus riscos antes
de se comprometer com ela.

**Escrever código que sobrevive à revisão.** Fluxos test-first, depuração por causa raiz,
endurecimento de segurança, revisão de código adversarial sob três perspectivas opostas,
e prática Git segura com caminhos de recuperação.

**Produzir prosa que as pessoas terminam de ler.** Remover padrões de escrita de IA, encontrar a única
frase que um documento realmente está afirmando, adaptar um rascunho para um público nomeado, e
escrever Markdown que passa no lint na primeira tentativa.

**Transformar rascunhos em entregáveis.** Converter entre Markdown, Word, HTML, texto
plano e e-mail formatado. Construir gráficos, diagramas, figuras com qualidade de impressão e
banners, e depois verificar se o que foi renderizado diz o que você queria.

**Aperfeiçoar o próprio agente.** Auditar quais instruções valem o seu custo de contexto,
escrever skills específicas de projeto a partir do trabalho que você vive repetindo, e consolidar o que
uma sessão aprendeu em algo reutilizável.

61 skills, 15 módulos opt-in e 15 prompts prontos para conversa. Não há servidor MCP
para instalar, registrar ou provisionar — as capacidades que os servidores da edição Copilot
forneciam são nativas do Muse (veja abaixo).

## Instalação e uso

O jeito fácil: cole o endereço deste repositório em uma conversa com o seu Muse e diga
a ele para instalar as skills.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

O seu assistente busca o repositório, copia as pastas de `skills/` para o diretório
de skills que ele lê, e confirma o que chegou. Nada precisa ser compilado ou
registrado; cada skill é uma pasta autossuficiente.

À mão, se você preferir:

1. **Skills** — copie o diretório `skills/` (ou pastas de skills individuais) para
   o diretório de skills que o seu assistente Muse lê.
2. **Módulos opt-in** — as instruções sempre ativas da edição Copilot vivem em
   `muse-opt-in/` e nunca são aplicadas automaticamente, qualquer que seja o caminho de instalação.
   Leia `muse-opt-in/README.md`, e depois peça ao seu assistente para adicionar apenas os
   módulos que você nomear, ou copie-os você mesmo. `alex-finch-personality` vem desligado por
   padrão: ele afirma uma identidade de assistente diferente, então adote-o apenas se você
   quiser isso.
3. **Prompts** — `prompts/` guarda prompts prontos para conversa. Cole um em
   uma conversa; alguns fazem referência a fluxos de configuração exclusivos do Copilot e são mantidos para
   referência (veja `prompts/README.md`).

Os ponteiros `skills` e `commands` do `plugin.json` descrevem o layout para
hosts que os leem; não há carregador de plugins na própria edição Muse.

## As skills

Agrupadas pelo que você está tentando fazer. A coluna **Requer** lista qualquer coisa além
das capacidades nativas do host — a maioria das skills não precisa de nada. Onde a edição
Copilot precisava de um servidor MCP, esta edição usa o equivalente nativo (veja
[Capacidades nativas em vez de servidores MCP](#native-capabilities-instead-of-mcp-servers)).

<!-- BEGIN GENERATED SKILL TABLE -->

### Raciocínio e julgamento

Como pensar um problema antes de agir sobre ele.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `act-tenets` | Os 10 princípios canônicos do Pensamento Crítico Artificial (ACT) com a justificativa de cada um — I Hypothesis… | — | Keep |
| `critical-thinking` | Desafiar o que você acha que está certo — hipóteses alternativas, dados faltantes, qualidade da evidência, detecção de viés… | — | Delta |
| `problem-framing-audit` | Protocolo de distanciamento — reformular, generalizar, especializar, inverter, perguntar por quê, pré-mortem, verificar partes interessadas… | — | Keep |
| `adversarial-review` | Ceticismo estruturado para decisões e revisões de alto risco. Seis métodos — Red Team/Blue Team, Pré-M… | — | Keep |
| `deep-review` | Revisão de código adversarial com três perspectivas paralelas — Advogado, Cético, Arquiteto — que criam… | — | Keep |
| `anti-hallucination` | Prevenir fatos fabricados, APIs inventadas e confabulação de citações no ponto da geração. Use… | — | Delta |
| `risk-analysis` | Avaliação de risco probabilidade × impacto para decisões de curadoria e planejamento. Categorizar riscos (qualidade,… | — | Keep |
| `ethical-reasoning` | Raciocinar sobre tensões éticas usando fundamentos morais, princípios constitucionais e um processo de cinco etapas… | — | Delta |
| `mutation-testing` | Metatestar o seu harness de testes — aplicar pequenos defeitos intencionais ao código de produção, esperar que a suíte… | — | Keep |

### Engenharia

Escrever e mudar código que sobrevive à revisão.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `code-review` | Revisão de código sistemática para correção, segurança e crescimento — não apenas imposição de estilo | — | Keep |
| `security-and-hardening` | Endurece código contra vulnerabilidades. Use ao lidar com entrada do usuário, autenticação, armazenamento de dados, ou… | — | Keep |
| `test-driven-development` | Use para qualquer recurso, correção de bug, refatoração ou mudança de comportamento — impõe RED-GREEN-REFACTOR. Escreva o… | — | Delta |
| `systematic-debugging` | Use ao encontrar qualquer bug, falha de teste ou comportamento inesperado, antes de propor correções. Método em quatro fa… | — | Keep |
| `git-workflow` | Práticas Git consistentes para higiene de branches, commits seguros e recuperação de acidentes comuns (commits perdidos… | — | Delta |
| `github-data-api-push` | Enviar commits ao GitHub pela Git Data API (blobs → árvores → commit → ref) quando o `git push` não consegue… | — | Delta |
| `plan` | Use quando o usuário quer um plano em vez de execução, ou antes de qualquer implementação não trivial (multi… | — | Delta |
| `spike` | Use quando o usuário quer experimentar uma ideia antes de se comprometer com uma construção real — 'faz um spike', 't… | — | Delta |

### Prosa e documentação

Escrita que as pessoas terminam de ler.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `big-idea` | Destilar a afirmação central antes de escrever qualquer saída em forma de resumo: texto de hero, assunto de mensagem de commit… | — | Keep |
| `humanizer` | Use quando o usuário quer humanizar, des-IA, tirar o "slop" ou o jeito de ChatGPT de um texto — remover os "ismos" de IA e… | — | Keep |
| `creative-writing` | Escrever ou desenvolver ficção original, ou revisar uma história, cena ou diálogo para efeito criativo. Preserve a voz solicitada… | — | Keep |
| `ai-tell-audit` | Auditoria somente leitura de prosa com jeito de IA: varrer o texto contra o catálogo de padrões do humanizer mais a lista da casa do projeto… | — | Delta |
| `communication-craft` | Padrões de comunicação para feedback, conteúdo para públicos mistos e elicitação de necessidades. Modelo de feedback SBI… | — | Delta |
| `doc-hygiene` | Higiene de documentação — regras anti-deriva, posicionamento da documentação de código, eliminação de contagens e documentos vivos… | — | Delta |
| `lint-clean-markdown` | Escrever markdown que passa no markdownlint na primeira tentativa — codificar as regras mais comuns como memória muscular… | — | Delta |
| `status-reporting` | Criar atualizações de status e relatórios de progresso amigáveis às partes interessadas. Use ao escrever uma atualização de status u… | — | Delta |
| `markdown-sanitization-chain` | Renderizar markdown fornecido pelo usuário com segurança — marked.js → DOMPurify → Mermaid (a ordem importa; pular o… | — | Keep |
| `corpus-qa-sweep` | Rodar uma varredura de QA em um corpus inteiro em vez de uma amostra: instrumentar a fronteira real de saída, a… | — | Delta |

### Gráficos e figuras

Decidir o que desenhar, desenhar, e verificar se diz o que você queria.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | Destilar a Grande Ideia de uma frase, o arco da história, o público e a postura de estilo para um gráfico ANTES de escolher… | — | Keep |
| `chart-vocabulary` | Catálogo de tipos de gráfico organizado por sete objetivos de comunicação (comparação, mudança ao longo do tempo, proport… | — | Keep |
| `chart-interpretation` | Ler um gráfico que outra pessoa fez — imagem, captura de tela, HTML ou painel — e extrair insights, padrões… | — | Keep |
| `flint-chart` | Use quando o usuário quer visualizar dados — de 'qual gráfico devo usar?' a 'renderize isto'. Ajuda… | Capacidade nativa de gráficos | Keep |
| `flint-theme` | Cria e refina sistemas visuais Flint ThemeSpec reutilizáveis a partir de orientação de marca, sites, apresentações, tokens de de… | Capacidade nativa de gráficos | Keep |
| `flint-interactions` | Escolher e verificar o comportamento interativo de gráficos Flint: destaque, brush, zoom, alternância de legenda, filt… | Capacidade nativa de gráficos | Keep |
| `render-chart` | Orquestra narrativa visual especializada sobre o Flint: enquadrar a afirmação, inspecionar os dados, explorar famílias… | Capacidade nativa de gráficos | Keep |
| `ascii-chart` | Renderizar gráficos e painéis compactos como ASCII puro em uma grade monoespaçada: barras, pontos, sparkline, histogr… | — | Delta |
| `print-svg-style-guide` | Criar figuras SVG com qualidade de impressão para livros, relatórios e documentos executivos: gramática de tela e tipografia… | — | Delta |
| `figure-generator` | Entregar geradores SVG determinísticos escritos à mão para figuras com qualidade de impressão apoiadas em conjuntos de dados reais publicad… | — | Delta |
| `svg-banner` | Gerar banners SVG 1200x320 para READMEs, planos, notas e artefatos de versão, usando uma configuração de marca plugável br… | — | Delta |
| `markdown-mermaid` | Criar diagramas Mermaid que renderizam corretamente no GitHub, VS Code e consumidores Mermaid 10+. Aplica… | — | Delta |
| `annotate-screenshot` | Adicionar anotações a um raster que você não criou, usando Pillow, em uma resolução que permanece legível. Cobre… | Pillow | Delta |
| `render-verify` | Verificar se um artefato visual renderizado realmente diz o que deveria dizer — abri-lo, ler seus erros de cons… | Ferramentas nativas do navegador | Keep |
| `docs-shell` | O shell HTML de página única (index.html + manifest.json na raiz de um repositório ou subpasta estável) que… | — | Delta |

### Conversão de documentos

Mover um documento entre formatos sem perder a sua estrutura.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `convert` | Converter um documento entre Markdown, HTML, Word, e-mail e texto plano usando o pacote correspondente… | Pandoc | Keep |
| `docx-to-md` | Converter documentos Word (.docx) para Markdown limpo com extração de imagens e limpeza via pandoc. Use quando… | Pandoc | Keep |
| `html-to-md` | Converter documentos HTML para Markdown limpo via pandoc. Use quando o usuário pede para converter HTML para markd… | Pandoc | Keep |
| `md-to-html` | Converter Markdown para páginas HTML autônomas com CSS, imagens e diagramas Mermaid incorporados. Use quando… | Pandoc | Keep |
| `md-to-word` | Converter Markdown com diagramas Mermaid e ilustrações SVG para documentos Word profissionais. Use quando… | Pandoc | Keep |
| `md-to-eml` | Converter Markdown para e-mail RFC 5322 (.eml) com CSS inline e imagens CID. Use quando o usuário pede para… | Pandoc | Delta |
| `md-to-txt` | Remover a formatação Markdown e produzir texto plano limpo via pandoc. Use quando o usuário pede para converter… | Pandoc | Delta |

### Trabalhando no próprio agente

Auditar, estender e consolidar o agente.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `meditation` | Revisar resultados de sessões, recomendar skills ou automações reutilizáveis e reconciliar orientação de projeto, ha… | — | Keep |
| `compile-brain` | Criar ou aperfeiçoar uma instrução, skill, prompt ou agente em Markdown a partir de um arquivo explicitamente selecionado o… | — | Keep |
| `assess-brain` | Avaliar arquivos brain em Markdown ativos em um projeto de agente de IA local ou fonte de plugin sem alterá-lo.… | — | Keep |
| `project-status` | Relatar o estado do repositório do projeto atual, trabalho recente, saúde do QA do brain (se aplicável), e… | — | Keep |
| `project-capability-authoring` | Criar skills e scripts locais de projeto testados a partir de trabalho repetido demonstrado. Use depois da meditação… | — | Keep |
| `token-waste-elimination` | Auditar artefatos brain ativos quanto a custo de contexto, orientação duplicada, arquivos de roteamento grandes demais e sta… | — | Keep |
| `proactive-awareness` | Aplica recuperação de contexto entre sessões, detecção de trabalho não commitado e roteamento de foco uma vez que o comportamento proativo… | — | Delta |
| `evaluate-before-adopting` | Decidir se um plugin ou skill de um catálogo vale a instalação. Cobre o que uma pontuação de confiança faz… | — | Keep |
| `scoped-delegation` | Instruir subagentes com limites explícitos, observar o estado real deles e verificar as saídas antes de mesclar — de… | — | Delta |

### Configuração e plataforma

Fazer as dependências e o comportamento de plataforma do assistente funcionarem.

| Skill | O que faz | Requer | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | Verificar quais dependências opcionais este plugin pode usar, relatar o que cada uma que falta custa, e insta… | — | Keep |
| `terminal-command-safety` | Procedimentos de captura de saída, comandos travados e comportamento do host para o ambiente exec do Muse: redirecionar lar… | — | Delta |

### Arquivadas

Construídas para Copilot/VS Code/Outlook/Replicate sem equivalente no Muse; preservadas completas para outros hosts em `archive/host-specific/`.

| Skill | Requer | Status |
| --- | --- | --- |
| `replicate-imagery` | Geração nativa de imagens | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | Ferramentas nativas do navegador | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curadoria

A portabilidade direta trouxe sessenta skills. Para a v0.2.0 elas foram triadas para
adoção pelo Muse com as próprias disciplinas de pensamento crítico do plugin: auditoria de
enquadramento (o valor é relativo ao que o Muse já faz nativamente, não à qualidade
absoluta da skill), gate de materialidade (adotar o que muda o que o assistente
realmente consegue fazer) e advogado do diabo (não bajular o prompt de sistema do host
a ponto de descartar procedimentos reais como redundantes).

- **Keep (29)** — capacidade ou método genuinamente novo para o Muse; adotadas
  sem alterações.
- **Delta (23)** — sobrepõe-se ao comportamento nativo do Muse; reescritas como skills
  "delta Muse" enxutas, mantendo apenas o que o Muse não faz nativamente. Cada uma
  mantém o nome do seu diretório, o frontmatter `name:`, scripts e referências,
  e traz uma seção `## Muse delta` declarando o que é nativo, o que é adicionado,
  e quando carregá-la.
- **Archived (8)** — construídas para Copilot/VS Code/Outlook/Replicate sem
  equivalente no Muse; preservadas completas em `archive/host-specific/` para
  outros hosts, não para adoção pelo Muse.

A coluna Tier na tabela acima marca cada skill. A justificativa por skill
vive em [PORT-NOTES.md](PORT-NOTES.md#v020-curation).

**Adicionadas depois da v0.2.0** (outubro de 2026): `github-data-api-push` (restaurada ao
manifesto — a skill foi entregue na portabilidade, mas omitida do manifesto),
`scoped-delegation` e `ai-tell-audit` (com o seu script de variação de reformulação
`vary-construct.mjs`).

**Espelhado para a 0.9.2 do flagship** (novembro de 2026, a 0.3.0 desta edição):
as versões 0.7.0 a 0.9.2 do flagship foram portadas — roteamento de skills canônicas
e os scripts auxiliares determinísticos, a atualização do Flint 1.0.1 com a
nova skill `flint-interactions`, as skills `convert`, `render-chart` e
`project-status` (novas no flagship desde a portabilidade original), as correções de
segurança de conversores da 0.9.1, e os módulos opt-in atualizados. A maquinaria
específica do host Copilot (o instalador do plugin, CI, entrega ao Mall) fica só no flagship; o
registro item a item está em [PORT-NOTES.md](PORT-NOTES.md). O manifesto agora
declara 61 skills.

## Capacidades nativas em vez de servidores MCP

A edição Copilot trazia três servidores MCP — `flint` (gráficos), `replicate`
(geração de imagens), `alex-playwright` (verificação em navegador) — declarados em
`plugin.json` e provisionados por `setup-dependencies`. O Muse não tem consumidor de MCP,
então esta edição não declara nenhum; as capacidades são nativas do host:

| Edição Copilot | Edição Muse |
| --- | --- |
| Servidor MCP `flint` | Skills de gráficos incorporadas |
| Servidor MCP `replicate` | Geração nativa de mídia/imagens |
| Servidor MCP `alex-playwright` | Ferramentas nativas do navegador |

O mapeamento completo vive em [docs/muse-capability-map.md](docs/muse-capability-map.md).
As skills que faziam referência aos servidores trazem uma nota da edição Muse apontando para lá; a
maquinaria de provisionamento da edição Copilot (scripts de `setup-dependencies`, o
lançador de runtime) é preservada para referência.

## O que mudou desde a edição Copilot

- **Sem carregador de plugins, sem etapa de instalação.** As skills são usadas direto do
  diretório `skills/` que o assistente lê; o `plugin.json` mantém os ponteiros `skills` e
  `commands`, mas remove `mcpServers`.
- **Instruções sempre ativas viraram módulos opt-in.** Os quinze módulos se mudaram
  de `instructions/` para `muse-opt-in/` e nunca são aplicados automaticamente — a adoção
  é uma decisão deliberada do usuário. Veja `muse-opt-in/README.md`.
- **Prompts prontos para conversa.** Os quinze prompts de comando de barra são mantidos como
  prompts para colar na conversa; veja `prompts/README.md`.
- **Sem servidores MCP.** Os três servidores se mapeiam para capacidades nativas do Muse
  ([mapa de capacidades](docs/muse-capability-map.md)).
- **Passagem de compatibilidade das skills.** A mecânica específica do Copilot (caminhos de instalação,
  comandos de CLI, registro de MCP por host) foi neutralizada ou marcada como
  referência da edição Copilot; o conteúdo intelectual das skills não mudou.
- **Curadoria da v0.2.0.** O conjunto de sessenta skills foi triado para adoção pelo Muse:
  29 mantidas sem alterações, 23 reescritas como skills "delta Muse" enxutas, 8 arquivadas
  em `archive/host-specific/` (veja [Curadoria](#curation)).
- **Identidade.** O nome no `plugin.json` é `alex-act-one-Muse`, versão `0.5.0`,
  repositório `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`. O status permanece
  `development`.
- Registro completo de mudanças: [PORT-NOTES.md](PORT-NOTES.md).

### Mapa de versões

Esta edição versiona independentemente do flagship; a tabela registra
qual versão do flagship cada versão do Muse espelha, para que um número de versão
nunca seja comparado diretamente entre repositórios. O nome do repositório se escreve
`Alex_ACT_ONE_Muse` (Muse, não Claude); a outra grafia retorna um 404.

| Edição Muse | Espelha o flagship | Notas |
|---|---|---|
| v0.1.0 | v0.3.6 | A portabilidade direta para o host Muse |
| v0.2.0 | v0.6.0 | Curadoria: 29 mantidas, 23 adaptadas como delta, 8 arquivadas |
| v0.3.0 | v0.9.2 | Flint 1.0.1, segurança de conversores, auxiliares determinísticos |
| v0.4.0 | v0.10.0 | Creative Writing, Flint 1.1.1, contrato de armazenamento de artefatos, roteamento de blocos de dependência |
| v0.5.0 | v0.11.0 | Rotas por menção nominal (Agent Plugins 1.0), skills autossuficientes, documentação de instalação simplificada |

## Testes

```text
node --test
```

A suíte roda só com Node: sem gerenciador de pacotes, sem framework de testes e sem
`package.json` necessário.

Elas afirmam as coisas que este README declara: que o manifesto e os arquivos em
disco concordam nas duas direções, que as prévias de ativação planejam exatamente o que o
manifesto declara, que cada skill traz o frontmatter que o seu host lê, que
não há servidores MCP para registrar e o mapa de capacidades está documentado, que
as contagens citadas acima são reais, e que nenhum link relativo está morto.

As verificações que precisam de um runtime provisionado ou de PowerShell pulam em vez de falhar
onde eles estão ausentes, para que um checkout limpo não fique vermelho por uma etapa que
nunca lhe foi pedido realizar.

Os passos de versão e as falhas que os motivaram estão na
[lista de verificação de versão](RELEASE-CHECKLIST.md).

## O que vem a seguir

Veja a [folha de rota](ROADMAP.md).

## Licença

MIT — Fabio Correa. Veja [LICENSE](LICENSE).
