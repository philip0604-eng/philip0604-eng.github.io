# 80편 홈페이지 교정 업데이트 — 2026-11-30-r5

## 수정 대상 (기존 80편과 디자인 유지)

- `index.html`: **Democracy & Collective Choice의 1편 → 2편** (화면 및 스크린리더 안내)
- `research/index.html`: AI 추천 읽기 순서의 의미와 한계를 더 명확히 설명
- `assets/js/main.js`: Democracy & Collective Choice 경로에 연결된 **2편의 역할**을 모두 설명
- `site-version.html`: 배포 버전 및 3+12개 스레드 탐색 링크 정리
- `site-version.json`: 배포 버전 기록 및 표시 논문 수 명시
- `scripts/verify_80_release.py`: 여섯 연구 질문의 **화면 표시 건수와 실제 데이터 건수가 일치하는지 자동 검사**. 추가 Python 패키지 없이 실행 가능

## 적용 방법

1. ZIP을 압축 해제합니다. ZIP 파일 자체를 저장소에 넣지 마세요.
2. **GitHub Desktop → Repository → Show in Explorer**에서 *현재 선택된 저장소의 실제 폴더*를 엽니다.
3. 압축을 푼 폴더의 **내용물**을 그 폴더에 같은 구조로 덮어씁니다. `research`, `assets`, `scripts` 폴더는 기존 폴더와 **병합**하세요.
4. `Changes` 탭에서 `index.html` 외에도 `research/index.html`, `assets/js/main.js`, `site-version.html`, `site-version.json`, `scripts/verify_80_release.py`가 나타나는지 확인합니다.
5. **Commit to main → Push origin** 후 GitHub **Actions**의 `Publish Research Website` 배포가 성공했는지 확인합니다.
6. `https://philip0604-eng.github.io/site-version.html`에서 **2026-11-30-r5**가 나오고, 홈페이지에 **2 selected papers**가 보이는지 확인합니다. 새로고침은 Ctrl+Shift+R입니다.

`Changes`에 아무것도 나타나지 않으면 GitHub Desktop의 현재 저장소/브랜치가 다르거나, ZIP 파일을 잘못된 폴더에 복사했을 수 있습니다. 파일을 계속 덮어쓰기 전에 GitHub Desktop의 Repository 경로를 확인하세요.

**주의:** `.git` 폴더, 기존 PDF, `papers` 폴더는 삭제하지 마세요. 이 패치는 삭제 작업이 없습니다.
