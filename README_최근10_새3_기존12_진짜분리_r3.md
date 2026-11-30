# 80편 홈페이지 · 최근 10편 / 새 3개 스레드 / 기존 12개 하이라이트 (r3)

## 무엇이 수정되었나?
- `New to the archive`에는 새로 추가한 71~80번 논문 10편만 보여줍니다.
- 바로 아래 `Three threads, ten new papers`는 같은 10편을 3개 읽기 경로로 연결합니다. 10편 모두 각 한 번씩 연결합니다.
- **새로운 독립 섹션 `From the archive`**에는 이전 1~70번 논문만을 활용한 12개의 스레드(36개 논문 링크)가 있습니다. 가장 중요한 차이: 이것이 `New to the archive` 섹션의 내부에 있지 않습니다.
- 전체 연구목록 80편 / 연구 질문 6개 / 기본 디자인은 그대로입니다.

## 가장 쉬운 적용: `homepage_only` ZIP
1. 다운로드한 ZIP 파일 **자체를 GitHub 저장소에 넣지 마세요**. 먼저 압축을 풀어야 합니다.
2. GitHub Desktop → Repository → Show in Explorer → **저장소 최상위 폴더** (현재 `index.html`이 있는 폴더)를 엽니다.
3. `index.html`, `site-version.html`, `site-version.json`, `verify-archive.html` 네 파일을 복사하고 덮어씁니다.
4. GitHub Desktop의 `Changes`에서 **`index.html`이 변경되었는지** 반드시 확인합니다. 다른 파일만 바뀌면 홈페이지는 바뀌지 않습니다.
5. Commit to main → Push origin을 수행합니다. GitHub → Actions에서 Pages 배포 성공을 확인합니다.
6. 브라우저에서 `https://philip0604-eng.github.io/verify-archive.html`을 엽니다. 이 페이지는 실제 배포된 홈페이지를 검사하므로 PASS 7개가 나와야 합니다.
7. 이상이 있으면 `Ctrl+Shift+R` 또는 새 시크릿 창에서 확인합니다.

## 아직 70편만 있는 경우
전체 업데이트 ZIP을 압축 해제해 저장소 최상위에서 폴더 병합 및 파일 덮어쓰기를 하세요. **압축 내용물의 상위에 별도 폴더를 하나 더 만들지 마세요**. `index.html`이 중복 위치에 존재하면 엉뚱한 파일을 고칠 수 있습니다.

**참고:** 이 파일을 생성한 도구는 사용자의 실제 GitHub 저장소/브라우저 화면을 확인할 수 없습니다. 위 검증 페이지와 GitHub Desktop Changes/Actions 확인으로 게시 여부를 확정해 주세요.
