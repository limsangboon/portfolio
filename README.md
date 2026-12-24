![카페와 무대 사이 — 임상분의 포트폴리오](docs/opening.png)

<p align="center">
  <strong>임상분 · 카페와 무대 사이</strong><br>
  <sub>HTML5　 /　 CSS3　 /　 JavaScript</sub>
</p>

<p align="center">
  <a href="https://limsangboon.github.io/portfolio/">포트폴리오 바로가기 ↗</a>　·　
  <a href="STUDY.md">코드 해설과 예상 질문</a>　·　
  <a href="https://bookk.co.kr/bookStore/69ce056412f673a87af5b9ae">에세이 보기 ↗</a>
</p>

## 01　두 개의 무대

2016년, 커피 한 잔으로 누군가에게 작은 위로를 건네고 싶어 대전에 카페를 열었습니다. 두 해 뒤에는 뮤지컬 〈사운드 오브 뮤직〉에서 리즐을 연기하며 처음 관객 앞에 섰습니다.

이 포트폴리오에는 두 무대를 오가며 쓴 책과 출연작, 강의, 직접 만든 AI 도구를 담았습니다. 첫 화면에서는 빈 무대에 조명이 켜지고 **‘카페와 무대 사이’** 일곱 글자가 한 획씩 나타납니다.

![밝은 화면의 저서 소개, 모바일 첫 화면, 어두운 화면의 프로필](docs/screens.png)

<p align="center">
  전체 화면 보기　 <a href="images/desktop.png">데스크톱</a>　 /　 <a href="images/mobile.png">모바일</a>　 /　 <a href="images/dark.png">다크 모드</a>
</p>

## 02　직접 해볼 수 있는 것들

| 어디에서 | 무엇을 해보면 좋을까요? |
| --- | --- |
| **작품** | 출연작과 강의 이력을 따로 펼쳐 보세요. 대표 3건에서 공연 8건, 강의 9건으로 바뀝니다. |
| **프로젝트** | ‘제갈량 상소문’과 ‘책 처방 카페’를 살펴보고, GitHub 저장소를 언어별로 골라 보세요. |
| **화면 설정** | 달 아이콘을 누른 뒤 새로고침해 보세요. 마지막으로 선택한 테마가 유지됩니다. |
| **문의** | 빈칸이 있으면 해당 위치에 안내가 뜹니다. 올바르게 고치면 즉시 사라집니다. 제출하면 실제 문의가 전송됩니다. |

## 03　구현 노트

외부 프레임워크 없이 HTML, CSS, JavaScript로 만들었습니다. 화면에서 일어나는 변화를 **이벤트 → 상태 변경 → DOM 갱신** 순서로 따라갈 수 있습니다.

화면에 필요한 값을 [app.js](js/app.js)의 **STATE 객체**에 모았습니다. 예를 들어 언어 버튼과 카드가 같은 선택값을 읽어야 서로 다른 결과를 보여 주는 일을 막을 수 있습니다. 값이 변하면 해당 구역만 다시 그립니다.

| 이벤트 | 바뀌는 STATE 값 | 화면에 반영하는 함수 |
| --- | --- | --- |
| 모바일 메뉴 클릭 | menuOpen | renderMenu()로 메뉴와 버튼 표시 갱신 |
| 테마 선택 | theme, manualTheme | renderTheme()로 색상과 버튼 설명 변경 |
| GitHub 요청 및 재시도 | projectStatus, projects, projectError | renderProjects()로 로딩, 카드, 빈 목록, 오류 표시 |
| 다른 언어 선택 | language | 버튼 선택 표시를 바꾸고 renderCards()로 카드만 교체 |
| 문의 전송 시작과 종료 | sending | setSending()으로 입력칸과 전송 버튼 잠금 및 해제 |

[코드 해설과 직접 해볼 실험 →](STUDY.md)

| 보너스 기능 | 구현 방식 |
| --- | --- |
| 언어 필터 | 선택한 언어를 저장하고 기존 배열에 `filter()`와 `map()`을 적용해 카드만 다시 그립니다. |
| 타이핑 | 붓글씨가 끝날 무렵 소개 문구를 38ms 간격으로 표시합니다. 동작 줄이기 설정에서는 전체 문장을 바로 보여 줍니다. |
| 시스템 테마 | 직접 선택 → localStorage에 저장 → 새로고침 시 유효한 저장값 우선 → 없으면 시스템 설정 적용 |
| 이메일 전송 | Formspree에 입력값을 전송합니다. 전송 중 중복 제출을 막고 실패하면 입력 내용을 보존합니다. |

<details>
<summary><strong>반응형 레이아웃과 스크롤 기준</strong></summary>

| 화면 너비 | 바뀌는 부분 | 목적 |
| --- | --- | --- |
| 481px 미만 | 접이식 메뉴, 이력의 날짜 아래에 설명 | 좁은 화면에서 글이 덜 끊기게 합니다. |
| 481px 이상 | 이력의 날짜와 설명을 두 열로 배치 | 여러 기록의 날짜를 한눈에 비교합니다. |
| 768px 이상 | 가로 메뉴, 사진과 소개 글을 나란히 배치 | 메뉴를 펼치지 않고 바로 이동합니다. |
| 1024px 이상 | 구역 위아래 여백 106px, 소개 글 18px | 넓은 화면에서 글과 구역을 구별하기 쉽게 합니다. |

