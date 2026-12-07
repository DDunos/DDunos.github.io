# 서준호 AI 엔지니어 포트폴리오 웹사이트

빌드 과정이 없는 정적 사이트입니다 (HTML/CSS/JS). GitHub Pages에 그대로 올리면 배포됩니다.

## 파일 구성
- `index.html` : 페이지 본문 (내용 수정은 여기서)
- `style.css` : 디자인
- `script.js` : 차트, 스크롤 효과, 모바일 메뉴
- `assets/photo.jpg` : 증명사진
- `.nojekyll` : GitHub Pages가 파일을 그대로 쓰도록 하는 빈 파일

## GitHub Pages 배포
1. GitHub에서 새 저장소를 `DDunos.github.io` 이름으로 Public으로 만듭니다.
2. 이 폴더 안의 파일 전체(index.html이 저장소 최상단에 오도록)를 업로드합니다.
   - 웹에서: 저장소 화면의 "uploading an existing file" → 파일 끌어놓기 → Commit changes
   - `.nojekyll`이 숨김 파일이라 안 보이면 없어도 동작합니다.
3. 저장소 Settings → Pages → Source를 "Deploy from a branch", Branch를 `main` / `(root)`로 두고 Save.
4. 1~2분 뒤 https://DDunos.github.io 에서 확인합니다.

다른 이름의 저장소(예: `portfolio`)에 올리면 주소는 https://DDunos.github.io/portfolio/ 가 됩니다.

## 로컬 미리보기
index.html을 브라우저로 열거나, 이 폴더에서 `python -m http.server` 실행 후 http://localhost:8000
