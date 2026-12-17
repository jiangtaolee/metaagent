<div align="center">

<img src="../media/brand-mark.svg" alt="Meta-Agent Logo" width="84" height="84" />

# Meta-Agent

### 모든 모델, 하나의 데스크. 네이티브 로컬 오케스트레이션.

**Windows용 오픈 로컬 멀티 에이전트 오케스트레이터 & 데스크톱 워크벤치**

<p>
  <a href="../README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <strong>한국어</strong> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.es.md">Español</a>
</p>

<p>
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest">
    <img src="https://img.shields.io/github/v/release/jiangtaolee/metaagent?style=for-the-badge&color=6ea4ff&label=Latest%20Release" alt="Latest Release" />
  </a>
  <a href="https://metaagent-app.pages.dev">
    <img src="https://img.shields.io/badge/Website-metaagent--app.pages.dev-7a74f2?style=for-the-badge" alt="Official Website" />
  </a>
  <a href="mailto:MetaAgent@163.com">
    <img src="https://img.shields.io/badge/Contact-MetaAgent%40163.com-4cc88e?style=for-the-badge" alt="Contact Email" />
  </a>
</p>

<p>
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe"><strong>⬇ 설치 마법사 Setup.exe 다운로드 (권장)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe"><strong>⬇ 포터블 MetaAgent.exe 다운로드</strong></a>
  &nbsp;·&nbsp;
  <a href="https://metaagent-app.pages.dev"><strong>🌐 공식 웹사이트</strong></a>
</p>

<br />

<img src="../media/showcase/hero-banner-en.png" alt="Meta-Agent Showcase" width="100%" />

</div>

---

## 화면 미리보기

<table>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/workbench-en.png" alt="Workbench" width="100%" /><br />
      <strong>네이티브 데스크톱 워크벤치 (기본 영어 · 6개 언어 실시간 전환)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/agent-hub.png" alt="Agent Hub" width="100%" /><br />
      <strong>9모듈 Agent 능력 센터 (서브에이전트 · PC 제어 · Git · 원격)</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/browser-pane.png" alt="Built-in Browser" width="100%" /><br />
      <strong>내장 브라우저 사이드 패널 (AI 제어 · 원클릭 캡처 전송)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/feedback-danmaku.png" alt="Private Feedback" width="100%" /><br />
      <strong>1:1 프라이빗 탄막 피드백 & 개발자 답변 콘솔</strong>
    </td>
  </tr>
</table>

<p align="center">
  <img src="../media/showcase/dopamine-zh.png" alt="Dopamine Theme" width="88%" /><br />
  <sub><strong>도파민 캔디 테마 & 다국어 UI</strong> · 중국 본토용 네트워크 진단은 해외 사용자가 원클릭으로 끌 수 있습니다</sub>
</p>

---

## 소개

목표만 전달하면 **Codex, Claude Code, Antigravity, DeepSeek**는 물론 사용자가 연결한 모든 클라우드·오픈소스·로컬 모델이 자동으로 역할을 나누어 격리된 사본에서 개발·검증하고 서로 교차 리뷰하며 작업을 끝까지 이어갑니다. 모든 스케줄, 대화 기록, 증분 백업 및 자격 증명은 내 PC(`127.0.0.1` 루프백 전용)에 안전하게 보관됩니다.

---

## 핵심 기능

- **범용 모델 호환 및 네이티브 CLI 직결**: Codex, Claude Code, Antigravity, DeepSeek CLI를 기본 지원하며, 통합 어댑터와 MCP를 통해 Grok, Kimi, Qwen, GLM, Gemini, MiniMax, Ollama, LM Studio 및 모든 OpenAI/Anthropic 호환 API를 연결할 수 있습니다. 할당량 소진 시 실행 `trace`를 유지한 채 다른 모델로 자동 전환됩니다.
- **Antigravity 스타일 내장 브라우저 사이드 패널**: 워크벤치 우측에서 실시간 인터랙티브 브라우저를 원클릭으로 열고 클릭/입력/스크롤, 동적 뷰포트 맞춤, AI 페이지 제어, DOM 스냅샷 추출 및 채팅창 원클릭 캡처 전송을 지원합니다.
- **9개 모듈「Agent 능력 센터」**:
  - **병렬 서브에이전트(Subagents)** & **멀티 에이전트 Swarm 협업 보드**
  - **포그라운드/백그라운드 듀얼 모드 Windows PC 제어**: 고해상도 DPI 보정 포그라운드 제어와 Win32 `PrintWindow` + `PostMessage` 기반 무음 백그라운드 제어 모두 지원
  - **`/rewind` 체크포인트 롤백 & 비주얼 Git 워크벤치**
  - **QR/PIN 원격 제어 브리지**, **DSH 분산 SSH & 웹 검색**, **예약 작업 / 메모리 / Hooks / Skills**, **권한 규칙 매트릭스 & 예산 알림**
- **4단계 권한 및 레드라인 가드레일**: `읽기 전용 → 실행 허용 → 자동 리뷰 → 최고 권한`. 실행 전 자동 증분 백업 및 원클릭 되돌리기, 격리 사본 개발 및 병합 전 파일 해시 검증을 제공하며, 유료 API·외부 배포·자격 증명 수정·강제 Git 명령은 항상 사용자 승인을 요구합니다.
- **네이티브 Windows 데스크톱 UX**: 프레임리스 WebView2 셸, 옵티컬 다크 및 도파민 캔디/네온 테마, 전체 대화 Context 정밀 통계, 클릭 가능한 경로 브레드크럼, ConPTY 프로젝트 터미널 내장.
- **1:1 프라이빗 탄막 피드백(Feedback)**: 등록 사용자 전용 비공개 탄막 피드백 채널로, 내 제안과 개발자 답변은 본인과 개발자에게만 보이며 다른 사용자는 볼 수 없습니다.

---

## 빠른 시작 (Windows)

| 배포 형식 | 다운로드 | 설명 |
| :--- | :--- | :--- |
| **설치 마법사 (권장)** | [Setup.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe) | 원하는 빈 폴더에 `MetaAgent.exe`와 안내서를 설치하며 기존 파일이나 데이터를 덮어쓰지 않습니다 |
| **무설치 단일 EXE** | [MetaAgent.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe) | 바로 실행 가능하며 데이터는 `%LOCALAPPDATA%\MetaAgent`에 자동 격리 저장됩니다 |

---

## 문의 및 피드백

- **공개 이메일 문의 (회원가입 불필요, 누구나 이용 가능)**: 문의 사항, 버그 제보 또는 제안은 [**MetaAgent@163.com**](mailto:MetaAgent@163.com)으로 보내 주세요.
- **앱 내 1:1 프라이빗 피드백**: Meta-Agent 왼쪽 메뉴의 **「反馈 (Feedback)」** 탭에서 가입 후 비공개 탄막으로 의견을 남기고 개발자 답변을 바로 받아볼 수 있습니다.
- **공식 웹사이트**: [https://metaagent-app.pages.dev](https://metaagent-app.pages.dev) · [GitHub Pages 미러](https://jiangtaolee.github.io/metaagent/)

---

<p align="center"><sub>© 2026 jiangtaolee. All rights reserved. 서드파티 모델명, 로고 및 상표는 각 소유자에게 귀속됩니다.</sub></p>
