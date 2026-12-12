# 서버 작업 기록 (2026-12-12)

AFFiNE 셀프호스팅과 서버 정리 작업을 기록한 문서예요. 비밀번호나 키 내용은 넣지 않았어요.

공개 저장소라 IP 주소는 `<ORACLE_IP>` 같은 이름으로 가렸어요. 실제 값은 이 PC의 `docs/private/server-ips.md`(git 제외)에 있어요.

## 1. Oracle 서버 (`ssh junho_oracle`)

- <ORACLE_IP>, Ubuntu 22.04 (ARM, 2코어, RAM 11GB, 디스크 45GB)
- 호스트 nginx가 `junoeasy.site`를 HTTPS로 서빙하고 있어요. 인증서는 `/etc/nginx/ssl/junoeasy.site`에 있어요.
- 실행 중인 컨테이너: `s14p31s101-be`, `s14p31s101-mongo`, `zerojuice-*` (be, mysql, redis, mqtt, socat), jenkins, fe-preview

### 디스크 정리 (99% → 41%)

| 항목 | 정리 전 | 조치 |
|---|---|---|
| `s14p31s101-mongo` 컨테이너 로그 | 16.7GB | `truncate`로 비움. 컨테이너는 재시작하지 않음 |
| `~/.vscode-server`, `~/.vscode-server-insiders` | 12.9GB | 옛 버전과 설치에 실패한 `.staging` 폴더 약 50개 삭제. 사용 중인 버전과 최신 버전만 남김 |

### 로그 용량 제한

- `/etc/logrotate.d/docker-containers`: 컨테이너 로그를 하루에 한 번 확인해서 100MB가 넘으면 압축하고 2개까지만 보관해요. `copytruncate` 방식이라 지금 돌아가는 컨테이너에도 바로 적용돼요.
- `/etc/docker/daemon.json`: json-file 로그를 50MB씩 최대 3개까지만 남겨요. Docker를 재시작한 뒤 새로 만드는 컨테이너부터 적용돼요.
- `/etc/systemd/journald.conf.d/size.conf`: 시스템 로그(journal)를 최대 300MB로 제한했어요.

### 주의

mongo 로그를 보면 **2026-11-20쯤부터 정리하기 전까지 디스크가 꽉 차서 쓰기에 실패하고 있었어요** (ENOSPC). 그 기간에 `s14p31s101` 서비스의 데이터가 저장되지 않았을 수 있어요.

## 2. 홈 서버 (`ssh junho_server`)

- <HOME_PUBLIC_IP> (공유기 뒤 내부 IP는 <HOME_LAN_IP>). LG 그램 노트북, Ubuntu 24.04 (x86_64, 8코어, RAM 15GB)
- SSH 키 로그인 설정: PC에 `~/.ssh/id_ed25519`를 만들고, `~/.ssh/config`에 `junho_server`를 추가한 뒤 `ssh-copy-id`로 공개키를 등록했어요.
- Docker는 공식 설치 스크립트로 설치했고, `junho` 계정을 `docker` 그룹에 넣었어요.
- sudo는 비밀번호가 필요해요.

### AFFiNE 셀프호스팅

- 주소: https://affine.junoeasy.site
- 위치: `~/affine`
  - `compose.yml`: AFFiNE 공식 selfhost compose(v0.27.4, `stable` 태그)에 Caddy 컨테이너를 추가했어요. AFFiNE 자체는 `127.0.0.1:3010`에만 열려 있어요.
  - `Caddyfile`: `affine.junoeasy.site` → `affine:3010`. HTTPS 인증서는 Let's Encrypt에서 자동으로 발급받고 갱신해요.
  - `config/config.json`: `externalUrl`이 `https://affine.junoeasy.site`로 설정돼 있어요.
  - `data/`: Postgres, 업로드 파일, Caddy 인증서가 저장돼요. 백업할 때는 이 폴더를 챙기면 돼요.
- 관리자 계정은 직접 만드셨어요.
- 자주 쓰는 명령어:
  ```bash
  ssh junho_server 'cd ~/affine && docker compose ps'
  ```
  ```bash
  ssh junho_server 'cd ~/affine && docker compose pull && docker compose up -d'
  ```

### junoeasy.site 전체 (포트폴리오 + 데모, Oracle에서 이전)

Oracle의 nginx `junho-portfolio` 설정에 있던 사이트를 모두 홈 서버로 옮겼어요. Oracle 쪽은 읽기만 했고 아무것도 멈추거나 바꾸지 않았어요.

- 주소: `junoeasy.site`, `www.junoeasy.site`, `portfolio.junoeasy.site` (세 개 모두 같은 사이트)
- 위치: `~/sites`
  - `www/portfolio`: 포트폴리오 (Vue + Vite 빌드 결과물, Oracle `/var/www/junho-portfolio` 복사본)
  - `www/zerojuice`, `www/itda`: 데모 프론트 (Oracle `/var/www/zerojuice`, `/var/www/itda` 복사본)
  - `itda-be/`: ITDA 백엔드(FastAPI) + MongoDB 7. Oracle `~/junho/ITDA/BE`를 복사해서 x86용으로 다시 빌드했어요. `compose.yml`이 홈 서버용이고, 원본은 `docker-compose.oracle.yml`로 남겨뒀어요. 비밀값은 `.env`에 있어요. Mongo 데이터는 `data/mongo`.
  - `zerojuice/`: zerojuice 백엔드(Spring Boot jar) + MySQL 8.4 + Redis 7 + Mosquitto. jar는 Oracle 컨테이너에서 꺼낸 `app/app.jar`를 `eclipse-temurin:21-jre`로 돌려요. 비밀값은 `.env`(권한 600), 데이터는 `data/`.
