# GitHub Pages 홈페이지 수정 — Research in focus: Finance (12편)

이 파일은 전체 80편을 유지하면서 **Research in focus** 부분을 저자가 선택한 금융 논문 12편으로 바꾸는 홈페이지 업데이트입니다.

## 화면 구성

- 상단 소제목: **RESEARCH IN FOCUS**
- 큰 제목: **Finance.**
- 한 줄 소개: **Selected research on monetary architecture, credit creation, sovereign debt, and financial resilience.**
- 사용자가 지정한 12편을 지정 순서 그대로 표시
- 12개 모두 **같은 카드 디자인**(처음 3개를 별도 강조하지 않음)
- 홈페이지 상단 대표 논문도 첫 번째 선정작 *Monetary Design and Inflation*으로 통일
- 추후 12편을 교체할 수 있도록 선정 목록은 `assets/data/research-in-focus.json`에도 저장

## 보존된 사항

- 전체 논문 80편 및 PDF 원본
- 연구 질문 6개와 각각의 논문 수 (Democracy & Collective Choice는 2편)
- New to the archive: 신규 논문 10편
- Three threads, ten new papers: 신규 논문 스레드 3개
- From the archive: 기존 70편에서 선별한 하이라이트 12개
- Research Library 및 각 논문 소개 페이지

## GitHub Desktop 업데이트 방법

1. ZIP 파일을 **압축 해제**합니다. ZIP 그대로 올리면 홈페이지에 적용되지 않습니다.
2. GitHub Desktop에서 웹사이트 저장소를 선택한 뒤 **Repository → Show in Explorer**를 클릭합니다.
3. 압축 해제 폴더에 있는 `index.html`, `assets` 폴더, `scripts` 폴더, `site-version.html`, `site-version.json`을 저장소 **최상위 폴더**에 복사하고 기존 파일 덮어쓰기를 허용합니다. (상위 ZIP 폴더 자체를 복사하지 마세요.)
4. GitHub Desktop **Changes**에서 `index.html`, `assets/css/style.css`, `assets/data/research-in-focus.json`, `scripts/verify_80_release.py`, `site-version.json`, `site-version.html` 변경 여부를 확인합니다.
5. **Commit to main → Push origin**을 실행합니다.
6. GitHub Actions의 Pages 배포가 완료되면 `/site-version.html`에서 이번 release ID `2026-11-30-finance-focus12-author-selected-r8`을 확인합니다. 표시가 이전과 같다면 배포 위치/상태를 점검하세요.

**주의:** 이 패치는 변경 파일만 포함하며 전체 PDF나 80편 논문 페이지를 다시 업로드할 필요는 없습니다.
