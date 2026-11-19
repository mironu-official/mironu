# 보안 회사 홈페이지

정부기관·기업 대상 보안 컨설팅 및 보안 제품 소개용 반응형 정적 사이트입니다. 외부 라이브러리 없이 GitHub Pages에서 작동합니다.

## 페이지 구성

| 파일 | 내용 | 편집할 원본 |
| --- | --- | --- |
| index.html | 메인 소개와 각 페이지 바로가기 | pages/index.html |
| company/index.html → /company/ | 회사 개요와 일하는 원칙 | pages/company.html |
| products/index.html → /products/ | 보안 제품 목록 | pages/products.html |
| products/policy-management/index.html → /products/policy-management/ | 보안 정책·이행 관리 제품 상세 | pages/policy-management.html |
| consulting/index.html → /consulting/ | 보안 컨설팅·진단 소개 | pages/consulting.html |
| approach/index.html → /approach/ | 수행 방식 | pages/approach.html |
| contact/index.html → /contact/ | 이메일 문의 | pages/contact.html |

메뉴는 각각의 폴더 주소로 이동하며 주소에 .html이 표시되지 않습니다. `#main`(본문 바로가기)과 `#`(현재 페이지 맨 위)만 페이지 내부 이동용으로 사용합니다.

## 콘텐츠 수정 및 생성

1. 위 표의 `pages/` 원본 HTML을 수정합니다.
2. 공통 메뉴는 `templates/header.html`, 푸터는 `templates/footer.html`, 공통 문서 구조는 `templates/layout.html`에서 수정합니다.
3. 영문 콘텐츠는 `preferences.js` 번역도 함께 수정합니다.
4. 프로젝트 루트에서 실행합니다.

```powershell
python tools/build.py
```

Python 표준 라이브러리만 필요합니다. 명령은 메인 index.html과 6개 폴더의 index.html을 생성하고, 이전 .html 주소용 이동 안내 파일을 루트에 생성합니다. **생성된 HTML은 배포 결과물이므로 직접 수정하면 다음 생성 시 덮어써집니다.** 생성된 HTML도 Git에 함께 올리세요. 배포 서버에서는 Python이 필요하지 않습니다. 헤더·푸터는 완성된 HTML에 포함되므로 런타임 fetch나 클라이언트 라우터가 필요하지 않습니다.

## 회사명과 연락처

`site.config.js`에서 설정하세요.

```js
window.SITE_CONFIG = {
  companyName: "확정된 회사명",
  companyNameEn: "Your company name",
  contactEmail: "실제 문의 이메일 주소"
};
```

JavaScript 없이도 확정 이름을 표시하려면 `templates/`와 `pages/`의 기본 회사명도 변경한 후 다시 생성합니다. 로컬 프로젝트 폴더명은 자유롭게 변경할 수 있습니다. GitHub 저장소 이름을 변경하면 기본 공개 주소도 바뀌므로 기존 링크를 갱신하세요. 모든 자산과 페이지 링크는 상대 경로로 연결했습니다.

## 제품 추가

1. `pages/새제품.html`을 만듭니다. `pages/policy-management.html`을 참고하세요.
2. `tools/build.py`의 `PAGES`에 파일명(확장자 제외)과 한·영 페이지 제목을 등록합니다. 사용자 지정 중첩 경로가 필요하면 `ROUTES`에도 경로를 지정하세요.
3. `pages/products.html`에 제품 카드를, `templates/header.html`의 `.product-dropdown`에 상세 페이지 링크를 추가합니다.
4. 영문 번역을 추가하고 `python tools/build.py`를 실행합니다.

첫 제품은 `보안 정책·이행 관리`라는 설명명으로 표시합니다. 기능, 실제 제품명, 출시 상태가 확정되면 갱신하세요. 타사의 인증·실적·제품 사양은 포함하지 않았습니다.

## 테마와 언어

해·달 아이콘으로 테마를, 지구본과 현재 언어(KR/EN) 버튼으로 언어를 변경합니다. 선택은 localStorage에 저장되어 페이지 이동 후에도 유지됩니다. 첫 테마는 기기 설정을 따르고 언어는 한국어로 시작합니다. 스타일은 `styles.css`, 전환 및 번역은 `preferences.js`, 메뉴와 문의 동작은 `script.js`에서 관리합니다.

## 이메일 문의

`/contact/`의 문의는 기기의 메일 앱을 엽니다. 자동 발송과 서버 저장 기능은 없으며 방문자가 앱에서 직접 전송합니다. 앱이 없으면 표시된 주소를 복사해 웹메일을 이용하세요. 이메일 미설정 시 안내를 표시하고 발송을 차단합니다. 제품 상담 버튼은 `/contact/?topic=software`로 이동해 제품 문의 항목을 미리 선택합니다. 서버에서 직접 접수하려면 별도 API가 필요합니다.

## 로컬 미리보기

```powershell
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다. 종료는 `Ctrl+C`입니다. 폴더형 주소를 사용하므로 로컬에서도 위 HTTP 서버로 미리보기 하세요. 서버가 종료되면 localhost에 접속할 수 없습니다.

## GitHub Pages 배포

1. `python tools/build.py`를 실행합니다.
2. 메인 `index.html`, 생성된 `company/`, `products/`(제품 상세 하위 폴더 포함), `consulting/`, `approach/`, `contact/` 폴더와 `styles.css`, `site.config.js`, `script.js`, `preferences.js`, `assets/`, `favicon.svg`, `paper-grain.svg`, `.nojekyll`을 저장소 루트에 포함합니다. 유지보수를 위해 `pages/`, `templates/`, `tools/`도 함께 커밋하세요.
3. 저장소 Settings → Pages → Build and deployment에서 Deploy from a branch를 선택합니다.
4. 브랜치(일반적으로 main)와 /(root)를 선택하고 저장합니다.
5. 완료 후 Pages에 표시된 주소로 접속합니다.

일반 프로젝트 주소는 `https://계정.github.io/저장소이름/`입니다. 사용자 사이트용 `계정.github.io` 저장소는 별도의 이름 규칙이 적용됩니다.

## 주소 구조와 배포 주의사항

실제 파일 `company/index.html`이 `/company/`로 제공됩니다. GitHub 프로젝트 Pages에서는 `/저장소이름/company/`가 됩니다. 빌드 시 각 페이지 깊이에 맞춰 상대 경로를 계산하므로 저장소 이름에 의존하지 않습니다. 새 페이지 링크는 템플릿/본문 원본에서 기존처럼 `./company.html` 형식으로 작성하면 생성 과정에서 폴더 주소로 바뀝니다. 이전 `.html` 주소는 새 폴더 주소로 이동하며 문의 쿼리도 유지합니다. 예전 주소 호환용 루트 HTML도 함께 업로드할 수 있습니다.

라이트 모드는 밝은 블루 화이트(`#F5F7FF`), 다크 모드는 미로누 네이비(`#090D24`)를 사용합니다. 메뉴별 강조색은 `styles.css`에서 설정하며, 헤더와 푸터의 모노크롬 로고, 본문의 심플 아이콘, 홈의 컬러 심볼은 `assets/`에서 관리합니다.

라이트 배경의 종이 질감은 `paper-grain.svg`와 `styles.css`의 `body::before`에서 관리합니다. 질감 강도는 `opacity: .085`로 설정되어 있습니다. 다크 모드에는 적용하지 않습니다. 배포 시 SVG도 함께 업로드하세요.
