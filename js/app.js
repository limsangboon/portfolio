const english = document.documentElement.lang === "en";
// 화면을 결정하는 값을 한곳에 모아 버튼과 내용이 서로 어긋나지 않게 합니다.
// 값이 바뀌면 그 값을 사용하는 구역만 다시 그립니다.
const systemTheme = matchMedia("(prefers-color-scheme:dark)");
const STATE = {
  menuOpen: false,
  theme: systemTheme.matches ? "dark" : "light",
  manualTheme: false,
  projects: [],
  language: (english ? "All" : "전체"),
  projectStatus: "idle",
  projectError: "",
  sending: false,
  expanded: {},
};

// 기호 글자는 기기마다 모양이 달라 그림(SVG)으로 그립니다.
const icon = (shape) =>
  `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${shape}</svg>`;
const ICONS = {
  moon: icon('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" stroke-linejoin="round" />'),
  sun: icon('<circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />'),
  menu: icon('<path d="M4 6h16M4 12h16M4 18h16" />'),
  close: icon('<path d="M5 5l14 14M19 5 5 19" />'),
};

const select = (selector) => document.querySelector(selector);
const menu = select("#menu");
const links = select("#links");
// 메뉴 표시 여부와 보조 기기에 전달할 펼침 상태를 함께 바꿉니다.
function toggleMenu(open) {
  if (STATE.menuOpen === open) return;
  STATE.menuOpen = open;
  renderMenu();
}
function renderMenu() {
  const active = STATE.menuOpen;
  links.classList.toggle("active", active);
  menu.setAttribute("aria-expanded", active);
  menu.innerHTML = active ? ICONS.close : ICONS.menu;
}
menu.addEventListener("click", () => toggleMenu(!STATE.menuOpen));
// 링크 클릭, Escape 또는 768px 경계 통과 시 모바일 메뉴를 닫습니다.
select("nav").addEventListener("click", (e) => {
  if (e.target.closest("a")) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
matchMedia("(min-width:768px)").addEventListener("change", () =>
  toggleMenu(false),
);

const themeButton = select("#theme");
// 사용자가 직접 선택한 테마가 있으면 시스템 설정보다 우선합니다.
try {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    STATE.theme = saved;
    STATE.manualTheme = true;
  }
} catch {}
systemTheme.addEventListener("change", (event) => {
  if (STATE.manualTheme) return;
  STATE.theme = event.matches ? "dark" : "light";
  renderTheme();
});
function renderTheme() {
  const theme = STATE.theme;
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute(
    "aria-label",
    theme === "dark" ? (english ? "Switch to light mode" : "라이트 모드 전환") : (english ? "Switch to dark mode" : "다크 모드 전환"),
  );
  themeButton.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
}
themeButton.addEventListener("click", () => {
  STATE.theme = STATE.theme === "dark" ? "light" : "dark";
  STATE.manualTheme = true;
  try {
    localStorage.setItem("theme", STATE.theme);
  } catch {}
  renderTheme();
});
renderTheme();

// 완성된 문장의 자리를 확보하고 글자만 순서대로 표시합니다.
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const intro = select("#home p");
if (!motion.matches && intro.animate) {
  const sentence = intro.textContent;
  const typing = document.createElement("span");
  typing.setAttribute("aria-hidden", "true");
  const readable = document.createElement("span");
  readable.className = "sr-only";
  readable.textContent = sentence;
  intro.replaceChildren(readable, typing);
  Array.from(sentence).forEach((letter, index) => {
    const glyph = document.createElement("span");
    glyph.textContent = letter;
    typing.append(glyph);
    glyph.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 45,
      delay: 2050 + index * 38,
      fill: "backwards",
    });
  });
  motion.addEventListener(
    "change",
    () => {
      intro.textContent = sentence;
    },
    { once: true },
  );
}

