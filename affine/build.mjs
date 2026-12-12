// Builds the detailed PAI_study notes in AFFiNE. Phase 1 creates placeholder docs, phase 2 fills content with cross links.
import fs from "node:fs";
const G = process.env.G;
const { Client } = await import(`${G}/affine-mcp-server/node_modules/@modelcontextprotocol/sdk/dist/esm/client/index.js`);
const { StdioClientTransport } = await import(`${G}/affine-mcp-server/node_modules/@modelcontextprotocol/sdk/dist/esm/client/stdio.js`);
const t = new StdioClientTransport({ command: `${process.env.HOME}/.local/node/bin/affine-mcp`, args: [], env: { ...process.env }, stderr: "ignore" });
const c = new Client({ name: "build", version: "1" });
await c.connect(t);
const call = async (name, args) => {
  const r = await c.callTool({ name, arguments: args }, undefined, { timeout: 180000 });
  const txt = r.content.map(x => x.text).join("\n");
  if (r.isError) throw new Error(`${name} failed: ${txt}`);
  try { return JSON.parse(txt); } catch { return txt; }
};

const F = { road: "-7-W3xYAYlwD8vrJnE6KT", daily: "xxYvgAf2XcJVRW96c11H7", concept: "G7-Uv2I-ZbaaMXOTMv4te", lab: "TWKSuVY_peqMbMY7o6uTj", port: "zCD8x7GRY8ZUeJYyQd-Qr" };
const ids = JSON.parse(fs.existsSync("ids.json") ? fs.readFileSync("ids.json", "utf8") : "{}");
Object.assign(ids, { roadmap: "50oWEqWMeU", dailyGuide: "S4dRVLpTD_", template: "x0bMwX-yEm", conceptList: "C_tZGABgzz", labList: "0juRx-AP9i", portfolio: "VEUQA0FLgr" });
const L = (k, label) => `[${label ?? TITLE[k]}](LinkedPage:${ids[k]})`;

// ---------- page catalogue ----------
const TITLE = {
  home: "🏠 홈 (여기서 시작)", board: "주간 진행 보드",
  s0: "0단계. Python과 터미널 (1~2주)", s1: "1단계. 로봇과 로봇 학습 큰 그림 (3~4주)", s2: "2단계. SO-101 실물 모방학습 (5~8주)",
  s3: "3단계. 시뮬레이션과 강화학습 (9~12주)", s4: "4단계. Sim-to-Sim 전이 (13~16주)", s5: "5단계 (선택). Sim-to-Real",
  c1: "좌표계와 변환 행렬", c2: "순기구학과 역기구학", c3: "제어 주기와 PD 제어 (stiffness, damping)", c4: "정책, 관측, 행동",
  c5: "모방학습: ACT와 Diffusion Policy", c6: "VLA: SmolVLA, π0, GR00T", c7: "강화학습 기초: MDP, 보상, PPO", c8: "MJCF와 URDF",
  c9: "물리 엔진 차이: MuJoCo, PhysX, Newton, Genesis", c10: "도메인 랜덤화", c11: "Sim-to-Sim과 Sim-to-Real",
  p0: "실습 0. SO-101 처음 움직이기", p1: "실습 1. 2관절 팔 순기구학 그리기", p2: "실습 2. 역기구학으로 마우스 따라가기",
  p3: "실습 3. 큐브 집기 모방학습 (ACT vs SmolVLA)", p4: "실습 4. Gymnasium으로 PPO 맛보기", p5: "실습 5. MuJoCo SO-101 Reach (PPO)",
  p6: "실습 6. 엔진 간 정책 전이 실험", d1: "2026-12-14",
  roadmap: "로드맵 요약 (SO-101, 16주)", dailyGuide: "데일리 노트 사용법", template: "데일리 노트 템플릿",
  conceptList: "개념 정리 목록", labList: "실습 기록 목록", portfolio: "포트폴리오 초안",
};
const FOLDER = { home: F.road, board: F.road, s0: F.road, s1: F.road, s2: F.road, s3: F.road, s4: F.road, s5: F.road, d1: F.daily };
for (let i = 1; i <= 11; i++) FOLDER["c" + i] = F.concept;
for (let i = 0; i <= 6; i++) FOLDER["p" + i] = F.lab;
const ICON = { home: "🏠", board: "📊", s0: "🐍", s1: "🦾", s2: "🤖", s3: "🎮", s4: "🔁", s5: "🌏", roadmap: "🗺️", template: "📝", dailyGuide: "📅", conceptList: "💡", labList: "🧪", portfolio: "💼", d1: "📅" };
for (let i = 1; i <= 11; i++) ICON["c" + i] = "💡";
for (let i = 0; i <= 6; i++) ICON["p" + i] = "🧪";
const TAGS = { s0: ["단계0"], s1: ["단계1"], s2: ["단계2"], s3: ["단계3"], s4: ["단계4"], s5: ["단계5"], d1: ["데일리"],
  c1: ["개념", "단계1"], c2: ["개념", "단계1"], c3: ["개념", "단계1"], c4: ["개념", "단계2"], c5: ["개념", "단계2"], c6: ["개념", "단계2"],
  c7: ["개념", "단계3"], c8: ["개념", "단계3"], c9: ["개념", "단계4"], c10: ["개념", "단계4"], c11: ["개념", "단계4"],
  p0: ["실습", "단계0"], p1: ["실습", "단계0"], p2: ["실습", "단계1"], p3: ["실습", "단계2"], p4: ["실습", "단계3"], p5: ["실습", "단계3"], p6: ["실습", "단계4"] };

