# Finance 12편 실제 화면 표시 수정본 (r9)

## 가장 중요한 문제

기존 r8 ZIP을 확인했을 때 HTML에 이미 12편이 저장되어 있습니다. 그런데 공개 사이트에서 처음의 3편만 보인다면 CSS가 아니라 **새 index.html이 배포되지 않은 것**입니다.

이번 파일은 12편, 새 Finance 카드 디자인, 버전 메타데이터, GitHub Pages 검사 페이지를 함께 넣은 업데이트입니다.

## 적용

1. GitHub Desktop에서 **Current repository**에 `philip0604-eng.github.io`가 선택되어 있는지 확인합니다.
2. 메뉴 **Repository → Show in Explorer**로 정확한 저장소 폴더를 엽니다.
3. 이 ZIP을 다른 곳에 압축 해제하여 나온 **내용물 전체** (`index.html`, `assets`, `scripts`, `focus-check.html`, `site-version.html`, `site-version.json`)를 열린 저장소 폴더에 붙여넣고 덮어씁니다. ZIP 자체나 상위 폴더를 복사하지 않습니다.
4. GitHub Desktop의 **Changes**에서 반드시 `index.html`, `assets/css/style.css`, `site-version.json`, `scripts/prepare_deploy.py`, `scripts/verify_80_release.py`, `focus-check.html` 등이 표시되는지 확인합니다. 아무것도 없다면 업데이트가 적용된 것으로 간주하지 마세요.
5. Commit to main -> Push origin. GitHub Actions에서 최신 Publish Research Website 실행이 초록색인지 확인합니다.
6. https://philip0604-eng.github.io/focus-check.html 접속. `PASS — Finance 12 papers are live.` 라고 나오면 성공입니다.

## 검사 실패하면

- `focus-check.html`이 404: 이 패치가 배포되지 않았거나 다른 Pages 배포 소스를 사용 중입니다.
- Focus check가 `0 / 12`: 이전 index.html가 여전히 서비스되고 있습니다.
- GitHub Desktop에서 Changes에 아무것도 없음: 저장소 위치/복사 방법 또는 다른 repository 선택 문제입니다.
- Changes에서 수정 확인했으나 공개 홈페이지는 그대로: Commit, Push, GitHub Actions의 Pages 배포 소스와 배포 성공 여부를 점검하세요.

기존 80편 PDF, New to the archive 신규 10편, 새 3개 스레드 및 기존 70편 하이라이트 12개는 변경하지 않았습니다.