- Caddy(`~/affine`)가 모두 서빙해요.
  - `compose.yml`: caddy에 `../sites/www:/srv/www:ro` 볼륨과 외부 Docker 네트워크 `web`을 추가했어요. 두 백엔드도 `web` 네트워크에 붙어 있어서 Caddy가 컨테이너 이름으로 찾아가요.
  - `Caddyfile` 경로 규칙 (Oracle nginx와 같게 맞춤): `/api/v1/*` → `zerojuice-be:8081`(SSE 포함), `/api/*`, `/ws/*` → `itda-be:8000`, `/zerojuice/*`, `/itda/*` → 각 데모(SPA), 나머지 → 포트폴리오(SPA).
  - 바꾸기 전 파일은 `Caddyfile.bak-20261212`, `compose.yml.bak-20261212`로 남겨뒀어요.
- 데이터 이전 (2026-12-12)
  - zerojuice MySQL: `mysqldump`로 옮겼어요 (`parking_slots` 6건, 나머지 테이블은 비어 있음).
  - ITDA Mongo: Oracle의 mongo 컨테이너는 **2026-11-20에 디스크가 꽉 차서 죽은 상태**였어요(`docker ps`에는 Up으로 잘못 보임). 그래서 덤프 대신 멈춰 있는 데이터 파일(`be_mongo_data` 볼륨)을 그대로 복사했고, 홈 서버에서 정상으로 열렸어요 (`itda` DB: projects 3, users 5, project_autosaves 3).
- 옮기지 않은 것: Oracle의 MQTT 외부 포트(1883)와 MySQL 외부 포트(socat 8306). 최근 72시간 동안 외부 접속이 없었고, 공유기에서도 열지 않았어요. 실제 기기를 붙이려면 포트포워딩이 필요해요.
- 자주 쓰는 명령어:
  ```bash
  ssh junho_server 'cd ~/sites/zerojuice && docker compose ps; cd ~/sites/itda-be && docker compose ps'
  ```
  정적 파일은 `~/sites/www/...`에 덮어쓰면 바로 반영돼요. Caddy를 재시작할 필요 없어요.

### 네트워크 / DNS

- 공유기 포트포워딩: TCP 80, 443, 8080 → <HOME_LAN_IP>
- 가비아 DNS: `affine`, `portfolio`, `@`(루트), `www` A 레코드 → `<HOME_PUBLIC_IP>`
- `@`를 바꾸기 전 Oracle의 `junoeasy.site` 인증서는 이미 만료된 상태였어요 (2026-12-12 확인). Oracle nginx는 그대로 남아 있어요.
- `junoeasy.dev`는 등록되지 않은 도메인이라, 대신 이미 가지고 있는 `junoeasy.site`를 썼어요.

## 3. 데스크톱 앱 (이 PC, junho-MS-7D77)

- AFFiNE 0.27.4 AppImage를 공식 릴리스와 SHA-256 체크섬으로 비교해서 같은 파일인 걸 확인했어요.
- 설치 위치는 `~/Applications/AFFiNE.AppImage`이고, 메뉴 항목 `~/.local/share/applications/affine.desktop`과 아이콘을 추가했어요. `affine://` 링크도 이 앱으로 열리게 연결해뒀어요.
- Chrome에서 웹앱으로 설치했을 때 생긴 "AFFiNE: There can be more…" 바로가기 두 개(바탕화면, 앱 메뉴)는 휴지통으로 옮겼어요.

## 남은 할 일

- [ ] 덮개를 닫아도 홈 서버 노트북이 잠들지 않게 설정하기 (sudo 비밀번호가 필요해서 직접 실행해야 해요):
  ```bash
  ssh -t junho_server 'sudo sed -i "s/^#\?HandleLidSwitch=.*/HandleLidSwitch=ignore/" /etc/systemd/logind.conf && sudo systemctl restart systemd-logind'
  ```
- [ ] Chrome의 AFFiNE 웹앱 완전히 삭제하기: `chrome://apps`에서 AFFiNE 아이콘을 우클릭하고 Chrome에서 삭제
- [ ] 데스크톱 앱에서 서버 `https://affine.junoeasy.site`를 추가하고 로그인하기
- [ ] Oracle 서버의 `s14p31s101` 서비스에서 11-20 이후 데이터가 빠진 게 없는지 확인하기
- [x] 가비아에서 `@`와 `www` A 레코드를 `<HOME_PUBLIC_IP>`로 바꾸기 (2026-12-12 완료, Let's Encrypt 인증서 발급됨)
- [ ] (선택) 전환이 끝나고 문제없으면 Oracle의 zerojuice, ITDA 컨테이너 정리하기
- [ ] 집 공인 IP가 바뀌면 가비아의 A 레코드를 새 IP로 고치기 (필요하면 DDNS 설정)
- [ ] (선택) 포트포워딩해둔 8080은 지금 쓰는 곳이 없으니, 필요 없으면 닫기
- [ ] (선택) `~/affine/data` 정기 백업 설정하기