// ---------- phase 1: create placeholders ----------
for (const k of Object.keys(FOLDER)) {
  if (ids[k]) continue;
  const r = await call("create_doc_from_markdown", { title: TITLE[k], markdown: "작성 중", folderId: FOLDER[k] });
  ids[k] = r.docId; fs.writeFileSync("ids.json", JSON.stringify(ids, null, 1));
  console.log("created", k, r.docId);
}

// ---------- content ----------
const LINK = {
  jump: "[점프 투 파이썬](https://wikidocs.net/book/1)", hfr: "[HF Robotics Course](https://huggingface.co/learn/robotics-course)",
  tut: "[Robot Learning: A Tutorial](https://arxiv.org/abs/2510.12403)", so101: "[LeRobot SO-101 문서](https://huggingface.co/docs/lerobot/so101)",
  inst: "[LeRobot 설치 문서](https://huggingface.co/docs/lerobot/en/installation)", real: "[실물 로봇 시작하기](https://huggingface.co/docs/lerobot/en/getting_started_real_world_robot)",
  lr: "[LeRobot 문서](https://huggingface.co/docs/lerobot/en)", seeed: "[Seeed SO-101 가이드](https://wiki.seeedstudio.com/lerobot_so100m_new/)",
  drl: "[HF Deep RL Course](https://huggingface.co/learn/deep-rl-course/unit0/introduction)", men: "[MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie)",
  nexus: "[so101-nexus-mujoco](https://pypi.org/project/so101-nexus-mujoco/)", leisaac: "[LeIsaac](https://lightwheelai.github.io/leisaac/)",
  xfer: "[Isaac Lab: Transfer Policies Between PhysX and Newton](https://isaac-sim.github.io/IsaacLab/main/source/how-to/transfer_policies_between_physx_and_newton.html)",
  gen: "[Genesis 문서](https://genesis-world.readthedocs.io/en/v1.2.1/user_guide/getting_started/policy_training/examples/index.html)",
  nv: "[NVIDIA: Train an SO-101 Robot From Sim-to-Real](https://docs.nvidia.com/learning/physical-ai/sim-to-real-so-101/latest/index.html)",
  typing: "[NVIDIA: SO-101 키보드 타이핑 예제](https://docs.nvidia.com/isaaclab/resources/sim-2-real-deployment-of-policies-trained-in-isaac-lab/so-101-keyboard-typing-with-isaac-lab)",
  orig: "[원본 로드맵 (Claude 문서)](https://claude.ai/artifact/CSJQWtuqtjtPz7kmaYqeri)",
  gym: "[Gymnasium 문서](https://gymnasium.farama.org/)", sb3: "[Stable-Baselines3 문서](https://stable-baselines3.readthedocs.io/)",
  mj: "[MuJoCo 문서](https://mujoco.readthedocs.io/)",
};
const nav = (stageKey) => `${L("home", "🏠 홈")} · ${L("roadmap", "로드맵 요약")} · ${L("board", "주간 진행 보드")}${stageKey ? " · " + L(stageKey) : ""}`;

