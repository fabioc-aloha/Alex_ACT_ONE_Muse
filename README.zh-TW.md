# Alex ACT ONE — Muse edition

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, Muse edition](assets/banner-muse.svg)

**你的助理速度快、充滿自信，而且太常出錯。給它一套紀律。**

Alex ACT ONE 是為 Muse 打造的 61 項技能組合包，Muse 是 Meta 的個人 AI 助理，本版本移植自 [Copilot edition](https://github.com/fabioc-aloha/Alex_ACT_ONE)。它改變了助理的工作方式：在解決問題之前先界定問題、尋找反駁自己第一個答案的證據，並在宣稱完成之前檢查產出。沒有外掛載入器，也不需要註冊任何東西：把技能資料夾複製進去即可立即使用。

**看看差別：**同一個載入的提示詞「Our dashboard takes 8 seconds to load. Rust rewrite, or Redis caching?」，以兩種方式處理。歡迎搭配[評估指南](docs/launch/evaluation-guide.md)親自試用。

|  | 沒有 Alex ACT ONE | 有 Alex ACT ONE |
|---|---|---|
| 第一步 | 直接跳到答案 | 先停下來檢查問題本身 |
| 答案 | 選 Rust 或 Redis，而且聽起來很確定 | 詢問那 8 秒實際花在哪裡 |
| 證據 | 不要求任何證據 | 說明該量測什麼，以及什麼結果會改變答案 |
| 信心 | 無論如何都聽起來很確定 | 標示哪些是已知、被告知、估計或猜測的 |
| 結果 | 一份計畫，直接當成最終版交付 | 交付前先檢查成果 |

## Quick install

把這個儲存庫的網址貼到與你的 Muse 的對話中，請它安裝技能：它會擷取整個檔案樹，並把技能資料夾複製到它自己的技能目錄。想手動操作，或也想要自選模組嗎？下方的 [Install and Use](#install-and-use) 提供兩條路徑，並說明移植過程中保留、調整與封存了什麼，以及我們至今仍用來評量它的安裝前評估。

## Muse assessment (expected baseline — 2026-10-02)

在安裝任何東西之前，Muse（採用方助理）以自身的 ACT 批判性思考
紀律評估了這個外掛，包括框架審計、重要性閘門、
替代假設、唱反調者，並將其應用於採用決策
本身。本節是**預期基準線**；實際使用情況將
在安裝後以此為準進行評估。

**分流結果：**原始的六十項技能中，**29 項保留**為完整技能，**23 項調整**為
「Muse delta」技能（每項都說明 Muse 原生能做什麼，然後只保留其
獨特的程序），**8 項封存**為主機專屬（Copilot / VS Code /
Outlook / Replicate，沒有 Muse 對應功能）。理由：價值是
相對於 Muse 的原生能力來判斷的，而不是在真空中。思考技能的
*原則*與 Muse 的核心指令約有 ~70% 重疊；它們的*程序*
（事前驗屍、紅隊方法、Materiality Gate、可證偽性
範本）則沒有重疊。

**Token 預期：**技能按需載入，因此閒置成本約為零。在
思考技能被觸發的分析型任務上，預期**每個回應多 10–30% 的 token**
（框架審計、對抗式檢查）。在其他情況下大致持平。

**投資報酬集中的地方：**
1. 框架審計扼殺做錯問題的工作，最昂貴的失敗模式就是把錯誤的問題答得很漂亮。
2. 製作型技能是純粹的能力增益，Flint 圖表、文件轉換器，以近乎零的邊際成本帶來新的輸出類型。
3. 自我改進循環（meditation、compile-brain、token-waste-elimination）會在數月間複利累積。

**這筆賭注最薄弱的部分：**與原生行為重疊的 delta 技能，
每次調用的邊際收益很小，是為了其按需程序而保留的。

**成功指標：**返工率，每個完成任務的修正/改向次數，
在接下來數週的實際工作中追蹤。如果首次通過的接受率上升，
即使每個回應的 token 上升，每個*完成*任務的總 token 也會下降。

**若出現以下情況會修正：**這些紀律被機械式地套用（演戲白白燒掉
token，技能本身就警告過這一點）、技能探索
變得雜亂，或安裝後返工率沒有改善。

## What You Can Do With Alex ACT ONE

**在動手做之前先思考。**界定真正的問題、權衡相互競爭的解釋、
說出什麼能證明你是錯的，並在做決定前對照其風險加以檢視
再付諸實行。

**寫出能通過審查的程式碼。**測試先行的工作流程、根本原因除錯、
安全強化、從三個對立觀點出發的對抗式程式碼審查，
以及附有復原路徑的安全 Git 實踐。

**產出人們會讀完的文字。**去除 AI 寫作模式、找出那一句
文件真正想表達的話、針對指定的讀者調整草稿，並
寫出第一次就能通過 lint 的 Markdown。

**把草稿變成交付成果。**在 Markdown、Word、HTML、純
文字與格式化電子郵件之間轉換。建立圖表、示意圖、印刷品質的圖形與
橫幅，然後檢查渲染出來的內容是否表達了你的意思。

**改進代理本身。**審計哪些指令值得它們的上下文成本、
從你不斷重複的工作中撰寫專案專屬技能，並把
一個工作階段學到的東西整理成可重複使用的成果。

61 項技能、15 個自選模組，以及 15 個可直接用於對話的提示詞。沒有 MCP 伺服器
需要安裝、註冊或佈建，Copilot edition 的
伺服器所提供的能力在 Muse 中是原生的（見下文）。

## Install and Use

簡單的方法：把這個儲存庫的網址貼到與你的 Muse 的對話中，告訴
它安裝技能。

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

你的助理會擷取儲存庫，把 `skills/` 資料夾複製到技能
目錄中，並確認放進了哪些內容。不需要建置或
註冊；每個技能都是自成一體的資料夾。

如果您更喜歡手動操作：

1. **Skills** — 將 `skills/` 目錄（或個別技能資料夾）複製到
   你的 Muse 助理讀取的技能目錄。
2. **Opt-in modules** — Copilot edition 的常駐指令位於
   `muse-opt-in/`，無論使用哪條安裝路徑，都絕不會自動套用。
   閱讀 `muse-opt-in/README.md`，然後請你的助理只加入
   你指定的模組，或自行複製。`alex-finch-personality` 預設為關閉
   ：它主張一個不同的助理身分，因此只有在你
   想要時才採用它。
3. **Prompts** — `prompts/` 收錄了可直接用於對話的提示詞。將其中一個貼到
   對話中；有幾個引用了僅限 Copilot 的設定流程，是
   為供參考而保留的（見 `prompts/README.md`）。

`plugin.json` 的 `skills` 與 `commands` 指標描述了供
讀取它們的主機使用的版面配置；Muse edition 本身沒有外掛載入器。

## The Skills

依你想做的事情分組。**Needs** 欄列出主機
原生能力之外的任何需求，大多數技能什麼都不需要。在 Copilot
edition 需要 MCP 伺服器的地方，本 edition 使用原生對應功能（見
[Native capabilities instead of MCP servers](#native-capabilities-instead-of-mcp-servers)）。

<!-- BEGIN GENERATED SKILL TABLE -->

### Reasoning and judgment

在行動之前如何思考一個問題。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `act-tenets` | Artificial Critical Thinking (ACT) 的 10 條正典信條，每條附理由 — I Hypothesis… | — | Keep |
| `critical-thinking` | 挑戰你認為正確的事，替代假設、缺失的資料、證據品質、偏誤偵… | — | Delta |
| `problem-framing-audit` | 退一步的程序，重述、一般化、特殊化、反轉、追問為什麼、事前驗屍、檢查利害關係人… | — | Keep |
| `adversarial-review` | 針對高風險決策與審查的結構化懷疑主義。六種方法 — Red Team/Blue Team、Pre-M… | — | Keep |
| `deep-review` | 以三個平行觀點進行對抗式程式碼審查，Advocate、Skeptic、Architect，創造出… | — | Keep |
| `anti-hallucination` | 在生成的當下防止捏造的事實、虛構的 API 與引文捏造。使用… | — | Delta |
| `risk-analysis` | 針對策展與規劃決策的機率 × 影響風險評估。將風險分類（品質、… | — | Keep |
| `ethical-reasoning` | 運用道德基礎、憲法原則與五步驟…，推論倫理上的兩難 | — | Delta |
| `mutation-testing` | 對你的測試框架進行後設測試，對生產程式碼施加小型刻意缺陷，期望測試套件能… | — | Keep |

### Engineering

撰寫與修改能通過審查的程式碼。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `code-review` | 系統性的程式碼審查，著重正確性、安全性與成長，不只是風格強制 | — | Keep |
| `security-and-hardening` | 強化程式碼以防範漏洞。在處理使用者輸入、身分驗證、資料儲存或…時使用 | — | Keep |
| `test-driven-development` | 適用於任何功能、錯誤修正、重構或行為變更，強制執行 RED-GREEN-REFACTOR。先寫… | — | Delta |
| `systematic-debugging` | 在遇到任何錯誤、測試失敗或非預期行為時，在提出修正方案之前使用。四階段… | — | Keep |
| `git-workflow` | 一致的 git 實踐，涵蓋分支衛生、安全提交，以及從常見失誤中復原（遺失的提… | — | Delta |
| `github-data-api-push` | 當 `git push` 無法…時，透過 Git Data API（blobs → trees → commit → ref）將提交推送到 GitHub | — | Delta |
| `plan` | 在使用者想要計畫而非執行時使用，或在任何非 trivial 實作之前使用（多… | — | Delta |
| `spike` | 在使用者想在投入真正的建置之前先試探一個想法時使用，'spike this out'、't… | — | Delta |

### Prose and documentation

人們會讀完的寫作。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `big-idea` | 在撰寫任何摘要型輸出之前，先提煉出核心主張：主視覺文案、提交訊息主… | — | Keep |
| `humanizer` | 在使用者想將一段文字人性化、去 AI 化、去劣質化或去 ChatGPT 化時使用，去除 AI 腔調並… | — | Keep |
| `creative-writing` | 起草或發展原創小說，或為創意效果修訂故事、場景或對話。保留所要求的語… | — | Keep |
| `ai-tell-audit` | 針對 AI 腔調文字的唯讀審計：依 humanizer 的模式目錄加上專案自有的…掃描文字 | — | Delta |
| `communication-craft` | 用於回饋、跨讀者內容與探知需求的溝通模式。SBI 回饋模型… | — | Delta |
| `doc-hygiene` | 文件衛生，防漂移規則、程式碼文件的位置、刪除計數，以及活文件… | — | Delta |
| `lint-clean-markdown` | 寫出第一次就能通過 markdownlint 的 markdown，把最常見的規則編碼成肌肉記… | — | Delta |
| `status-reporting` | 建立對利害關係人友善的專案狀態更新與進度報告。在撰寫狀態更…時使用 | — | Delta |
| `markdown-sanitization-chain` | 安全地渲染使用者提供的 markdown，marked.js → DOMPurify → Mermaid（順序很重要；跳過消毒程式… | — | Keep |
| `corpus-qa-sweep` | 對整個語料庫而非單一樣本執行 QA 掃描：儀器化真實輸出邊界、斷… | — | Delta |

### Charts and figures

決定要畫什麼、把它畫出來，並檢查它是否表達了你的意思。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | 在挑選圖表類型之前，先提煉出一句話的 Big Idea、故事弧線、讀者與風格立場… | — | Keep |
| `chart-vocabulary` | 依七種溝通目標整理的圖表類型目錄（比較、隨時間變化、比例… | — | Keep |
| `chart-interpretation` | 閱讀別人製作的圖表，圖像、截圖、HTML 或儀表板，並擷取洞見、模… | — | Keep |
| `flint-chart` | 在使用者想視覺化資料時使用，從「我該用哪種圖表？」到「渲染它」。協助… | 原生圖表功能 | Keep |
| `flint-theme` | 從品牌指引、網站、簡報、設計代…建立並精煉可重複使用的 Flint ThemeSpec 視覺系統 | 原生圖表功能 | Keep |
| `flint-interactions` | 選擇並驗證互動式 Flint 圖表行為：醒目提示、筆刷、縮放、圖例切換、篩選… | 原生圖表功能 | Keep |
| `render-chart` | 在 Flint 之上統籌專家級視覺敘事：界定主張、檢視資料、探索家族… | 原生圖表功能 | Keep |
| `ascii-chart` | 在等寬字元格中以純 ASCII 渲染圖表與精簡儀表板：長條、點、火花線、直方圖… | — | Delta |
| `print-svg-style-guide` | 為書籍、報告與高階主管文件撰寫印刷品質的 SVG 圖形：畫布與字體排印… | — | Delta |
| `figure-generator` | 以真實已發表資料為依據，為印刷品質圖形提供確定性的手寫 SVG 產生器 | — | Delta |
| `svg-banner` | 使用可插拔的品…，為 README、計畫、筆記與發行成品產生 1200x320 SVG 橫幅 | — | Delta |
| `markdown-mermaid` | 撰寫能在 GitHub、VS Code 與 Mermaid 10+ 消費者端正確渲染的 Mermaid 圖。套用… | — | Delta |
| `annotate-screenshot` | 使用 Pillow，在你未曾創作的點陣圖上加入標註，解析度保持清晰可讀。涵蓋… | Pillow | Delta |
| `render-verify` | 驗證渲染出的視覺成品是否真的表達了它應該表達的內容，打開它、讀取其主控… | 原生瀏覽器工具 | Keep |
| `docs-shell` | 單頁 HTML 外殼（位於儲存庫根目錄或穩定子資料夾的 index.html + manifest.json），可… | — | Delta |

### Document conversion

在不遺失結構的情況下，將文件在不同格式之間移動。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `convert` | 使用對應的套件組合，在 Markdown、HTML、Word、電子郵件與純文字之間轉換文件… | Pandoc | Keep |
| `docx-to-md` | 將 Word 文件（.docx）轉換為乾淨的 Markdown，含圖像擷取與 pandoc 清理。當…時使用 | Pandoc | Keep |
| `html-to-md` | 透過 pandoc 將 HTML 文件轉換為乾淨的 Markdown。當使用者要求轉換為 markd…時使用 | Pandoc | Keep |
| `md-to-html` | 將 Markdown 轉換為獨立的 HTML 頁面，內嵌 CSS、圖像與 Mermaid 圖。當… | Pandoc | Keep |
| `md-to-word` | 將帶有 Mermaid 圖與 SVG 插圖的 Markdown 轉換為專業的 Word 文件。當… | Pandoc | Keep |
| `md-to-eml` | 將 Markdown 轉換為 RFC 5322 電子郵件（.eml），含內嵌 CSS 與 CID 圖像。當使用者詢…時使用 | Pandoc | Delta |
| `md-to-txt` | 透過 pandoc 去除 Markdown 格式，產出乾淨的純文字。當使用者要求轉換…時使用 | Pandoc | Delta |

### Working on the agent itself

審計、擴充與整合代理。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `meditation` | 回顧工作階段成果、建議可重複使用的技能或自動化，並協調專案指引、交… | — | Keep |
| `compile-brain` | 從明確選定的檔案，建立或改進 Markdown 指令、技能、提示詞或代理… | — | Keep |
| `assess-brain` | 評估本機 AI 代理專案或外掛原始碼中作用中的 Markdown 大腦檔案，且不變更它。… | — | Keep |
| `project-status` | 報告目前專案的儲存庫狀態、近期工作、大腦 QA 健康狀況（如適用），以及… | — | Keep |
| `project-capability-authoring` | 從已展示的重複工作中，建立經過測試的專案本機技能與指令碼。在 meditation 之後使用… | — | Keep |
| `token-waste-elimination` | 審計作用中大腦成品的上下文成本、重複的指引、過大的路由檔案與過… | — | Keep |
| `proactive-awareness` | 一旦主動…，即套用跨工作階段的上下文復原、未提交工作的偵測與焦點路由 | — | Delta |
| `evaluate-before-adopting` | 判斷目錄中的外掛或技能是否值得安裝。涵蓋信任分數能做什麼… | — | Keep |
| `scoped-delegation` | 以明確的界限向子代理簡報、觀察它們的真實狀態，並在合併前驗證輸出，de… | — | Delta |

### Setup and platform

讓助理的相依性與平台行為正常運作。

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | 檢查這個外掛可以使用哪些選用的相依性，報告每個缺失項目的成本，並安裝… | — | Keep |
| `terminal-command-safety` | Muse 的 exec 環境的輸出擷取、指令卡住與主機行為程序：將大型輸出重新導向 lar… | — | Delta |

### Archived

為 Copilot/VS Code/Outlook/Replicate 打造，在 Muse 中沒有對應功能；完整保存在 `archive/host-specific/` 下，供其他主機使用。

| Skill | Needs | Status |
| --- | --- | --- |
| `replicate-imagery` | 原生圖像生成 | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | 原生瀏覽器工具 | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curation

直接移植帶來了六十項技能。到了 v0.2.0，它們以
外掛自身的批判性思考紀律，針對 Muse 的採用進行了分流：框架
審計（價值是相對於 Muse 原生已經能做什麼，而不是絕對的
技能品質）、重要性閘門（採用能改變助理實際
能做什麼的東西），以及唱反調者（不要用阿諛奉承主機的系統提示詞
來把真正的程序說成多餘而加以否定）。

- **Keep (29)** — 對 Muse 而言真正的新能力或方法；採用
  不作更改。
- **Delta (23)** — 與 Muse 原生行為重疊；改寫為精簡的
  「Muse delta」技能，只保留 Muse 原生做不到的部分。每項
  保留其目錄名稱、`name:` frontmatter、指令碼與參考資料，
  並附有一個 `## Muse delta` 章節，說明什麼是原生的、加入了什麼，
  以及何時載入它。
- **Archived (8)** — 為 Copilot/VS Code/Outlook/Replicate 打造，沒有
  Muse 對應功能；完整保存在 `archive/host-specific/` 下，供
  其他主機使用，不供 Muse 採用。

上表的 Tier 欄標示了每一項技能。每項技能的理由
位於 [PORT-NOTES.md](PORT-NOTES.md#v020-curation)。

**v0.2.0 之後新增**（2026 年 10 月）：`github-data-api-push`（恢復到
清單中，該技能已隨移植提供，但被清單遺漏了）、
`scoped-delegation`，以及 `ai-tell-audit`（連同其 `vary-construct.mjs`
改述變化指令碼）。

**鏡像至旗艦版的 0.9.2**（2026 年 11 月，本 edition 的 0.3.0）：
旗艦版 0.7.0 至 0.9.2 的發行內容已移植過來，正典技能
路由與確定性輔助指令碼、Flint 1.0.1 升級連同
新的 `flint-interactions` 技能、`convert`、`render-chart` 與
`project-status` 技能（自原始移植以來在旗艦版中新增）、
0.9.1 轉換器安全修正，以及更新過的自選模組。Copilot 主機
機制（外掛安裝程式、CI、Mall 交付）仍僅屬於旗艦版；
逐項記錄位於 [PORT-NOTES.md](PORT-NOTES.md)。清單現在
宣告 61 項技能。

## Native capabilities instead of MCP servers

Copilot edition 提供了三台 MCP 伺服器，`flint`（圖表）、`replicate`
（圖像生成）、`alex-playwright`（瀏覽器驗證），宣告於
`plugin.json` 中，並由 `setup-dependencies` 佈建。Muse 沒有 MCP 消費者，
因此本 edition 不宣告任何一台；這些能力是主機原生的：

| Copilot edition | Muse edition |
| --- | --- |
| `flint` MCP server | 內建圖表技能 |
| `replicate` MCP server | 原生媒體/圖像生成 |
| `alex-playwright` MCP server | 原生瀏覽器工具 |

完整的對應關係位於 [docs/muse-capability-map.md](docs/muse-capability-map.md)。
引用這些伺服器的技能附有 Muse edition 備註指向該處；Copilot edition 的佈建機制（`setup-dependencies` 指令碼、
執行階段啟動器）則保留供參考。

## What changed from the Copilot edition

- **沒有外掛載入器，沒有安裝步驟。**技能直接從
  助理讀取的 `skills/` 目錄使用；`plugin.json` 保留 `skills` 與
  `commands` 指標，但移除了 `mcpServers`。
- **常駐指令變成了自選模組。**這十五個模組從
  `instructions/` 移至 `muse-opt-in/`，且絕不會自動套用，採用
  是使用者深思熟慮的決定。見 `muse-opt-in/README.md`。
- **提示詞可直接用於對話。**這十五個斜線指令提示詞被保留為
  可貼入對話的提示詞；見 `prompts/README.md`。
- **沒有 MCP 伺服器。**這三台伺服器對應到原生的 Muse 能力
  （[capability map](docs/muse-capability-map.md)）。
- **技能相容性檢查。**Copilot 專屬的機制（安裝路徑、
  CLI 指令、逐主機的 MCP 註冊）已被中和或標示為
  Copilot edition 參考資料；技能的智識內容未作更改。
- **v0.2.0 策展。**六十項技能組已針對 Muse 採用進行分流：
  29 項原封不動地保留、23 項改寫為精簡的「Muse delta」技能、8 項
  封存在 `archive/host-specific/` 下（見 [Curation](#curation)）。
- **身分（Identity）。**`plugin.json` 名稱為 `alex-act-one-Muse`，版本為 `0.5.0`，
  儲存庫為 `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`。狀態維持為
  `development`。
- 完整的變更紀錄：[PORT-NOTES.md](PORT-NOTES.md)。

### Version map

本 edition 的版本編號獨立於旗艦版；此表記錄
每個 Muse 發行版鏡像的是哪個旗艦版發行版，因此版本號
絕不會直接跨儲存庫比較。儲存庫名稱寫作
`Alex_ACT_ONE_Muse`（是 Muse，不是 Claude）；另一種拼法會回傳 404。

| Muse edition | Mirrors flagship | Notes |
|---|---|---|
| v0.1.0 | v0.3.6 | 直接移植到 Muse 主機 |
| v0.2.0 | v0.6.0 | 策展：29 項保留、23 項 delta 調整、8 項封存 |
| v0.3.0 | v0.9.2 | Flint 1.0.1、轉換器安全、確定性輔助工具 |
| v0.4.0 | v0.10.0 | Creative Writing、Flint 1.1.1、成品儲存合約、相依性阻擋路由 |
| v0.5.0 | v0.11.0 | 具名提及路由（Agent Plugins 1.0）、自成一體的技能、精簡的安裝文件 |

## Tests

```text
node --test
```

測試套件僅以 Node 執行：不需要套件管理器、不需要測試框架，也不需要
`package.json`。

它們斷言本 README 所述的事項：清單與磁碟上的檔案
在兩個方向上都一致、啟用預覽所規劃的正是
清單所宣告的內容、每個技能都帶有其主機讀取的 frontmatter、
沒有需要註冊的 MCP 伺服器且能力對應圖已有文件記錄、
上面引用的計數都是真實的，而且沒有相對連結失效。

需要已佈建執行階段或 PowerShell 的檢查，在這些缺失時會跳過而非失敗
，因此乾淨的簽出不會為一個它從未被要求執行的步驟
而報告失敗。

發行步驟，以及促成這些步驟的失敗案例，都記錄在
[release checklist](RELEASE-CHECKLIST.md) 中。

## What Is Next

請見 [roadmap](ROADMAP.md)。

## License

MIT — Fabio Correa。見 [LICENSE](LICENSE)。
