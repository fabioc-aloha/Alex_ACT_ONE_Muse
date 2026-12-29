# Alex ACT ONE — edizione Muse

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, edizione Muse](assets/banner-muse.svg)

**Il tuo assistente è veloce, sicuro di sé e troppo spesso sbaglia. Dagli una disciplina.**

Alex ACT ONE è un pacchetto di 61 skill per Muse, l'assistente personale di IA di Meta, portato dalla [edizione Copilot](https://github.com/fabioc-aloha/Alex_ACT_ONE). Cambia il modo in cui l'assistente lavora: inquadra il problema prima di risolverlo, cerca prove contro la sua prima risposta e controlla ciò che ha prodotto prima di dichiararlo finito. Non c'è nessun loader di plugin e niente da registrare: copia le cartelle delle skill e sono subito attive.

**Guarda la differenza:** lo stesso prompt carico, "La nostra dashboard impiega 8 secondi a caricarsi. Riscrittura in Rust o caching con Redis?", gestito in due modi. Provalo tu stesso con [la guida alla valutazione](docs/launch/evaluation-guide.md).

|  | Senza Alex ACT ONE | Con Alex ACT ONE |
|---|---|---|
| Prima mossa | Salta dritto alla risposta | Si ferma e controlla prima la domanda |
| La risposta | Sceglie Rust o Redis, e sembra sicuro | Chiede dove vengono effettivamente spesi gli 8 secondi |
| Prove | Non ne chiede nessuna | Dice cosa misurare e quale risultato cambierebbe la risposta |
| Fiducia | Sembra certo in entrambi i casi | Contrassegna ciò che è noto, riportato, stimato o intuito |
| Il risultato | Un piano, consegnato come definitivo | Il lavoro viene controllato prima di essere rilasciato |

## Installazione rapida