// weeks: [week, stage, start, end, focus, todos[]]
const WEEKS = [
  [1, "s0", "12/14", "12/20", "SO-101 첫 실습 + Python 기초", [
    `${L("p0")} 1~4일차 따라 하기 (환경 확인 → 모터 설정 → 캘리브레이션 → 텔레오퍼레이션)`,
    `GitHub에 공부용 저장소(예: pai-study) 만들고 첫 커밋 올리기`,
    `${LINK.jump} 1~3장 (자료형, 제어문) 읽고 예제 직접 쳐 보기`,
    `git 기본 명령 정리: clone, add, commit, push, branch`]],
  [2, "s0", "12/21", "12/27", "Python 마무리 + 첫 미니 프로젝트", [
    `${LINK.jump} 4~5장 (함수, 클래스, 모듈)`,
    `NumPy 배열, 삼각함수, matplotlib 그래프 연습`,
    `${LINK.hfr} Unit 0 (선수지식) 훑기`,
    `${L("p1")} 완료하고 커밋`]],
  [3, "s1", "12/28", "1/3", "로봇 학습 큰 그림 + 좌표계", [
    `${LINK.hfr} Unit 1 (로봇 학습과 LeRobot 생태계)`,
    `${L("c1")} 정리`,
    `${L("c2")} 중 순기구학 부분 정리`,
    `${LINK.tut} 서론과 목차만 훑어 전체 지도 그리기`]],
  [4, "s1", "1/4", "1/10", "고전 로보틱스 + 역기구학", [
    `${LINK.hfr} Unit 2 (고전 로보틱스)`,
    `${L("c2")} 중 역기구학(해석적, 야코비안) 정리`,
    `${L("c3")} 정리`,
    `${L("p2")} 완료하고 커밋`]],
  [5, "s2", "1/11", "1/17", "LeRobot 데이터 녹화 준비", [
    `${LINK.real} 문서 정독, 데이터셋(LeRobotDataset) 구조 이해`,
    `카메라 연결하고 lerobot-record로 시험 녹화 10회`,
    `Hugging Face Hub에 데이터셋 올리고 시각화 도구로 확인`,
    `${L("c4")} 정리`]],
  [6, "s2", "1/18", "1/24", "본 데이터 녹화", [
    `큐브 집어 상자에 넣기 50회 녹화 (조명, 큐브 위치 조금씩 바꾸기)`,
    `잘못된 에피소드 걸러 내고 데이터셋 버전 기록`,
    `${L("c5")} 정리`]],
  [7, "s2", "1/25", "1/31", "ACT 학습과 평가", [
    `RTX 4060으로 ACT 학습 (배치 크기, 학습 시간, VRAM 사용량 기록)`,
    `실물에서 20회 평가하고 성공률 기록`,
    `실패 영상 보고 원인 메모 (그립, 위치, 조명)`]],
  [8, "s2", "2/1", "2/7", "SmolVLA 비교 + 정리", [
    `${L("c6")} 정리`,
    `같은 데이터로 SmolVLA 파인튜닝, 20회 평가`,
    `ACT vs SmolVLA 표로 비교해서 ${L("p3")}에 기록`,
    `${L("portfolio")} 프로젝트 1 초안 쓰기`]],
  [9, "s3", "2/8", "2/14", "강화학습 기초", [
    `${LINK.drl} Unit 1~2 (MDP, Q-learning)`,
    `${L("c7")} 앞부분 정리`,
    `${L("p4")} 시작: Gymnasium 설치, CartPole 랜덤 정책 돌려 보기`]],
  [10, "s3", "2/15", "2/21", "DQN, PPO", [
    `${LINK.drl} Unit 3 (DQN), Unit 8 (PPO)`,
    `${L("c7")} 중 PPO 정리`,
    `${L("p4")} 완료: Stable-Baselines3 PPO로 CartPole, Pendulum 학습 곡선 비교`]],
  [11, "s3", "2/22", "2/28", "MuJoCo와 SO-101 모델", [
    `${LINK.mj} 기초, MuJoCo 뷰어 띄우기`,
    `${LINK.men}와 ${LINK.nexus}로 SO-101 모델 불러오기`,
    `${L("c8")} 정리`]],
  [12, "s3", "3/1", "3/7", "SO-101 Reach 학습", [
    `${L("p5")}: Reach 과제를 PPO로 학습, 학습 곡선과 성공 영상 저장`,
    `(선택) ${LINK.leisaac} 설치해서 Isaac Lab에서 SO-101 띄워 보기`,
    `3단계 회고를 데일리 노트에 쓰기`]],
  [13, "s4", "3/8", "3/14", "엔진 차이 이해 + 공식 예제", [
    `${L("c9")}, ${L("c11")} 정리`,
    `${LINK.xfer} 따라 Isaac-Lift-Franka: PhysX에서 학습 → Newton에서 실행 (headless)`,
    `VRAM 부족하면 B 트랙(MuJoCo → Genesis)으로 전환하고 이유 기록`]],
  [14, "s4", "3/15", "3/21", "SO-101 정책 옮기기", [
    `3단계 Reach 정책을 다른 엔진(Newton 또는 Genesis)에서 실행`,
    `관측/행동 형식, 관절 순서, 제어 주기, 게인(stiffness, damping) 맞추기 체크리스트 작성`,
    `엔진별 차이를 ${L("p6")}에 기록`]],
  [15, "s4", "3/22", "3/28", "도메인 랜덤화 실험", [
    `${L("c10")} 정리`,
    `마찰, 질량, 게인 랜덤화 넣어 재학습`,
    `학습/실행 엔진 조합별로 50 에피소드씩 성공률 측정`]],
  [16, "s4", "3/29", "4/4", "결과 정리와 회고", [
    `성공률 표와 그래프 완성, ${L("p6")} 마무리`,
    `${L("portfolio")} 프로젝트 2, 3 초안 쓰기`,
    `16주 회고, ${L("s5")} 진행 여부 결정`]],
];
const weekBlock = (w) => `### ${w[0]}주차 (${w[2]} ~ ${w[3]}): ${w[4]}\n\n${w[5].map(x => `- [ ] ${x}`).join("\n")}`;
const weeksOf = (s) => WEEKS.filter(w => w[1] === s).map(weekBlock).join("\n\n");

const STAGE = {
  s0: { goal: "Python 문법(변수, 함수, 반복문, 클래스), 터미널, git, 가상환경(conda)을 다룰 수 있게 되기. 첫 주에 SO-101을 한 번 움직여 보며 동기 얻기.",
    done: `${L("p1")} 완료 + ${L("p0")} 텔레오퍼레이션 성공`, concepts: [], labs: ["p0", "p1"], res: [LINK.jump + " 1~5장", LINK.hfr + " Unit 0", LINK.inst, LINK.so101] },
  s1: { goal: "관절, 좌표계, 순기구학/역기구학, 제어 주기 같은 기본 개념과 '고전 로보틱스 vs 로봇 학습'의 차이를 이해하기.",
    done: `${L("p2")} 완료 + 개념 페이지 3개 정리`, concepts: ["c1", "c2", "c3"], labs: ["p2"], res: [LINK.hfr + " Unit 1~2", LINK.tut] },
  s2: { goal: "LeRobot 설치 → 캘리브레이션 → 텔레오퍼레이션 → 데이터셋 녹화 → 정책 학습 → 실물 실행까지 한 사이클 완주하기.",
    done: `${L("p3")}에 ACT, SmolVLA 성공률 비교 표 완성`, concepts: ["c4", "c5", "c6"], labs: ["p3"], res: [LINK.so101, LINK.real, LINK.lr + " (ACT, SmolVLA 정책 페이지)", LINK.seeed] },
  s3: { goal: "강화학습의 원리를 익히고, 시뮬레이터 안에서 SO-101을 움직여 Reach 동작을 PPO로 학습시키기.",
    done: `${L("p5")} 학습 곡선과 성공 영상 저장`, concepts: ["c7", "c8"], labs: ["p4", "p5"], res: [LINK.drl + " Unit 1~3, 8", LINK.gym, LINK.sb3, LINK.mj, LINK.men, LINK.nexus, LINK.leisaac] },
  s4: { goal: "한 물리 엔진에서 학습한 정책을 다른 엔진에서 실행하고, 차이를 줄이는 방법(형식 맞추기, 도메인 랜덤화)을 실험으로 확인하기. **이번 16주의 목표 지점이에요.**",
    done: `${L("p6")}에 학습/실행 엔진 조합별 성공률 표 완성`, concepts: ["c9", "c10", "c11"], labs: ["p6"], res: [LINK.xfer, LINK.gen] },
};
const stagePage = (s) => {
  const S = STAGE[s];
  return `${nav()}

## 목표

${S.goal}

**끝내는 기준**: ${S.done}

## 주차별 할 일

하루 2시간 기준이에요. 그날 한 일은 ${L("template", "데일리 노트")}에 적고, 주가 끝나면 ${L("board", "주간 진행 보드")}의 상태를 바꿔 주세요.

${weeksOf(s)}

## 관련 개념

${S.concepts.length ? S.concepts.map(k => `- ${L(k)}`).join("\n") : "- 이 단계는 개념 페이지 없이 자료를 따라가요."}

## 관련 실습

${S.labs.map(k => `- ${L(k)}`).join("\n")}

## 자료

${S.res.map(x => `- ${x}`).join("\n")}

## 단계 회고

- 잘된 것:
- 아쉬운 것:
- 다음 단계에 가져갈 것:
`;
};
const s5Page = () => `${nav()}

16주 이후 여유가 있으면 이어 가는 선택 과정이에요. 4단계에서 배운 "엔진 차이"가 "현실과의 차이"로 바뀌어요.

## 목표

시뮬레이션에서 만든 정책을 실제 SO-101에서 돌리기.

## 할 일 후보

- [ ] ${LINK.nv} 과정 훑고 필요한 디스크(70GB 이상)와 GPU 조건 확인
- [ ] ${LINK.typing} 따라 하기
- [ ] 시뮬레이션과 실물의 관절 범위, 게인, 제어 주기 비교표 만들기
- [ ] 실제 데이터와 시뮬레이션 데이터를 섞어 학습(공동학습)해 보기
- [ ] 포트폴리오에 Sim-to-Real 프로젝트 추가

## 관련

- ${L("c11")}
- ${L("c10")}
`;

