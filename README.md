# 솔스톤파트너스 홈페이지

- 게이트웨이 `/` → 국문 `/ko/` · 영문 `/en/`
- 사이트: Astro 정적 사이트 → GitHub Actions(`.github/workflows/deploy.yml`)가 저장소 변경 시 자동 빌드 → GitHub Pages로 배포
- 편집: Pages CMS (https://app.pagescms.org) 에서 이 저장소를 열고 메뉴별로 입력 → 저장하면 1~2분 뒤 사이트 반영
- 지원사업 공고: 같은 워크플로가 매일 아침 K-Startup 공고를 받아 `src/data/announcements.json` 갱신 후 재배포
  (저장소 Settings → Secrets → Actions 에 `DATA_GO_KR_KEY` 등록 필요)

## 내용이 들어 있는 곳
| 관리 화면 메뉴 | 파일 |
| --- | --- |
| 활동 소식 · 공지 | `src/content/news/*.md` |
| 포트폴리오 · 데모데이 · 공고 | `src/data/portfolio.json` · `demoday.json` · `announcements.json` |
| 리더십 · 전문위원 · 협력기관 | `src/data/leadership.json` · `experts.json` · `partners.json` |
| 회사 정보 · 사업영역 · 연혁 · 실적 · 교육 · FAQ · 영문 문구 | `src/data/*.json` |
| 사진 · 로고 · 문서 | `public/uploads/` |

대괄호 `[ ]`로 시작하는 값은 아직 채우지 않은 자리입니다. `회사 기본정보 → 미리보기 표시 켜기`를 끄면 노란 표시가 사라집니다.

## 직접 실행 (선택)
```
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/ 에 결과물
```
