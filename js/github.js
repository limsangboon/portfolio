// GitHub 통신만 담당합니다. 화면 갱신은 app.js에서 처리합니다.
async function fetchProjects() {
  const response = await fetch(
    "https://api.github.com/users/limsangboon/repos?sort=updated&per_page=100",
    { signal: AbortSignal.timeout(12000) },
  );
  // HTTP 오류도 응답이 도착하므로 직접 확인합니다.
  if (!response.ok) {
    const error = new Error((english ? "GitHub request failed" : "GitHub 요청 실패"));
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  if (!Array.isArray(data)) throw new TypeError((english ? "Invalid response" : "잘못된 응답"));
  return data;
}

function projectErrorMessage(error) {
  if (error.name === "TimeoutError") return (english ? "No response within 12 seconds. Please try again." : "응답이 12초를 넘겼습니다. 다시 시도해 주세요.");
  if (error.status === 429) return (english ? "Too many requests. Please try again later." : "요청이 너무 많습니다. 잠시 후 시도해 주세요.");
  if (error.status === 403) return (english ? "GitHub has restricted access. Please try again later." : "GitHub가 접근을 제한했습니다. 잠시 후 시도해 주세요.");
  if (error.status === 404) return (english ? "GitHub account not found. Check the account URL." : "GitHub 계정을 찾지 못했습니다. 계정 주소를 확인해 주세요.");
  if (error.status >= 500) return (english ? "GitHub is having server issues. Try again later." : "GitHub 서버에 문제가 있습니다. 잠시 후 시도해 주세요.");
  if (error.status) return (english ? "Repository request failed (HTTP " : "저장소 조회 실패 (HTTP ") + error.status + ")";
  return (english ? "Could not load projects. Check your connection." : "프로젝트를 불러올 수 없습니다. 인터넷 연결을 확인해 주세요.");
}
