# Physical AI 공부 기록

**SO-101** 로봇 팔로 Physical AI를 처음부터 공부하는 저장소예요.
모방학습 → 시뮬레이션 강화학습 → **sim-to-sim 전이**까지 한 바퀴 도는 게 목표예요 (선택: sim-to-real).

- 기간: 하루 2시간, 약 16주 (2026-12-14 시작, 2027-04-04 마감 예상)
- 환경: Ubuntu 22.04, RTX 4060 8GB, conda 환경 `lerobot`

## 로드맵

| 단계 | 기간 | 주제 | 끝내는 기준 |
| --- | --- | --- | --- |
| 0 | 12/14 ~ 12/27 | Python과 터미널 | NumPy로 2관절 팔 끝점 계산 + matplotlib 그리기 |
| 1 | 12/28 ~ 1/10 | 로봇과 로봇 학습 큰 그림 | 2D 팔 역기구학으로 마우스 클릭 지점 따라가기 |
| 2 | 1/11 ~ 2/7 | SO-101 실물 모방학습 | 큐브 집기 50회 녹화 → ACT 학습, SmolVLA와 비교 |
| 3 | 2/8 ~ 3/7 | 시뮬레이션과 강화학습 | MuJoCo SO-101 Reach를 PPO로 학습 |
| 4 | 3/8 ~ 4/4 | Sim-to-Sim 전이 | 학습/실행 엔진 조합별 성공률 비교 표 |
| 5 | 선택 | Sim-to-Real | 시뮬레이션 정책을 실제 SO-101에서 실행 |

자세한 로드맵과 단계별 자료: [affine/00-로드맵.md](affine/00-로드맵.md)

## 진행 상황

- [ ] 0단계. Python과 터미널
- [ ] 1단계. 로봇과 로봇 학습 큰 그림
- [ ] 2단계. SO-101 실물 모방학습
- [ ] 3단계. 시뮬레이션과 강화학습
- [ ] 4단계. Sim-to-Sim 전이
- [ ] 5단계 (선택). Sim-to-Real

## 폴더 구조

```
.
├── README.md          이 파일
├── CLAUDE.md          Claude용 프로젝트 안내 (AGENTS.md와 내용 같음)
├── AGENTS.md          ChatGPT Codex용 프로젝트 안내
├── affine/            공부 노트(AFFiNE) 원본 마크다운과 생성 스크립트
│   ├── 00~04-*.md     로드맵, 데일리 노트, 개념 정리, 실습 기록, 포트폴리오 초안
│   └── pages/         AFFiNE 페이지 사본 (단계, 개념, 실습 페이지)
├── docs/              작업 기록 (서버 설정, 노트 세팅 과정 등)
└── labs/              실습 코드 (앞으로 추가, 예: labs/01-fk-2link/)
```

## 공부 노트

- 개념 정리, 실습 결과, 데일리 노트는 셀프호스팅한 AFFiNE 워크스페이스에 정리해요.
- 이 저장소의 [affine/](affine/) 폴더는 그 노트의 사본이에요.

## 참고 자료

- [LeRobot SO-101 문서](https://huggingface.co/docs/lerobot/so101)
- [Hugging Face Robotics Course](https://huggingface.co/learn/robotics-course)
- [Hugging Face Deep RL Course](https://huggingface.co/learn/deep-rl-course/unit0/introduction)
- [MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie)
- [Isaac Lab: PhysX와 Newton 간 정책 전이](https://isaac-sim.github.io/IsaacLab/main/source/how-to/transfer_policies_between_physx_and_newton.html)

## 이 저장소를 함께 쓰는 도구

Claude Code와 ChatGPT Codex가 함께 작업해요. 두 도구 모두 [CLAUDE.md](CLAUDE.md) / [AGENTS.md](AGENTS.md)의 규칙을 따라요.
