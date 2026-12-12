# AFFiNE 공부 노트 워크스페이스 세팅 기록

작성일: 2026-12-12

서버 쪽 작업(AFFiNE 설치, 도메인, HTTPS 등)은 [server-setup.md](server-setup.md)에 따로 정리돼 있어요. 이 문서는 그 위에서 **공부 노트 내용을 채운 과정**만 다뤄요.

## 결과

- 워크스페이스: **PAI_study** → https://affine.junoeasy.site/workspace/d3cdf430-aed6-4e21-822a-4431fd0d261e
- 사이드바 폴더 5개와 페이지 6개를 만들었어요.

| 폴더 | 페이지 | 원본 마크다운 |
| --- | --- | --- |
| 00 로드맵 | 로드맵 요약 (SO-101, 16주) | [../affine/00-로드맵.md](../affine/00-로드맵.md) |
| 01 데일리 노트 | 데일리 노트 사용법 | [../affine/01-데일리-노트.md](../affine/01-데일리-노트.md) |
| 01 데일리 노트 | 데일리 노트 템플릿 | [../affine/데일리-노트-템플릿.md](../affine/데일리-노트-템플릿.md) |
| 02 개념 정리 | 개념 정리 목록 | [../affine/02-개념-정리.md](../affine/02-개념-정리.md) |
| 03 실습 기록 | 실습 기록 목록 | [../affine/03-실습-기록.md](../affine/03-실습-기록.md) |
| 04 포트폴리오 초안 | 포트폴리오 초안 | [../affine/04-포트폴리오-초안.md](../affine/04-포트폴리오-초안.md) |

