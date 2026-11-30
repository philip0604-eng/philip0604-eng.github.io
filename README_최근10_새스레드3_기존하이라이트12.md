# 80편 홈페이지: 신규 10편 + 신규 3개 스레드 + 기존 70편 하이라이트 12개

이번 파일은 이전에 제공한 80편 홈페이지 업데이트를 대체합니다. **이 ZIP 한 개만** 사용하세요.

## 이번에 수정된 세 영역

1. **New to the archive:** 이번 신규 논문 10편(논문 번호 71–80)으로 교체.
2. **Three threads, ten new papers:** 바로 위의 신규 논문 10편을 정확히 한 번씩 배치한 세 개의 새 읽기 경로.
3. **Twelve highlighted threads from the archive:** 기존 논문 70편(번호 1–70)에서만 고른 별도 하이라이트 12개. 신규 논문 10편은 포함하지 않음. 이전에 만들었던 세 가지 핵심 하이라이트 주제(시장 복원, 교육·문화, 복지 가격 설계)도 포함.

기존 디자인, 80편 고유 논문, PDF, 논문 상세 페이지, 6개 연구 질문 분류, AI Reading Guide를 유지합니다.

## 설치 (GitHub Desktop)

1. `Donghyun_Lee_80_Papers_Recent10_3Threads_Archive12_Update.zip`을 **압축 해제**합니다.
2. GitHub Desktop에서 **Repository → Show in Explorer**를 클릭해 실제 GitHub 저장소 폴더를 엽니다.
3. ZIP 내부에 있는 `index.html`, `site-version.html`, `site-version.json`, `scripts`, `papers`, `pdfs` 등의 파일/폴더를 **저장소의 최상위 폴더에 복사**합니다. 폴더는 병합하고 같은 파일은 덮어씁니다. 별도 하위 폴더를 만들면 안 됩니다.
4. GitHub Desktop의 **Changes** 탭에서 적어도 `index.html`, `site-version.json`, `scripts/verify_80_release.py` 변경이 보이는지 확인합니다. 보이지 않는다면 복사 위치 또는 저장소 선택이 잘못되었을 수 있습니다.
5. `Commit to main`을 누른 뒤 `Push origin`을 클릭합니다. GitHub 웹사이트 Actions 탭에서 Pages 배포가 성공했는지 확인합니다.
6. 브라우저에서 `Ctrl+Shift+R`을 눌러 새로고침합니다. `https://philip0604-eng.github.io/site-version.html`에 `2026-11-30-r2`가 보이면 새 파일이 배포된 것입니다.

**주의:** GitHub Desktop 화면이 하얗게 나오는 것과 웹사이트 원고/ZIP 내용은 별개의 문제입니다. 기존 `.git` 폴더를 삭제하지 마세요. 공개 사이트는 실제 업로드와 Actions 완료 후에만 변경됩니다.