// 60px부터 헤더 배경을 바꾸고 300px부터 맨 위로 버튼을 표시합니다.
function updateScroll() {
  const header = select("header");
  if (scrollY >= 60) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
  select("#top").hidden = scrollY < 300;
  markCurrentSection();
}
// 헤더 아래를 지난 마지막 구역을 현재 위치로 봅니다. 맨 아래에서는 문의를 표시합니다.
const menuLinks = [...links.querySelectorAll("a")];
function markCurrentSection() {
  const atBottom =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? menuLinks.at(-1)
    : menuLinks.findLast(
        (link) => select(link.hash).getBoundingClientRect().top <= 120,
      );
  // 언어를 바꿔도 읽던 구역으로 바로 이동합니다.
  const alternate = document.querySelector(".locale a:not([aria-current])");
  const hash = current?.hash || "#home";
  if (alternate.hash !== hash) alternate.hash = hash;
  menuLinks.forEach((link) => {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
updateScroll();
// 요소의 20% 이상이 보이면 한 번만 등장시킵니다.
if (!motion.matches && "IntersectionObserver" in window) {
  function reveal(item, animate) {
    observer.unobserve(item);
    item.classList.remove("reveal-pending");
    if (animate) item.classList.add("show");
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio, rootBounds, boundingClientRect } of entries) {
      if (!target.classList.contains("reveal-pending")) continue;
      if (intersectionRatio >= 0.2) {
        reveal(target, true);
      } else if (rootBounds && boundingClientRect.height > rootBounds.height * 5) {
        // 화면보다 너무 긴 항목은 20%가 보일 수 없으므로 즉시 표시합니다.
        reveal(target, false);
      }
    }
  }, { threshold: 0.2 });

  document.querySelectorAll("h2, .bio, li, article").forEach((item) => {
    // 이미 읽고 있는 내용은 숨기지 않습니다.
    const rect = item.getBoundingClientRect();
    if (rect.height && rect.top < innerHeight && rect.bottom > 0) return;
    item.classList.add("reveal-pending");
    observer.observe(item);
  });

  // 키보드로 이동한 링크와 상위 구역은 기다리지 않고 보여 줍니다.
  document.addEventListener("focusin", (event) => {
    let item = event.target.closest(".reveal-pending");
    while (item) {
      reveal(item, false);
      item = item.parentElement.closest(".reveal-pending");
    }
  });
  motion.addEventListener("change", () => {
    document.querySelectorAll(".reveal-pending").forEach((item) => reveal(item, false));
    observer.disconnect();
  }, { once: true });
}

// 외부 API의 문자열은 HTML로 해석되지 않도록 변환합니다.
function escapeText(value) {
  const el = document.createElement("span");
  el.textContent = value;
  return el.innerHTML;
}
// 저장소 이름을 읽기 쉬운 제목으로 바꿉니다. 목록에 없으면 원래 이름을 씁니다.
const REPO_TITLES = {
  portfolio: (english ? "Lim Sangboon’s portfolio" : "임상분 포트폴리오"),
  "codyssey-mini-npu": (english ? "AI calculator" : "AI 계산기"),
  "codyssey-python-quiz": (english ? "My quiz game" : "나만의 퀴즈 게임"),
};
// 작품이 아닌 연동용 저장소는 화면에서 제외합니다.
const HIDDEN_REPOS = ["ai-codyssey"];
const repos = select("#repos");
const filters = select("#filters");
function renderProjects() {
  filters.replaceChildren();
  if (STATE.projectStatus === "loading") {
    repos.textContent = (english ? "Loading projects…" : "프로젝트 로딩 중…");
    return;
  }
  if (STATE.projectStatus === "error") {
    const retry = document.createElement("button");
    retry.textContent = (english ? "Try again" : "다시 시도");
    retry.addEventListener("click", loadProjects);
    const notice = document.createElement("p");
    notice.append(STATE.projectError + " ", retry);
    repos.replaceChildren(notice);
    return;
  }
  if (STATE.projectStatus === "empty") {
    repos.textContent = (english ? "No projects to display." : "표시할 프로젝트가 없습니다.");
    return;
  }
  const projects = STATE.projects;
  const languages = [
    (english ? "All" : "전체"),
    ...new Set(projects.map((repo) => repo.language || (english ? "Other" : "기타"))),
  ];
  languages.forEach((item) => {
    const button = document.createElement("button");
    button.textContent = item;
    button.setAttribute("aria-pressed", item === STATE.language);
    button.addEventListener("click", () => {
      if (STATE.language === item) return;
      STATE.language = item;
      for (const option of filters.children) {
        option.setAttribute("aria-pressed", option === button);
      }
      renderCards();
    });
    filters.append(button);
  });
  renderCards();
}

// 필터 변경 시 기존 배열을 재사용하고 버튼의 키보드 포커스를 유지합니다.
function renderCards() {
  const { projects, language } = STATE;
  // filter로 선택한 언어만 남깁니다.
  const matches = projects.filter(
    (repo) => language === (english ? "All" : "전체") || (repo.language || (english ? "Other" : "기타")) === language,
  );
  if (!matches.length) {
    repos.textContent = (english ? "No projects match this language. Select All to see every project." : "선택한 언어의 프로젝트가 없습니다. ‘전체’를 선택해 보세요.");
    return;
  }
  // map으로 각 저장소를 카드 문자열로 만듭니다.
  repos.innerHTML = matches
    .map(
      ({ name, description, language, stargazers_count }) => `
      <article><small>${escapeText(language || (english ? "Other" : "기타"))}　☆ ${Number(stargazers_count)}</small>
      <h3><a href="https://github.com/limsangboon/${encodeURIComponent(name)}">${escapeText(Object.hasOwn(REPO_TITLES, name) ? REPO_TITLES[name] : name)} ↗</a></h3>
      <p>${escapeText(description || "")}</p></article>`,
    )
    // join으로 카드를 한 번에 연결합니다.
    .join("");
}
async function loadProjects() {
  // 첫 요청과 재시도 모두 로딩 안내부터 시작합니다.
  STATE.projectStatus = "loading";
  STATE.projectError = "";
  renderProjects();
  try {
    const fetched = await fetchProjects();
    STATE.projects = fetched.filter(({ name }) => !HIDDEN_REPOS.includes(name));
    STATE.language = (english ? "All" : "전체");
    STATE.projectStatus = STATE.projects.length ? "success" : "empty";
  } catch (error) {
    STATE.projectStatus = "error";
    STATE.projectError = projectErrorMessage(error);
  }
  renderProjects();
}
loadProjects();

