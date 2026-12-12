# 홈 서버에서 Claude Code로 작업하기 (2026-12-12)

GUI가 없는 홈 서버(`junho_server`)에 이 저장소 작업 폴더를 만들고, Claude Code를 Remote Control로 띄워서 다른 기기(PC 브라우저, 휴대폰)에서 원격으로 작업하는 방법이에요.

## 1. 작업 폴더 (완료)

- 위치: `~/Physical-AI` (GitHub 저장소를 clone)
- git에 없는 개인 메모 `docs/private/`는 PC에서 `scp`로 복사했어요 (권한 700/600).
  ```bash
  scp ~/PAI/docs/private/* junho_server:Physical-AI/docs/private/
  ```
- 서버에는 git 사용자 정보와 GitHub 푸시 인증이 아직 없어요. 커밋·푸시하려면 서버에서 직접 설정해요.
  ```bash
  git config --global user.name "junoeasy"
  git config --global user.email "<GitHub에 등록한 이메일 또는 noreply 주소>"
  ```
  푸시는 GitHub 개인 액세스 토큰이나 SSH 키가 필요해요 (토큰은 저장소에 넣지 않아요).

## 2. Claude Code 설치

공식 설치 문서: https://code.claude.com/docs/en/setup

```bash
ssh junho_server
curl -fsSL https://claude.ai/install.sh | bash
claude --version
```

설치 파일은 `~/.local/bin/claude`에 생겨요. Node.js는 필요 없어요.

## 3. 로그인 (브라우저 없는 서버)

공식 문서: https://code.claude.com/docs/en/authentication

```bash
claude auth login
```

1. 브라우저가 없으니 `c`를 눌러 로그인 주소를 복사해요.
2. PC 브라우저에 붙여 넣고 claude.ai 계정으로 로그인해요.
3. 화면에 코드가 나오면 서버 터미널의 "Paste code here if prompted"에 붙여 넣어요.
4. `claude auth status --text`로 확인해요.

주의: Remote Control은 claude.ai 구독 로그인만 돼요. API 키(`ANTHROPIC_API_KEY`)나 `claude setup-token` 토큰으로는 안 돼요.

## 4. Remote Control 서버 띄우기

공식 문서: https://code.claude.com/docs/en/remote-control

SSH를 끊어도 계속 돌아가게 tmux 안에서 실행해요.

```bash
sudo apt install -y tmux        # 처음 한 번
cd ~/Physical-AI
claude                          # 처음 한 번: 폴더 신뢰(Trust) y 누르고 /exit
tmux new -s claude
claude remote-control --name "Physical-AI (홈서버)"
```

- 처음 실행하면 `Enable Remote Control? (y/n)`가 나와요. `y`를 눌러요.
- `Ctrl+B` 다음 `D`로 tmux에서 빠져나와요. 다시 보려면 `tmux attach -t claude`.
- 접속: PC나 휴대폰에서 https://claude.ai/code 세션 목록에 "Physical-AI (홈서버)"가 보여요. 서버 화면에서 스페이스바를 누르면 QR 코드도 나와요.

- claude.ai 프로젝트(PAI)에서도 서버가 "junho-notebook (Physical-AI)"로 보여요. 프로젝트 채팅에서 "홈서버에서 해줘"라고 하면 이 폴더에서 작업을 열 수 있고, 처음 한 번 승인 카드가 떠요.
- 스폰 모드는 `same-dir`(기본)로 골랐어요. 세션들이 같은 폴더를 써요. 바꾸려면 `--spawn=worktree`.

## 5. 알아둘 점

- 서버 프로세스가 꺼져 있으면 원격으로 붙을 수 없어요. 재부팅 후에는 4번을 다시 해요.
- 로그인이 만료되면 연결이 끊겨요. `claude auth login`을 다시 해요.
- 서버는 내장 그래픽(Intel UHD 620)만 있고 NVIDIA GPU가 없어요. 학습(ACT, PPO 등)은 PC에서 돌리고, 서버는 문서·코드 정리와 가벼운 작업에 써요.