const CONCEPT = {
  c1: ["s1", ["p1", "p2"], "로봇의 각 부분 위치와 방향을 숫자로 나타내는 기준과, 기준 사이를 옮기는 4x4 행렬", ["회전 행렬과 평행이동을 하나의 동차 변환 행렬로 합치는 법", "월드, 베이스, 관절, 끝점(엔드 이펙터) 좌표계의 관계", "변환을 곱하는 순서가 왜 중요한가"], [LINK.hfr + " Unit 2"]],
  c2: ["s1", ["p1", "p2"], "관절 각도로 끝점 위치를 구하는 것이 순기구학, 원하는 끝점 위치로 관절 각도를 구하는 것이 역기구학", ["2관절 팔의 순기구학 공식 직접 유도", "역기구학의 해가 여러 개이거나 없는 경우", "야코비안과 수치적 역기구학(반복 계산)"], [LINK.hfr + " Unit 2", LINK.tut]],
  c3: ["s1", ["p0", "p6"], "로봇에 명령을 보내는 주기(Hz)와, 목표 각도와 현재 각도의 차이로 힘을 정하는 PD 제어", ["P(비례)와 D(미분) 항이 각각 하는 일", "stiffness, damping 값이 크거나 작을 때 동작 차이", "시뮬레이터마다 제어 주기와 게인이 다르면 생기는 문제 (4단계와 연결)"], [LINK.hfr + " Unit 2", LINK.xfer]],
  c4: ["s2", ["p3"], "정책은 관측(카메라 영상, 관절 각도)을 받아 행동(다음 관절 목표값)을 내놓는 함수", ["관측과 행동의 형식(차원, 단위, 순서)", "행동 청크(한 번에 여러 스텝 예측)의 의미", "LeRobot 데이터셋에서 observation, action 키 찾아보기"], [LINK.real, LINK.lr]],
  c5: ["s2", ["p3"], "사람의 시연 데이터를 따라 하도록 정책을 학습하는 방법", ["ACT: 트랜스포머로 행동 청크를 예측하는 구조", "Diffusion Policy: 노이즈를 걷어 내며 행동을 만드는 방식", "시연 수, 시연 품질이 성공률에 주는 영향"], [LINK.lr + " (ACT 정책 페이지)", LINK.tut]],
  c6: ["s2", ["p3"], "카메라 영상과 언어 지시를 함께 받아 행동을 내놓는 큰 모델 (Vision-Language-Action)", ["SmolVLA, π0, GR00T의 크기와 특징 비교", "사전학습 모델을 내 데이터로 파인튜닝하는 이유", "VRAM 8GB에서 돌릴 수 있는 범위"], [LINK.lr + " (SmolVLA 정책 페이지)", LINK.nv]],
  c7: ["s3", ["p4", "p5"], "시행착오와 보상으로 정책을 학습하는 방법", ["MDP: 상태, 행동, 보상, 전이", "가치 함수와 정책 경사", "PPO의 clip이 하는 일, 주요 하이퍼파라미터", "보상 설계(Reach 과제의 거리 보상)"], [LINK.drl + " Unit 1~3, 8", LINK.sb3]],
  c8: ["s3", ["p5", "p6"], "시뮬레이터에 로봇의 모양, 관절, 질량, 충돌 형상을 알려 주는 파일 형식", ["URDF(ROS 계열)와 MJCF(MuJoCo)의 차이", "관절 축, 범위, 액추에이터 정의 읽는 법", "같은 로봇을 다른 엔진에 불러올 때 변환하는 법"], [LINK.mj, LINK.men]],
  c9: ["s4", ["p6"], "엔진마다 접촉, 마찰, 적분 방식이 달라 같은 정책도 다르게 움직여요", ["MuJoCo, PhysX, Newton(MuJoCo-Warp), Genesis 특징", "시간 간격(dt)과 서브스텝", "GPU 병렬 시뮬레이션과 VRAM"], [LINK.xfer, LINK.gen]],
  c10: ["s4", ["p6"], "마찰, 질량, 게인, 조명 등을 학습 중 무작위로 바꿔 차이에 강한 정책을 만드는 기법", ["어떤 값을 어느 범위로 바꿀지 정하는 법", "랜덤화가 너무 크면 학습이 안 되는 이유", "4단계 실험에서 랜덤화 유무 비교"], [LINK.xfer, LINK.nv]],
  c11: ["s4", ["p6"], "Sim-to-Sim은 엔진 사이, Sim-to-Real은 시뮬레이션에서 실물로 정책을 옮기는 것", ["왜 Sim-to-Real 전에 Sim-to-Sim으로 연습하나", "전이 전에 맞춰야 할 것: 관측/행동 형식, 관절 순서, 제어 주기, 게인", "성공률로 전이 품질 재는 법"], [LINK.xfer, LINK.nv]],
};
const conceptPage = (k) => {
  const [s, labs, def, qs, res] = CONCEPT[k];
  return `${nav(s)}

## 한 줄 정의

${def}

## 공부하면서 답할 질문

${qs.map(q => `- [ ] ${q}`).join("\n")}

## 내 말로 정리

(수식, 그림, 예시를 넣어 내가 이해한 대로 써 보기)

## 헷갈렸던 점

-

## 관련 실습

${labs.map(x => `- ${L(x)}`).join("\n")}

## 참고 자료

${res.map(x => `- ${x}`).join("\n")}
`;
};

