# AI 가게 명함 / 아지트 안성

홈페이지가 없는 소상공인을 위한 AI 홍보 플랫폼의 공개 홈페이지입니다.

가게 이름과 특징 한 줄을 입력하면 AI가 손님에게 읽어 줄 공식 가게 명함이 1초 만에 만들어집니다 — 손님용 AI 답변, 모바일 명함과 현장 QR, AI 크롤러용 `llms.txt`·JSON-LD가 동시에. 사장님은 홈페이지를 만들거나 관리하지 않아도 됩니다.

- 표어: 우리 가게, 이제 AI에게 홍보해야 합니다.
- 공개 주소: https://gthan74-ops.github.io/azit-anseong/ai-store-card/
- 한 줄 생성기: https://gthan74-ops.github.io/azit-anseong/ai-store-card/#make

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 단일 스크롤 랜딩 — 히어로 · 소개 영상(28초) · 왜 지금(AI 검색 트렌드·GEO·SEO 비교) · 한 줄 생성기 · 업종 예시 · 작동 흐름 · 빌더 비교 · 시범 사례 · 도입 안내 · FAQ |
| `style.css` | 2026.12 에디토리얼 리뉴얼 — 흰 바탕과 옅은 웜그레이, 차콜 본문, 딥 테라코타 포인트 한 색 |
| `app.js` | 한 줄 파서·생성기, 업종 예시 선택, `?c=` 복원, 코드 탭·복사, 스크롤 리빌 |
| `qr.js` | 현장 QR용 최소 QR 인코더 (바이트 모드, ECC M, 버전 1~10, 외부 라이브러리 없음) |
| `llms.txt` | AI 크롤러용 서비스 요약 |
| `robots.txt` | 검색엔진·생성형 AI 크롤러 허용 |
| `sitemap.xml` | 사이트맵 |
| `assets/og-image.png` | 공유 미리보기 이미지 (1200×630) |
| `assets/case-azit.webp`, `assets/case-anmo.webp` | 시범 사례 화면 (아지트 안성 · 안모닷컴) |
| `assets/hero-qr-stand.*`, `assets/scene-*.*` | 2026.12 스튜디오 이미지 6컷 — 히어로(QR 스탠드) · 전화 비교 · 사장님 · AI 발견 · 방문 손님 · 클로징 (jpg+webp, 1400~1600px) |
| `../assets/video/ai-store-card.mp4` (+ poster) | 28초 소개 영상 (1080p, 7.7MB) — 홈 `#films` 섹션과 공유 |

## 동작

- 입력한 한 줄에서 상호와 특징을 나누고 업종을 추정해 AI 답변 문장, 명함, `llms.txt`·JSON-LD를 만듭니다.
- 현장 QR은 `…/ai-store-card/?c=가게명`을 담고, 그 주소로 열면 같은 가게로 다시 만들어집니다.
- 공개 페이지의 입력값은 서버로 보내지 않고 저장하지도 않습니다. 미니앱에서는 마지막 한 줄만 기기에 남습니다.
- 체험 화면은 시연입니다. 실제 등록은 정보 확인 뒤 공개 주소에 올리고 포털 등록·색인을 거칩니다.

## 같은 본문으로 두 곳을 배포

공개 홈페이지와 미니앱(`mini-apps/ai-store-card/`)은 같은 본문을 씁니다. 본문을 고칠 때는
`projects/ai-local-promo/build-store-card.py`를 고쳐 다시 생성하고, `style.css`·`app.js`·`qr.js`를
미니앱 폴더에 복사합니다.

```bash
python3 projects/ai-local-promo/build-store-card.py
cp projects/azit-anseong/ai-store-card/{style.css,app.js,qr.js} mini-apps/ai-store-card/
```

## 배포

GitHub Pages, `main` 브랜치 루트에서 제공합니다. `main`에 푸시하면 몇 분 안에 반영됩니다.

운영: 아지트 안성 · 문의: kthan74@naver.com