기본 CSS는 모바일 기준입니다. 화면이 넓어지면 위 규칙을 차례로 더합니다. 메뉴에는 Flexbox를, 저장소 카드에는 Grid를 사용합니다.

| 동작 | 전환 기준 |
| --- | --- |
| 모바일 메뉴 | 버튼으로 열고 닫습니다. 링크 선택, Esc, 768px 경계 통과 시 닫습니다. |
| 현재 위치 | 헤더 아래를 지난 마지막 구역의 메뉴에 밑줄을 표시합니다. 맨 아래에서는 ‘문의’를 표시합니다. |
| 헤더 배경 | 60px 이상 스크롤하면 배경색이 바뀌고 위로 돌아오면 복원됩니다. |
| 맨 위로 버튼 | 300px 이상에서 보이고 그 아래에서는 숨깁니다. |
| 등장 효과 | Intersection Observer가 요소의 20% 이상을 감지하면 한 번만 실행합니다. |

</details>

<details>
<summary><strong>GitHub API와 네 가지 응답 상태</strong></summary>

[공개 저장소 API](https://api.github.com/users/limsangboon/repos?sort=updated&per_page=100)에서 최근 갱신 순으로 최대 100건을 조회합니다. 연동용 저장소는 `HIDDEN_REPOS`로 제외하고, 카드 제목은 `REPO_TITLES`에서 읽기 쉬운 이름으로 바꿉니다.

| 상태 | 진입 조건 | 화면과 다음 단계 |
| --- | --- | --- |
| 로딩 `loading` | 처음 열거나 ‘다시 시도’ 클릭 | ‘프로젝트 로딩 중…’ 표시 후 성공·빈 목록·오류 중 하나로 이동 |
| 성공 `success` | 저장소가 한 개 이상 | 카드와 언어 버튼 표시 → 필터를 바꾸면 기존 목록에서 다시 선택 |
| 빈 목록 `empty` | 정상 응답이 빈 배열 | ‘표시할 프로젝트가 없습니다.’ 표시 |
| 오류 `error` | 연결 실패, 12초 초과, HTTP 오류 등 | 원인별 안내 → ‘다시 시도’ 클릭 → 로딩 |

전체 목록은 있지만 선택한 언어에 맞는 카드가 없으면 필터를 유지하고 ‘전체’ 선택을 안내합니다.

비인증 요청은 일반적으로 IP당 시간당 60회로 제한됩니다. 화면 캡처에는 공개 API에서 받아 저장한 응답을 사용했습니다.

</details>

## 04　로컬에서 실행하기

```bash
git clone https://github.com/limsangboon/portfolio.git
cd portfolio
```

VS Code에서 폴더를 열고 `index.html`을 우클릭한 뒤 **Open with Live Server**를 선택하세요. 별도 빌드 과정은 없습니다. 저장소 조회와 문의 전송에는 인터넷 연결이 필요합니다.

<details>
<summary><strong>파일 구성과 배포 방법</strong></summary>

내용, 디자인, 화면 동작, 외부 통신을 분리해 한 가지를 고칠 때 수정할 파일을 쉽게 찾을 수 있습니다.

| 파일 | 역할 |
| --- | --- |
| [STUDY.md](STUDY.md) | 직접 해 보는 실험과 구현 원리 |
| [index.html](index.html) | 시맨틱 구조, SVG 붓글씨, 이력과 문의 폼 |
| [css/fonts.css](css/fonts.css) | 본문과 책 제목 글꼴 연결 |
| [css/style.css](css/style.css) | 테마 변수, 반응형 레이아웃과 애니메이션 |
| [js/app.js](js/app.js) | STATE 관리, 화면 갱신, Formspree 전송 |
| [js/github.js](js/github.js) | GitHub 요청과 오류별 안내 문구 |
| [images](images) · [docs](docs) | 사이트 이미지, 화면 캡처와 README용 미리보기 |

GitHub 저장소의 **Settings → Pages → Deploy from a branch**에서 `main`과 `/(root)`를 선택합니다. 배포 후 링크, 이미지, 저장소 조회와 문의 전송을 확인하세요. 다른 계정에서 재사용할 때는 연락처와 `data-formspree` 주소를 교체하세요.

</details>

---

무대 배경은 AI로 제작했습니다. 프로필 사진은 GitHub에서, 책 표지는 부크크에서 가져왔습니다. 글꼴은 [나눔손글씨 붓](fonts/Nanum-OFL.txt), [Bodoni Moda](fonts/OFL.txt), [Noto Sans KR과 Noto Serif KR](fonts/Noto-OFL.txt)을 사용했습니다. Noto 글꼴은 필요한 글자만 추려 사이트에 직접 담았습니다.
