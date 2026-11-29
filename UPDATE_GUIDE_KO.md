# 연구 홈페이지 논문 70편 업데이트 안내 (2026년 11월 30일)

이 ZIP은 **기존 60편 홈페이지에 10편을 추가하는 업데이트 파일**입니다. 기존 논문 60편의 PDF와 상세 페이지 및 아이보리·딥그린 디자인은 그대로 유지하며, 이번에 업로드한 PDF 원본 10개와 신규 논문 페이지 10개를 포함합니다.

## 최종 연구 질문 분류

| 연구 질문 | 기존 | 추가 | 변경 후 |
|---|---:|---:|---:|
| Monetary Design & Inflation | 18 | 0 | 18 |
| Persistent Inequality | 8 | 1 | 9 |
| Institutions & Access | 15 | 3 | 18 |
| Financial Resilience | 7 | 6 | 13 |
| Market Guarantees & Innovation | 11 | 0 | 11 |
| Democracy & Collective Choice | 1 | 0 | 1 |
| **합계 (중복 없음)** | **60** | **10** | **70** |

## 업데이트 적용 방법 — GitHub Desktop (Windows)

1. GitHub Desktop에서 기존 홈페이지 저장소(`philip0604-eng.github.io`)를 선택합니다.
2. 메뉴의 **Repository → Show in Explorer**를 눌러 저장소 최상위 폴더를 엽니다.
3. 내려받은 ZIP을 압축 해제하고, **안의 파일과 폴더를 저장소 최상위 폴더에 모두 복사**합니다. 기존 파일은 덮어쓰고 폴더는 병합하세요.
4. **기존 `pdfs` 폴더나 `papers` 폴더를 삭제하지 마세요.** ZIP에는 이번에 추가한 10편의 PDF와 10개 상세 페이지만 들어 있습니다.
5. GitHub Desktop의 **Changes**에서 수정 파일을 확인한 뒤 **Commit to main → Push origin**을 진행합니다.
6. GitHub Pages 배포 후 `https://philip0604-eng.github.io`에서 전체 70편, 연구 질문별 **18 / 9 / 18 / 13 / 11 / 1편**, 신규 PDF 10편의 링크가 올바른지 확인하세요.
7. 이전 화면이 보이면 **Ctrl+F5**로 새로고침하세요.

## 포함된 업데이트

- `index.html` : 70편 표시, 연구 질문별 건수, 최근 추가 논문 10편, 추가 읽기 경로
- `research/index.html` : 70편 전체 목록, 텍스트 검색, 연구 분야 필터
- `assets/js/main.js` : 연구 질문별 70편의 읽기 순서·해설 (기존 JS 동작 유지)
- `research.json` : 전체 70편의 제목·초록·키워드·PDF 경로
- `AUTHOR_SELECTED_ROUTES.json` : 여섯 연구 질문별 원고의 유일 배정
- `papers/` : 신규 논문 상세 페이지 10개, 각 페이지의 AI Reading Guide 및 관련 논문 링크
- `pdfs/` : 사용자가 업로드한 PDF 원본 10개 (내용 변경 없음)
- `scripts/check_readers_guide.py` : 신규 70편 통계 검사 스크립트

**유의:** PDF만 업로드해서는 검색 목록과 분류가 갱신되지 않습니다. 반드시 ZIP의 모든 파일을 함께 복사하세요. AI Reading Guide는 학술적 동료심사나 독립적인 실증 검증을 의미하지 않습니다.

## 신규 10편의 분류 및 PDF 파일명

| 논문 | 연구 질문 | PDF |
|---|---|---|
| Beyond Circuit Breakers (100p) | Financial Resilience | `pdfs/beyond-circuit-breakers.pdf` |
| The Microfoundations of Systemic Market Restoration (100p) | Financial Resilience | `pdfs/microfoundations-of-systemic-market-restoration.pdf` |
| Systemic Market Restoration in Interconnected Financial Markets (100p) | Financial Resilience | `pdfs/systemic-market-restoration-in-interconnected-financial-markets.pdf` |
| The Unification of Public Finance (96p) | Financial Resilience | `pdfs/the-unification-of-public-finance.pdf` |
| Rebalancing Global Resource Markets (100p) | Financial Resilience | `pdfs/rebalancing-global-resource-markets.pdf` |
| Establishing a Global Pension System (100p) | Financial Resilience | `pdfs/establishing-a-global-pension-system.pdf` |
| Higher Education as Public Infrastructure (100p) | Institutions & Access | `pdfs/higher-education-as-public-infrastructure.pdf` |
| Architectures of Flourishing (101p) | Institutions & Access | `pdfs/architectures-of-flourishing.pdf` |
| Globalizing Public Education (99p) | Institutions & Access | `pdfs/globalizing-public-education.pdf` |
| Redesigning Welfare Through Markets (100p) | Persistent Inequality | `pdfs/redesigning-welfare-through-markets.pdf` |
