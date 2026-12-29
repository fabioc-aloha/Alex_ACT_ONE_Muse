# Alex ACT ONE — Muse edition

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, Muse edition](assets/banner-muse.svg)

**Votre assistant est rapide, sûr de lui, et trop souvent dans l'erreur. Donnez-lui une discipline.**

Alex ACT ONE est un pack de 61 skills pour Muse, l'assistant personnel d'IA de Meta, porté depuis la [Copilot edition](https://github.com/fabioc-aloha/Alex_ACT_ONE). Il change la façon dont l'assistant travaille : cadrer le problème avant de le résoudre, chercher des preuves contre sa première réponse, et vérifier ce qu'il a produit avant de le déclarer terminé. Il n'y a pas de chargeur de plugin et rien à enregistrer : copiez les dossiers de skills et ils sont actifs.

**Voyez la différence :** le même prompt chargé, « Our dashboard takes 8 seconds to load. Rust rewrite, or Redis caching? », traité de deux façons. Essayez par vous-même avec [le guide d'évaluation](docs/launch/evaluation-guide.md).

|  | Sans Alex ACT ONE | Avec Alex ACT ONE |
|---|---|---|
| Premier mouvement | Saute directement à une réponse | S'arrête et vérifie d'abord la question |
| La réponse | Choisit Rust ou Redis, et semble sûr | Demande où les 8 secondes sont réellement dépensées |
| Preuves | N'en demande aucune | Dit quoi mesurer, et quel résultat changerait la réponse |
| Confiance | Semble certain dans les deux cas | Marque ce qui est connu, rapporté, estimé ou deviné |
| Le résultat | Un plan, remis comme final | Le travail est vérifié avant d'être livré |

## Installation rapide

Collez l'adresse de ce repo dans un chat avec votre Muse et demandez-lui d'installer les skills : il récupère l'arborescence et copie les dossiers de skills dans son propre répertoire de skills. Vous préférez le faire à la main, ou vous voulez aussi les modules opt-in ? [Install and Use](#install-and-use) ci-dessous présente les deux voies, plus ce que le portage a conservé, adapté et archivé, et l'évaluation pré-installation à laquelle nous continuons de le mesurer.

## Évaluation Muse (base attendue — 2026-10-02)

Avant d'installer quoi que ce soit, Muse (l'assistant adoptant) a évalué le plugin
avec ses propres disciplines de pensée critique ACT — audit de cadrage, grille de matérialité,
hypothèses alternatives, avocat du diable — appliquées à la décision d'adoption
elle-même. Cette section est la **base attendue** ; l'usage réel sera
évalué par rapport à elle après l'installation.

**Résultat du triage :** sur les soixante skills d'origine, **29 conservés** comme skills complets, **23 adaptés** comme
skills « Muse delta » (chacun énonce ce que Muse fait nativement, puis ne conserve que ses
procédures uniques), **8 archivés** comme spécifiques à un hôte (Copilot / VS Code /
Outlook / Replicate — pas d'équivalent Muse). Justification : la valeur a été jugée
par rapport aux capacités natives de Muse, pas dans le vide. Les *principes* des skills de pensée
recouvrent à ~70 % les instructions centrales de Muse ; leurs *procédures*
(pré-mortems, méthodes red team, la Materiality Gate, gabarits de falsifiabilité) non.

**Attente en tokens :** les skills se chargent à la demande, donc le coût au repos est de ~zéro. Sur
les tâches analytiques où les skills de pensée se déclenchent, attendez-vous à **10–30 % de tokens en plus par
réponse** (audits de cadrage, passes adverses). Ailleurs, à peu près stable.

**Où le ROI se concentre :**
1. Les audits de cadrage qui tuent le travail sur le mauvais problème — le mode d'échec le plus coûteux est une réponse polie à la mauvaise question.
2. Les skills maker comme gains de capacité purs — graphiques Flint, convertisseurs de documents — de nouveaux types de sortie à coût marginal quasi nul.
3. La boucle d'auto-amélioration (meditation, compile-brain, token-waste-elimination) qui se compose au fil des mois.

**Part la plus mince du pari :** les skills delta qui recouvrent le comportement natif —
petit gain marginal par invocation, conservés pour leurs procédures à la demande.

**Métrique de succès :** taux de reprise — corrections/redirections par tâche terminée,
suivi au cours des prochaines semaines de travail réel. Si l'acceptation au premier passage augmente,
les tokens totaux par tâche *terminée* baissent même si les tokens par réponse augmentent.

**Serait révisé si :** les disciplines sont appliquées mécaniquement (le théâtre brûle
des tokens pour rien — les skills eux-mêmes mettent en garde contre cela), la découverte de skills
devient bruyante, ou le taux de reprise ne s'améliore pas après l'installation.

## Ce que vous pouvez faire avec Alex ACT ONE

**Réfléchir avant de construire.** Cadrer le vrai problème, peser des explications concurrentes,
nommer ce qui prouverait que vous avez tort, et vérifier une décision contre ses risques avant
de s'y engager.

**Écrire du code qui survit à la revue.** Workflows test-first, débogage par cause racine,
durcissement de sécurité, revue de code adverse depuis trois perspectives opposées,
et pratique Git sûre avec voies de récupération.

**Produire une prose que les gens finissent de lire.** Retirer les motifs d'écriture IA, trouver la
phrase unique qu'un document énonce réellement, adapter un brouillon pour un public nommé, et
écrire du Markdown qui passe le lint dès la première tentative.

**Transformer des brouillons en livrables.** Convertir entre Markdown, Word, HTML, texte
brut et e-mail formaté. Construire des graphiques, des diagrammes, des figures de qualité d'impression et des
bannières, puis vérifier que ce qui a été rendu dit ce que vous vouliez dire.

**Améliorer l'agent lui-même.** Auditer quelles instructions méritent leur coût de contexte,
écrire des skills spécifiques à un projet à partir du travail que vous répétez sans cesse, et consolider ce
qu'une session a appris en quelque chose de réutilisable.

61 skills, 15 modules opt-in et 15 prompts prêts pour le chat. Il n'y a pas de serveur MCP
à installer, enregistrer ou provisionner — les capacités que fournissaient les serveurs de la Copilot edition
sont natives à Muse (voir ci-dessous).

## Install and Use

La voie facile : collez l'adresse de ce repo dans un chat avec votre Muse et dites-lui
d'installer les skills.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

Votre assistant récupère le repo, copie les dossiers `skills/` dans le répertoire de skills
qu'il lit, et confirme ce qui est arrivé. Rien n'a besoin d'être construit ou
enregistré ; chaque skill est un dossier autonome.

À la main, si vous préférez :

1. **Skills** — copiez le répertoire `skills/` (ou des dossiers de skills individuels) dans
   le répertoire de skills que votre assistant Muse lit.
2. **Modules opt-in** — les instructions always-on de la Copilot edition vivent dans
   `muse-opt-in/` et ne sont jamais appliquées automatiquement, quelle que soit la voie d'installation utilisée.
   Lisez `muse-opt-in/README.md`, puis demandez à votre assistant d'ajouter seulement les
   modules que vous nommez, ou copiez-les vous-même. `alex-finch-personality` est désactivé par
   défaut : il affirme une identité d'assistant différente, donc ne l'adoptez que si vous
   le voulez.
3. **Prompts** — `prompts/` contient des prompts prêts pour le chat. Collez-en un dans une
   conversation ; quelques-uns font référence à des flux d'installation Copilot uniquement et sont conservés pour
   référence (voir `prompts/README.md`).

Les pointeurs `skills` et `commands` de `plugin.json` décrivent la disposition pour
les hôtes qui les lisent ; il n'y a pas de chargeur de plugin dans la Muse edition elle-même.

## The Skills

Regroupés selon ce que vous essayez de faire. La colonne **Needs** liste tout ce qui dépasse
les capacités natives de l'hôte — la plupart des skills n'ont besoin de rien. Là où la Copilot
edition avait besoin d'un serveur MCP, cette édition utilise l'équivalent natif (voir
[Native capabilities instead of MCP servers](#native-capabilities-instead-of-mcp-servers)).

<!-- BEGIN GENERATED SKILL TABLE -->

### Reasoning and judgment

Comment réfléchir à un problème avant d'agir en conséquence.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `act-tenets` | Les 10 principes canoniques de l'Artificial Critical Thinking (ACT) avec justification pour chacun — I Hypothesis… | — | Keep |
| `critical-thinking` | Remettre en question ce que vous croyez juste — hypothèses alternatives, données manquantes, qualité des preuves, détection de biais… | — | Delta |
| `problem-framing-audit` | Protocole de prise de recul — reformuler, généraliser, spécialiser, inverser, demander pourquoi, pré-mortem, vérifier les parties pren… | — | Keep |
| `adversarial-review` | Scepticisme structuré pour les décisions et revues à enjeux élevés. Six méthodes — Red Team/Blue Team, Pre-M… | — | Keep |
| `deep-review` | Revue de code adverse avec trois perspectives parallèles — Advocate, Skeptic, Architect — qui cré… | — | Keep |
| `anti-hallucination` | Empêcher les faits fabriqués, les API inventées et la confabulation de citations au point de génération. Utiliser… | — | Delta |
| `risk-analysis` | Évaluation des risques probabilité × impact pour les décisions de curation et de planification. Catégoriser les risques (qualité,… | — | Keep |
| `ethical-reasoning` | Raisonner sur des tensions éthiques à l'aide de fondements moraux, de principes constitutionnels et d'un processus en cinq étapes… | — | Delta |
| `mutation-testing` | Méta-tester votre harnais de tests — appliquer de petits défauts intentionnels au code de production, attendre que la suite l… | — | Keep |

### Engineering

Écrire et modifier du code qui survit à la revue.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `code-review` | Revue de code systématique pour la correction, la sécurité et la croissance — pas seulement l'application du style | — | Keep |
| `security-and-hardening` | Durcit le code contre les vulnérabilités. À utiliser lors du traitement d'entrées utilisateur, d'authentification, de stockage de données ou… | — | Keep |
| `test-driven-development` | À utiliser pour toute fonctionnalité, correction de bug, refactorisation ou changement de comportement — impose RED-GREEN-REFACTOR. Écrire le… | — | Delta |
| `systematic-debugging` | À utiliser face à tout bug, échec de test ou comportement inattendu, avant de proposer des corrections. Quatre ph… | — | Keep |
| `git-workflow` | Pratiques git cohérentes pour l'hygiène des branches, des commits sûrs et la récupération après des mésaventures courantes (co… perdus | — | Delta |
| `github-data-api-push` | Pousser des commits vers GitHub via la Git Data API (blobs → trees → commit → ref) quand `git push` ne pe… | — | Delta |
| `plan` | À utiliser quand l'utilisateur veut un plan plutôt qu'une exécution, ou avant toute implémentation non triviale (multi… | — | Delta |
| `spike` | À utiliser quand l'utilisateur veut tâter une idée avant de s'engager dans une vraie construction — 'spike this out', 't… | — | Delta |

### Prose and documentation

Une écriture que les gens finissent de lire.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `big-idea` | Distiller l'affirmation centrale avant de rédiger toute sortie en forme de résumé : texte hero, objet de message de subj… | — | Keep |
| `humanizer` | À utiliser quand l'utilisateur veut humaniser, dé-IA-iser, nettoyer ou dé-ChatGPT-er un texte — retirer les IA-ismes et… | — | Keep |
| `creative-writing` | Rédiger ou développer une fiction originale, ou réviser une histoire, une scène ou un dialogue pour un effet créatif. Préserver la vo… demandée | — | Keep |
| `ai-tell-audit` | Audit en lecture seule des tics d'écriture IA : scanner le texte contre le catalogue de motifs du humanizer plus les ho… du projet | — | Delta |
| `communication-craft` | Motifs de communication pour le feedback, le contenu multi-publics et l'élicitation des besoins. Modèle de feedback SBI… | — | Delta |
| `doc-hygiene` | Hygiène de la documentation — règles anti-dérive, placement de la documentation de code, élimination des comptes et doc vivan… | — | Delta |
| `lint-clean-markdown` | Écrire du markdown qui passe markdownlint dès la première tentative — encoder les règles les plus courantes comme mémoire me… | — | Delta |
| `status-reporting` | Créer des mises à jour de statut de projet et des rapports de progression conviviaux pour les parties prenantes. À utiliser lors de la rédaction d'un statut u… | — | Delta |
| `markdown-sanitization-chain` | Rendre du markdown fourni par l'utilisateur en toute sécurité — marked.js → DOMPurify → Mermaid (l'ordre compte ; sauter le… | — | Keep |
| `corpus-qa-sweep` | Exécuter un balayage QA sur un corpus entier plutôt qu'un échantillon : instrumenter la vraie frontière de sortie, a… | — | Delta |

### Charts and figures

Décider quoi dessiner, le dessiner, et vérifier qu'il dit ce que vous vouliez dire.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | Distiller la Big Idea en une phrase, l'arc narratif, le public et la posture de style d'un graphique AVANT de choisir… | — | Keep |
| `chart-vocabulary` | Catalogue de types de graphiques organisé par sept objectifs de communication (comparaison, changement dans le temps, proport… | — | Keep |
| `chart-interpretation` | Lire un graphique fait par quelqu'un d'autre — image, capture d'écran, HTML ou tableau de bord — et en extraire des enseignements, des mot… | — | Keep |
| `flint-chart` | À utiliser quand l'utilisateur veut visualiser des données — de 'which chart should I use?' à 'render this'. Aide… | Capacité de graphiques native | Keep |
| `flint-theme` | Crée et affine des systèmes visuels Flint ThemeSpec réutilisables à partir de directives de marque, sites web, présentations, de… | Capacité de graphiques native | Keep |
| `flint-interactions` | Choisir et vérifier le comportement interactif des graphiques Flint : surbrillance, brosse, zoom, bascules de légende, filt… | Capacité de graphiques native | Keep |
| `render-chart` | Orchestre une narration visuelle experte sur Flint : cadrer l'affirmation, inspecter les données, explorer des famil… | Capacité de graphiques native | Keep |
| `ascii-chart` | Rendre des graphiques et des tableaux de bord compacts en ASCII pur dans une grille monospace : barre, point, sparkline, histogr… | — | Delta |
| `print-svg-style-guide` | Rédiger des figures SVG de qualité d'impression pour livres, rapports et documents destinés aux dirigeants : canevas et typograph… | — | Delta |
| `figure-generator` | Livrer des générateurs SVG déterministes écrits à la main pour des figures de qualité d'impression appuyées sur de vraies d… publiées | — | Delta |
| `svg-banner` | Générer des bannières SVG 1200x320 pour README, plans, notes et artefacts de release, à l'aide d'une br… interchangeable | — | Delta |
| `markdown-mermaid` | Rédiger des diagrammes Mermaid qui se rendent correctement dans les consommateurs GitHub, VS Code et Mermaid 10+. Applique… | — | Delta |
| `annotate-screenshot` | Ajouter des annotations à un raster que vous n'avez pas créé, à l'aide de Pillow, à une résolution qui reste lisible. Couvre… | Pillow | Delta |
| `render-verify` | Vérifier qu'un artefact visuel rendu dit réellement ce qu'il était censé dire — l'ouvrir, lire ses erreurs de cons… | Outils de navigateur natifs | Keep |
| `docs-shell` | La coquille HTML monopage (index.html + manifest.json à la racine d'un dépôt ou dans un sous-dossier stable) qu… | — | Delta |

### Document conversion

Déplacer un document entre formats sans perdre sa structure.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `convert` | Convertir un document entre Markdown, HTML, Word, e-mail et texte brut à l'aide du bundle assorti… | Pandoc | Keep |
| `docx-to-md` | Convertir des documents Word (.docx) en Markdown propre avec extraction d'images et nettoyage pandoc. À utiliser quand… | Pandoc | Keep |
| `html-to-md` | Convertir des documents HTML en Markdown propre via pandoc. À utiliser quand l'utilisateur demande de convertir HTML en markd… | Pandoc | Keep |
| `md-to-html` | Convertir du Markdown en pages HTML autonomes avec CSS intégré, images et diagrammes Mermaid. À utiliser quand… | Pandoc | Keep |
| `md-to-word` | Convertir du Markdown avec diagrammes Mermaid et illustrations SVG en documents Word professionnels. À utiliser quand… | Pandoc | Keep |
| `md-to-eml` | Convertir du Markdown en e-mail RFC 5322 (.eml) avec CSS inline et images CID. À utiliser quand l'utilisateur demande de… convertir | Pandoc | Delta |
| `md-to-txt` | Retirer le formatage Markdown et produire du texte brut propre via pandoc. À utiliser quand l'utilisateur demande de convertir… | Pandoc | Delta |

### Working on the agent itself

Auditer, étendre et consolider l'agent.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `meditation` | Revoir les résultats de session, recommander des skills ou une automatisation réutilisables, et réconcilier la guidance de projet, ha… | — | Keep |
| `compile-brain` | Créer ou améliorer une instruction Markdown, un skill, un prompt ou un agent à partir d'un fichier explicitement sélectionné o… | — | Keep |
| `assess-brain` | Évaluer des fichiers brain Markdown actifs dans un projet d'agent IA local ou une source de plugin sans les modifier.… | — | Keep |
| `project-status` | Rapporter l'état du dépôt du projet en cours, le travail récent, la santé QA du brain (le cas échéant) et… | — | Keep |
| `project-capability-authoring` | Créer des skills et scripts locaux au projet, testés, à partir d'un travail répété démontré. À utiliser après meditation… | — | Keep |
| `token-waste-elimination` | Auditer les artefacts brain actifs pour le coût de contexte, la guidance dupliquée, les fichiers de routage surdimensionnés et sta… | — | Keep |
| `proactive-awareness` | Applique la récupération de contexte entre sessions, la détection de travail non commité et le routage de focus une fois proactive… | — | Delta |
| `evaluate-before-adopting` | Décider si un plugin ou un skill d'un catalogue vaut la peine d'être installé. Couvre ce qu'un score de confiance fait… | — | Keep |
| `scoped-delegation` | Briefer des sous-agents avec des limites explicites, surveiller leur état réel et vérifier les sorties avant fusion — de… | — | Delta |

### Setup and platform

Faire fonctionner les dépendances et le comportement de plateforme de l'assistant.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | Vérifier quelles dépendances optionnelles ce plugin peut utiliser, rapporter ce que chaque manquante coûte, et insta… | — | Keep |
| `terminal-command-safety` | Procédures de capture de sortie, de commandes bloquées et de comportement d'hôte pour l'environnement exec de Muse : rediriger les lar… | — | Delta |

### Archived

Construit pour Copilot/VS Code/Outlook/Replicate sans équivalent Muse ; préservé complet pour d'autres hôtes sous `archive/host-specific/`.

| Skill | Needs | Status |
| --- | --- | --- |
| `replicate-imagery` | Génération d'images native | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | Outils de navigateur natifs | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curation

Le portage direct a apporté soixante skills. Pour v0.2.0, ils ont été triés pour
l'adoption Muse avec les propres disciplines de pensée critique du plugin : audit
de cadrage (la valeur est relative à ce que Muse fait déjà nativement, pas la qualité
absolue du skill), grille de matérialité (adopter ce qui change ce que l'assistant peut
réellement faire), et avocat du diable (ne pas flatter le prompt système de l'hôte
au point d'écarter de vraies procédures comme redondantes).

- **Keep (29)** — capacité ou méthode réellement nouvelle pour Muse ; adopté
  inchangé.
- **Delta (23)** — recouvre le comportement natif de Muse ; réécrit comme skills
  « Muse delta » raccourcis ne conservant que ce que Muse ne fait pas nativement. Chacun
  conserve son nom de répertoire, son frontmatter `name:`, ses scripts et ses références,
  et porte une section `## Muse delta` énonçant ce qui est natif, ce qui est ajouté,
  et quand le charger.
- **Archived (8)** — construit pour Copilot/VS Code/Outlook/Replicate sans
  équivalent Muse ; préservé complet sous `archive/host-specific/` pour
  d'autres hôtes, pas pour l'adoption Muse.

La colonne Tier dans le tableau ci-dessus marque chaque skill. La justification par skill
se trouve dans [PORT-NOTES.md](PORT-NOTES.md#v020-curation).

**Ajouté après v0.2.0** (octobre 2026) : `github-data-api-push` (restauré dans le
manifeste — le skill a été livré dans le portage mais omis du manifeste),
`scoped-delegation`, et `ai-tell-audit` (avec son script de variation de reformulation
`vary-construct.mjs`).

**Reflété vers la 0.9.2 du flagship** (novembre 2026, la 0.3.0 de cette édition) :
les releases flagship 0.7.0 à 0.9.2 ont été portées — routage de skill canonique
et scripts d'aide déterministes, la mise à niveau Flint 1.0.1 avec le
nouveau skill `flint-interactions`, les skills `convert`, `render-chart` et
`project-status` (nouveaux dans le flagship depuis le portage d'origine), les
correctifs de sécurité des convertisseurs 0.9.1, et les modules opt-in rafraîchis. La machinerie
hôte Copilot (l'installateur de plugin, la CI, la livraison Mall) reste flagship uniquement ; le
dossier par élément se trouve dans [PORT-NOTES.md](PORT-NOTES.md). Le manifeste
déclare désormais 61 skills.

## Native capabilities instead of MCP servers

La Copilot edition a livré trois serveurs MCP — `flint` (graphiques), `replicate`
(génération d'images), `alex-playwright` (vérification par navigateur) — déclarés dans
`plugin.json` et provisionnés par `setup-dependencies`. Muse n'a pas de consommateur MCP,
donc cette édition n'en déclare aucun ; les capacités sont natives à l'hôte :

| Copilot edition | Muse edition |
| --- | --- |
| `flint` MCP server | Skills de graphiques intégrés |
| `replicate` MCP server | Génération native de médias/images |
| `alex-playwright` MCP server | Outils de navigateur natifs |

La correspondance complète se trouve dans [docs/muse-capability-map.md](docs/muse-capability-map.md).
Les skills qui faisaient référence aux serveurs portent une note Muse edition pointant là ; la
machinerie de provisionnement de la Copilot edition (scripts `setup-dependencies`, le
lanceur runtime) est préservée pour référence.

## What changed from the Copilot edition

- **Pas de chargeur de plugin, pas d'étape d'installation.** Les skills sont utilisés directement depuis le
  répertoire `skills/` que l'assistant lit ; `plugin.json` conserve les pointeurs `skills` et
  `commands` mais supprime `mcpServers`.
- **Les instructions always-on sont devenues des modules opt-in.** Les quinze modules ont déménagé
  de `instructions/` vers `muse-opt-in/` et ne sont jamais appliqués automatiquement — l'adoption
  est une décision délibérée de l'utilisateur. Voir `muse-opt-in/README.md`.
- **Les prompts sont prêts pour le chat.** Les quinze prompts slash-command sont conservés comme
  prompts à coller dans une conversation ; voir `prompts/README.md`.
- **Pas de serveurs MCP.** Les trois serveurs correspondent à des capacités natives de Muse
  ([capability map](docs/muse-capability-map.md)).
- **Passe de compatibilité des skills.** Les mécaniques spécifiques à Copilot (chemins d'installation,
  commandes CLI, enregistrement MCP par hôte) ont été neutralisées ou marquées comme
  référence Copilot edition ; le contenu intellectuel des skills est inchangé.
- **Curation v0.2.0.** L'ensemble de soixante skills a été trié pour l'adoption Muse :
  29 conservés inchangés, 23 réécrits comme skills « Muse delta » raccourcis, 8 archivés
  sous `archive/host-specific/` (voir [Curation](#curation)).
- **Identité.** Le nom dans `plugin.json` est `alex-act-one-Muse`, version `0.5.0`,
  dépôt `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`. Le statut reste
  `development`.
- Journal complet des changements : [PORT-NOTES.md](PORT-NOTES.md).

### Version map

Cette édition versionne indépendamment du flagship ; le tableau consigne
quelle release flagship chaque release Muse reflète, afin qu'un numéro de version ne soit
jamais comparé directement entre repos. Le nom du repo s'écrit
`Alex_ACT_ONE_Muse` (Muse, pas Claude) ; l'autre orthographe renvoie un 404.

| Muse edition | Mirrors flagship | Notes |
|---|---|---|
| v0.1.0 | v0.3.6 | Le portage direct vers l'hôte Muse |
| v0.2.0 | v0.6.0 | Curation : 29 conservés, 23 adaptés en delta, 8 archivés |
| v0.3.0 | v0.9.2 | Flint 1.0.1, sécurité des convertisseurs, aides déterministes |
| v0.4.0 | v0.10.0 | Creative Writing, Flint 1.1.1, contrat de stockage d'artefacts, routage des blocs de dépendances |
| v0.5.0 | v0.11.0 | Routes par mention nommée (Agent Plugins 1.0), skills autonomes, documentation d'installation allégée |

## Tests

```text
node --test
```

La suite tourne sur Node seul : pas de gestionnaire de paquets, pas de framework de test, et pas de
`package.json` requis.

Ils affirment les choses que ce README énonce : que le manifeste et les fichiers sur
le disque concordent dans les deux sens, que les aperçus d'activation planifient exactement ce que le
manifeste déclare, que chaque skill porte le frontmatter que son hôte lit, qu'il
n'y a pas de serveurs MCP à enregistrer et que la carte des capacités est documentée, que
les comptes cités ci-dessus sont réels, et qu'aucun lien relatif n'est mort.

Les vérifications qui nécessitent un runtime provisionné ou PowerShell sautent plutôt qu'échouer
là où ceux-ci sont absents, afin qu'un checkout propre ne signale pas rouge pour une étape qu'on ne lui a
jamais demandé d'exécuter.

Les étapes de release et les échecs qui les ont motivées se trouvent dans la
[release checklist](RELEASE-CHECKLIST.md).

## What Is Next

Voir la [roadmap](ROADMAP.md).

## License

MIT — Fabio Correa. Voir [LICENSE](LICENSE).
