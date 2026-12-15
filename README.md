# 미로누 홈페이지

GitHub Pages에서 저장소 루트를 게시합니다. 각 화면의 `index.html`이 편집 원본이자 배포 파일입니다. 공통 로고와 동일한 `favicon.svg`를 탭 아이콘으로 사용합니다.

| 주소 | 편집 파일 |
| --- | --- |
| `/` | `index.html` |
| `/approach/` | `approach/index.html` |
| `/products/` | `products/index.html` |
| `/lab/` | `lab/index.html` |
| `/contact/` | `contact/index.html` |
| `/company/` | `company/index.html` |

## 이전 주소와 미리보기

`python tools/build.py`는 여섯 화면의 파일을 확인하고 이전 주소용 이동 페이지를 생성합니다. `/consulting/`과 `/consulting.html`은 `/approach/`로, `/products/policy-management/`와 `/policy-management.html`은 `/products/`로 연결합니다. 나머지 메뉴의 루트 `.html` 주소는 같은 이름의 폴더로 연결합니다.

이전에 공개된 `pages/`와 `templates/`에도 이동 페이지만 생성합니다. 이동 경로는 `tools/build.py`의 `REDIRECTS`에서 관리합니다. 도메인을 변경하면 `CNAME`과 여섯 화면의 대표 주소(`rel="canonical"`)를 함께 수정하고 다시 빌드하세요.

```powershell
python tools/build.py
python -m http.server 8000 --bind 127.0.0.1
```

[로컬 미리보기](http://127.0.0.1:8000/)에서 확인하고, 변경한 화면과 생성한 이동 페이지를 함께 배포하세요. 배포 시 `CNAME`, `.nojekyll`, 네이버 사이트 확인 파일과 `favicon.svg`를 루트에 포함합니다.
