# PAI: Physical AI 공부 저장소

이 파일은 Claude(CLAUDE.md)와 ChatGPT Codex(AGENTS.md)가 함께 읽는 프로젝트 안내예요. **두 파일은 내용이 같아야 해요.** 한쪽을 고치면 다른 쪽에도 똑같이 반영하세요.

## 목적

- 주노의 Physical AI 공부 기록과 실습 코드를 모으는 곳이에요.
- 목표: **SO-101** 로봇 팔로 모방학습 → 시뮬레이션 강화학습 → **sim-to-sim 전이**까지 한 바퀴 돌기 (선택: sim-to-real).
- 하루 2시간, 약 **16주** (2026-12-14 시작, 2027-04-04 마감 예상).

| 단계 | 기간 | 주제 | 끝내는 기준 |
| --- | --- | --- | --- |
| 0 | 12/14 ~ 12/27 | Python과 터미널 | NumPy로 2관절 팔 끝점 계산 + matplotlib 그리기 |
| 1 | 12/28 ~ 1/10 | 로봇과 로봇 학습 큰 그림 | 2D 팔 역기구학으로 마우스 클릭 지점 따라가기 |
| 2 | 1/11 ~ 2/7 | SO-101 실물 모방학습 | 큐브 집기 50회 녹화 → ACT 학습, SmolVLA와 비교 |
| 3 | 2/8 ~ 3/7 | 시뮬레이션과 강화학습 | MuJoCo SO-101 Reach를 PPO로 학습 |
| 4 | 3/8 ~ 4/4 | Sim-to-Sim 전이 | 학습/실행 엔진 조합별 성공률 비교 표 |
| 5 | 선택 | Sim-to-Real | 시뮬레이션 정책을 실제 SO-101에서 실행 |

자세한 로드맵: [affine/00-로드맵.md](affine/00-로드맵.md)

## 환경

- PC: Ubuntu 22.04, RTX 4060 8GB, conda 환경 `lerobot`
- Isaac Sim/Lab은 VRAM이 부족할 수 있어요. headless와 적은 병렬 환경으로 돌리고, 막히면 MuJoCo나 Genesis로 대신해요.

## 서버 구성 (요약)

- **홈 서버** (`ssh junho_server`, Ubuntu 24.04, GUI 없음): Docker + Caddy로 AFFiNE(`affine.junoeasy.site`)과 `junoeasy.site` 전체(포트폴리오, 데모, 백엔드)를 서빙해요. 이 저장소 작업 폴더는 `~/Physical-AI`예요.
- **Oracle 서버** (`ssh junho_oracle`): 예전에 `junoeasy.site`를 서빙하던 곳이에요. 2026-12-12에 홈 서버로 옮겼고, 컨테이너는 아직 남아 있어요.
- 자세한 내용: [docs/server-setup.md](docs/server-setup.md), 서버에서 Claude 쓰기: [docs/home-server-claude.md](docs/home-server-claude.md)

## 폴더 구조

- `docs/`: 작업 기록 (서버 설정, 세팅 과정 등). **공개 저장소**라 IP 같은 민감한 값은 `docs/private/`(git 제외)에만 적고, 문서에는 `<ORACLE_IP>`처럼 이름으로 써요.
- `affine/`: AFFiNE 공부 노트(PAI_study 워크스페이스)의 원본 마크다운과 생성 스크립트. `build.mjs`를 다시 실행하면 AFFiNE 페이지를 덮어써서 사용자 수정이 사라지니 함부로 실행하지 마세요.
- 실습 코드는 앞으로 `labs/<번호>-<이름>/` 아래에 두세요 (예: `labs/01-fk-2link/`).

## 기록 규칙

- 작업을 마치면 `docs/`에 한국어 마크다운으로 기록을 남겨요: 무엇을, 왜, 어떻게 했는지와 다시 쓸 명령어.
- 공부 내용(개념, 실습 결과, 데일리 노트)은 AFFiNE PAI_study에 정리해요.
- **비밀번호, 토큰, 키, 개인 정보는 절대 저장소에 넣지 않아요.** 데이터셋, 모델 체크포인트, 영상 같은 큰 파일도 커밋하지 않아요 (`.gitignore` 참고).
- 다른 도구(Claude, Codex)가 남긴 파일은 지우지 말고 이어서 써요.
- 설명은 쉬운 한국어로, 초보자 기준으로 써요.