const LAB = {
  p0: ["s0", "1주차", "리더 팔로 팔로워 팔을 움직이는 텔레오퍼레이션까지 성공하기", ["c3"],
    ["1일차: `conda activate lerobot` 후 `python --version`(3.12 이상), `pip show lerobot`로 상태 확인. 꼬여 있으면 새 환경 만들기",
     "2일차: `lerobot-find-port`로 포트 찾고, 팔마다 `lerobot-setup-motors` 실행",
     "3일차: `lerobot-calibrate`로 팔로워(my_follower), 리더(my_leader) 캘리브레이션",
     "4일차: `lerobot-teleoperate`로 리더 팔 움직여 팔로워 따라오는지 확인",
     "포트 권한 오류가 나면 `sudo chmod 666 /dev/ttyACM0` 메모"],
    "lerobot-teleoperate \\\n  --robot.type=so101_follower --robot.port=<팔로워 포트> --robot.id=my_follower \\\n  --teleop.type=so101_leader --teleop.port=<리더 포트> --teleop.id=my_leader",
    ["항목", "값"], [["LeRobot 버전", ""], ["팔로워 포트", ""], ["리더 포트", ""], ["텔레오퍼레이션 성공", ""]], [LINK.so101, LINK.inst, LINK.seeed]],
  p1: ["s0", "2주차", "NumPy로 2관절 로봇 팔의 끝점 위치를 계산하고 matplotlib으로 그리기", ["c1", "c2"],
    ["링크 길이 L1, L2와 관절 각도 θ1, θ2를 변수로 두기", "순기구학 공식으로 끝점 (x, y) 계산하는 함수 만들기", "팔 모양을 선으로 그리고, 각도를 바꿔 가며 여러 자세 그리기", "θ1, θ2를 훑어서 도달 가능한 영역(작업 공간) 점으로 찍기", "GitHub에 커밋하고 링크 남기기"],
    "x = L1*cos(t1) + L2*cos(t1 + t2)\ny = L1*sin(t1) + L2*sin(t1 + t2)",
    ["확인할 것", "결과"], [["끝점 계산 검증 (손계산과 비교)", ""], ["작업 공간 그림", ""]], [LINK.jump, "[NumPy 문서](https://numpy.org/doc/stable/)", "[matplotlib 문서](https://matplotlib.org/stable/)"]],
  p2: ["s1", "4주차", "실습 1의 2D 팔에 역기구학을 붙여서 마우스로 찍은 점으로 팔 끝 옮기기", ["c1", "c2"],
    ["해석적 역기구학(코사인 법칙)으로 θ1, θ2 구하기", "팔이 닿지 않는 점을 클릭했을 때 처리하기", "matplotlib 클릭 이벤트로 목표점 받기", "(도전) 야코비안 반복법으로도 풀어서 비교", "커밋하고 동작 GIF 남기기"],
    "fig.canvas.mpl_connect('button_press_event', on_click)",
    ["확인할 것", "결과"], [["닿는 점에서 오차", ""], ["닿지 않는 점 처리", ""]], [LINK.hfr + " Unit 2"]],
  p3: ["s2", "5~8주차", "큐브 하나를 집어 상자에 넣는 동작을 50회 녹화하고 ACT와 SmolVLA로 학습해 성공률 비교하기", ["c4", "c5", "c6"],
    ["카메라 위치 고정하고 작업 공간 사진 남기기", "시험 녹화 10회 → 본 녹화 50회", "데이터셋을 Hub에 올리고 시각화로 확인", "ACT 학습 (시간, VRAM 기록) 후 실물 20회 평가", "SmolVLA 파인튜닝 후 실물 20회 평가", "실패 원인 분류하고 표로 비교"],
    "lerobot-record ...   # 녹화\nlerobot-train ...    # 학습\n# 실제 옵션은 LeRobot 문서의 최신 명령을 따르기",
    ["정책", "학습 시간", "VRAM", "성공 / 20회", "메모"], [["ACT", "", "", "", ""], ["SmolVLA", "", "", "", ""]], [LINK.real, LINK.so101, LINK.lr]],
  p4: ["s3", "9~10주차", "Gymnasium과 Stable-Baselines3로 강화학습이 실제로 어떻게 학습되는지 감 잡기", ["c7"],
    ["Gymnasium 설치, CartPole 랜덤 정책 실행", "SB3 PPO로 CartPole 학습, 보상 곡선 저장", "Pendulum으로 바꿔 학습, 하이퍼파라미터 1~2개 바꿔 비교", "TensorBoard로 곡선 보는 법 익히기"],
    "from stable_baselines3 import PPO\nmodel = PPO('MlpPolicy', 'CartPole-v1', verbose=1)\nmodel.learn(total_timesteps=100_000)",
    ["환경", "설정", "최종 평균 보상", "학습 시간"], [["CartPole-v1", "기본", "", ""], ["Pendulum-v1", "기본", "", ""], ["Pendulum-v1", "변경:", "", ""]], [LINK.drl, LINK.gym, LINK.sb3]],
  p5: ["s3", "11~12주차", "MuJoCo에서 SO-101 Reach 과제를 PPO로 학습시키고 학습 곡선과 성공 영상 저장하기", ["c7", "c8"],
    ["MuJoCo 설치, 뷰어로 SO-101 모델 띄우기", "so101-nexus-mujoco 환경 실행해 보기", "보상(끝점과 목표 거리) 확인", "PPO 학습, 학습 곡선 저장", "성공 영상 녹화, 정책 파일 보관 (4단계에서 다시 씀)"],
    "pip install so101-nexus-mujoco\n# 환경 이름과 사용법은 패키지 문서 확인",
    ["항목", "값"], [["학습 스텝", ""], ["최종 성공률", ""], ["정책 파일 위치", ""]], [LINK.mj, LINK.men, LINK.nexus, LINK.leisaac]],
  p6: ["s4", "13~16주차", "학습한 정책을 다른 물리 엔진에서 실행하고, 도메인 랜덤화 유무에 따른 성공률 차이를 표로 정리하기", ["c3", "c8", "c9", "c10", "c11"],
    ["A 트랙: Isaac-Lift-Franka로 PhysX 학습 → Newton 실행 가이드 따라 하기", "B 트랙(대체): MuJoCo 정책을 Genesis에서 실행", "관측/행동 형식, 관절 순서, 제어 주기, 게인 맞추기 체크", "랜덤화 없이 / 있이 학습한 정책 준비", "조합별 50 에피소드씩 성공률 측정", "표와 그래프로 정리, 원인 분석"],
    "# 공식 가이드의 명령을 그대로 기록하기\n# 학습 엔진, 실행 엔진, 랜덤화 여부, 시드",
    ["학습 엔진", "실행 엔진", "랜덤화", "성공률", "메모"], [["MuJoCo/PhysX", "같은 엔진", "없음", "", ""], ["MuJoCo/PhysX", "다른 엔진", "없음", "", ""], ["MuJoCo/PhysX", "같은 엔진", "있음", "", ""], ["MuJoCo/PhysX", "다른 엔진", "있음", "", ""]], [LINK.xfer, LINK.gen]],
};
const table = (h, rows) => `| ${h.join(" | ")} |\n| ${h.map(() => "---").join(" | ")} |\n${rows.map(r => `| ${r.map(x => x || " ").join(" | ")} |`).join("\n")}`;
const labPage = (k) => {
  const [s, when, goal, cs, steps, code, th, tr, res] = LAB[k];
  return `${nav(s)}

**언제**: ${when} · **상태**: 예정 · **저장소/커밋**: (링크)

## 목표

${goal}

## 할 일

${steps.map(x => `- [ ] ${x}`).join("\n")}

## 환경

- OS / GPU: Ubuntu 22.04, RTX 4060 8GB
- 주요 패키지 버전:

## 실행한 명령

\`\`\`bash
${code}
\`\`\`

## 결과

${table(th, tr)}

## 배운 점

-

## 관련 개념

${cs.map(x => `- ${L(x)}`).join("\n")}

## 참고 자료

${res.map(x => `- ${x}`).join("\n")}
`;
};