로드맵 요약의 원본은 Claude 문서 [Physical AI 공부 로드맵 (SO-101 + Sim-to-Sim)](https://claude.ai/artifact/CSJQWtuqtjtPz7kmaYqeri)이에요. 0~4단계(2+2+4+4+4주)를 합쳐 약 16주, 2026-12-14 시작 기준으로 날짜를 붙였어요.

워크스페이스를 만들 때 AFFiNE가 자동으로 넣은 예시(First Folder, Getting Started, How to use folder and Tags)는 그대로 두었어요. 필요 없으면 직접 지우면 돼요.

## 어떻게 넣었나

1. **API 확인**: AFFiNE 0.27부터 개인 액세스 토큰 GraphQL API가 없어졌어요. 그래서 커뮤니티 도구 [affine-mcp-server](https://github.com/DAWNCR0W/affine-mcp-server)(v3.18.0)를 썼어요. 이메일/비밀번호로 로그인한 세션으로 폴더 생성, 마크다운으로 페이지 생성을 지원해요.
2. **설치 (PC, sudo 없음)**: Node.js v22.12.0을 `~/.local/node`에 풀고 `npm i -g affine-mcp-server`.
   ```bash
   export PATH=~/.local/node/bin:$PATH
   ```
   이 줄이 없으면 `node`를 못 찾는다는 오류가 나요. 자주 쓰면 `~/.bashrc`에 추가하세요.
3. **로그인**: `affine-mcp login`으로 URL `https://affine.junoeasy.site`, 이메일, 비밀번호를 입력하고 PAI_study를 기본 워크스페이스로 골랐어요. 로그인 세션은 `~/.config/affine-mcp/config`(권한 600)에만 저장돼요. 채팅에는 비밀번호를 남기지 않았어요.
4. **생성**: MCP 도구 `create_folder`로 폴더 5개, `create_doc_from_markdown`(`folderId` 지정)으로 페이지 6개를 만들고, `export_doc_markdown`으로 표와 링크가 제대로 들어갔는지 확인했어요.

서버 설정(compose, Caddy, config.json)은 건드리지 않았어요.

## 다음에 쓸 때

- 상태 확인: `affine-mcp status`
- 워크스페이스 목록과 변경: `affine-mcp workspaces`, `affine-mcp workspace <id>`
- 데일리 노트: AFFiNE에서 "데일리 노트 템플릿"을 복제하고 제목을 날짜로 바꿔 01 폴더에 넣기

## 2차 구체화 (2026-12-12)

"문서만 있는" 상태에서 할 일, 링크, 진행 관리가 되도록 늘렸어요. 지금 워크스페이스 페이지는 총 33개(예시 2개 제외)예요.

| 폴더 | 추가된 것 |
| --- | --- |
| 00 로드맵 | 홈(시작 페이지, 매일 루틴), 단계 페이지 6개(0~5단계, 주차별 체크리스트, 관련 개념/실습/자료, 단계 회고), 주간 진행 보드 |
| 01 데일리 노트 | 첫 노트 `2026-12-14` (저널 날짜 지정, 1주차 1일차 할 일 미리 채움). 템플릿에 "오늘 할 일", "관련 페이지" 칸 추가 |
| 02 개념 정리 | 개념 페이지 11개 (한 줄 정의, 답할 질문 체크리스트, 내 말로 정리, 관련 실습, 참고 자료) |
| 03 실습 기록 | 실습 페이지 7개 (목표, 할 일 체크리스트, 환경, 실행한 명령, 결과 표, 배운 점, 관련 개념) |
| 04 포트폴리오 초안 | 프로젝트별로 근거 실습 페이지 링크와 작성 시점(8주차, 16주차) 추가 |

- **링크**: 모든 페이지 맨 위에 홈 · 로드맵 요약 · 주간 진행 보드 바로가기가 있고, 단계 ↔ 개념 ↔ 실습 ↔ 포트폴리오가 AFFiNE 페이지 링크(LinkedPage)로 서로 연결돼 있어요.
- **투두**: 16주 × 3~4개 주차별 할 일이 단계 페이지에 체크박스로 있어요. 로드맵 요약, 개념 목록, 실습 목록, 포트폴리오에도 완료 체크가 있어요.
- **주간 진행 보드**: 데이터베이스 1개(16행: 주차, 단계, 기간, 상태, 핵심 할 일, 회고)에 보기 3개(표, 상태별 칸반, 단계별 칸반).
- **태그**: 단계0~단계5, 개념, 실습, 데일리.
- **아이콘**: 처음엔 이모지 아이콘을 달았다가 지저분하다는 의견에 모두 지웠어요. 홈 페이지 제목도 "홈"으로 바꿨어요.

### 파일

- 페이지 내용 사본: [../affine/pages/](../affine/pages/) (AFFiNE 페이지 링크는 사본에서 빠져 있어요. 처음 만든 [../affine/*.md](../affine/)는 1차 버전이라 지금과 달라요)
- 생성 스크립트: [../affine/build.mjs](../affine/build.mjs), 페이지 ID 목록: [../affine/ids.json](../affine/ids.json)
- 다시 실행하면 같은 페이지를 덮어써요(보드 표는 새로 만들어져 체크한 상태가 지워짐). 내용을 직접 고치기 시작한 뒤에는 실행하지 마세요.

## 데일리 노트를 저널 템플릿으로 (2026-12-12)

AFFiNE에는 저널(Journals) 기능이 있어서 날짜별 페이지가 자동으로 생기고, 저널 전용 템플릿을 지정하면 새 날짜 페이지에 그 내용이 자동으로 들어가요 ([AFFiNE 템플릿 문서](https://docs.affine.pro/features/template)).

- "데일리 노트 템플릿" 본문을 저널용으로 정리했어요. 날짜는 저널 제목이 대신하니까 빼고, 맨 위 바로가기 줄과 "복제해서 쓰세요" 안내도 뺐어요. 빈 체크박스는 "할 일 1"처럼 자리 표시 글자를 넣어야 체크박스로 들어가요.
- "데일리 노트 사용법"을 저널 기준 사용법으로 바꿨어요.
- 템플릿 지정 자체는 affine-mcp로 바꿀 수 없어서(문서 속성 `Template`, 워크스페이스 설정 `My Template`) 화면에서 직접 해요.
  1. 데일리 노트 템플릿 → 위쪽 Property(속성) → Template 체크
  2. Settings → Workspace → Preference → My Template → Journal 템플릿 = 데일리 노트 템플릿
- 바꾼 본문 사본: [../affine/journal-pages.json](../affine/journal-pages.json)
