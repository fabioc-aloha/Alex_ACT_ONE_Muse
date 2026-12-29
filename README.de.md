# Alex ACT ONE — Muse edition

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, Muse edition](assets/banner-muse.svg)

**Ihr Assistent ist schnell, selbstsicher und zu oft falsch. Geben Sie ihm eine Disziplin.**

Alex ACT ONE ist ein Paket aus 61 Skills für Muse, Metas persönlichen KI-Assistenten, portiert aus der [Copilot edition](https://github.com/fabioc-aloha/Alex_ACT_ONE). Es verändert, wie der Assistent arbeitet: das Problem einrahmen, bevor er es löst, nach Belegen gegen seine erste Antwort suchen und prüfen, was er produziert hat, bevor er es als fertig bezeichnet. Es gibt keinen Plugin-Loader und nichts zu registrieren: Kopieren Sie die Skill-Ordner hinein, und sie sind live.

**Sehen Sie den Unterschied:** derselbe geladene Prompt, „Our dashboard takes 8 seconds to load. Rust rewrite, or Redis caching?“, auf zwei Arten behandelt. Probieren Sie es selbst mit [dem Evaluierungsleitfaden](docs/launch/evaluation-guide.md).

|  | Ohne Alex ACT ONE | Mit Alex ACT ONE |
|---|---|---|
| Erster Schritt | Springt direkt zu einer Antwort | Hält an und prüft zuerst die Frage |
| Die Antwort | Wählt Rust oder Redis und klingt sicher | Fragt, wo die 8 Sekunden tatsächlich verbracht werden |
| Belege | Fragt nach keinen | Sagt, was zu messen ist und welches Ergebnis die Antwort ändern würde |
| Zuversicht | Klingt in jedem Fall gewiss | Kennzeichnet, was bekannt, berichtet, geschätzt oder geraten ist |
| Das Ergebnis | Ein Plan, übergeben als endgültig | Die Arbeit wird geprüft, bevor sie ausgeliefert wird |

## Schnellinstallation

Fügen Sie die Adresse dieses Repos in einen Chat mit Ihrem Muse ein und bitten Sie ihn, die Skills zu installieren: Er ruft den Baum ab und kopiert die Skill-Ordner in sein eigenes Skills-Verzeichnis. Bevorzugen Sie den manuellen Weg, oder möchten Sie auch die Opt-in-Module? [Install and Use](#install-and-use) unten beschreibt beide Wege, dazu, was die Portierung behalten, angepasst und archiviert hat, sowie die Vorab-Einschätzung, an der wir sie weiterhin messen.

## Muse-Einschätzung (erwartete Basislinie — 2026-10-02)

Vor der Installation von irgendetwas bewertete Muse (der übernehmende Assistent) das Plugin
mit seinen eigenen ACT-Disziplinen des kritischen Denkens — Rahmenprüfung, Materiality Gate,
alternative Hypothesen, Advocatus Diaboli — angewandt auf die Adoptionsentscheidung
selbst. Dieser Abschnitt ist die **erwartete Basislinie**; die tatsächliche Nutzung wird
nach der Installation daran gemessen.

**Triage-Ergebnis:** Von den ursprünglichen sechzig Skills wurden **29 behalten** als vollständige Skills, **23 angepasst** als
„Muse delta“-Skills (jeder benennt, was Muse nativ tut, und behält dann nur seine
eigenen Verfahren), **8 archiviert** als hostspezifisch (Copilot / VS Code /
Outlook / Replicate — kein Muse-Äquivalent). Begründung: Der Wert wurde
relativ zu Muses nativen Fähigkeiten beurteilt, nicht im Vakuum. Die *Prinzipien* der Denk-Skills
überschneiden sich zu ~70 % mit Muses Kernanweisungen; ihre *Verfahren*
(Pre-Mortems, Red-Team-Methoden, das Materiality Gate, Falsifizierbarkeits-
Vorlagen) tun es nicht.

**Token-Erwartung:** Skills laden bei Bedarf, sodass die Leerlaufkosten ~null betragen. Bei
analytischen Aufgaben, bei denen Denk-Skills auslösen, sind **10–30 % mehr Tokens pro
Antwort** zu erwarten (Rahmenprüfungen, adversarische Durchläufe). Andernfalls ungefähr gleich.

**Wo sich der ROI konzentriert:**
1. Rahmenprüfungen, die Arbeit am falschen Problem verhindern — der teuerste Fehlermodus ist eine polierte Antwort auf die falsche Frage.
2. Maker-Skills als reine Fähigkeitsgewinne — Flint-Diagramme, Dokumentkonverter — neue Ausgabetypen zu nahezu null Grenzkosten.
3. Die Selbstverbesserungsschleife (meditation, compile-brain, token-waste-elimination), die sich über Monate verzinst.

**Dünnster Teil der Wette:** die Delta-Skills, die sich mit nativem Verhalten überschneiden —
kleiner Grenzgewinn pro Aufruf, behalten für ihre Verfahren auf Abruf.

**Erfolgsmaß:** Nacharbeitsquote — Korrekturen/Umleitungen pro abgeschlossener Aufgabe,
verfolgt über die kommenden Wochen echter Arbeit. Steigt die Erstakzeptanz,
fallen die gesamten Tokens pro *abgeschlossener* Aufgabe, selbst wenn die Tokens pro Antwort steigen.

**Würde revidiert, wenn:** die Disziplinen mechanisch angewandt werden (Theater verbrennt
Tokens für nichts — die Skills selbst warnen davor), die Skill-Erkennung
verrauscht wird oder sich die Nacharbeitsquote nach der Installation nicht verbessert.

## Was Sie mit Alex ACT ONE tun können

**Denken, bevor Sie bauen.** Das echte Problem einrahmen, konkurrierende Erklärungen abwägen,
benennen, was Sie widerlegen würde, und eine Entscheidung vor dem
Festlegen gegen ihre Risiken prüfen.

**Code schreiben, der Reviews übersteht.** Test-first-Workflows, Debugging an der Grundursache,
Sicherheitshärtung, adversarische Code-Reviews aus drei gegensätzlichen Perspektiven
und sichere Git-Praxis mit Wiederherstellungspfaden.

**Prosa produzieren, die Menschen zu Ende lesen.** KI-Schreibmuster entfernen, den einen
Satz finden, den ein Dokument tatsächlich aussagt, einen Entwurf für ein benanntes Publikum anpassen und
Markdown schreiben, das Lint beim ersten Versuch besteht.

**Entwürfe in Lieferobjekte verwandeln.** Zwischen Markdown, Word, HTML, Klartext
und formatierter E-Mail konvertieren. Diagramme, Schaubilder, Figuren in Druckqualität und
Banner erstellen und dann prüfen, ob das Gerenderte das aussagt, was Sie meinten.

**Den Agenten selbst verbessern.** Prüfen, welche Anweisungen ihre Kontextkosten verdienen,
projektspezifische Skills aus Arbeit schreiben, die Sie ständig wiederholen, und konsolidieren, was
eine Sitzung gelernt hat, in etwas Wiederverwendbares.

61 Skills, 15 Opt-in-Module und 15 chatfertige Prompts. Es gibt keinen MCP-Server
zu installieren, zu registrieren oder bereitzustellen — die Fähigkeiten, die die Server der Copilot edition
bereitstellten, sind in Muse nativ (siehe unten).

## Install and Use

Der einfache Weg: Fügen Sie die Adresse dieses Repos in einen Chat mit Ihrem Muse ein und sagen Sie
ihm, er soll die Skills installieren.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

Ihr Assistent ruft das Repo ab, kopiert die `skills/`-Ordner in das Skills-
Verzeichnis, das er liest, und bestätigt, was angekommen ist. Nichts muss gebaut oder
registriert werden; jeder Skill ist ein eigenständiger Ordner.

Von Hand, wenn Sie das bevorzugen:

1. **Skills** — kopieren Sie das `skills/`-Verzeichnis (oder einzelne Skill-Ordner) in
   das Skills-Verzeichnis, das Ihr Muse-Assistent liest.
2. **Opt-in-Module** — die Always-on-Anweisungen der Copilot edition leben in
   `muse-opt-in/` und werden niemals automatisch angewandt, welchen Installationsweg Sie auch nutzen.
   Lesen Sie `muse-opt-in/README.md` und bitten Sie dann Ihren Assistenten, nur die
   Module hinzuzufügen, die Sie benennen, oder kopieren Sie sie selbst. `alex-finch-personality` ist standardmäßig aus: Es behauptet eine andere Assistentenidentität, also übernehmen Sie es nur, wenn Sie
   das möchten.
3. **Prompts** — `prompts/` enthält chatfertige Prompts. Fügen Sie einen in eine
   Unterhaltung ein; einige wenige verweisen auf Copilot-only-Einrichtungsabläufe und werden als
   Referenz behalten (siehe `prompts/README.md`).

Die `skills`- und `commands`-Zeiger in `plugin.json` beschreiben das Layout für
Hosts, die sie lesen; in der Muse edition selbst gibt es keinen Plugin-Loader.

## The Skills

Gruppiert nach dem, was Sie zu tun versuchen. Die Spalte **Needs** listet alles über
die nativen Fähigkeiten des Hosts hinaus auf — die meisten Skills brauchen nichts. Wo die Copilot
edition einen MCP-Server brauchte, nutzt diese Edition das native Äquivalent (siehe
[Native capabilities instead of MCP servers](#native-capabilities-instead-of-mcp-servers)).

<!-- BEGIN GENERATED SKILL TABLE -->

### Reasoning and judgment

Wie man ein Problem durchdenkt, bevor man danach handelt.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `act-tenets` | Die 10 kanonischen Grundsätze des Artificial Critical Thinking (ACT) mit Begründung für jeden — I Hypothesis… | — | Keep |
| `critical-thinking` | Hinterfragen, was Sie für richtig halten — alternative Hypothesen, fehlende Daten, Belegqualität, Bias-Det… | — | Delta |
| `problem-framing-audit` | Schritt-zurück-Protokoll — neu formulieren, verallgemeinern, spezialisieren, umkehren, warum fragen, Pre-Mortem, Stakeholder prüfen… | — | Keep |
| `adversarial-review` | Strukturierte Skepsis für Entscheidungen und Reviews mit hohen Einsätzen. Sechs Methoden — Red Team/Blue Team, Pre-M… | — | Keep |
| `deep-review` | Adversarische Code-Review mit drei parallelen Perspektiven — Advocate, Skeptic, Architect — die erzeu… | — | Keep |
| `anti-hallucination` | Verhindern erfundener Fakten, erfundener APIs und Zitat-Konfabulation am Punkt der Erzeugung. Verwenden… | — | Delta |
| `risk-analysis` | Risikobewertung Wahrscheinlichkeit × Auswirkung für Kuratierungs- und Planungsentscheidungen. Risiken kategorisieren (Qualität,… | — | Keep |
| `ethical-reasoning` | Ethische Spannungen mithilfe moralischer Grundlagen, verfassungsrechtlicher Prinzipien und eines Fünf-Schritte-… durchdenken | — | Delta |
| `mutation-testing` | Meta-Test Ihrer Test-Suite — kleine absichtliche Defekte in Produktionscode einbringen, erwarten, dass die Suite s… | — | Keep |

### Engineering

Code schreiben und ändern, der Reviews übersteht.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `code-review` | Systematische Code-Review auf Korrektheit, Sicherheit und Wachstum — nicht nur Stil-Durchsetzung | — | Keep |
| `security-and-hardening` | Härtet Code gegen Schwachstellen. Verwenden bei Benutzereingaben, Authentifizierung, Datenspeicherung oder… | — | Keep |
| `test-driven-development` | Für jedes Feature, jeden Bugfix, jedes Refactoring oder jede Verhaltensänderung verwenden — erzwingt RED-GREEN-REFACTOR. Schreiben Sie die… | — | Delta |
| `systematic-debugging` | Verwenden bei jedem Bug, Testfehler oder unerwarteten Verhalten, bevor Fixes vorgeschlagen werden. Vier-Ph… | — | Keep |
| `git-workflow` | Konsistente Git-Praxis für Branch-Hygiene, sichere Commits und Wiederherstellung nach häufigen Missgeschicken (verlorene Co… | — | Delta |
| `github-data-api-push` | Commits über die Git Data API zu GitHub pushen (blobs → trees → commit → ref), wenn `git push` nich… | — | Delta |
| `plan` | Verwenden, wenn der Benutzer einen Plan statt Ausführung möchte, oder vor jeder nicht-trivialen Implementierung (Multi… | — | Delta |
| `spike` | Verwenden, wenn der Benutzer eine Idee ausloten möchte, bevor er sich auf einen echten Build festlegt — 'spike this out', 't… | — | Delta |

### Prose and documentation

Schreiben, das Menschen zu Ende lesen.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `big-idea` | Die zentrale Behauptung destillieren, bevor irgendeine zusammenfassungsförmige Ausgabe verfasst wird: Hero-Copy, Commit-Message-Betr… | — | Keep |
| `humanizer` | Verwenden, wenn der Benutzer einen Text humanisieren, ent-KI-en, ent-Schlacken oder un-ChatGPT-en möchte — KI-Ismen entfernen u… | — | Keep |
| `creative-writing` | Originale Fiktion entwerfen oder entwickeln oder eine Geschichte, Szene oder einen Dialog für kreative Wirkung überarbeiten. Die gewünschte Sti… bewahren | — | Keep |
| `ai-tell-audit` | Schreibgeschützte Prüfung auf KI-Tell-Prosa: Text gegen den Musterkatalog des humanizer plus die projekteigenen ho… scannen | — | Delta |
| `communication-craft` | Kommunikationsmuster für Feedback, zielgruppenübergreifende Inhalte und Bedarfsermittlung. SBI-Feedback-Modell… | — | Delta |
| `doc-hygiene` | Dokumentationshygiene — Anti-Drift-Regeln, Platzierung von Code-Dokumentation, Zähl-Eliminierung und leben… | — | Delta |
| `lint-clean-markdown` | Markdown schreiben, das markdownlint beim ersten Versuch besteht — die häufigsten Regeln als Muskelge… kodieren | — | Delta |
| `status-reporting` | Stakeholder-freundliche Projekt-Statusupdates und Fortschrittsberichte erstellen. Verwenden beim Schreiben eines Status u… | — | Delta |
| `markdown-sanitization-chain` | Benutzergeliefertes Markdown sicher rendern — marked.js → DOMPurify → Mermaid (Reihenfolge zählt; den… überspringen | — | Keep |
| `corpus-qa-sweep` | Einen QA-Sweep über ein gesamtes Korpus statt einer Stichprobe ausführen: die echte Ausgabegrenze instrumentieren, a… | — | Delta |

### Charts and figures

Entscheiden, was zu zeichnen ist, es zeichnen und prüfen, ob es das aussagt, was Sie meinten.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | Die Big Idea in einem Satz, Handlungsbogen, Publikum und Stilhaltung für ein Diagramm destillieren, BEVOR ein Typ gewähl… | — | Keep |
| `chart-vocabulary` | Katalog von Diagrammtypen, organisiert nach sieben Kommunikationszielen (Vergleich, Veränderung über Zeit, Proport… | — | Keep |
| `chart-interpretation` | Ein Diagramm lesen, das jemand anderes gemacht hat — Bild, Screenshot, HTML oder Dashboard — und Erkenntnisse, Must… extrahieren | — | Keep |
| `flint-chart` | Verwenden, wenn der Benutzer Daten visualisieren möchte — von 'which chart should I use?' bis 'render this'. Hilft… | Native Diagrammfunktion | Keep |
| `flint-theme` | Erstellt und verfeinert wiederverwendbare Flint ThemeSpec-Visualsysteme aus Markenrichtlinien, Websites, Decks, de… | Native Diagrammfunktion | Keep |
| `flint-interactions` | Interaktives Flint-Diagrammverhalten wählen und verifizieren: Highlight, Brush, Zoom, Legenden-Umschalter, Filt… | Native Diagrammfunktion | Keep |
| `render-chart` | Orchestriert expertes visuelles Storytelling über Flint: die Behauptung einrahmen, Daten inspizieren, Famili… erkunden | Native Diagrammfunktion | Keep |
| `ascii-chart` | Diagramme und kompakte Dashboards als reines ASCII in einem Monospace-Raster rendern: Bar, Dot, Sparkline, Histogr… | — | Delta |
| `print-svg-style-guide` | SVG-Figuren in Druckqualität für Bücher, Berichte und führungskräfteorientierte Dokumente verfassen: Canvas und Typograph… | — | Delta |
| `figure-generator` | Deterministische, handgefertigte SVG-Generatoren für Figuren in Druckqualität liefern, gestützt auf echte veröffentlichte D… | — | Delta |
| `svg-banner` | 1200x320 SVG-Banner für READMEs, Pläne, Notizen und Release-Artefakte generieren, mithilfe einer austauschbaren br… | — | Delta |
| `markdown-mermaid` | Mermaid-Diagramme verfassen, die in GitHub-, VS Code- und Mermaid 10+-Konsumenten korrekt rendern. Wendet… an | — | Delta |
| `annotate-screenshot` | Callouts zu einem Raster hinzufügen, das Sie nicht verfasst haben, mithilfe von Pillow, in einer Auflösung, die lesbar bleibt. Deckt… ab | Pillow | Delta |
| `render-verify` | Verifizieren, dass ein gerendertes visuelles Artefakt tatsächlich das aussagt, was es aussagen sollte — es öffnen, seine Kons… lesen | Native Browser-Tools | Keep |
| `docs-shell` | Die einseitige HTML-Shell (index.html + manifest.json an einem Repository-Root oder stabilen Unterordner), di… | — | Delta |

### Document conversion

Ein Dokument zwischen Formaten bewegen, ohne seine Struktur zu verlieren.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `convert` | Ein Dokument zwischen Markdown, HTML, Word, E-Mail und Klartext konvertieren, mithilfe des passenden Bünd… | Pandoc | Keep |
| `docx-to-md` | Word-Dokumente (.docx) zu sauberem Markdown konvertieren, mit Bildextraktion und Pandoc-Bereinigung. Verwenden, wenn… | Pandoc | Keep |
| `html-to-md` | HTML-Dokumente via Pandoc zu sauberem Markdown konvertieren. Verwenden, wenn der Benutzer fragt, HTML zu markd… zu konvertieren | Pandoc | Keep |
| `md-to-html` | Markdown zu eigenständigen HTML-Seiten konvertieren, mit eingebettetem CSS, Bildern und Mermaid-Diagrammen. Verwenden, wenn… | Pandoc | Keep |
| `md-to-word` | Markdown mit Mermaid-Diagrammen und SVG-Illustrationen zu professionellen Word-Dokumenten konvertieren. Verwenden, wenn… | Pandoc | Keep |
| `md-to-eml` | Markdown zu RFC 5322 E-Mail (.eml) konvertieren, mit Inline-CSS und CID-Bildern. Verwenden, wenn der Benutzer fragt, zu… zu konvertieren | Pandoc | Delta |
| `md-to-txt` | Markdown-Formatierung entfernen und sauberen Klartext via Pandoc produzieren. Verwenden, wenn der Benutzer fragt, zu… zu konvertieren | Pandoc | Delta |

### Working on the agent itself

Den Agenten selbst prüfen, erweitern und konsolidieren.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `meditation` | Sitzungsergebnisse überprüfen, wiederverwendbare Skills oder Automatisierung empfehlen und Projektanleitung, Ha… abstimmen | — | Keep |
| `compile-brain` | Eine Markdown-Anweisung, einen Skill, Prompt oder Agenten aus einer explizit ausgewählten Datei o… erstellen oder verbessern | — | Keep |
| `assess-brain` | Aktive Markdown-Brain-Dateien in einem lokalen KI-Agenten-Projekt oder einer Plugin-Quelle bewerten, ohne sie zu ändern.… | — | Keep |
| `project-status` | Den Repository-Zustand des aktuellen Projekts, jüngste Arbeit, Brain-QA-Gesundheit (falls zutreffend) und… berichten | — | Keep |
| `project-capability-authoring` | Getestete projektlokale Skills und Skripte aus nachgewiesener wiederholter Arbeit erstellen. Verwenden nach meditation… | — | Keep |
| `token-waste-elimination` | Aktive Brain-Artefakte auf Kontextkosten, doppelte Anleitung, übergroße Routing-Dateien und sta… prüfen | — | Keep |
| `proactive-awareness` | Wendet sitzungsübergreifende Kontextwiederherstellung, Erkennung nicht committeter Arbeit und Fokus-Routing an, sobald proactive… | — | Delta |
| `evaluate-before-adopting` | Entscheiden, ob ein Plugin oder Skill aus einem Katalog die Installation wert ist. Deckt ab, was ein Trust Score tut… | — | Keep |
| `scoped-delegation` | Subagenten mit expliziten Grenzen briefen, ihren echten Zustand beobachten und Ausgaben vor dem Zusammenführen verifizieren — de… | — | Delta |

### Setup and platform

Die Abhängigkeiten und das Plattformverhalten des Assistenten zum Laufen bringen.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | Prüfen, welche optionalen Abhängigkeiten dieses Plugin nutzen kann, berichten, was jede fehlende kostet, und insta… | — | Keep |
| `terminal-command-safety` | Verfahren zu Ausgabenerfassung, hängenden Befehlen und Host-Verhalten für Muses Exec-Umgebung: große Ausgaben umleiten… | — | Delta |

### Archived

Gebaut für Copilot/VS Code/Outlook/Replicate ohne Muse-Äquivalent; vollständig für andere Hosts unter `archive/host-specific/` erhalten.

| Skill | Needs | Status |
| --- | --- | --- |
| `replicate-imagery` | Native Bilderzeugung | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | Native Browser-Tools | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curation

Die direkte Portierung brachte sechzig Skills mit. Für v0.2.0 wurden sie triagiert für
die Muse-Adoption mit den eigenen Disziplinen des kritischen Denkens des Plugins: Rahmen-
prüfung (Wert ist relativ zu dem, was Muse bereits nativ tut, nicht absolute
Skill-Qualität), Materiality Gate (übernehmen, was verändert, was der Assistent
tatsächlich tun kann) und Advocatus Diaboli (dem System-Prompt des Hosts nicht schmeicheln,
bis echte Verfahren als redundant abgetan werden).

- **Keep (29)** — wirklich neue Fähigkeit oder Methode für Muse; unverändert
  übernommen.
- **Delta (23)** — überschneidet sich mit nativem Muse-Verhalten; umgeschrieben als gekürzte
  „Muse delta“-Skills, die nur behalten, was Muse nicht nativ tut. Jeder
  behält seinen Verzeichnisnamen, `name:`-Frontmatter, Skripte und Referenzen
  und trägt einen `## Muse delta`-Abschnitt, der benennt, was nativ ist, was hinzugefügt wird
  und wann er zu laden ist.
- **Archived (8)** — gebaut für Copilot/VS Code/Outlook/Replicate ohne
  Muse-Äquivalent; vollständig unter `archive/host-specific/` für
  andere Hosts erhalten, nicht für die Muse-Adoption.

Die Spalte Tier in der Tabelle oben kennzeichnet jeden Skill. Die Begründung pro Skill
liegt in [PORT-NOTES.md](PORT-NOTES.md#v020-curation).

**Nach v0.2.0 hinzugefügt** (Oktober 2026): `github-data-api-push` (wiederhergestellt in das
Manifest — der Skill wurde in der Portierung ausgeliefert, aber im Manifest ausgelassen),
`scoped-delegation` und `ai-tell-audit` (mit seinem `vary-construct.mjs`
Recast-Variationsskript).

**Gespiegelt auf 0.9.2 des Flaggschiffs** (November 2026, 0.3.0 dieser Edition):
die Flaggschiff-Releases 0.7.0 bis 0.9.2 wurden hinüberportiert — kanonisches Skill-
Routing und die deterministischen Hilfsskripte, das Flint 1.0.1-Upgrade mit dem
neuen `flint-interactions` Skill, die `convert`-, `render-chart`- und
`project-status` Skills (neu im Flaggschiff seit der ursprünglichen Portierung), die
0.9.1 Converter-Sicherheitsfixes und die aufgefrischten Opt-in-Module. Copilot-Host-
Maschinerie (der Plugin-Installer, CI, Mall-Delivery) bleibt Flaggschiff-only; der
Eintrag pro Posten liegt in [PORT-NOTES.md](PORT-NOTES.md). Das Manifest
deklariert nun 61 Skills.

## Native capabilities instead of MCP servers

Die Copilot edition brachte drei MCP-Server mit — `flint` (Diagramme), `replicate`
(Bilderzeugung), `alex-playwright` (Browser-Verifizierung) — deklariert in
`plugin.json` und bereitgestellt durch `setup-dependencies`. Muse hat keinen MCP-Konsumenten,
also deklariert diese Edition keine; die Fähigkeiten sind im Host nativ:

| Copilot edition | Muse edition |
| --- | --- |
| `flint` MCP server | Eingebaute Diagramm-Skills |
| `replicate` MCP server | Native Medien-/Bilderzeugung |
| `alex-playwright` MCP server | Native Browser-Tools |

Die vollständige Zuordnung liegt in [docs/muse-capability-map.md](docs/muse-capability-map.md).
Skills, die auf die Server verwiesen, tragen eine Muse-edition-Notiz, die dorthin zeigt; die
Bereitstellungsmaschinerie der Copilot edition (`setup-dependencies` Skripte, der
Runtime-Launcher) ist als Referenz erhalten.

## What changed from the Copilot edition

- **Kein Plugin-Loader, kein Installationsschritt.** Skills werden direkt aus dem
  `skills/`-Verzeichnis verwendet, das der Assistent liest; `plugin.json` behält die `skills`- und
  `commands`-Zeiger, lässt aber `mcpServers` weg.
- **Always-on-Anweisungen wurden zu Opt-in-Modulen.** Die fünfzehn Module wanderten
  von `instructions/` nach `muse-opt-in/` und werden niemals automatisch angewandt — Adoption
  ist eine bewusste Benutzerentscheidung. Siehe `muse-opt-in/README.md`.
- **Prompts sind chatfertig.** Die fünfzehn Slash-Command-Prompts werden behalten als
  In-die-Unterhaltung-einfügen-Prompts; siehe `prompts/README.md`.
- **Keine MCP-Server.** Die drei Server bilden auf native Muse-Fähigkeiten ab
  ([capability map](docs/muse-capability-map.md)).
- **Skill-Kompatibilitätsdurchlauf.** Copilot-spezifische Mechaniken (Installationspfade,
  CLI-Befehle, MCP-Registrierung pro Host) wurden neutralisiert oder als
  Copilot-edition-Referenz markiert; der intellektuelle Inhalt der Skills ist unverändert.
- **v0.2.0 Curation.** Das Sechzig-Skill-Set wurde für die Muse-Adoption triagiert:
  29 unverändert behalten, 23 umgeschrieben als gekürzte „Muse delta“-Skills, 8 archiviert
  unter `archive/host-specific/` (siehe [Curation](#curation)).
- **Identität.** `plugin.json` Name ist `alex-act-one-Muse`, Version `0.5.0`,
  Repository `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`. Status bleibt
  `development`.
- Vollständiges Änderungsprotokoll: [PORT-NOTES.md](PORT-NOTES.md).

### Version map

Diese Edition versioniert unabhängig vom Flaggschiff; die Tabelle verzeichnet,
welches Flaggschiff-Release jede Muse-Veröffentlichung spiegelt, sodass eine Versionsnummer
niemals direkt über Repos hinweg verglichen wird. Der Repo-Name wird
`Alex_ACT_ONE_Muse` geschrieben (Muse, nicht Claude); die andere Schreibweise liefert einen 404.

| Muse edition | Mirrors flagship | Notes |
|---|---|---|
| v0.1.0 | v0.3.6 | Die direkte Portierung auf den Muse-Host |
| v0.2.0 | v0.6.0 | Curation: 29 behalten, 23 delta-angepasst, 8 archiviert |
| v0.3.0 | v0.9.2 | Flint 1.0.1, Converter-Sicherheit, deterministische Helfer |
| v0.4.0 | v0.10.0 | Creative Writing, Flint 1.1.1, Artefakt-Speichervertrag, Dependency-Block-Routing |
| v0.5.0 | v0.11.0 | Routen für benannte Erwähnungen (Agent Plugins 1.0), eigenständige Skills, schlankere Installationsdoku |

## Tests

```text
node --test
```

Die Suite läuft allein auf Node: kein Paketmanager, kein Test-Framework und kein
`package.json` erforderlich.

Sie behaupten die Dinge, die diese README aussagt: dass das Manifest und die Dateien auf
der Platte in beide Richtungen übereinstimmen, dass Aktivierungsvorschauen genau das planen, was das
Manifest deklariert, dass jeder Skill das Frontmatter trägt, das sein Host liest, dass
es keine MCP-Server zu registrieren gibt und die Capability Map dokumentiert ist, dass
die oben zitierten Zählungen echt sind und dass kein relativer Link tot ist.

Die Prüfungen, die eine bereitgestellte Laufzeitumgebung oder PowerShell brauchen, überspringen statt zu scheitern,
wo diese fehlen, sodass ein sauberer Checkout nicht Rot für einen Schritt meldet, den er
nie auszuführen gebeten wurde.

Release-Schritte und die Misserfolge, die sie motivierten, stehen in der
[release checklist](RELEASE-CHECKLIST.md).

## What Is Next

Siehe die [roadmap](ROADMAP.md).

## License

MIT — Fabio Correa. Siehe [LICENSE](LICENSE).