const STAGES = ["s0", "s1", "s2", "s3", "s4"];
const homePage = () => `Physical AI 공부 워크스페이스의 시작 페이지예요. 목표는 **16주 안에 SO-101 모방학습부터 sim-to-sim 전이까지** 한 바퀴 도는 거예요 (하루 2시간, 2026-12-14 시작).

## 매일 루틴 (2시간)

- [ ] ${L("board", "주간 진행 보드")}에서 이번 주 할 일 확인 (5분)
- [ ] 해당 단계 페이지의 체크리스트대로 공부/실습 (1시간 45분)
- [ ] ${L("template", "데일리 노트 템플릿")}을 복제해 오늘 기록, 커밋 링크 붙이기 (10분)

## 단계별 계획

${STAGES.map(s => `- ${L(s)}`).join("\n")}
- ${L("s5")}

## 바로가기

- ${L("roadmap")}: 16주 일정표 한눈에 보기
- ${L("board")}: 주차별 상태 표와 칸반
- ${L("dailyGuide")} · ${L("template")} · 첫 노트 ${L("d1")}
- ${L("conceptList")}: 개념 페이지 11개
- ${L("labList")}: 실습 페이지 7개
- ${L("portfolio")}

## 태그

단계0 ~ 단계5, 개념, 실습, 데일리 태그가 붙어 있어요. 왼쪽 사이드바의 태그에서 모아 볼 수 있어요.

## 원본

- ${LINK.orig}
`;