Incolla l'indirizzo di questo repo in una chat con il tuo Muse e chiedigli di installare le skill: recupera l'albero e copia le cartelle delle skill nella sua directory delle skill. Preferisci farlo a mano, o vuoi anche i moduli opzionali? [Installazione e uso](#installazione-e-uso) qui sotto presenta entrambi i percorsi, oltre a ciò che il porting ha mantenuto, adattato e archiviato, e la valutazione pre-installazione rispetto alla quale lo misuriamo ancora.

## Valutazione di Muse (baseline prevista — 2026-10-02)

Prima di installare qualsiasi cosa, Muse (l'assistente che adotta) ha valutato il plugin
con le sue stesse discipline di pensiero critico ACT — audit del frame, gate di materialità,
ipotesi alternative, avvocato del diavolo — applicate alla decisione di adozione
stessa. Questa sezione è la **baseline prevista**; l'uso reale verrà
valutato rispetto a essa dopo l'installazione.

**Risultato della selezione:** delle sessanta skill originali, **29 mantenute** come skill complete, **23 adattate** come
skill "Muse delta" (ognuna dichiara ciò che Muse fa nativamente, poi conserva solo le sue
procedure uniche), **8 archiviate** come specifiche dell'host (Copilot / VS Code /
Outlook / Replicate — nessun equivalente Muse). Motivazione: il valore è stato giudicato
in relazione alle capacità native di Muse, non nel vuoto. I *principi* delle skill di
pensiero si sovrappongono per circa il 70% alle istruzioni fondamentali di Muse; le loro *procedure*
(pre-mortem, metodi red-team, il Materiality Gate, i template di
falsificabilità) no.

**Aspettativa sui token:** le skill si caricano su richiesta, quindi il costo a riposo è ~zero. Nei
compiti analitici in cui le skill di pensiero si attivano, aspettati **dal 10 al 30% di token in più per
risposta** (audit del frame, passaggi avversariali). Altrove, sostanzialmente invariato.

**Dove si concentra il ROI:**
1. Gli audit del frame che eliminano il lavoro sul problema sbagliato — la modalità di fallimento più costosa è una risposta impeccabile alla domanda sbagliata.
2. Le skill maker come guadagni di capacità puri — grafici Flint, convertitori di documenti — nuovi tipi di output a costo marginale quasi nullo.
3. Il ciclo di auto-miglioramento (meditation, compile-brain, token-waste-elimination) che si compone nel corso dei mesi.

**La parte più debole della scommessa:** le skill delta che si sovrappongono al comportamento nativo —
guadagno marginale piccolo per invocazione, mantenute per le loro procedure su richiesta.

**Metrica di successo:** tasso di rilavorazione — correzioni/reindirizzamenti per compito completato,
tracciato nelle prossime settimane di lavoro reale. Se l'accettazione al primo passaggio aumenta,
i token totali per compito *completato* calano anche se i token per risposta aumentano.

**Rivedrei la valutazione se:** le discipline venissero applicate meccanicamente (il teatro brucia
token per niente — le skill stesse mettono in guardia da questo), la scoperta delle skill
diventasse rumorosa, o il tasso di rilavorazione non migliorasse dopo l'installazione.

## Cosa puoi fare con Alex ACT ONE

**Pensa prima di costruire.** Inquadra il problema reale, valuta spiegazioni concorrenti,
nomina ciò che dimostrerebbe che hai torto e controlla una decisione rispetto ai suoi rischi prima
di impegnarti.

**Scrivi codice che supera la revisione.** Flussi di lavoro test-first, debugging dalle cause radice,
rafforzamento della sicurezza, revisione avversariale del codice da tre prospettive opposte,
e pratica Git sicura con percorsi di recupero.

**Produci prosa che le persone finiscono di leggere.** Elimina i pattern di scrittura da IA, trova l'unica
frase che un documento sta realmente affermando, adatta una bozza a un pubblico nominato e
scrivi Markdown che supera il lint al primo tentativo.

**Trasforma le bozze in prodotti finiti.** Converti tra Markdown, Word, HTML, testo
semplice ed email formattate. Costruisci grafici, diagrammi, figure di qualità tipografica e
banner, poi controlla che ciò che è stato renderizzato dica ciò che intendevi.

**Migliora l'agente stesso.** Verifica quali istruzioni meritano il loro costo in contesto,
scrivi skill specifiche per progetto dal lavoro che continui a ripetere e consolida ciò che
una sessione ha imparato in qualcosa di riutilizzabile.

61 skill, 15 moduli opzionali e 15 prompt pronti per la chat. Non c'è nessun server MCP
da installare, registrare o predisporre — le capacità che i server dell'edizione Copilot
fornivano sono native in Muse (vedi sotto).

## Installazione e uso

Il modo facile: incolla l'indirizzo di questo repo in una chat con il tuo Muse e digli
di installare le skill.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

Il tuo assistente recupera il repo, copia le cartelle di `skills/` nella directory delle skill
che legge e conferma ciò che è arrivato. Non c'è niente da compilare o
registrare; ogni skill è una cartella autonoma.

A mano, se preferisci:

1. **Skill** — copia la directory `skills/` (o singole cartelle di skill) nella
   directory delle skill che il tuo assistente Muse legge.
2. **Moduli opzionali** — le istruzioni sempre attive dell'edizione Copilot vivono in
   `muse-opt-in/` e non vengono mai applicate automaticamente, qualunque percorso di installazione tu usi.
   Leggi `muse-opt-in/README.md`, poi chiedi al tuo assistente di aggiungere solo i
   moduli che nomini, oppure copiali tu stesso. `alex-finch-personality` è disattivato per
   impostazione predefinita: afferma un'identità di assistente diversa, quindi adottalo solo se
   è ciò che vuoi.
3. **Prompt** — `prompts/` contiene prompt pronti per la chat. Incollane uno in una
   conversazione; alcuni fanno riferimento a flussi di configurazione solo Copilot e sono conservati come
   riferimento (vedi `prompts/README.md`).

I puntatori `skills` e `commands` di `plugin.json` descrivono il layout per gli
host che li leggono; nell'edizione Muse stessa non c'è nessun loader di plugin.

## Le skill

Raggruppate per ciò che stai cercando di fare. La colonna **Richiede** elenca tutto ciò che va oltre
le capacità native dell'host — la maggior parte delle skill non richiede niente. Dove l'edizione
Copilot aveva bisogno di un server MCP, questa edizione usa l'equivalente nativo (vedi
[Capacità native invece dei server MCP](#capacità-native-invece-dei-server-mcp)).

<!-- BEGIN GENERATED SKILL TABLE -->

### Ragionamento e giudizio

Come pensare a fondo un problema prima di agire.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `act-tenets` | I 10 principi canonici dell'Artificial Critical Thinking (ACT) con la motivazione di ciascuno — I Hypothesis… | — | Keep |
| `critical-thinking` | Metti in discussione ciò che credi giusto — ipotesi alternative, dati mancanti, qualità delle prove, rilevamento dei bias… | — | Delta |
| `problem-framing-audit` | Protocollo di passo indietro — riformula, generalizza, specializza, inverti, chiedi perché, pre-mortem, controlla gli stakeholder… | — | Keep |
| `adversarial-review` | Scetticismo strutturato per decisioni e revisioni ad alta posta. Sei metodi — Red Team/Blue Team, Pre-M… | — | Keep |
| `deep-review` | Revisione avversariale del codice con tre prospettive parallele — Advocate, Skeptic, Architect — che creat… | — | Keep |
| `anti-hallucination` | Previene fatti inventati, API inventate e confabulazione delle citazioni nel momento della generazione. Da usare… | — | Delta |
| `risk-analysis` | Valutazione del rischio probabilità × impatto per decisioni di curatela e pianificazione. Categorizza i rischi (qualità,… | — | Keep |
| `ethical-reasoning` | Ragiona sulle tensioni etiche usando fondamenti morali, principi costituzionali e un processo in cinque passi… | — | Delta |
| `mutation-testing` | Meta-testa il tuo harness di test — applica piccoli difetti intenzionali al codice di produzione, aspettati che la suite li intercett… | — | Keep |

### Ingegneria

Scrivere e modificare codice che supera la revisione.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `code-review` | Revisione sistematica del codice per correttezza, sicurezza e crescita — non solo imposizione di stile | — | Keep |
| `security-and-hardening` | Rafforza il codice contro le vulnerabilità. Da usare quando si gestiscono input dell'utente, autenticazione, archiviazione di dati o… | — | Keep |
| `test-driven-development` | Da usare per qualsiasi funzionalità, correzione di bug, refactor o cambio di comportamento — impone RED-GREEN-REFACTOR. Scrivi il… | — | Delta |
| `systematic-debugging` | Da usare quando si incontra qualsiasi bug, fallimento di test o comportamento inatteso, prima di proporre correzioni. In quattro fa… | — | Keep |
| `git-workflow` | Pratiche git coerenti per igiene dei branch, commit sicuri e recupero da incidenti comuni (commit persi… | — | Delta |
| `github-data-api-push` | Invia commit a GitHub tramite la Git Data API (blobs → trees → commit → ref) quando `git push` non può… | — | Delta |
| `plan` | Da usare quando l'utente vuole un piano invece dell'esecuzione, o prima di qualsiasi implementazione non banale (multi… | — | Delta |
| `spike` | Da usare quando l'utente vuole tastare un'idea prima di impegnarsi in una costruzione reale — 'spike this out', 't… | — | Delta |

### Prosa e documentazione

Scrittura che le persone finiscono di leggere.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `big-idea` | Distilla l'affermazione centrale prima di scrivere qualsiasi output a forma di sintesi: testo hero, oggetto del commit… | — | Keep |
| `humanizer` | Da usare quando l'utente vuole umanizzare, de-IA-izzare, ripulire o de-ChatGPT-izzare un testo — elimina gli IA-ismi e… | — | Keep |
| `creative-writing` | Redigi o sviluppa narrativa originale, o revisiona una storia, una scena o un dialogo per effetto creativo. Preserva la voc… | — | Keep |
| `ai-tell-audit` | Audit di sola lettura per la prosa con spie da IA: analizza il testo rispetto al catalogo di pattern dell'humanizer più quello del progetto… | — | Delta |
| `communication-craft` | Pattern di comunicazione per feedback, contenuti per pubblici diversi e rilevazione dei bisogni. Modello di feedback SBI… | — | Delta |
| `doc-hygiene` | Igiene della documentazione — regole anti-deriva, collocazione della documentazione del codice, eliminazione dei conteggi e doc viv… | — | Delta |
| `lint-clean-markdown` | Scrivi markdown che supera markdownlint al primo tentativo — codifica le regole più comuni come memoria muscolare… | — | Delta |
| `status-reporting` | Crea aggiornamenti di stato e rapporti di avanzamento adatti agli stakeholder. Da usare quando scrivi un aggiornamen… | — | Delta |
| `markdown-sanitization-chain` | Renderizza in sicurezza il markdown fornito dall'utente — marked.js → DOMPurify → Mermaid (l'ordine conta; saltare il… | — | Keep |
| `corpus-qa-sweep` | Esegui una scansione QA su un intero corpus invece che su un campione: strumenta il confine reale dell'output, a… | — | Delta |

### Grafici e figure

Decidere cosa disegnare, disegnarlo e controllare che dica ciò che intendevi.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `chart-big-idea` | Distilla la Big Idea in una frase, l'arco narrativo, il pubblico e la posizione di stile per un grafico PRIMA di scegliere… | — | Keep |
| `chart-vocabulary` | Catalogo di tipi di grafico organizzati per sette obiettivi di comunicazione (confronto, cambiamento nel tempo, proporz… | — | Keep |
| `chart-interpretation` | Leggi un grafico fatto da qualcun altro — immagine, screenshot, HTML o dashboard — ed estrai intuizioni, patte… | — | Keep |
| `flint-chart` | Da usare quando l'utente vuole visualizzare dati — da 'quale grafico dovrei usare?' a 'renderizza questo'. Aiuta… | Capacità grafica nativa | Keep |
| `flint-theme` | Crea e perfeziona sistemi visivi Flint ThemeSpec riutilizzabili da indicazioni di brand, siti web, presentazioni, de… | Capacità grafica nativa | Keep |
| `flint-interactions` | Scegli e verifica il comportamento interattivo dei grafici Flint: evidenziazione, brush, zoom, interruttori di legenda, filt… | Capacità grafica nativa | Keep |
| `render-chart` | Orchestra la narrazione visiva esperta su Flint: inquadra l'affermazione, ispeziona i dati, esplora le famil… | Capacità grafica nativa | Keep |
| `ascii-chart` | Renderizza grafici e dashboard compatte come puro ASCII in una griglia monospace: barre, punti, sparkline, istogr… | — | Delta |
| `print-svg-style-guide` | Crea figure SVG di qualità tipografica per libri, rapporti e documenti rivolti ai dirigenti: tela e tipograph… | — | Delta |
| `figure-generator` | Rilascia generatori SVG deterministici scritti a mano per figure di qualità tipografica basate su dataset reali pubblicati d… | — | Delta |
| `svg-banner` | Genera banner SVG 1200x320 per README, piani, note e artefatti di rilascio, usando una configurazione di brand collegabile br… | — | Delta |
| `markdown-mermaid` | Crea diagrammi Mermaid che si renderizzano correttamente in GitHub, VS Code e nei consumatori Mermaid 10+. Applica… | — | Delta |
| `annotate-screenshot` | Aggiungi richiami a un raster che non hai creato tu, usando Pillow, a una risoluzione che resti leggibile. Copre… | Pillow | Delta |
| `render-verify` | Verifica che un artefatto visivo renderizzato dica davvero ciò che doveva dire — aprilo, leggi i suoi erro… | Strumenti browser nativi | Keep |
| `docs-shell` | La shell HTML a pagina singola (index.html + manifest.json alla radice di un repository o in una sottocartella stabile) che… | — | Delta |

### Conversione di documenti

Spostare un documento tra formati senza perdere la sua struttura.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `convert` | Converti un documento tra Markdown, HTML, Word, email e testo semplice usando il bundle corrisponden… | Pandoc | Keep |
| `docx-to-md` | Converti documenti Word (.docx) in Markdown pulito con estrazione delle immagini e pulizia pandoc. Da usare quando… | Pandoc | Keep |
| `html-to-md` | Converti documenti HTML in Markdown pulito tramite pandoc. Da usare quando l'utente chiede di convertire HTML in markd… | Pandoc | Keep |
| `md-to-html` | Converti Markdown in pagine HTML autonome con CSS, immagini e diagrammi Mermaid incorporati. Da usare quando… | Pandoc | Keep |
| `md-to-word` | Converti Markdown con diagrammi Mermaid e illustrazioni SVG in documenti Word professionali. Da usare quando… | Pandoc | Keep |
| `md-to-eml` | Converti Markdown in email RFC 5322 (.eml) con CSS inline e immagini CID. Da usare quando l'utente chiede di… | Pandoc | Delta |
| `md-to-txt` | Elimina la formattazione Markdown e produci testo semplice pulito tramite pandoc. Da usare quando l'utente chiede di convert… | Pandoc | Delta |

### Lavorare sull'agente stesso

Verificare, estendere e consolidare l'agente.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `meditation` | Rivedi gli esiti delle sessioni, raccomanda skill riutilizzabili o automazioni e riconcilia indicazioni di progetto, ha… | — | Keep |
| `compile-brain` | Crea o migliora un'istruzione Markdown, una skill, un prompt o un agente da un file esplicitamente selezionato o… | — | Keep |
| `assess-brain` | Valuta i file brain Markdown attivi in un progetto di agente IA locale o in una sorgente di plugin senza modificarla.… | — | Keep |
| `project-status` | Riporta lo stato del repository del progetto corrente, il lavoro recente, la salute QA del brain (se applicabile) e… | — | Keep |
| `project-capability-authoring` | Crea skill e script locali di progetto testati a partire da lavoro ripetuto dimostrato. Da usare dopo meditation… | — | Keep |
| `token-waste-elimination` | Verifica gli artefatti brain attivi per costo in contesto, indicazioni duplicate, file di routing sovradimensionati e sta… | — | Keep |
| `proactive-awareness` | Applica recupero del contesto tra sessioni, rilevamento del lavoro non committato e instradamento del focus una volta che il comportamento proattivo… | — | Delta |
| `evaluate-before-adopting` | Decidi se un plugin o una skill da un catalogo vale la pena di essere installato. Copre cosa misura e cosa non misura un punteggio di fiducia… | — | Keep |
| `scoped-delegation` | Istruisci i subagenti con confini espliciti, osserva il loro stato reale e verifica gli output prima di unirli — de… | — | Delta |

### Configurazione e piattaforma

Far funzionare le dipendenze dell'assistente e il comportamento della piattaforma.

| Skill | Cosa fa | Richiede | Livello |
| --- | --- | --- | --- |
| `setup-dependencies` | Controlla quali dipendenze opzionali questo plugin può usare, riporta quanto costa ciascuna mancante e insta… | — | Keep |
| `terminal-command-safety` | Procedure di cattura dell'output, comandi bloccati e comportamento dell'host per l'ambiente exec di Muse: reindirizza i lar… | — | Delta |

### Archiviate

Costruite per Copilot/VS Code/Outlook/Replicate senza equivalente Muse; conservate complete per altri host in `archive/host-specific/`.

| Skill | Richiede | Stato |
| --- | --- | --- |
| `replicate-imagery` | Generazione di immagini nativa | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | Strumenti browser nativi | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curatela

Il porting diretto ha portato sessanta skill. Per la v0.2.0 sono state selezionate per
l'adozione in Muse con le discipline di pensiero critico del plugin stesso: audit del
frame (il valore è relativo a ciò che Muse già fa nativamente, non alla
qualità assoluta della skill), gate di materialità (adotta ciò che cambia ciò che l'assistente può
effettivamente fare) e avvocato del diavolo (non adulare il system prompt dell'host
fino a liquidare procedure reali come ridondanti).

- **Keep (29)** — capacità o metodo genuinamente nuovi per Muse; adottate
  senza modifiche.
- **Delta (23)** — si sovrappongono al comportamento nativo di Muse; riscritte come
  skill "Muse delta" ridotte, che conservano solo ciò che Muse non fa nativamente. Ognuna
  conserva il nome della sua directory, il frontmatter `name:`, gli script e i riferimenti,
  e porta una sezione `## Muse delta` che dichiara cosa è nativo, cosa è aggiunto
  e quando caricarla.
- **Archived (8)** — costruite per Copilot/VS Code/Outlook/Replicate senza
  equivalente Muse; conservate complete in `archive/host-specific/` per
  altri host, non per l'adozione in Muse.

La colonna Livello nella tabella sopra contrassegna ogni skill. La motivazione per singola skill
si trova in [PORT-NOTES.md](PORT-NOTES.md#v020-curation).

**Aggiunte dopo la v0.2.0** (ottobre 2026): `github-data-api-push` (ripristinata nel
manifest — la skill era stata rilasciata nel porting ma omessa dal manifest),
`scoped-delegation` e `ai-tell-audit` (con il suo script di variazione delle riformulazioni
`vary-construct.mjs`).

**Allineato alla 0.9.2 della flagship** (novembre 2026, la 0.3.0 di questa edizione):
le release flagship dalla 0.7.0 alla 0.9.2 sono state portate — routing canonico delle skill
e gli script di supporto deterministici, l'aggiornamento Flint 1.0.1 con la
nuova skill `flint-interactions`, le skill `convert`, `render-chart` e
`project-status` (nuove nella flagship dopo il porting originale), le
correzioni di sicurezza dei convertitori della 0.9.1 e i moduli opzionali aggiornati. La macchina specifica dell'host Copilot
(l'installer del plugin, la CI, la distribuzione Mall) resta solo nella flagship; il
registro per singola voce è in [PORT-NOTES.md](PORT-NOTES.md). Il manifest ora
dichiara 61 skill.

## Capacità native invece dei server MCP

L'edizione Copilot forniva tre server MCP — `flint` (grafici), `replicate`
(generazione di immagini), `alex-playwright` (verifica nel browser) — dichiarati in
`plugin.json` e predisposti da `setup-dependencies`. Muse non ha nessun consumatore MCP,
quindi questa edizione non ne dichiara nessuno; le capacità sono native nell'host:

| Edizione Copilot | Edizione Muse |
| --- | --- |
| Server MCP `flint` | Skill grafiche integrate |
| Server MCP `replicate` | Generazione nativa di media/immagini |
| Server MCP `alex-playwright` | Strumenti browser nativi |

La mappatura completa si trova in [docs/muse-capability-map.md](docs/muse-capability-map.md).
Le skill che facevano riferimento ai server portano una nota dell'edizione Muse che punta lì; la
macchina di predisposizione dell'edizione Copilot (gli script di `setup-dependencies`, il
launcher di runtime) è conservata come riferimento.

## Cosa è cambiato rispetto all'edizione Copilot

- **Nessun loader di plugin, nessun passo di installazione.** Le skill sono usate direttamente dalla
  directory `skills/` che l'assistente legge; `plugin.json` conserva i puntatori `skills` e
  `commands` ma elimina `mcpServers`.
- **Le istruzioni sempre attive sono diventate moduli opzionali.** I quindici moduli si sono spostati
  da `instructions/` a `muse-opt-in/` e non vengono mai applicati automaticamente — l'adozione
  è una decisione deliberata dell'utente. Vedi `muse-opt-in/README.md`.
- **I prompt sono pronti per la chat.** I quindici prompt slash-command sono conservati come
  prompt da incollare in conversazione; vedi `prompts/README.md`.
- **Nessun server MCP.** I tre server corrispondono a capacità native di Muse
  ([mappa delle capacità](docs/muse-capability-map.md)).
- **Passaggio di compatibilità delle skill.** Le meccaniche specifiche di Copilot (percorsi di installazione,
  comandi CLI, registrazione MCP per host) sono state neutralizzate o contrassegnate come
  riferimento dell'edizione Copilot; il contenuto intellettuale delle skill è invariato.
- **Curatela v0.2.0.** L'insieme di sessanta skill è stato selezionato per l'adozione in Muse:
  29 mantenute senza modifiche, 23 riscritte come skill "Muse delta" ridotte, 8 archiviate
  in `archive/host-specific/` (vedi [Curatela](#curatela)).
- **Identità.** Il nome in `plugin.json` è `alex-act-one-Muse`, versione `0.5.0`,
  repository `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`. Lo stato resta
  `development`.
- Registro completo delle modifiche: [PORT-NOTES.md](PORT-NOTES.md).

### Mappa delle versioni

Questa edizione ha versioni indipendenti dalla flagship; la tabella registra
quale release flagship ogni release Muse rispecchia, così un numero di versione non viene
mai confrontato direttamente tra repo. Il nome del repo si scrive
`Alex_ACT_ONE_Muse` (Muse, non Claude); l'altra grafia restituisce un 404.

| Edizione Muse | Rispecchia la flagship | Note |
|---|---|---|
| v0.1.0 | v0.3.6 | Il porting diretto all'host Muse |
| v0.2.0 | v0.6.0 | Curatela: 29 mantenute, 23 adattate come delta, 8 archiviate |
| v0.3.0 | v0.9.2 | Flint 1.0.1, sicurezza dei convertitori, helper deterministici |
| v0.4.0 | v0.10.0 | Creative Writing, Flint 1.1.1, contratto di archiviazione degli artefatti, routing dei blocchi di dipendenza |
| v0.5.0 | v0.11.0 | Route per menzione nominativa (Agent Plugins 1.0), skill autonome, documentazione di installazione semplificata |

## Test

```text
node --test
```

La suite gira solo su Node: nessun gestore di pacchetti, nessun framework di test e nessun
`package.json` richiesto.

Affermano le cose che questo README dichiara: che il manifest e i file su
disco concordano in entrambe le direzioni, che le anteprime di attivazione pianificano esattamente ciò che il
manifest dichiara, che ogni skill porta il frontmatter che il suo host legge, che
non ci sono server MCP da registrare e la mappa delle capacità è documentata, che
i conteggi citati sopra sono reali e che nessun link relativo è morto.

I controlli che richiedono un runtime predisposto o PowerShell saltano invece di fallire
dove questi sono assenti, così una copia pulita non segnala in rosso un passo che non le è
mai stato chiesto di eseguire.

I passi di rilascio e i fallimenti che li hanno motivati sono nella
[checklist di rilascio](RELEASE-CHECKLIST.md).

## Cosa viene dopo

Vedi la [roadmap](ROADMAP.md).

## Licenza

MIT — Fabio Correa. Vedi [LICENSE](LICENSE).
