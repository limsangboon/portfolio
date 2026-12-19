# 임상분 | 카페와 무대 사이

[포트폴리오 주소 · GitHub Pages](https://limsangboon.github.io/portfolio/) · [소스 코드](https://github.com/limsangboon/portfolio) · [코드 해설과 예상 질문](STUDY.md)

카페를 첫 번째 무대, 극장을 두 번째 무대로 소개하는 개인 포트폴리오입니다. 방문자는 공연과 강의 이력, 에세이와 AI 프로젝트를 살펴보고 강의나 협업을 문의할 수 있습니다.

## 실행 방법

1. 저장소를 복제하고 VS Code에서 `index.html`이 있는 폴더를 엽니다.
2. Live Server 확장을 설치하고 `index.html`을 우클릭해 **Open with Live Server**를 선택합니다.
3. 공개 저장소 조회와 문의 전송은 인터넷 연결이 필요합니다.

## 구조와 기술

별도 빌드 과정이나 외부 프레임워크 없이 HTML5, CSS3, JavaScript로 구현했습니다.

| 파일 | 역할 |
| --- | --- |
| index.html | 시맨틱 구조, SVG 붓글씨, 대표 이력과 전체 이력, 문의 폼 |
| css/style.css | 테마 변수, Flexbox 탐색 메뉴, Grid 카드, 애니메이션 |
| js/app.js | DOM 이벤트, 상태 변경, GitHub REST API 조회, Formspree 제출 |
| images/ | 무대 배경, 프로필, 책 표지, 화면 캡처 |
| fonts/ | Bodoni Moda, 나눔손글씨 붓 및 각 글꼴의 OFL 라이선스 |

모바일 화면을 기준으로 설계하고 768px부터 데스크톱형 메뉴를 표시합니다. 1024px부터 여백과 글자 크기를 조정합니다. 스크롤 60px에서 헤더 배경이 바뀌고 300px에서 맨 위 버튼이 나타납니다. Intersection Observer는 대상의 20%가 보이면 등장 효과를 한 번 실행합니다.

## 이벤트와 화면 변화

| 사용자 행동 | 상태 변화 | 화면 결과 |
| --- | --- | --- |
| 메뉴 버튼 클릭 | active 전환 | 모바일 메뉴와 aria-expanded 갱신 |
| 전체 이력 보기 | hidden 전환 | 대표 3건과 전체 출연작 8건 또는 강의 9건 전환 |
| 테마 버튼 클릭 | theme 저장 | data-theme 변경 및 새로고침 후 설정 복원 |
| 언어 선택 | language 변경 | 저장소 배열을 필터링해 카드 갱신 |
| 문의 입력과 제출 | 입력 오류, 전송 대기, 성공 또는 실패 | 필드별 오류 표시, 중복 제출 방지, 성공 시 초기화, 실패 시 입력 보존 |

## 외부 서비스와 보너스 기능

- [GitHub 공개 저장소 API](https://api.github.com/users/limsangboon/repos?sort=updated&per_page=100)에서 최근 갱신 순으로 최대 100건을 조회합니다. 로딩 문구, 카드, 빈 목록 안내, 실패 시 다시 시도 버튼을 제공합니다. 비인증 요청은 일반적으로 IP당 시간당 60회로 제한됩니다. 언어 필터는 기존 응답을 재사용합니다.
- 제목의 붓글씨가 끝날 무렵 소개 문구를 62ms 간격으로 표시합니다. 기기에서 동작 줄이기를 설정하면 완성된 화면을 바로 표시합니다.
- 직접 테마를 선택하기 전에는 시스템 색상 모드 변경을 따릅니다.
- 이름, 이메일, 메시지를 검증한 뒤 Formspree로 전송합니다. 실제 문의가 전달되므로 테스트에는 본인 정보를 사용하세요. 다른 사람이 재사용할 때는 index.html의 data-formspree와 연락처를 본인 정보로 교체하세요.

## 배포

GitHub Pages의 Settings → Pages에서 Deploy from a branch를 선택합니다. main 브랜치의 /(root)를 지정한 뒤 배포가 끝나면 위 포트폴리오 주소에서 새로고침, 이미지, 메뉴, 저장소 목록과 문의 폼을 확인합니다.

## 화면 캡처

로컬 Chromium에서 실제 공개 API의 저장된 응답으로 촬영했습니다. 이미지마다 원본 링크가 있습니다.

| [데스크톱](images/desktop.png) | [모바일](images/mobile.png) | [다크 모드](images/dark.png) |
| --- | --- | --- |
| ![데스크톱 전체 화면](images/desktop.png) | <img src="images/mobile.png" alt="모바일 전체 화면" width="105"> | ![다크 모드 전체 화면](images/dark.png) |

무대 이미지는 AI로 제작했습니다. 프로필은 본인 GitHub 계정, 책 표지는 [부크크 도서 페이지](https://bookk.co.kr/bookStore/69ce056412f673a87af5b9ae)에서 가져왔습니다.