const form = select("form");
const statusText = select("[role=status]");
const fields = [...form.querySelectorAll("input,textarea")];
// 필드별 오류를 표시하고 제출 가능 여부를 반환합니다.
function validate(field) {
  const value = field.value.trim();
  let error = value ? "" : (english ? "This field is required." : "필수 항목입니다.");
  if (
    value &&
    field.type === "email" &&
    (!field.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))
  ) {
    error = (english ? "Enter a valid email address." : "이메일 형식을 확인해 주세요.");
  }
  field.setAttribute("aria-invalid", Boolean(error));
  select("#" + field.id + "Error").textContent = error;
  return !error;
}
fields.forEach((field) =>
  field.addEventListener("input", () => {
    statusText.textContent = "";
    validate(field);
  }),
);
const endpoint = form.dataset.formspree;
const send = form.querySelector("button");
const configured = /^https:\/\/formspree\.io\/f\/[a-z0-9_-]+$/i.test(endpoint);
if (configured) {
  send.textContent = (english ? "Send message ↗" : "문의 보내기 ↗");
  statusText.textContent =
    (english ? "Your name, email and message will be sent via Formspree." : "이름, 이메일, 메시지를 Formspree를 통해 전송합니다.");
}
function setSending(busy) {
  STATE.sending = busy;
  send.disabled = STATE.sending;
  fields.forEach((field) => (field.readOnly = STATE.sending));
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (STATE.sending) return;
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const [name, email, message] = fields.map((field) => field.value.trim());
  if (configured) {
    // 응답을 기다리는 동안 중복 요청을 막고 실패하면 입력을 보존합니다.
    setSending(true);
    statusText.textContent = (english ? "Sending your message…" : "문의 내용을 전송하고 있습니다.");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      statusText.textContent = (english ? "Thank you. Your message has been received." : "문의가 접수되었습니다. 감사합니다.");
    } catch {
      statusText.textContent =
        (english ? "Delivery could not be confirmed. Your message is still here. Try again or use the email address above." : "접수를 확인하지 못했습니다. 입력 내용은 남아 있습니다. 다시 시도하거나 위 이메일 주소로 연락해 주세요.");
    } finally {
      setSending(false);
    }
    return;
  }
  statusText.textContent =
    (english ? "Send your message in your email app. If it does not open, use the email address above." : "입력 확인 완료! 메일 앱에서 전송해 주세요. 앱이 열리지 않으면 위 이메일 주소를 이용하세요.");
  const body = encodeURIComponent(name + " (" + email + ")\n\n" + message);
  location.href =
    "mailto:limsangboon@gmail.com?subject=" +
    encodeURIComponent((english ? "Workshops, performances and collaborations" : "강의·공연·협업 문의")) +
    "&body=" +
    body;
});

// 출연작과 강의의 펼침 상태를 각각 관리합니다.
document.querySelectorAll(".record-heading button").forEach((button) => {
  const list = document.getElementById(button.getAttribute("aria-controls"));
  const highlights = button.closest("article").querySelector(".highlights");
  STATE.expanded[list.id] = !list.hidden;
  button.addEventListener("click", () => {
    STATE.expanded[list.id] = !STATE.expanded[list.id];
    const expanded = STATE.expanded[list.id];
    list.hidden = !expanded;
    highlights.hidden = expanded;
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? (english ? "Collapse −" : "접기 −") : (english ? "View all ＋" : "전체 이력 보기 ＋");
    button.setAttribute(
      "aria-label",
      english
        ? (expanded ? "Collapse " : "View all ") + button.dataset.title
        : button.dataset.title + (expanded ? " 접기" : " 전체 이력 보기"),
    );
  });
});

// 다른 언어의 페이지로 이동하기 전에 작성 중인 문의를 보호합니다.
select(".locale").addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (link.hasAttribute("aria-current") || STATE.sending) {
    event.preventDefault();
    return;
  }
  if (fields.some((field) => field.value)) {
    const warning = english
      ? "Switching languages clears your draft. Continue?"
      : "언어를 바꾸면 작성 중인 문의 내용이 사라집니다. 계속할까요?";
    if (!confirm(warning)) event.preventDefault();
  }
});
