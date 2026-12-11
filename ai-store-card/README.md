# AI 가게 명함

홈페이지가 없는 소상공인을 위한 AI 홍보 플랫폼의 공개 홈페이지입니다.

사장님이 30초에 입력한 상호·영업시간·대표 메뉴·오늘의 이벤트를 GEO 웹 명함(JSON-LD, `llms.txt`), `/가게명` 호출 코드와 표준 API·MCP, 현장 QR로 동시에 만들어 AI 대화창과 지역 포털에서 공식 정보로 읽히게 합니다.

- 공개 주소: https://gthan74-ops.github.io/azit-anseong/ai-store-card/
- 체험 화면: https://gthan74-ops.github.io/azit-anseong/ai-store-card/#demo

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 단일 스크롤 랜딩 페이지 (히어로 · 강점 · 4단계 흐름 · `/가게명` 체험 · 비교 · 연결 구조 · 도입 안내 · FAQ) |
| `style.css` | 에디토리얼 톤 디자인 (paper · ink · seal) |
| `app.js` | 체험 시뮬레이터, 스크롤 리빌, 상단 내비게이션 |
| `llms.txt` | AI 크롤러용 서비스 요약 |
| `robots.txt` | 검색엔진·생성형 AI 크롤러 허용 |
| `sitemap.xml` | 사이트맵 |
| `assets/og-image.png` | 공유 미리보기 이미지 (1200×630) |

## 배포

GitHub Pages, `main` 브랜치 루트에서 제공합니다. `main`에 푸시하면 몇 분 안에 반영됩니다.

운영: 아지트 안성 · 문의: kthan74@naver.com
