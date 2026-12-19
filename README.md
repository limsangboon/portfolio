![카페와 무대 사이 — 임상분의 포트폴리오](docs/opening.png)

<p align="center">
  <strong>임상분 · 카페와 무대 사이</strong><br>
  <sub>HTML5　 /　 CSS3　 /　 JavaScript</sub>
</p>

<p align="center">
  <a href="https://limsangboon.github.io/portfolio/">GitHub Pages (배포 예정)</a>　·　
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
| **문의** | 빈칸이 있으면 해당 위치에 안내가 뜹니다. 유효한 내용을 제출하면 실제 문의가 전송됩니다. |

## 03　구현 노트

외부 프레임워크 없이 HTML, CSS, JavaScript로 만들었습니다. 화면에서 일어나는 변화를 **이벤트 → 상태 변경 → DOM 갱신** 순서로 따라갈 수 있습니다.

| 보너스 기능 | 구현 방식 |
| --- | --- |
| 언어 필터 | 선택한 언어를 저장하고 기존 배열에 `filter()`와 `map()`을 적용해 카드만 다시 그립니다. |
| 타이핑 | 붓글씨가 끝날 무렵 소개 문구를 62ms 간격으로 표시합니다. 동작 줄이기 설정에서는 전체 문장을 바로 보여 줍니다. |
| 시스템 테마 | `matchMedia()`로 시스템 설정을 감지하고, 직접 고른 테마는 `localStorage`에 저장해 우선 적용합니다. |
| 이메일 전송 | Formspree에 입력값을 전송합니다. 전송 중 중복 제출을 막고 실패하면 입력 내용을 보존합니다. |

<details>
<summary><strong>반응형 레이아웃과 스크롤 기준</strong></summary>

- 모바일을 기준으로 768px부터 가로 메뉴를 표시하고 1024px부터 여백과 글자 크기를 조절합니다.
- 메뉴는 Flexbox, 저장소 카드는 Grid의 `auto-fit`과 `minmax()`로 배치합니다.
- 스크롤 60px에서 헤더 배경을 바꾸고 300px에서 맨 위 버튼을 표시합니다.
- Intersection Observer의 임계값은 0.2입니다. 요소가 20% 이상 보이면 한 번만 등장 효과를 실행합니다.

</details>

<details>
<summary><strong>GitHub API와 네 가지 응답 상태</strong></summary>

[공개 저장소 API](https://api.github.com/users/limsangboon/repos?sort=updated&per_page=100)에서 최근 갱신 순으로 최대 100건을 조회합니다.

1. 요청 중에는 로딩 문구를 표시합니다.
2. 성공하면 저장소 이름, 언어, 별 개수와 설명을 카드로 표시합니다.
3. 결과가 비어 있으면 ‘표시할 프로젝트가 없습니다’라고 안내합니다.
4. 네트워크 오류, 12초 초과, HTTP 403 등에는 다시 시도 버튼을 제공합니다.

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

| 파일 | 역할 |
| --- | --- |
| [index.html](index.html) | 시맨틱 구조, SVG 붓글씨, 이력과 문의 폼 |
| [css/style.css](css/style.css) | 테마 변수, 반응형 레이아웃과 애니메이션 |
| [js/app.js](js/app.js) | 이벤트 처리, GitHub 조회, Formspree 전송 |
| [images](images) · [docs](docs) | 사이트 이미지, 화면 캡처와 README용 미리보기 |

GitHub 저장소의 **Settings → Pages → Deploy from a branch**에서 `main`과 `/(root)`를 선택합니다. 배포 후 링크, 이미지, 저장소 조회와 문의 전송을 확인하세요. 다른 계정에서 재사용할 때는 연락처와 `data-formspree` 주소를 교체하세요.

</details>

---

무대 배경은 AI로 제작했습니다. 프로필 사진은 GitHub에서, 책 표지는 부크크에서 가져왔습니다. 글꼴은 [나눔손글씨 붓](fonts/Nanum-OFL.txt)과 [Bodoni Moda](fonts/OFL.txt)를 사용했습니다.
