# AI 가게 명함

홈페이지가 없는 소상공인을 위한 AI 홍보 플랫폼의 공개 홈페이지입니다.

가게 이름과 특징 한 줄을 입력하면 AI가 손님에게 읽어 줄 공식 가게 명함이 1초 만에 만들어집니다 — 손님용 AI 답변 카드, 모바일 명함과 현장 QR, AI 크롤러용 `llms.txt`·JSON-LD가 동시에. 사장님은 홈페이지를 만들거나 관리하지 않아도 됩니다.

- 공개 주소: https://gthan74-ops.github.io/azit-anseong/ai-store-card/
- 한 줄 생성기: https://gthan74-ops.github.io/azit-anseong/ai-store-card/#make

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 단일 스크롤 랜딩 — 히어로+한 줄 생성기 · 업종별 예시(탭) · 작동 흐름 · 빌더 비교 · 시범 사례 · 도입 안내 · FAQ |
| `style.css` | 에디토리얼 톤 디자인 (paper · ink · seal) |
| `app.js` | 한 줄 파서·생성기, 업종 예시 탭, `?c=` 복원, 스크롤 리빌 |
| `qr.js` | 현장 QR용 최소 QR 인코더 (바이트 모드, ECC M, 버전 1~10, 외부 라이브러리 없음) |
| `llms.txt` | AI 크롤러용 서비스 요약 |
| `robots.txt` | 검색엔진·생성형 AI 크롤러 허용 |
| `sitemap.xml` | 사이트맵 |
| `assets/og-image.png` | 공유 미리보기 이미지 (1200×630) |
| `assets/case-azit.webp`, `assets/case-anmo.webp` | 시범 사례 화면 (아지트 안성 · 안모닷컴) |

## 동작

- 입력한 한 줄에서 상호와 특징을 나누고 업종을 추정해 AI 답변 문장, 명함, `llms.txt`·JSON-LD를 만듭니다.
- 현장 QR은 `…/ai-store-card/?c=가게명`을 담고, 그 주소로 열면 같은 가게로 다시 만들어집니다.
- 입력값은 서버로 보내지 않습니다.

## 배포

GitHub Pages, `main` 브랜치 루트에서 제공합니다. `main`에 푸시하면 몇 분 안에 반영됩니다.

운영: 아지트 안성 · 문의: kthan74@naver.com
