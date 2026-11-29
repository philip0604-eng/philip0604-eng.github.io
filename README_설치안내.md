# 70편 홈페이지 수정본 설치 안내 (2026-11-30-r3)

**기존 홈페이지의 레이아웃, 색상, 글꼴, 카드 구조는 변경하지 않았습니다.** 기존 70편 분류와 PDF를 유지하고 수치 표기, AI 추천 글, 배포 검증 오류만 정정했습니다.

## 반드시 확인할 점

1. GitHub Desktop에서 현재 저장소가 **`philip0604-eng.github.io`**인지 확인합니다.
2. **Repository → Show in Explorer**를 열고, `index.html`과 `papers`, `pdfs`, `assets` 폴더가 있는 저장소의 **최상위 폴더**인지 확인합니다.
3. `Donghyun_Lee_70_Papers_Corrected_Update.zip`을 **압축 해제**한 뒤, ZIP 내부 파일·폴더를 저장소 최상위에 복사합니다. 파일은 덮어쓰기, 폴더는 병합합니다. ZIP 파일 자체를 저장소 안에 넣으면 홈페이지가 바뀌지 않습니다.
4. GitHub Desktop의 **Changes**에서 `index.html`, `research/index.html`, `assets/js/main.js`, `site-version.json`, `site-version.html`, `scripts/verify_70_release.py` 및 기타 변경 파일이 보이는지 확인합니다.
5. **Commit to main → Push origin**을 누릅니다.
6. GitHub의 **Actions**에서 `Publish Research Website` 작업이 성공했는지 확인합니다. 실패했다면 실패 로그를 확인합니다.
7. [배포 확인 페이지](https://philip0604-eng.github.io/site-version.html)를 열어 `Research archive: 70 papers`와 **`2026-11-30-r3`**가 보이는지 확인합니다.
8. [홈페이지](https://philip0604-eng.github.io/)와 [연구 목록](https://philip0604-eng.github.io/research/)을 시크릿 창 또는 Ctrl+F5로 확인합니다.

## 이번에 찾아 수정한 오류

기존 배포 검증 파일의 `new_paper_slugs`와 PDF 해시 목록이 **실제 61~70번 새 논문과 달라** 검증 실패 가능성이 있었습니다. 이번 버전은 실제 새 논문 10편을 기준으로 배포 검증 규칙과 버전 확인 페이지를 일치시켰습니다.

참고: `Donghyun_Lee_70_Papers_Corrected_Full_Site.zip`은 전체 70편 PDF까지 들어 있는 복구·백업용입니다. 기존 저장소가 온전하다면 용량이 작은 **업데이트 ZIP을 권장**합니다.