const roadmapPage = () => `${nav()}

> 원본: ${LINK.orig}

## 한눈에 보기

- **목표**: SO-101로 모방학습을 해 보고, 시뮬레이션 강화학습을 거쳐 **sim-to-sim 전이**까지 한 바퀴 돌기
- **시간**: 하루 2시간, 약 **16주** (2026-12-14 월요일 시작, 2027-04-04 마감 예상)
- **환경**: Ubuntu 22.04, RTX 4060 8GB, conda \`lerobot\` 환경 (A 트랙: Linux + NVIDIA GPU)
- **원칙**: 단계마다 끝내는 기준을 채우면 다음 단계로. 조금 늘어나도 괜찮아요.

| 단계 | 주차 | 기간 | 주제 | 끝내는 기준 |
| --- | --- | --- | --- | --- |
| 0 | 1~2주 | 12/14 ~ 12/27 | Python과 터미널 | 2관절 팔 순기구학 그리기 |
| 1 | 3~4주 | 12/28 ~ 1/10 | 로봇과 로봇 학습 큰 그림 | 역기구학으로 마우스 따라가기 |
| 2 | 5~8주 | 1/11 ~ 2/7 | SO-101 실물 모방학습 | ACT vs SmolVLA 성공률 비교 |
| 3 | 9~12주 | 2/8 ~ 3/7 | 시뮬레이션과 강화학습 | MuJoCo SO-101 Reach PPO |
| 4 | 13~16주 | 3/8 ~ 4/4 | Sim-to-Sim 전이 (목표) | 엔진 조합별 성공률 표 |
| 5 | 선택 | 이후 | Sim-to-Real | 실물 SO-101에서 실행 |

## 단계별 계획 페이지

${STAGES.map(s => `- ${L(s)}`).join("\n")}
- ${L("s5")}

## 주차별 핵심

${WEEKS.map(w => `- **${w[0]}주차 (${w[2]}~${w[3]})**: ${w[4]} → ${L(w[1], "단계 페이지")}`).join("\n")}

## 주의할 점

- Isaac Sim / Isaac Lab은 공식 최소 사양(16GB VRAM)보다 낮아요. headless로 돌리고 병렬 환경 수를 줄이고, 막히면 MuJoCo와 Genesis(B 트랙)로 대신해요.
- Ubuntu 22.04 지원은 Isaac Sim에서 곧 빠질 예정이에요.

## 진행 체크

${STAGES.map(s => `- [ ] ${L(s)} 완료`).join("\n")}
- [ ] ${L("s5")}
`;

const conceptListPage = () => `${nav()}

공부하면서 익힌 개념을 하나에 한 페이지씩 정리해요. 각 페이지에 "한 줄 정의 → 답할 질문 → 내 말로 정리 → 관련 실습" 틀이 들어 있어요. 정리를 끝내면 아래 체크박스를 채워 주세요.

${["s1", "s2", "s3", "s4"].map(s => `## ${TITLE[s].split(".")[0]}\n\n${Object.keys(CONCEPT).filter(k => CONCEPT[k][0] === s).map(k => `- [ ] ${L(k)}`).join("\n")}`).join("\n\n")}

## 새 개념 페이지 추가하는 법

아무 개념 페이지를 복제해서 제목과 내용을 바꾸고, 이 목록에 링크를 추가하세요.
`;

const labListPage = () => `${nav()}

미니 프로젝트와 실험마다 한 페이지씩이에요. 각 페이지에 목표, 할 일 체크리스트, 실행한 명령, 결과 표, 배운 점, 관련 개념 링크가 있어요.

${table(["실습", "주차", "단계", "상태"], Object.keys(LAB).map(k => [TITLE[k], LAB[k][1], TITLE[LAB[k][0]].split(".")[0], "예정"]))}

## 실습 페이지

${Object.keys(LAB).map(k => `- [ ] ${L(k)}`).join("\n")}

## 기록 원칙

- 명령은 실제로 친 그대로 복사해 두기
- 결과는 숫자(성공률, 시간, VRAM)와 영상/그래프 둘 다
- 커밋 링크를 페이지 맨 위 "저장소/커밋"에 붙이기
`;

const portfolioPage = () => `${nav()}

## 한 줄 소개

(예: SO-101 로봇 팔로 모방학습부터 sim-to-sim 전이까지 직접 해 본 Physical AI 학습 기록)

## 프로젝트

### 1. SO-101 모방학습 (ACT vs SmolVLA) · 8주차에 작성

- 근거 기록: ${L("p3")}
- 문제:
- 한 일:
- 결과 (성공률 표, 영상):
- 저장소:

### 2. MuJoCo 강화학습 Reach · 16주차에 작성

- 근거 기록: ${L("p5")}
- 문제:
- 한 일:
- 결과 (학습 곡선, 영상):
- 저장소:

### 3. Sim-to-Sim 전이 실험 · 16주차에 작성

- 근거 기록: ${L("p6")}
- 문제:
- 한 일:
- 결과 (엔진 조합별 성공률 표):
- 저장소:

## 작은 작업들

- ${L("p1")}, ${L("p2")}: 기구학을 코드로 구현

## 기술 스택

Python, NumPy, PyTorch, LeRobot, Stable-Baselines3, MuJoCo, Isaac Lab, Genesis, ROS 2

## 작성 체크

- [ ] 프로젝트 1 초안 (8주차)
- [ ] 프로젝트 2, 3 초안 (16주차)
- [ ] 영상과 그래프 모으기
- [ ] GitHub README 정리
`;

const dailyGuidePage = () => `${nav()}

매일 공부를 마치고 10분 안에 기록해요.

## 쓰는 법

1. ${L("template")}을 열고 오른쪽 위 메뉴에서 복제(Duplicate)
2. 제목을 날짜(YYYY-MM-DD)로 바꾸고 이 폴더로 옮기기
3. 오늘 한 것, 막힌 것, 다음 할 것, 커밋 링크 채우기

첫 노트 ${L("d1")}은 1주차 1일차 할 일을 미리 채워 뒀어요.

## 원칙

