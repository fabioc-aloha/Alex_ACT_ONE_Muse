# Alex ACT ONE — Muse edition

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, Muse edition](assets/banner-muse.svg)

**あなたのアシスタントは速く、自信に満ちていて、あまりにも頻繁に間違えます。そこに規律を与えましょう。**

Alex ACT ONE は、Meta のパーソナル AI アシスタントである Muse 向けの 61 個のスキルのパックで、[Copilot edition](https://github.com/fabioc-aloha/Alex_ACT_ONE) から移植されました。アシスタントの働き方を変えます。問題を解く前に枠組みを定め、最初の答えに反する証拠を探し、作ったものを「完成」と呼ぶ前に検証します。プラグインローダーはなく、登録するものもありません。スキルフォルダをコピーすれば、そのまま有効になります。

**違いをご覧ください。** 同じ読み込まれたプロンプト「ダッシュボードの読み込みに 8 秒かかります。Rust で書き直すべきか、Redis キャッシュか？」を 2 通りの方法で処理します。[評価ガイド](docs/launch/evaluation-guide.md)で自分でも試せます。

|  | Alex ACT ONE なし | Alex ACT ONE あり |
|---|---|---|
| 最初の一手 | すぐに答えへ飛びつく | 立ち止まって、まず問いを確認する |
| 答え | Rust か Redis のどちらかを選び、自信ありげに聞こえる | 8 秒が実際にどこで使われているのかを尋ねる |
| 証拠 | 何も求めない | 何を測るべきか、どんな結果なら答えが変わるかを示す |
| 自信 | どちらにしても確信ありげに聞こえる | 既知、報告、推定、推測を区別して示す |
| 結果 | 最終版として手渡される計画 | 出荷前に作業が検証される |

## クイックインストール

このリポジトリのアドレスを Muse とのチャットに貼り付けて、スキルのインストールを依頼してください。Muse がツリーを取得し、スキルフォルダを自身のスキルディレクトリにコピーします。手作業で行いたい場合や、オプトインモジュールも欲しい場合は、下の[インストールと使い方](#インストールと使い方)に両方の方法に加え、移植で保持・適応・アーカイブされた内容、そして今も評価基準にしているインストール前評価が載っています。

## Muse による評価（想定ベースライン — 2026-10-02）

何もインストールする前に、Muse（採用するアシスタント）はプラグインを自身の ACT 批判的思考の規律、つまりフレーム監査、マテリアリティゲート、代替仮説、悪魔の代弁者を、採用という意思決定そのものに適用して評価しました。このセクションは**想定ベースライン**です。実際の使用状況はインストール後にこれと比較して評価されます。

**選別の結果：** 当初の 60 個のスキルのうち、**29 個が保持**され完全なスキルとして残り、**23 個が適応**されて "Muse delta" スキルとなり（それぞれが Muse がネイティブに行うことを述べ、その上で固有の手順だけを残します）、**8 個がアーカイブ**されホスト固有（Copilot / VS Code / Outlook / Replicate — Muse に相当物なし）となりました。根拠：価値は Muse のネイティブな能力との相対で判断され、真空の中で判断されたのではありません。思考スキルの*原則*は Muse の中核的な指示と約 70% 重なりますが、その*手順*（プリモーテム、レッドチームの手法、Materiality Gate、反証可能性テンプレート）は重なりません。

**トークンの見込み：** スキルはオンデマンドで読み込まれるため、アイドル時のコストはほぼゼロです。思考スキルが発動する分析タスクでは、**レスポンスごとに 10–30% 多いトークン**を見込んでください（フレーム監査、敵対的パス）。それ以外ではほぼ横ばいです。

**ROI が集中する場所：**
1. 間違った問題への取り組みを潰すフレーム監査 — 最も高くつく失敗モードは、間違った問いへの磨き上げられた答えです。
2. 純粋な能力向上としてのメイカースキル — Flint チャート、ドキュメントコンバーター — 限界費用がほぼゼロの新しい出力タイプ。
3. 数か月にわたって複利で効く自己改善ループ（meditation、compile-brain、token-waste-elimination）。

**賭けの最も薄い部分：** ネイティブな動作と重なるデルタスキル — 呼び出しごとの限界的な利得は小さいものの、オンデマンドの手順のために残されています。

**成功の指標：** 手戻り率 — 完了したタスクごとの修正・リダイレクト数で、今後数週間の実作業を通して追跡します。初回受理率が上がれば、レスポンスごとのトークンが増えても、*完了した*タスクごとの総トークンは下がります。

**見直す条件：** 規律が機械的に適用されるようになった場合（芝居は無駄にトークンを燃やします — スキル自体がこれに警告しています）、スキルの発見がノイズだらけになった場合、あるいはインストール後に手戻り率が改善しない場合。

## Alex ACT ONE でできること

**作る前に考える。** 本当の問題を枠組みし、競合する説明を比較検討し、自分が間違っていることを証明するものを名指しし、意思決定にコミットする前にそのリスクと照らし合わせます。

**レビューに耐えるコードを書く。** テストファーストのワークフロー、根本原因のデバッグ、セキュリティの強化、3 つの対立する視点からの敵対的なコードレビュー、そして復旧経路を備えた安全な Git の実践。

**人が最後まで読む文章を作る。** AI の文章パターンを取り除き、ドキュメントが実際に述べている一文を見つけ、名指しされた読者向けにドラフトを適応させ、初回で lint を通る Markdown を書きます。

**ドラフトを成果物に変える。** Markdown、Word、HTML、プレーンテキスト、書式付きメールの間で変換します。チャート、図、印刷品質の図版、そしてバナーを構築し、レンダリングされたものが意図通りかを確認します。

**エージェント自体を改善する。** どの指示がそのコンテキストコストに見合うかを監査し、繰り返し続ける作業からプロジェクト固有のスキルを書き、セッションが学んだことを再利用できる形に統合します。

61 個のスキル、15 個のオプトインモジュール、15 個のチャット対応プロンプト。インストール、登録、プロビジョニングする MCP サーバーはありません — Copilot edition のサーバーが提供していた機能は Muse にネイティブです（下記参照）。

## インストールと使い方

簡単な方法：このリポジトリのアドレスを Muse とのチャットに貼り付け、スキルのインストールを伝えます。

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

アシスタントがリポジトリを取得し、`skills/` フォルダを自身が読むスキルディレクトリにコピーし、何が配置されたかを確認します。ビルドも登録も不要です。各スキルは自己完結したフォルダです。

お好みで、手作業の場合：

1. **スキル** — `skills/` ディレクトリ（または個別のスキルフォルダ）を、Muse アシスタントが読むスキルディレクトリにコピーします。
2. **オプトインモジュール** — Copilot edition の常時有効な指示は `muse-opt-in/` にあり、どちらのインストール方法でも自動的には決して適用されません。`muse-opt-in/README.md` を読み、名指ししたモジュールだけをアシスタントに追加してもらうか、自分でコピーしてください。`alex-finch-personality` はデフォルトでオフです。これは異なるアシスタントのアイデンティティを主張するため、それを望む場合にだけ採用してください。
3. **プロンプト** — `prompts/` にはチャット対応のプロンプトがあります。1 つを会話に貼り付けてください。一部は Copilot 専用のセットアップフローに言及しており、参考として残されています（`prompts/README.md` を参照）。

`plugin.json` の `skills` と `commands` のポインタは、それを読むホスト向けにレイアウトを記述します。Muse edition 自体にプラグインローダーはありません。

## スキル一覧

やりたいことごとにグループ化されています。**Needs** 列には、ホストのネイティブな能力を超えて必要なものが列挙されています — ほとんどのスキルは何も必要としません。Copilot edition が MCP サーバーを必要とした箇所では、この版はネイティブな相当物を使います（[MCP サーバーの代わりのネイティブ機能](#mcp-サーバーの代わりのネイティブ機能)を参照）。

<!-- BEGIN GENERATED SKILL TABLE -->

### 推論と判断

行動する前に問題を考え抜く方法。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `act-tenets` | Artificial Critical Thinking（ACT）の 10 の正典的テネットと、それぞれの根拠 — I Hypothesis… | — | Keep |
| `critical-thinking` | 自分が正しいと思うことに挑む — 代替仮説、欠けているデータ、証拠の質、バイアスの検出… | — | Delta |
| `problem-framing-audit` | 一歩引くプロトコル — 言い換え、一般化、特殊化、反転、なぜと問う、プリモーテム、ステークホルダーの確認… | — | Keep |
| `adversarial-review` | 重大な意思決定とレビューのための構造化された懐疑主義。6 つの手法 — Red Team/Blue Team、Pre-M… | — | Keep |
| `deep-review` | 3 つの並行する視点による敵対的なコードレビュー — Advocate、Skeptic、Architect — が creat… | — | Keep |
| `anti-hallucination` | 生成の時点で、捏造された事実、発明された API、引用の混同を防ぐ。Use… | — | Delta |
| `risk-analysis` | キュレーションと計画の意思決定のための、確率 × 影響によるリスク評価。リスクを分類する（品質、… | — | Keep |
| `ethical-reasoning` | 道徳的基盤、憲法的原則、5 ステップのプロセスを使って倫理的な緊張を推論する… | — | Delta |
| `mutation-testing` | テストハーネスをメタテストする — 本番コードに小さな意図的な欠陥を適用し、スイートがそれを捕捉することを期待する t… | — | Keep |

### エンジニアリング

レビューに耐えるコードを書き、変更すること。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `code-review` | 正しさ、セキュリティ、成長のための体系的なコードレビュー — スタイルの強制だけではない | — | Keep |
| `security-and-hardening` | コードを脆弱性に対して強化する。ユーザー入力、認証、データ保存、または…を扱うときに使う | — | Keep |
| `test-driven-development` | 機能、バグ修正、リファクタ、動作変更のいずれにも使う — RED-GREEN-REFACTOR を強制する。the…を書く | — | Delta |
| `systematic-debugging` | バグ、テストの失敗、予期しない動作に遭遇したときに、修正を提案する前に使う。Four-ph… | — | Keep |
| `git-workflow` | ブランチの衛生、安全なコミット、よくある事故（失われた co…）からの復旧のための一貫した git の実践 | — | Delta |
| `github-data-api-push` | `git push` ができないときに Git Data API（blobs → trees → commit → ref）経由で GitHub にコミットをプッシュする… | — | Delta |
| `plan` | ユーザーが実行ではなく計画を望むとき、または自明でない実装（multi…）の前に使う | — | Delta |
| `spike` | ユーザーが本格的な構築にコミットする前にアイデアを試したいときに使う — 'spike this out'、't… | — | Delta |

### 文章とドキュメント

人が最後まで読む文章。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `big-idea` | 要約型の出力を書く前に中心的な主張を抽出する：ヒーローコピー、コミットメッセージの件名… | — | Keep |
| `humanizer` | ユーザーがテキストを人間らしく、de-AI、de-slop、un-ChatGPT 化したいときに使う — AI らしさを取り除き a… | — | Keep |
| `creative-writing` | オリジナルのフィクションを起草または発展させる、あるいは物語、場面、対話を創作効果のために改訂する。求められた vo…を保持する | — | Keep |
| `ai-tell-audit` | AI らしさのある文章のための読み取り専用監査：humanizer のパターンカタログとプロジェクトの ho…に対してテキストをスキャンする | — | Delta |
| `communication-craft` | フィードバック、読者横断のコンテンツ、ニーズの引き出しのためのコミュニケーションパターン。SBI フィードバックモデル… | — | Delta |
| `doc-hygiene` | ドキュメントの衛生 — ドリフト防止ルール、コードドキュメントの配置、カウントの排除、livin…なドキュメント | — | Delta |
| `lint-clean-markdown` | 初回で markdownlint を通る markdown を書く — 最も一般的なルールを筋肉の記憶として me…に刻む | — | Delta |
| `status-reporting` | ステークホルダーに優しいプロジェクトのステータス更新と進捗レポートを作成する。status u…を書くときに使う | — | Delta |
| `markdown-sanitization-chain` | ユーザー提供の markdown を安全にレンダリングする — marked.js → DOMPurify → Mermaid（順序が重要。the…を省略すると） | — | Keep |
| `corpus-qa-sweep` | 1 つのサンプルではなくコーパス全体に QA スイープを実行する：実際の出力境界を計装し、a… | — | Delta |

### チャートと図版

何を描くかを決め、描き、それが意図通りかを確かめること。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | チャートの種類を選ぶ前に、一文の Big Idea、ストーリーの弧、読者、スタイルの姿勢を抽出する… | — | Keep |
| `chart-vocabulary` | 7 つのコミュニケーション目標（比較、時間による変化、proport…）で整理されたチャートタイプのカタログ | — | Keep |
| `chart-interpretation` | 他人の作ったチャート — 画像、スクリーンショット、HTML、ダッシュボード — を読み、洞察や patte…を抽出する | — | Keep |
| `flint-chart` | ユーザーがデータを可視化したいときに使う — 「どのチャートを使うべき？」から「これを描いて」まで。Helps… | ネイティブのチャート機能 | Keep |
| `flint-theme` | ブランドガイダンス、ウェブサイト、デッキ、de…から再利用可能な Flint ThemeSpec ビジュアルシステムを作成し、磨き上げる | ネイティブのチャート機能 | Keep |
| `flint-interactions` | インタラクティブな Flint チャートの動作を選択し検証する：ハイライト、ブラシ、ズーム、凡例の切り替え、filt… | ネイティブのチャート機能 | Keep |
| `render-chart` | Flint 上で専門的なビジュアルストーリーテリングを統率する：主張を枠組みし、データを精査し、famil…を探る | ネイティブのチャート機能 | Keep |
| `ascii-chart` | チャートとコンパクトなダッシュボードを、等幅グリッド上の純粋な ASCII としてレンダリングする：バー、ドット、スパークライン、histogr… | — | Delta |
| `print-svg-style-guide` | 書籍、レポート、経営層向けドキュメントのための印刷品質の SVG 図版を作成する：キャンバスと typograph… | — | Delta |
| `figure-generator` | 実在の公開された d…に基づく印刷品質の図版のための、決定的で手作業の SVG ジェネレーターを出荷する | — | Delta |
| `svg-banner` | 差し替え可能なブランド br…を使い、README、計画、ノート、リリース成果物のための 1200x320 SVG バナーを生成する | — | Delta |
| `markdown-mermaid` | GitHub、VS Code、Mermaid 10+ のコンシューマーで正しくレンダリングされる Mermaid 図を作成する。Applies… | — | Delta |
| `annotate-screenshot` | 自分が作成していないラスターに、Pillow を使って、読みやすさを保つ解像度で吹き出しを追加する。Cover… | Pillow | Delta |
| `render-verify` | レンダリングされたビジュアル成果物が、言うべきことを実際に言っているかを検証する — それを開き、cons…エラーを読む | ネイティブのブラウザツール | Keep |
| `docs-shell` | リポジトリのルートまたは安定したサブフォルダにある単一ページ HTML シェル（index.html + manifest.json）tha… | — | Delta |

### ドキュメント変換

構造を失わずにドキュメントを形式間で移動すること。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `convert` | 対応する bundle…を使って、ドキュメントを Markdown、HTML、Word、メール、プレーンテキストの間で変換する | Pandoc | Keep |
| `docx-to-md` | Word ドキュメント（.docx）を、画像抽出と pandoc のクリーンアップを伴って、きれいな Markdown に変換する。Use when… | Pandoc | Keep |
| `html-to-md` | pandoc 経由で HTML ドキュメントをきれいな Markdown に変換する。ユーザーが HTML を markd…への変換を求めたときに使う | Pandoc | Keep |
| `md-to-html` | Markdown を、CSS、画像、Mermaid 図を埋め込んだ単独の HTML ページに変換する。Use when… | Pandoc | Keep |
| `md-to-word` | Mermaid 図と SVG イラストを含む Markdown をプロフェッショナルな Word ドキュメントに変換する。Use when… | Pandoc | Keep |
| `md-to-eml` | Markdown を、インライン CSS と CID 画像を伴う RFC 5322 メール（.eml）に変換する。ユーザーが…を求めたときに使う | Pandoc | Delta |
| `md-to-txt` | Markdown の書式を取り除き、pandoc 経由できれいなプレーンテキストを生成する。ユーザーが convert…への変換を求めたときに使う | Pandoc | Delta |

### エージェント自体への作業

エージェントを監査し、拡張し、統合すること。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `meditation` | セッションの成果をレビューし、再利用可能なスキルや自動化を推奨し、プロジェクトガイダンス、ha…を調整する | — | Keep |
| `compile-brain` | 明示的に選ばれたファイル o…から、Markdown の指示、スキル、プロンプト、エージェントを作成または改善する | — | Keep |
| `assess-brain` | ローカル AI エージェントプロジェクトやプラグインソース内のアクティブな Markdown brain ファイルを、変更せずに評価する。… | — | Keep |
| `project-status` | 現在のプロジェクトのリポジトリ状態、最近の作業、brain QA の健全性（該当する場合）、そして…を報告する | — | Keep |
| `project-capability-authoring` | 実証された繰り返し作業から、テスト済みのプロジェクトローカルなスキルとスクリプトを作成する。meditation の後に使う… | — | Keep |
| `token-waste-elimination` | アクティブな brain 成果物を、コンテキストコスト、重複したガイダンス、肥大化したルーティングファイル、sta…について監査する | — | Keep |
| `proactive-awareness` | プロアクティブな…が適切と判断された後に、セッション横断のコンテキスト復旧、未コミット作業の検出、フォーカスのルーティングを適用する | — | Delta |
| `evaluate-before-adopting` | カタログのプラグインやスキルがインストールする価値があるかを判断する。信頼スコアが測るものと測らないものをカバーする… | — | Keep |
| `scoped-delegation` | 明示的な境界でサブエージェントをブリーフィングし、その実状態を監視し、マージ前に出力を検証する — de… | — | Delta |

### セットアップとプラットフォーム

アシスタントの依存関係とプラットフォームの動作を機能させること。

| Skill | 内容 | Needs | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | このプラグインが使えるオプションの依存関係を確認し、欠けているものそれぞれのコストを報告し、insta…する | — | Keep |
| `terminal-command-safety` | Muse の exec 環境のための出力キャプチャ、ハングしたコマンド、ホスト動作の手順：lar…をリダイレクトする | — | Delta |

### アーカイブ済み

Copilot/VS Code/Outlook/Replicate 向けに作られ、Muse に相当物がないもの。`archive/host-specific/` の下に他のホスト向けに完全な形で保持されています。

| Skill | Needs | Status |
| --- | --- | --- |
| `replicate-imagery` | ネイティブの画像生成 | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | ネイティブのブラウザツール | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## キュレーション

素直な移植では 60 個のスキルが運ばれました。v0.2.0 では、プラグイン自体の批判的思考の規律を用いて Muse への採用向けに選別されました：フレーム監査（価値はスキルの絶対的な質ではなく、Muse がすでにネイティブに行うこととの相対です）、マテリアリティゲート（アシスタントが実際にできることを変えるものを採用します）、悪魔の代弁者（ホストのシステムプロンプトへのお世辞で、本物の手順を冗長だと退けてはいけません）。

- **Keep (29)** — Muse にとって真に新しい能力や方法。そのまま採用。
- **Delta (23)** — ネイティブな Muse の動作と重なります。Muse がネイティブに行わないものだけを残した、切り詰めた "Muse delta" スキルとして書き直されました。それぞれがディレクトリ名、`name:` フロントマター、スクリプト、参照を保持し、何がネイティブで、何が追加され、いつ読み込むかを示す `## Muse delta` セクションを持ちます。
- **Archived (8)** — Copilot/VS Code/Outlook/Replicate 向けに作られ、Muse に相当物がありません。他のホスト向けに `archive/host-specific/` の下に完全な形で保持され、Muse への採用向けではありません。

上の表の Tier 列がすべてのスキルを示します。スキルごとの根拠は [PORT-NOTES.md](PORT-NOTES.md#v020-curation) にあります。

**v0.2.0 以降の追加**（2026 年 10 月）：`github-data-api-push`（マニフェストに復元 — スキルは移植に含まれて出荷されていましたが、マニフェストから漏れていました）、`scoped-delegation`、そして `ai-tell-audit`（その書き換えバリエーションスクリプト `vary-construct.mjs` とともに）。

**フラッグシップの 0.9.2 に同期**（2026 年 11 月、この版の 0.3.0）：フラッグシップの 0.7.0 から 0.9.2 のリリースが移植されました — 正典的なスキルルーティングと決定的なヘルパースクリプト、新しい `flint-interactions` スキルを伴う Flint 1.0.1 アップグレード、`convert`、`render-chart`、`project-status` スキル（元の移植以降にフラッグシップで新規追加）、0.9.1 のコンバーター安全性の修正、更新されたオプトインモジュール。Copilot ホストの仕組み（プラグインインストーラー、CI、Mall 配信）はフラッグシップ専用のままです。項目ごとの記録は [PORT-NOTES.md](PORT-NOTES.md) にあります。マニフェストは現在 61 個のスキルを宣言しています。

## MCP サーバーの代わりのネイティブ機能

Copilot edition は 3 つの MCP サーバー、`flint`（チャート）、`replicate`（画像生成）、`alex-playwright`（ブラウザ検証）を出荷し、`plugin.json` で宣言され、`setup-dependencies` によってプロビジョニングされていました。Muse には MCP コンシューマーがないため、この版はどれも宣言しません。機能はホストにネイティブです：

| Copilot edition | Muse edition |
| --- | --- |
| `flint` MCP server | Built-in chart skills |
| `replicate` MCP server | Native media/image generation |
| `alex-playwright` MCP server | Native browser tools |

完全なマッピングは [docs/muse-capability-map.md](docs/muse-capability-map.md) にあります。サーバーに言及していたスキルには、そこを指す Muse edition の注記が付いています。Copilot edition のプロビジョニングの仕組み（`setup-dependencies` スクリプト、ランタイムランチャー）は参考として保持されています。

## Copilot edition からの変更点

- **プラグインローダーなし、インストール手順なし。** スキルはアシスタントが読む `skills/` ディレクトリから直接使われます。`plugin.json` は `skills` と `commands` のポインタを保持しますが、`mcpServers` を削除します。
- **常時有効な指示がオプトインモジュールになりました。** 15 個のモジュールが `instructions/` から `muse-opt-in/` に移動し、自動的には決して適用されません — 採用はユーザーの意図的な意思決定です。`muse-opt-in/README.md` を参照してください。
- **プロンプトはチャット対応です。** 15 個のスラッシュコマンドプロンプトは、会話に貼り付けるプロンプトとして保持されています。`prompts/README.md` を参照してください。
- **MCP サーバーなし。** 3 つのサーバーは Muse のネイティブ機能に対応します（[機能マップ](docs/muse-capability-map.md)）。
- **スキル互換性パス。** Copilot 固有の仕組み（インストールパス、CLI コマンド、ホストごとの MCP 登録）は中和されるか、Copilot edition の参考として印付けられました。スキルの知的コンテンツは変更されていません。
- **v0.2.0 キュレーション。** 60 個のスキルセットが Muse への採用向けに選別されました：29 個がそのまま保持、23 個が切り詰めた "Muse delta" スキルとして書き直され、8 個が `archive/host-specific/` の下にアーカイブされました（[キュレーション](#キュレーション)を参照）。
- **アイデンティティ。** `plugin.json` の名前は `alex-act-one-Muse`、バージョンは `0.5.0`、リポジトリは `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse` です。ステータスは `development` のままです。
- 完全な変更ログ：[PORT-NOTES.md](PORT-NOTES.md)。

### バージョンマップ

この版はフラッグシップとは独立にバージョン付けされます。この表は、各 Muse リリースがどのフラッグシップリリースを反映しているかを記録し、バージョン番号がリポジトリをまたいで直接比較されることがないようにします。リポジトリ名は `Alex_ACT_ONE_Muse`（Claude ではなく Muse）と綴ります。もう一方の綴りは 404 を返します。

| Muse edition | フラッグシップ | 備考 |
|---|---|---|
| v0.1.0 | v0.3.6 | Muse ホストへの素直な移植 |
| v0.2.0 | v0.6.0 | キュレーション：29 個保持、23 個デルタ適応、8 個アーカイブ |
| v0.3.0 | v0.9.2 | Flint 1.0.1、コンバーターの安全性、決定的ヘルパー |
| v0.4.0 | v0.10.0 | Creative Writing、Flint 1.1.1、アーティファクト保存の契約、依存ブロックのルーティング |
| v0.5.0 | v0.11.0 | 名指しメンションのルート（Agent Plugins 1.0）、自己完結したスキル、簡素化されたインストール文書 |

## テスト

```text
node --test
```

このスイートは Node だけで動作します：パッケージマネージャーも、テストフレームワークも、`package.json` も不要です。

テストはこの README が述べることを検証します：マニフェストとディスク上のファイルが双方向に一致すること、アクティベーションのプレビューがマニフェストの宣言どおりに正確に計画すること、各スキルがそのホストが読むフロントマターを持つこと、登録すべき MCP サーバーがなく機能マップが文書化されていること、上で引用した数が実在すること、そして相対リンクが切れていないこと。

用意されたランタイムや PowerShell を必要とするチェックは、それらが存在しない場所では失敗するのではなくスキップします。そのため、クリーンなチェックアウトが、実行を求められたことのない手順について赤を表示することはありません。

リリースの手順と、それらを動機付けた失敗は[リリースチェックリスト](RELEASE-CHECKLIST.md)にあります。

## 次の予定

[ロードマップ](ROADMAP.md)を参照してください。

## ライセンス

MIT — Fabio Correa. [LICENSE](LICENSE) を参照してください。
