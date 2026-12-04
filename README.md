# TIPS Bookcover Maker

팁스 학원 교재의 앞뒤 표지를 편집하고 PDF로 저장하는 단일 HTML 앱입니다. `index.html`을 브라우저에서 열면 바로 사용할 수 있습니다. 기본 글꼴, 로고, 디자인 프리셋 20종과 PDF 생성 코드가 파일 안에 들어 있습니다. Google Fonts 글꼴을 새로 가져올 때는 인터넷 연결이 필요합니다.

## 한글 글꼴 선택

**글꼴** 탭에서 앞표지 제목, 뒤표지 문구, 부제·학원 정보의 글꼴을 각각 고를 수 있습니다. 기본 글꼴 외에 고딕, 명조·바탕, 손글씨·강조 제목으로 분류한 한글 글꼴 12종은 처음 선택할 때만 배포 서버에서 내려받습니다. 지원하지 않는 글자는 기본 한글 글꼴로 표시됩니다. **편집본 저장**으로 받은 HTML에는 사용한 글꼴과 라이선스가 함께 들어 있어, 그 글꼴을 오프라인에서도 사용할 수 있습니다.

추가 글꼴은 SIL Open Font License로 배포된 출처를 확인했습니다. 정확한 원본 위치와 해시, 라이선스는 [글꼴 출처 목록](fonts/v1/sources.json)과 각 폴더의 `OFL.txt`에 있습니다. WOFF로 포장한 파일의 OpenType 테이블과 이름·라이선스 메타데이터는 원본과 바이트 단위로 같습니다. 글꼴 무결성 검사는 `node scripts/test-font-catalog.mjs`로 실행합니다.

### Google Fonts 검색과 브라우저 미리보기

**글꼴 → Google Fonts에서 추가**에서 한글·영문 글자 지원을 선택하거나 이름을 검색할 수 있습니다. 이름 목록은 창을 열 때만 받고, 글꼴을 하나 고르면 고정 예시 문구로만 그 글꼴의 웹 미리보기를 내려받습니다. 편집 중인 표지 문구는 외부 글꼴 서비스에 보내지 않습니다. **글꼴 적용**은 선택한 글꼴의 원본과 라이선스를 받아 앱에 등록하며, PDF와 오프라인 편집본은 기존과 같이 등록 글꼴을 사용합니다. 일부 대형 글꼴은 편집본 파일 크기를 위해 미리보기만 가능할 수 있습니다.

검색 데이터는 [Google Fonts 목록](https://fonts.google.com/metadata/fonts)과 [공개 글꼴 저장소](https://github.com/google/fonts)에 함께 있는 공개 글꼴 이름·한글/영문 지원·분류만 포함합니다. 원본 확인 정보는 [목록 파일](fonts/catalog/google-v1.json)에 기록되어 있습니다.

## GitHub에 올리고 Vercel로 배포하기

1. ZIP을 풀고 GitHub에 이 편집기 전용 저장소를 만듭니다. 예시 이름은 `tips-bookcover-maker`입니다.
2. 압축을 푼 폴더 **안의 파일**을 저장소의 `main` 브랜치 최상위에 올립니다. 최상위에서 `index.html`과 `vercel.json`이 보여야 합니다.
3. Vercel에서 **Add New → Project**를 열고 해당 GitHub 저장소를 **Import**합니다.
4. **Root Directory**는 저장소 최상위, **Framework Preset**은 **Other**로 두고 **Deploy**를 누릅니다. 포함된 `vercel.json`이 빌드 및 설치 단계를 생략하고 최상위의 HTML을 서비스하도록 설정합니다. 환경변수나 API 키는 필요하지 않습니다.
5. 배포 화면의 **Visit**으로 편집기를 엽니다. 이후 같은 저장소의 `main`에서 `index.html`을 갱신하면 연결된 Vercel 프로젝트에도 반영됩니다.

## GitHub Pages에서 바로 열기

별도로 GitHub Pages 주소도 쓸 수 있습니다. 저장소 **Settings → Pages → Build and deployment**에서 **Deploy from a branch**를 선택한 뒤 **main**, **/(root)**로 저장합니다. 배포가 끝나면 같은 화면의 **Visit site**를 엽니다. GitHub Free 계정에서는 Pages용 저장소 공개 범위를 **Public**으로 설정합니다.

## 표지 PDF 저장

| 사용처 | PDF 저장에서 고를 형식 | 생성 파일 |
| --- | --- | --- |
| 학원에서 A4 출력 | A4 일반 인쇄 | 210 × 297 mm 세로 2쪽, 앞표지 다음에 뒤표지 |
| 이그잼포유 바로제본 | 이그잼포유 바로제본 | 490 × 323 mm 가로 1쪽, 왼쪽 뒤표지와 오른쪽 앞표지 |

이그잼포유에서는 **바로제본 → 표지 만들기 → 내 표지**에서 전용 PDF를 등록합니다. 등록 화면은 5 MB 이하의 비암호화 PDF 한 쪽을 받습니다. 재단선 안쪽은 440 × 303 mm, 글자와 이미지 사용 영역은 420 × 290 mm입니다. 본문 쪽수에 따라 책등 위치가 달라지므로 중앙에는 제목과 로고를 넣지 않습니다. 등록 직후 사이트의 표지 미리보기에서 배치를 확인합니다.

## 편집본을 옮기거나 공유하기

자동 저장은 현재 브라우저의 사이트 데이터에 기록됩니다. 다른 컴퓨터로 옮기거나 GitHub Pages 주소에서 Vercel 주소로 이동할 때는 **편집본 저장**으로 HTML을 받아 여세요. 선생님들이 같은 배포 주소를 열어도 각자의 편집 내용은 각 브라우저에 저장됩니다.

## 공식 안내

- [GitHub Pages 배포 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Vercel 정적 사이트 빌드 설정](https://vercel.com/docs/builds/configure-a-build#skip-build-step)
- [이그잼포유 바로제본 공식 매뉴얼 8~9쪽](https://exam4you.com/files/downloads/Manual.pdf#page=9)