- 막힌 것은 해결하지 못했어도 꼭 적기 (나중에 포트폴리오 재료가 돼요)
- "다음 할 것"은 해당 단계 페이지의 체크리스트에서 골라 오기
- 주말에는 한 주를 돌아보고 ${L("board", "주간 진행 보드")} 상태 바꾸기
`;

const templatePage = () => `${nav()}

> 이 페이지를 복제해서 제목을 \`YYYY-MM-DD\`로 바꿔 쓰세요.

**날짜**: YYYY-MM-DD (요일) · **주차**: N주차 · **단계**: (단계 페이지 링크) · **공부 시간**: 2h

## 오늘 할 일 (시작 전에)

- [ ]
- [ ]

## 오늘 한 것

-

## 막힌 것

- 문제:
- 시도해 본 것:
- 해결 여부 / 참고한 링크:

## 다음 할 것

- [ ]
- [ ]

## 관련 GitHub 커밋

- [커밋 메시지](https://github.com/junoeasy/저장소/commit/해시)

## 관련 페이지

- 개념:
- 실습:
`;

const d1Page = () => `${nav("s0")}

**날짜**: 2026-12-14 (월) · **주차**: 1주차 · **단계**: ${L("s0")} · **공부 시간**: 2h

## 오늘 할 일 (시작 전에)

- [ ] ${L("p0")} 1일차: \`conda activate lerobot\`, \`python --version\`, \`pip show lerobot\`로 환경 확인
- [ ] GitHub에 공부용 저장소 만들고 README 첫 커밋
- [ ] ${LINK.jump} 1장 읽기

## 오늘 한 것

-

## 막힌 것

- 문제:
- 시도해 본 것:
- 해결 여부 / 참고한 링크:

## 다음 할 것

- [ ] ${L("p0")} 2일차: 포트 찾기와 모터 설정
- [ ] 점프 투 파이썬 2장

## 관련 GitHub 커밋

-
`;

// ---------- phase 2: fill ----------
const CONTENT = { home: homePage, roadmap: roadmapPage, s5: s5Page, conceptList: conceptListPage, labList: labListPage, portfolio: portfolioPage, dailyGuide: dailyGuidePage, template: templatePage, d1: d1Page };
CONTENT.board = () => `${nav()}\n\n16주 일정을 주차별로 관리하는 보드예요. 주가 시작되면 상태를 \"진행 중\", 끝나면 \"완료\"로 바꾸고 한 줄 회고를 남겨요. 밀리면 \"밀림\"으로 두고 다음 주에 이어 가면 돼요.\n\n아래 표 위쪽의 보기 탭에서 상태별 칸반, 단계별 칸반으로 바꿔 볼 수 있어요. 자세한 체크리스트는 각 단계 페이지에 있어요.\n`;
for (const s of STAGES) CONTENT[s] = () => stagePage(s);
for (const k of Object.keys(CONCEPT)) CONTENT[k] = () => conceptPage(k);
for (const k of Object.keys(LAB)) CONTENT[k] = () => labPage(k);
const ONLY = process.argv[2] ? process.argv[2].split(",") : Object.keys(CONTENT);
fs.mkdirSync(process.env.OUT, { recursive: true });
for (const k of ONLY) {
  const md = CONTENT[k]();
  fs.writeFileSync(`${process.env.OUT}/${TITLE[k].replace(/[\/:]/g, "_")}.md`, `# ${TITLE[k]}\n\n${md.replace(/\(LinkedPage:[^)]+\)/g, "")}`);
  const r = await call("replace_doc_with_markdown", { docId: ids[k], markdown: md });
  if (ICON[k]) await call("update_doc_icon", { docId: ids[k], icon: ICON[k] });
  for (const tg of TAGS[k] ?? []) { try { await call("add_tag_to_doc", { docId: ids[k], tag: tg }); } catch (e) { await call("create_tag", { tag: tg }); await call("add_tag_to_doc", { docId: ids[k], tag: tg }); } }
  console.log("filled", k, r.warnings?.length ? JSON.stringify(r.warnings) : "ok");
}
if (!process.argv[2]) {
  await call("set_doc_journal", { docId: ids.d1, date: "2026-12-14" });
  const FI = { road: "🗺️", daily: "📅", concept: "💡", lab: "🧪", port: "💼" };
  for (const [k, e] of Object.entries(FI)) await call("update_folder_icon", { folderId: F[k], icon: e });
  // board database
  const db = await call("compose_database_from_intent", { docId: ids.board, intent: "table", title: "주간 진행", seedRows: [],
    columns: [{ name: "단계", type: "select", options: ["0단계", "1단계", "2단계", "3단계", "4단계"] }, { name: "기간", type: "rich-text" },
      { name: "상태", type: "select", options: ["예정", "진행 중", "완료", "밀림"] }, { name: "핵심 할 일", type: "rich-text" }, { name: "회고", type: "rich-text" }] });
  fs.writeFileSync("db.json", JSON.stringify(db, null, 1));
  const dbId = db.databaseBlockId ?? db.blockId ?? db.databaseId;
  await call("add_database_rows", { docId: ids.board, databaseBlockId: dbId, rows: WEEKS.map(w => ({ cells: {
    title: `${w[0]}주차: ${w[4]}`, "단계": `${w[1].slice(1)}단계`, "기간": `${w[2]} ~ ${w[3]}`, "상태": "예정",
    "핵심 할 일": w[5].map(x => x.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")).join(" / "), "회고": "" } })) });
  await call("add_database_view", { docId: ids.board, databaseBlockId: dbId, name: "상태별 칸반", mode: "kanban", groupBy: "상태" });
  await call("add_database_view", { docId: ids.board, databaseBlockId: dbId, name: "단계별 칸반", mode: "kanban", groupBy: "단계" });
  console.log("board ok", dbId);
}
fs.writeFileSync("ids.json", JSON.stringify(ids, null, 1));
await c.close();
