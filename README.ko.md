# Alex ACT ONE — Muse edition

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, Muse edition](assets/banner-muse.svg)

**당신의 어시스턴트는 빠르고, 자신감 넘치고, 너무 자주 틀립니다. 거기에 규율을 더하세요.**

Alex ACT ONE은 Meta의 개인 AI 어시스턴트인 Muse를 위한 61개 스킬 팩으로, [Copilot 에디션](https://github.com/fabioc-aloha/Alex_ACT_ONE)에서 이식되었습니다. 이 팩은 어시스턴트의 작업 방식을 바꿉니다. 문제를 풀기 전에 먼저 문제의 틀을 잡고, 첫 번째 답에 반하는 증거를 찾고, 결과물을 완성이라고 부르기 전에 점검하는 것입니다. 플러그인 로더도 없고 등록할 것도 없습니다. 스킬 폴더를 복사해 넣으면 바로 활성화됩니다.

**차이를 확인하세요:** 똑같이 불러온 프롬프트 "대시보드 로딩에 8초가 걸립니다. Rust로 다시 작성할까요, Redis 캐싱을 쓸까요?"를 두 가지 방식으로 처리한 결과입니다. [평가 가이드](docs/launch/evaluation-guide.md)로 직접 시도해 보세요.

|  | Alex ACT ONE 없이 | Alex ACT ONE 사용 시 |
|---|---|---|
| 첫 움직임 | 곧바로 답으로 뛰어듭니다 | 멈춰서 질문부터 점검합니다 |
| 답 | Rust나 Redis 중 하나를 고르고, 확신에 차 들립니다 | 8초가 실제로 어디에 쓰이는지 묻습니다 |
| 증거 | 아무것도 요구하지 않습니다 | 무엇을 측정해야 하는지, 어떤 결과가 나오면 답이 바뀌는지 말합니다 |
| 확신도 | 어느 쪽이든 확신에 차 들립니다 | 알려진 것, 보고된 것, 추정된 것, 추측된 것을 구분해 표시합니다 |
| 결과 | 최종본으로 건네지는 계획 | 출고 전에 작업을 점검합니다 |

## Quick install

이 저장소의 주소를 Muse와의 채팅에 붙여 넣고 스킬을 설치해 달라고 요청하세요. Muse가 트리를 가져와 스킬 폴더를 자신의 스킬 디렉터리에 복사합니다. 직접 설치하고 싶거나 옵트인 모듈까지 원하시나요? 아래의 [Install and Use](#install-and-use)에 두 가지 방법과, 이 이식에서 유지한 것, 개작한 것, 보관한 것, 그리고 지금도 채점 기준으로 삼는 설치 전 평가가 모두 있습니다.

## Muse assessment (expected baseline — 2026-10-02)

아무것도 설치하기 전에, Muse(도입하는 어시스턴트)는 ACT 비판적 사고 규율, 즉 틀 감사(frame audit), 중요성 게이트(materiality gate), 대안 가설, 악마의 대변인(devil's advocate)을 도입 결정 자체에 적용해 이 플러그인을 평가했습니다. 이 섹션은 **예상 기준선(expected baseline)**이며, 실제 사용 결과는 설치 후 이 기준선과 비교해 평가됩니다.

**선별 결과:** 원래의 60개 스킬 중 **29개가** 전체 스킬로 **유지**되고, **23개가** "Muse delta" 스킬로 **개작**되었으며(각 스킬은 Muse가 기본으로 수행하는 것을 명시한 뒤 고유한 절차만 남깁니다), **8개가** 호스트 전용(Copilot / VS Code / Outlook / Replicate, Muse에 대응하는 것이 없음)으로 **보관**되었습니다. 근거: 가치는 Muse의 기본 능력을 기준으로 상대적으로 판단했지, 진공 상태에서 판단하지 않았습니다. 사고 스킬의 *원칙*은 Muse의 핵심 지침과 약 70% 겹치지만, 그 *절차*(프리모템, 레드팀 기법, 중요성 게이트, 반증 가능성 템플릿)는 겹치지 않습니다.

**토큰 예상:** 스킬은 필요할 때만 불러오므로 유휴 비용은 거의 0입니다. 사고 스킬이 발동하는 분석 작업에서는 응답당 **토큰이 10–30% 더** 들 것으로 예상합니다(틀 감사, 적대적 검토 과정). 그 외의 경우에는 대략 비슷합니다.

**ROI가 집중되는 곳:**
1. 틀 감사가 잘못된 문제를 푸는 작업을 제거합니다. 가장 비싼 실패 방식은 잘못된 질문에 대한 세련된 답입니다.
2. 제작 스킬은 순수한 능력 향상입니다. Flint 차트, 문서 변환기 등 새로운 출력 유형을 한계 비용 거의 없이 얻습니다.
3. 자기 개선 루프(meditation, compile-brain, token-waste-elimination)가 몇 달에 걸쳐 복리로 쌓입니다.

**이 베팅에서 가장 얇은 부분:** 기본 동작과 겹치는 델타 스킬입니다. 호출당 한계 이득이 작고, 필요할 때 꺼내 쓰는 절차 때문에 유지합니다.

**성공 지표:** 재작업률, 즉 완료된 작업당 수정/방향 전환 횟수를 앞으로 몇 주간 실제 작업에서 추적합니다. 첫 번째 시도의 수용률이 오르면, 응답당 토큰이 늘어도 *완료된* 작업당 총 토큰은 줄어듭니다.

**다음의 경우 수정하겠습니다:** 규율이 기계적으로 적용되거나(형식주의는 아무 대가 없이 토큰만 태웁니다. 스킬 자체가 이를 경고합니다), 스킬 탐색이 시끄러워지거나, 설치 후 재작업률이 개선되지 않는 경우.

## What You Can Do With Alex ACT ONE

**짓기 전에 생각하세요.** 진짜 문제의 틀을 잡고, 경쟁하는 설명들을 저울질하고, 자신을 틀리게 만들 것이 무엇인지 이름 붙이고, 결정을 확정하기 전에 그 위험과 대조해 점검하세요.

**리뷰를 견디는 코드를 작성하세요.** 테스트 우선 워크플로, 근본 원인 디버깅, 보안 강화, 서로 반대되는 세 관점에서의 적대적 코드 리뷰, 그리고 복구 경로를 갖춘 안전한 Git 실천.

**끝까지 읽히는 글을 쓰세요.** AI 문체를 걷어내고, 문서가 실제로 말하려는 한 문장을 찾고, 지명된 독자에 맞게 초안을 다듬고, 첫 시도에 린트를 통과하는 Markdown을 작성하세요.

**초안을 결과물로 바꾸세요.** Markdown, Word, HTML, 일반 텍스트, 서식 있는 이메일 사이에서 변환하세요. 차트, 다이어그램, 인쇄 품질의 그림, 배너를 만들고, 렌더링된 것이 의도한 바를 말하는지 점검하세요.

**에이전트 자체를 개선하세요.** 어떤 지침이 그 컨텍스트 비용만큼의 가치가 있는지 감사하고, 반복하는 작업에서 프로젝트 전용 스킬을 작성하고, 세션에서 배운 것을 재사용 가능한 형태로 정리하세요.

스킬 61개, 옵트인 모듈 15개, 채팅에 바로 쓸 수 있는 프롬프트 15개. 설치하거나, 등록하거나, 프로비저닝할 MCP 서버는 없습니다. Copilot 에디션의 서버가 제공하던 기능은 Muse에 기본으로 내장되어 있습니다(아래 참조).

## Install and Use

쉬운 방법: 이 저장소의 주소를 Muse와의 채팅에 붙여 넣고 스킬을 설치해 달라고 하세요.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

어시스턴트가 저장소를 가져와 `skills/` 폴더를 자신이 읽는 스킬 디렉터리에 복사하고, 무엇이 들어갔는지 확인해 줍니다. 빌드하거나 등록할 것은 없습니다. 각 스킬은 자기 완결적인 폴더입니다.

원하신다면 직접 설치할 수도 있습니다:

1. **스킬** — `skills/` 디렉터리(또는 개별 스킬 폴더)를 Muse 어시스턴트가 읽는 스킬 디렉터리에 복사합니다.
2. **옵트인 모듈** — Copilot 에디션의 상시 적용 지침은 `muse-opt-in/`에 있으며, 어떤 설치 경로를 쓰든 절대 자동으로 적용되지 않습니다. `muse-opt-in/README.md`를 읽은 뒤, 어시스턴트에게 지명하는 모듈만 추가해 달라고 요청하거나 직접 복사하세요. `alex-finch-personality`는 기본적으로 꺼져 있습니다. 다른 어시스턴트 정체성을 주장하는 모듈이므로, 원할 때만 도입하세요.
3. **프롬프트** — `prompts/`에는 채팅에 바로 쓸 수 있는 프롬프트가 있습니다. 대화에 붙여 넣으세요. 일부는 Copilot 전용 설정 흐름을 참조하며 참고용으로 유지됩니다(`prompts/README.md` 참조).

`plugin.json`의 `skills`와 `commands` 포인터는 이를 읽는 호스트를 위해 레이아웃을 설명합니다. Muse 에디션 자체에는 플러그인 로더가 없습니다.

## The Skills

하려 하는 일별로 그룹화했습니다. **Needs** 열은 호스트의 기본 능력을 넘어 필요한 것을 나열합니다. 대부분의 스킬은 아무것도 필요로 하지 않습니다. Copilot 에디션에서 MCP 서버가 필요했던 경우, 이 에디션은 기본 제공되는 대응 기능을 사용합니다([Native capabilities instead of MCP servers](#native-capabilities-instead-of-mcp-servers) 참조).

<!-- BEGIN GENERATED SKILL TABLE -->

### Reasoning and judgment

행동하기 전에 문제를 어떻게 생각할 것인가.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `act-tenets` | 인공 비판적 사고(ACT)의 10가지 정식 원칙과 각 원칙의 근거. I 가설 우선… | — | 유지 |
| `critical-thinking` | 옳다고 생각하는 것에 도전합니다. 대안 가설, 누락된 데이터, 증거의 질, 편향 탐… | — | 델타 |
| `problem-framing-audit` | 한 걸음 물러서는 프로토콜. 재진술, 일반화, 특수화, 반전, 왜냐고 묻기, 프리모템, 이해관계자 점… | — | 유지 |
| `adversarial-review` | 고위험 결정과 리뷰를 위한 구조화된 회의주의. 여섯 가지 기법. 레드팀/블루팀, 프리… | — | 유지 |
| `deep-review` | 세 가지 평행한 관점, 즉 옹호자, 회의론자, 설계자에서 수행하는 적대적 코드 리뷰로 생산적인 긴장을 만듭… | — | 유지 |
| `anti-hallucination` | 생성 시점에 지어낸 사실, 발명한 API, 인용 날조를 방지합니다. 사용할 때… | — | 델타 |
| `risk-analysis` | 큐레이션과 계획 결정을 위한 확률 × 영향 리스크 평가. 리스크를 분류합니다(품질,… | — | 유지 |
| `ethical-reasoning` | 도덕적 토대, 헌법적 원칙, 다섯 단계 과정을 이용해 윤리적 긴장을 추론합니다… | — | 델타 |
| `mutation-testing` | 테스트 하네스를 메타 테스트합니다. 운영 코드에 작은 의도적 결함을 넣고, 테스트 스위트가 각각을 잡아내기를 기대합… | — | 유지 |

### Engineering

리뷰를 견디는 코드를 작성하고 변경합니다.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `code-review` | 정확성, 보안, 성장을 위한 체계적인 코드 리뷰. 단순한 스타일 강요가 아닙니다 | — | 유지 |
| `security-and-hardening` | 취약점에 대해 코드를 강화합니다. 사용자 입력, 인증, 데이터 저장을 다룰 때 사용합니다. 또는… | — | 유지 |
| `test-driven-development` | 모든 기능, 버그 수정, 리팩터, 동작 변경에 사용합니다. RED-GREEN-REFACTOR를 강제합니다. 작성하는… | — | 델타 |
| `systematic-debugging` | 버그, 테스트 실패, 예상 밖의 동작을 만났을 때, 수정을 제안하기 전에 사용합니다. 네 단계… | — | 유지 |
| `git-workflow` | 일관된 git 실천: 브랜치 위생, 안전한 커밋, 흔한 실수(유실된 커밋… | — | 델타 |
| `github-data-api-push` | `git push`가 불가능할 때 Git Data API(blobs → trees → commit → ref)를 통해 GitHub에 커밋을 푸시합… | — | 델타 |
| `plan` | 사용자가 실행 대신 계획을 원할 때, 또는 사소하지 않은 구현(여러… | — | 델타 |
| `spike` | 사용자가 실제 빌드에 확정하기 전에 아이디어를 시험해 보고 싶을 때 사용합니다. 'spike this out', 't… | — | 델타 |

### Prose and documentation

끝까지 읽히는 글쓰기.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `big-idea` | 요약 형태의 결과물을 작성하기 전에 핵심 주장을 추출합니다: 히어로 카피, 커밋 메시지 제목… | — | 유지 |
| `humanizer` | 사용자가 텍스트를 인간답게, AI 냄새 제거, 탈슬롭, un-ChatGPT 하고 싶을 때 사용합니다. AI 문체를 걷어… | — | 유지 |
| `creative-writing` | 독창적인 소설을 초안하거나 발전시키고, 창작 효과를 위해 이야기, 장면, 대화를 수정합니다. 요청된 목소리를 보존… | — | 유지 |
| `ai-tell-audit` | AI 문체에 대한 읽기 전용 감사: humanizer의 패턴 카탈로그와 프로젝트의 자체… | — | 델타 |
| `communication-craft` | 피드백, 교차 독자 콘텐츠, 니즈 도출을 위한 커뮤니케이션 패턴. SBI 피드백 모델… | — | 델타 |
| `doc-hygiene` | 문서 위생. 드리프트 방지 규칙, 코드 문서화 배치, 개수 표기 제거, 살아 있는… | — | 델타 |
| `lint-clean-markdown` | 첫 시도에 markdownlint를 통과하는 마크다운 작성. 가장 흔한 규칙을 몸에 익히는… | — | 델타 |
| `status-reporting` | 이해관계자 친화적인 프로젝트 현황 업데이트와 진행 보고서를 만듭니다. 현황 업데이트를 작성할 때 사용… | — | 델타 |
| `markdown-sanitization-chain` | 사용자가 제공한 마크다운을 안전하게 렌더링합니다. marked.js → DOMPurify → Mermaid (순서가 중요; 새니타이저를 건너뛰면… | — | 유지 |
| `corpus-qa-sweep` | 하나의 샘플이 아니라 전체 말뭉치에 QA 점검을 실행합니다: 실제 출력 경계를 계측하고, a… | — | 델타 |

### Charts and figures

무엇을 그릴지 정하고, 그리고, 의도한 바를 말하는지 점검합니다.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | 차트 유형을 고르기 전에 한 문장의 Big Idea, 스토리 아크, 독자, 스타일 입장을 추출합니다… | — | 유지 |
| `chart-vocabulary` | 일곱 가지 커뮤니케이션 목표(비교, 시간에 따른 변화, 비율… | — | 유지 |
| `chart-interpretation` | 다른 사람이 만든 차트, 즉 이미지, 스크린샷, HTML, 대시보드를 읽고 통찰, 패턴… | — | 유지 |
| `flint-chart` | 사용자가 데이터를 시각화하고 싶을 때 사용합니다. '어떤 차트를 써야 할까?'부터 '이걸 렌더링해 줘'까지. 돕습니다… | 기본 차트 기능 | 유지 |
| `flint-theme` | 브랜드 가이드, 웹사이트, 덱, 디자인 토큰에서 재사용 가능한 Flint ThemeSpec 시각 시스템을 만들고 다듬… | 기본 차트 기능 | 유지 |
| `flint-interactions` | 상호작용하는 Flint 차트 동작을 선택하고 검증합니다: 강조, 브러시, 줌, 범례 토글, 필… | 기본 차트 기능 | 유지 |
| `render-chart` | Flint 위에서 전문가 수준의 시각적 스토리텔링을 조율합니다: 주장을 틀 잡고, 데이터를 검사하고, 계열을 탐색… | 기본 차트 기능 | 유지 |
| `ascii-chart` | 모노스페이스 그리드에 순수 ASCII로 차트와 간결한 대시보드를 렌더링합니다: 막대, 점, 스파크라인, 히스토그… | — | 델타 |
| `print-svg-style-guide` | 책, 보고서, 임원 대상 문서를 위한 인쇄 품질 SVG 그림을 작성합니다: 캔버스와 타이포그래… | — | 델타 |
| `figure-generator` | 실제 공개 데이터셋을 바탕으로 결정적인 수작업 SVG 생성기로 인쇄 품질 그림을 출고합니다… | — | 델타 |
| `svg-banner` | 플러그형 브랜드 설정을 이용해 README, 계획, 노트, 릴리스 산출물을 위한 1200x320 SVG 배너를 생성… | — | 델타 |
| `markdown-mermaid` | GitHub, VS Code, Mermaid 10+ 소비 환경에서 올바르게 렌더링되는 Mermaid 다이어그램을 작성합니다. 적용… | — | 델타 |
| `annotate-screenshot` | 직접 만들지 않은 래스터에 콜아웃을 추가합니다. Pillow를 사용해 읽을 수 있는 해상도를 유지… | Pillow | 델타 |
| `render-verify` | 렌더링된 시각 산출물이 말하려던 바를 실제로 말하는지 검증합니다. 열고, 콘솔 오류를 읽… | 기본 브라우저 도구 | 유지 |
| `docs-shell` | 저장소 루트나 안정된 하위 폴더에 있는 단일 페이지 HTML 셸(index.html + manifest.json)이란… | — | 델타 |

### Document conversion

구조를 잃지 않고 문서를 형식 사이에서 이동합니다.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `convert` | 맞는 번들을 사용해 Markdown, HTML, Word, 이메일, 일반 텍스트 사이에서 문서를 변환… | Pandoc | 유지 |
| `docx-to-md` | Word 문서(.docx)를 이미지 추출과 pandoc 정리를 거쳐 깔끔한 Markdown으로 변환합니다. 사용할 때… | Pandoc | 유지 |
| `html-to-md` | pandoc을 통해 HTML 문서를 깔끔한 Markdown으로 변환합니다. 사용자가 변환을 요청할 때… | Pandoc | 유지 |
| `md-to-html` | Markdown을 CSS, 이미지, Mermaid 다이어그램이 내장된 독립 실행형 HTML 페이지로 변환합니다. 사용할 때… | Pandoc | 유지 |
| `md-to-word` | Mermaid 다이어그램과 SVG 일러스트가 있는 Markdown을 전문적인 Word 문서로 변환합니다. 사용할 때… | Pandoc | 유지 |
| `md-to-eml` | 인라인 CSS와 CID 이미지를 사용해 Markdown을 RFC 5322 이메일(.eml)로 변환합니다. 사용자가 요청할 때… | Pandoc | 델타 |
| `md-to-txt` | pandoc을 통해 Markdown 서식을 제거하고 깔끔한 일반 텍스트를 만듭니다. 사용자가 변환을 요청할 때… | Pandoc | 델타 |

### Working on the agent itself

에이전트를 감사하고, 확장하고, 정리합니다.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `meditation` | 세션 결과를 검토하고, 재사용 가능한 스킬이나 자동화를 추천하고, 프로젝트 지침, 인수인계를 조정합… | — | 유지 |
| `compile-brain` | 명시적으로 선택한 파일에서 Markdown 지침, 스킬, 프롬프트, 에이전트를 만들거나 개선… | — | 유지 |
| `assess-brain` | 변경하지 않고 로컬 AI 에이전트 프로젝트나 플러그인 소스의 활성 Markdown 브레인 파일을 평가합니다.… | — | 유지 |
| `project-status` | 현재 프로젝트의 저장소 상태, 최근 작업, 브레인 QA 상태(해당하는 경우), 그리고… | — | 유지 |
| `project-capability-authoring` | 입증된 반복 작업에서 테스트된 프로젝트 로컬 스킬과 스크립트를 만듭니다. meditation 이후에 사용… | — | 유지 |
| `token-waste-elimination` | 활성 브레인 산출물을 컨텍스트 비용, 중복 지침, 과대해진 라우팅 파일, 낡은… | — | 유지 |
| `proactive-awareness` | 능동적 동작이 적절하다고 판단된 뒤에 세션 간 컨텍스트 복구, 커밋되지 않은 작업 탐지, 집중 라우팅을 적용… | — | 델타 |
| `evaluate-before-adopting` | 카탈로그의 플러그인이나 스킬을 설치할 가치가 있는지 결정합니다. 신뢰 점수가 측정하는 것과 측정하지 않는 것을 다룹니다… | — | 유지 |
| `scoped-delegation` | 명시적 경계로 서브에이전트에게 브리핑하고, 실제 상태를 지켜보고, 병합 전에 결과물을 검증합니다. de… | — | 델타 |

### Setup and platform

어시스턴트의 의존성과 플랫폼 동작을 작동하게 만듭니다.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | 이 플러그인이 사용할 수 있는 선택적 의존성을 점검하고, 누락된 각각의 비용을 보고하고, 설치합… | — | 유지 |
| `terminal-command-safety` | Muse 실행 환경을 위한 출력 캡처, 멈춘 명령, 호스트 동작 절차: 출력을 큰… | — | 델타 |

### Archived

Muse에 대응하는 것이 없는 Copilot/VS Code/Outlook/Replicate용으로 만들어졌으며, 다른 호스트를 위해 `archive/host-specific/` 아래에 온전히 보존됩니다.

| Skill | Needs | Status |
| --- | --- | --- |
| `replicate-imagery` | 기본 이미지 생성 | 보관됨 → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | 보관됨 → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | 보관됨 → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | 보관됨 → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | 보관됨 → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | 기본 브라우저 도구 | 보관됨 → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | 보관됨 → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | 보관됨 → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curation

단순 이식은 60개 스킬을 가져왔습니다. v0.2.0에서는 이 플러그인 자체의 비판적 사고 규율을 사용해 Muse 도입을 위해 선별했습니다: 틀 감사(가치는 Muse가 이미 기본으로 수행하는 것에 대한 상대적인 것이지 절대적인 스킬 품질이 아닙니다), 중요성 게이트(어시스턴트가 실제로 할 수 있는 일을 바꾸는 것을 도입합니다), 악마의 대변인(호스트의 시스템 프롬프트에 아첨해 실제 절차를 중복이라고 일축하지 않습니다).

- **유지 (29)** — Muse에 진정으로 새로운 능력이나 방법이며, 변경 없이 도입했습니다.
- **델타 (23)** — Muse의 기본 동작과 겹칩니다. Muse가 기본으로 수행하지 않는 것만 남긴 간결한 "Muse delta" 스킬로 다시 작성했습니다. 각 스킬은 디렉터리 이름, `name:` 프런트매터, 스크립트, 참조를 유지하고, 무엇이 기본인지, 무엇이 추가되는지, 언제 불러올지를 명시하는 `## Muse delta` 섹션을 갖습니다.
- **보관 (8)** — Muse에 대응하는 것이 없는 Copilot/VS Code/Outlook/Replicate용으로 만들어졌습니다. Muse 도입용이 아니라 다른 호스트를 위해 `archive/host-specific/` 아래에 온전히 보존됩니다.

위 표의 Tier 열이 모든 스킬을 표시합니다. 스킬별 근거는 [PORT-NOTES.md](PORT-NOTES.md#v020-curation)에 있습니다.

**v0.2.0 이후 추가** (2026년 10월): `github-data-api-push`(매니페스트로 복원했습니다. 이 스킬은 이식에 포함되어 출고되었지만 매니페스트에서 누락되어 있었습니다), `scoped-delegation`, 그리고 `ai-tell-audit`(`vary-construct.mjs` 재구성 변형 스크립트 포함).

**플래그십의 0.9.2로 미러링** (2026년 11월, 이 에디션의 0.3.0): 플래그십 릴리스 0.7.0부터 0.9.2까지가 이식되었습니다. 정식 스킬 라우팅과 결정적 헬퍼 스크립트, 새 `flint-interactions` 스킬을 포함한 Flint 1.0.1 업그레이드, `convert`, `render-chart`, `project-status` 스킬(원래 이식 이후 플래그십에 새로 추가됨), 0.9.1 변환기 안전 수정, 그리고 새로 고친 옵트인 모듈입니다. Copilot 호스트 기계 장치(플러그인 설치 프로그램, CI, Mall 전달)는 플래그십 전용으로 남습니다. 항목별 기록은 [PORT-NOTES.md](PORT-NOTES.md)에 있습니다. 매니페스트는 이제 61개 스킬을 선언합니다.

## Native capabilities instead of MCP servers

Copilot 에디션은 `plugin.json`에 선언되고 `setup-dependencies`가 프로비저닝하는 세 개의 MCP 서버, 즉 `flint`(차트), `replicate`(이미지 생성), `alex-playwright`(브라우저 검증)를 출고했습니다. Muse에는 MCP 소비자가 없으므로 이 에디션은 어느 것도 선언하지 않습니다. 그 기능은 호스트에 기본으로 내장되어 있습니다:

| Copilot edition | Muse edition |
| --- | --- |
| `flint` MCP server | 내장 차트 스킬 |
| `replicate` MCP server | 기본 미디어/이미지 생성 |
| `alex-playwright` MCP server | 기본 브라우저 도구 |

전체 매핑은 [docs/muse-capability-map.md](docs/muse-capability-map.md)에 있습니다. 해당 서버를 참조하던 스킬에는 그곳을 가리키는 Muse 에디션 노트가 달려 있고, Copilot 에디션의 프로비저닝 기계 장치(`setup-dependencies` 스크립트, 런타임 실행기)는 참고용으로 보존됩니다.

## What changed from the Copilot edition

- **플러그인 로더도, 설치 단계도 없습니다.** 스킬은 어시스턴트가 읽는 `skills/` 디렉터리에서 바로 사용됩니다. `plugin.json`은 `skills`와 `commands` 포인터를 유지하지만 `mcpServers`는 제거합니다.
- **상시 적용 지침이 옵트인 모듈이 되었습니다.** 15개 모듈이 `instructions/`에서 `muse-opt-in/`으로 이동했고 절대 자동으로 적용되지 않습니다. 도입은 사용자의 신중한 결정입니다. `muse-opt-in/README.md`를 참조하세요.
- **프롬프트는 채팅에 바로 쓸 수 있습니다.** 15개의 슬래시 명령 프롬프트는 대화에 붙여 넣는 프롬프트로 유지됩니다. `prompts/README.md`를 참조하세요.
- **MCP 서버가 없습니다.** 세 개의 서버는 Muse의 기본 기능에 매핑됩니다([기능 맵](docs/muse-capability-map.md)).
- **스킬 호환성 점검.** Copilot 전용 기계 장치(설치 경로, CLI 명령, 호스트별 MCP 등록)는 무력화되거나 Copilot 에디션 참고용으로 표시되었습니다. 스킬의 지적 내용은 변하지 않았습니다.
- **v0.2.0 큐레이션.** 60개 스킬 세트를 Muse 도입을 위해 선별했습니다: 29개는 변경 없이 유지, 23개는 간결한 "Muse delta" 스킬로 재작성, 8개는 `archive/host-specific/` 아래에 보관([Curation](#curation) 참조).
- **정체성.** `plugin.json`의 이름은 `alex-act-one-Muse`, 버전은 `0.5.0`, 저장소는 `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`입니다. 상태는 `development` 그대로입니다.
- 전체 변경 로그: [PORT-NOTES.md](PORT-NOTES.md).

### Version map

이 에디션은 플래그십과 독립적으로 버전을 매깁니다. 이 표는 각 Muse 릴리스가 어떤 플래그십 릴리스를 미러링하는지 기록하므로, 버전 번호를 저장소 간에 직접 비교하는 일은 없습니다. 저장소 이름의 철자는 `Alex_ACT_ONE_Muse`(Claude가 아니라 Muse)이며, 다른 철자는 404를 반환합니다.

| Muse edition | Mirrors flagship | Notes |
|---|---|---|
| v0.1.0 | v0.3.6 | Muse 호스트로의 단순 이식 |
| v0.2.0 | v0.6.0 | 큐레이션: 29개 유지, 23개 델타 개작, 8개 보관 |
| v0.3.0 | v0.9.2 | Flint 1.0.1, 변환기 안전, 결정적 헬퍼 |
| v0.4.0 | v0.10.0 | Creative Writing, Flint 1.1.1, 아티팩트 저장 계약, 의존성 블록 라우팅 |
| v0.5.0 | v0.11.0 | 지명 언급 경로(Agent Plugins 1.0), 자기 완결적 스킬, 간소화된 설치 문서 |

## Tests

```text
node --test
```

이 스위트는 Node만으로 실행됩니다: 패키지 관리자도, 테스트 프레임워크도, `package.json`도 필요 없습니다.

이 테스트들은 이 README가 명시하는 바를 단언합니다: 매니페스트와 디스크상의 파일이 양방향으로 일치하는지, 활성화 미리보기가 매니페스트가 선언한 것을 정확히 계획하는지, 각 스킬이 호스트가 읽는 프런트매터를 갖는지, 등록할 MCP 서버가 없고 기능 맵이 문서화되어 있는지, 위에 인용된 개수가 실제인지, 상대 링크 중 죽은 것이 없는지.

프로비저닝된 런타임이나 PowerShell이 필요한 점검은, 그것이 없는 곳에서는 실패가 아니라 건너뜀으로 처리됩니다. 따라서 깨끗한 체크아웃은 수행하라고 요청받은 적 없는 단계에 대해 빨간불을 보고하지 않습니다.

릴리스 단계와 그 단계를 만들게 한 실패들은 [릴리스 체크리스트](RELEASE-CHECKLIST.md)에 있습니다.

## What Is Next

[로드맵](ROADMAP.md)을 참조하세요.

## License

MIT — Fabio Correa. [LICENSE](LICENSE)를 참조하세요.
