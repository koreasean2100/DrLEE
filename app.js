/* ═══════════════════════════════════════════════
   국민권익위원회 정책제안 플랫폼 · App Logic
   ═══════════════════════════════════════════════ */

// ── SAMPLE DATA ────────────────────────────────
const SAMPLE_DATA = {
  news: [
    {
      id: 1, type: "news", category: "뉴스",
      title: "청탁금지법 외부강의 사례금 상한액 40만 원→100만 원으로 상향",
      summary: "국민권익위원회가 부정청탁 및 금품 등 수수의 금지에 관한 법률 시행령 개정을 통해 공직자 외부강의 등 사례금 상한액을 1시간당 40만 원에서 100만 원으로 상향하는 방안을 추진한다. 현실적인 보상 기준을 반영했다는 평가다.",
      source: "국민권익위원회", date: "2026.07.01", ref: "https://www.acrc.go.kr"
    },
    {
      id: 2, type: "news", category: "뉴스",
      title: "국민권익위, 2026년 예산 1,117억 원 편성 — 반부패 총괄기능 강화",
      summary: "국민권익위원회의 2026년 예산이 1,117억 원으로 편성됐다. 반부패 정책 총괄기능과 민원처리 혁신 사업에 예산이 집중 투입되며, 국민신문고 고도화 등 디지털 민원 서비스 확충도 추진된다.",
      source: "대한민국 정책브리핑", date: "2026.06.30", ref: "https://admin2.korea.kr/news/policyFocusView.do?newsId=148957507"
    },
    {
      id: 3, type: "issues", category: "주요이슈",
      title: "고위공직자 민간부문 업무활동 내역 공개 의무화 추진",
      summary: "권익위는 2026년 주요 업무계획을 통해 공직자의 민간부문에 대한 부정 청탁을 금지하고, 고위 공직자의 민간부문 업무활동 내역 공개를 의무화하는 반부패 법제 개선을 추진한다고 밝혔다. 초·중·고·대학생 대상 청렴교육 의무화도 함께 추진된다.",
      source: "대한민국 정책브리핑(브리핑룸)", date: "2026.06.29", ref: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156735406"
    },
    {
      id: 4, type: "issues", category: "주요이슈",
      title: "국민신문고, 2026년 상반기부터 모바일 원격 화상 구술심리 도입",
      summary: "청구인이 장소에 구애받지 않고 모바일로 구술심리에 참석할 수 있는 원격 화상서비스가 2026년 상반기부터 제공된다. 고령층·장애인 등 디지털 취약계층의 접근성 강화를 위한 후속 조치도 병행된다.",
      source: "대한민국 정책브리핑", date: "2026.06.29", ref: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156735406"
    },
    {
      id: 5, type: "papers", category: "논문",
      title: "부패방지와 AI: 새로운 부패 위험과 법적 대응",
      summary: "인공지능이 공공조달·재정집행·감사 등 부패방지 영역의 새로운 정책 수단으로 주목받는 가운데, AI 활용 과정에서 발생하는 새로운 부패 위험과 이에 대한 법적 대응 방안을 검토했다. 이상거래 탐지를 통한 사전 예방 중심 패러다임 전환을 제시했다.",
      source: "토지공법연구", date: "2026.06.28", ref: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12597163"
    },
    {
      id: 6, type: "papers", category: "논문",
      title: "공익신고제도의 개선 방안에 관한 연구 — 보호체계의 실효성 강화를 중심으로",
      summary: "공익신고자에게 절차적 부담이 전가되는 현행 신고·보상 체계의 문제를 분석하고, 보호체계의 실효성을 강화하기 위한 제도 개선 방안을 제시한 박사학위 논문.",
      source: "한성대학교 대학원 행정학과", date: "2026.06.27", ref: "https://dspace.hansung.ac.kr/bitstream/2024.oak/10611/2/TH_I1A1A1_%EA%B3%B5%EC%9D%B5%EC%8B%A0%EA%B3%A0%EC%A0%9C%EB%8F%84%EC%9D%98%20%EA%B0%9C%EC%84%A0%20%EB%B0%A9%EC%95%88%EC%97%90%20%EA%B4%80%ED%95%9C%20%EC%97%B0%EA%B5%AC%20.pdf"
    },
    {
      id: 7, type: "news", category: "뉴스",
      title: "2026 스승의 날 대비 청탁금지법 Q&A 배포",
      summary: "국민권익위원회가 교원과 학부모가 헷갈리기 쉬운 청탁금지법 적용 사례를 문답형으로 정리한 안내자료를 배포했다. 촌지·선물 관행과 관련한 현장의 혼선을 줄이기 위한 조치다.",
      source: "대한민국 정책브리핑", date: "2026.05.15", ref: "https://www.korea.kr/news/policyNewsView.do?newsId=148964277"
    },
    {
      id: 8, type: "issues", category: "주요이슈",
      title: "공익신고자의 이중 부담 — 보호·보상 절차 개편 필요성 제기",
      summary: "국회입법조사처가 '이슈와 논점' 보고서를 통해 공익신고자가 신고와 별도로 보상 신청 절차까지 직접 부담해야 하는 현행 제도의 문제를 지적했다. 절차 안내 강화와 원스톱 처리 체계 마련이 대안으로 제시됐다.",
      source: "국회입법조사처 (이슈와 논점 제2458호)", date: "2026.01.05", ref: "#"
    },
    {
      id: 9, type: "papers", category: "논문",
      title: "이해충돌방지법의 제정과 부패방지",
      summary: "이해충돌방지법의 도입 배경과 주요 입법례를 검토하고, 시행 이후 공직사회 부패방지 효과와 향후 보완이 필요한 지점을 분석했다.",
      source: "한국학술지인용색인(KCI)", date: "2026.03.12", ref: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002791967"
    }
  ]
};

// ── STATE ──────────────────────────────────────
let currentTab = "news";
let selectedSources = new Set();
let displayedCount = 2;

// config.js의 키를 우선 사용, 없으면 localStorage 폴백
function getActiveKey() {
  if (typeof CONFIG !== "undefined") {
    if (CONFIG.CLAUDE_API_KEY) return { key: CONFIG.CLAUDE_API_KEY, model: CONFIG.AI_MODEL || "claude-sonnet-4-6", provider: "claude" };
    if (CONFIG.OPENAI_API_KEY) return { key: CONFIG.OPENAI_API_KEY, model: CONFIG.AI_MODEL || "gpt-4o", provider: "openai" };
  }
  const ck = localStorage.getItem("claudeKey");
  const ok = localStorage.getItem("openaiKey");
  const m  = localStorage.getItem("aiModel") || "claude-sonnet-4-6";
  if (ck) return { key: ck, model: m, provider: "claude" };
  if (ok) return { key: ok, model: m, provider: "openai" };
  return null;
}

// ── INIT ───────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  setTodayDate();
  renderCards("news");
  renderSourceList();
  setupNavScroll();
  setupTabs();
  setupEditorTabs();
  setupIntersectionObserver();
  setupProposalPreview();
  setupHeroVideo();
  updateStatCounts();

  // 키 상태 버튼 업데이트
  updateKeyStatusBtn();
});

// ── STAT COUNTS ────────────────────────────────
function updateStatCounts() {
  const newsEl  = document.getElementById("news-count");
  const paperEl = document.getElementById("paper-count");
  const issueEl = document.getElementById("issue-count");
  if (newsEl)  newsEl.textContent  = SAMPLE_DATA.news.filter(d => d.type === "news").length;
  if (paperEl) paperEl.textContent = SAMPLE_DATA.news.filter(d => d.type === "papers").length;
  if (issueEl) issueEl.textContent = SAMPLE_DATA.news.filter(d => d.type === "issues").length;
}

// ── HERO VIDEO SETUP ──────────────────────────
function setupHeroVideo() {
  const video = document.getElementById("hero-video");
  const placeholder = document.getElementById("video-placeholder");

  // MP4 파일이 로드되면 플레이스홀더 숨기고 영상 표시
  video.addEventListener("canplay", () => {
    video.style.display = "block";
    placeholder.style.display = "none";
  });

  // 파일이 없거나 로드 실패 시 그라디언트 배경 유지
  video.addEventListener("error", () => {
    video.style.display = "none";
    placeholder.style.display = "block";
  });
}

// ── DATE ───────────────────────────────────────
function setTodayDate() {
  const d = new Date();
  const fmt = `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,"0")}.${String(d.getDate()).padStart(2,"0")}`;
  document.getElementById("today-date").textContent = fmt;
}

// ── NAV SCROLL ─────────────────────────────────
function setupNavScroll() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  }, { passive: true });
}

// ── TABS ───────────────────────────────────────
function setupTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTab = btn.dataset.tab;
      displayedCount = 2;
      renderCards(currentTab);
    });
  });
}

function setupEditorTabs() {
  document.querySelectorAll(".editor-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".editor-tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".editor-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById(`etab-${btn.dataset.etab}`);
      if (target) target.classList.add("active");
      if (btn.dataset.etab === "preview") updatePreview();
    });
  });
}

// ── RENDER CARDS ───────────────────────────────
function getFilteredData(tab) {
  if (tab === "news")   return SAMPLE_DATA.news.filter(d => d.type === "news");
  if (tab === "papers") return SAMPLE_DATA.news.filter(d => d.type === "papers");
  if (tab === "issues") return SAMPLE_DATA.news.filter(d => d.type === "issues");
  return SAMPLE_DATA.news;
}

function catClass(type) {
  if (type === "news")   return "cat-news";
  if (type === "papers") return "cat-paper";
  if (type === "issues") return "cat-issue";
  return "cat-policy";
}

function renderCards(tab) {
  const grid = document.getElementById("cards-grid");
  const data = getFilteredData(tab);
  const slice = data.slice(0, displayedCount);

  const loadMoreWrap = document.querySelector(".load-more-wrap");
  if (loadMoreWrap) loadMoreWrap.style.display = slice.length >= data.length ? "none" : "";

  if (slice.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-dim);padding:60px 0;font-size:14px;">데이터가 없습니다.</div>`;
    return;
  }

  grid.innerHTML = slice.map(item => `
    <div class="news-card fade-in" data-id="${item.id}">
      <div class="card-meta">
        <span class="card-category ${catClass(item.type)}">${item.category}</span>
        <span class="card-date">${item.date}</span>
      </div>
      <div class="card-title">${item.title}</div>
      <div class="card-summary">${item.summary}</div>
      <div class="card-footer">
        <span class="card-source">${item.source}</span>
        <div class="card-actions">
          <button class="card-btn card-btn-ref" onclick="addToRef(${item.id})">참고 추가</button>
          <button class="card-btn card-btn-write" onclick="writeProposal(${item.id})">제안서 작성</button>
        </div>
      </div>
    </div>
  `).join("");

  // trigger fade-in
  requestAnimationFrame(() => {
    document.querySelectorAll(".news-card.fade-in").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 80);
    });
  });
}

// ── SOURCE LIST ────────────────────────────────
function renderSourceList() {
  const list = document.getElementById("source-list");
  list.innerHTML = SAMPLE_DATA.news.map(item => `
    <label class="source-item" data-id="${item.id}">
      <input type="checkbox" value="${item.id}" onchange="toggleSource(${item.id}, this.checked)" />
      <span class="source-item-title">${item.title}</span>
    </label>
  `).join("");
}

function toggleSource(id, checked) {
  if (checked) selectedSources.add(id);
  else selectedSources.delete(id);

  document.querySelectorAll(".source-item").forEach(el => {
    if (Number(el.dataset.id) === id) {
      el.classList.toggle("selected", checked);
    }
  });
}

function selectAllSources() {
  const allChecked = SAMPLE_DATA.news.every(d => selectedSources.has(d.id));
  SAMPLE_DATA.news.forEach(d => {
    if (allChecked) selectedSources.delete(d.id);
    else selectedSources.add(d.id);
  });
  document.querySelectorAll(".source-item input").forEach(cb => {
    cb.checked = !allChecked;
  });
  document.querySelectorAll(".source-item").forEach(el => {
    el.classList.toggle("selected", !allChecked);
  });
}

// ── ADD TO REF ─────────────────────────────────
function addToRef(id) {
  const cb = document.querySelector(`.source-item input[value="${id}"]`);
  if (cb && !cb.checked) {
    cb.checked = true;
    toggleSource(id, true);
    showToast("참고 자료에 추가되었습니다.");
  } else {
    showToast("이미 참고 자료에 추가되어 있습니다.");
  }
}

// ── WRITE PROPOSAL ─────────────────────────────
function writeProposal(id) {
  addToRef(id);
  scrollToProposal();
  const item = SAMPLE_DATA.news.find(d => d.id === id);
  if (item && !document.getElementById("prop-title").value) {
    document.getElementById("prop-title").value = `[${item.category}] 관련 정책 제안`;
  }
}

// ── LOAD MORE ──────────────────────────────────
function loadMore() {
  displayedCount += 6;
  renderCards(currentTab);
}

// ── REFRESH ────────────────────────────────────
function refreshData() {
  showToast("최신 데이터를 불러오는 중입니다...");
  // API 연동 시 여기서 fetch 호출
  setTimeout(() => showToast("데이터가 업데이트되었습니다."), 1200);
}

// ── PROPOSAL PREVIEW ──────────────────────────
function setupProposalPreview() {
  ["prop-title","prop-org","prop-problem","prop-content","prop-effect"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updatePreview);
  });
}

function updatePreview() {
  const title   = document.getElementById("prop-title").value;
  const org     = document.getElementById("prop-org").value;
  const cat     = document.getElementById("prop-category").value;
  const problem = document.getElementById("prop-problem").value;
  const content = document.getElementById("prop-content").value;
  const effect  = document.getElementById("prop-effect").value;

  const d = new Date();
  const dateStr = `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`;

  const refs = SAMPLE_DATA.news
    .filter(n => selectedSources.has(n.id))
    .map(n => `  - ${n.title} (${n.source}, ${n.date})`)
    .join("\n");

  if (!title && !problem && !content) {
    document.getElementById("proposal-preview").innerHTML =
      `<p class="preview-empty">양식을 작성하면 여기에 미리보기가 표시됩니다.</p>`;
    return;
  }

  document.getElementById("proposal-preview").innerHTML = `
    <div style="border-bottom:2px solid var(--gold);padding-bottom:20px;margin-bottom:24px;">
      <div style="font-size:11px;letter-spacing:2px;color:var(--gold);margin-bottom:8px;">POLICY PROPOSAL</div>
      <div style="font-size:22px;font-weight:700;color:var(--white);font-family:'Playfair Display',serif;">${title || "(제목 미입력)"}</div>
      <div style="margin-top:12px;font-size:13px;color:var(--text-dim);">
        제출처: ${org} &nbsp;·&nbsp; 분야: ${cat} &nbsp;·&nbsp; 작성일: ${dateStr}
      </div>
    </div>
    ${problem ? `<div class="preview-section"><h4>1. 현황 및 문제점</h4><p>${problem.replace(/\n/g,"<br>")}</p></div>` : ""}
    ${content ? `<div class="preview-section"><h4>2. 제안 내용</h4><p>${content.replace(/\n/g,"<br>")}</p></div>` : ""}
    ${effect  ? `<div class="preview-section"><h4>3. 기대 효과</h4><p>${effect.replace(/\n/g,"<br>")}</p></div>` : ""}
    ${refs    ? `<div class="preview-section"><h4>4. 참고 자료</h4><pre style="font-size:12px;color:var(--text-dim);white-space:pre-wrap;">${refs}</pre></div>` : ""}
  `;
}

// ── KEY STATUS BUTTON ─────────────────────────
function updateKeyStatusBtn() {
  const btn  = document.getElementById("btn-api-key");
  const text = document.getElementById("key-status-text");
  if (!btn) return;
  if (getActiveKey()) {
    btn.classList.add("key-set");
    text.textContent = "API 키 설정됨";
  } else {
    btn.classList.remove("key-set");
    text.textContent = "API 키 입력";
  }
}

// ── AI GENERATE ────────────────────────────────
async function generateProposal() {
  const active = getActiveKey();
  if (!active) {
    showKeyModal(true); // true = 저장 후 바로 생성
    return;
  }

  const btn = document.getElementById("ai-btn-text");
  btn.textContent = "생성 중...";
  document.querySelector(".btn-ai").disabled = true;

  const selectedItems = SAMPLE_DATA.news.filter(n => selectedSources.has(n.id));
  const refText = selectedItems.map(n => `- ${n.title}: ${n.summary}`).join("\n");
  const title = document.getElementById("prop-title").value;

  const prompt = `당신은 대한민국 국민권익위원회를 위한 정책제안서 작성 전문가입니다.

아래 참고 자료를 바탕으로 정책제안서를 작성해주세요.

[제안서 제목] ${title || "미입력"}
[참고 자료]
${refText || "선택된 자료 없음"}

다음 형식으로 작성하되, 각 항목을 JSON으로 반환하세요:
{
  "problem": "현황 및 문제점 (2~3문단)",
  "content": "제안 내용 (구체적 3~5가지 방안)",
  "effect": "기대 효과 (2~3문단)"
}`;

  try {
    let result;

    if (active.provider === "claude") {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": active.key,
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: active.model,
          max_tokens: 2048,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      result = JSON.parse(data.content[0].text);
    } else {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${active.key}`
        },
        body: JSON.stringify({
          model: active.model,
          messages: [{ role: "user", content: prompt }],
          response_format: { type: "json_object" }
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      result = JSON.parse(data.choices[0].message.content);
    }

    document.getElementById("prop-problem").value = result.problem || "";
    document.getElementById("prop-content").value = result.content || "";
    document.getElementById("prop-effect").value  = result.effect  || "";
    showToast("AI 제안서 초안이 생성되었습니다.");

  } catch (e) {
    showToast("AI 생성 중 오류가 발생했습니다: " + (e.message || "API 키를 확인해주세요."), true);
    console.error(e);
  } finally {
    btn.textContent = "AI 제안서 생성";
    document.querySelector(".btn-ai").disabled = false;
  }
}

// ── SAVE / PRINT ───────────────────────────────
function saveProposal() {
  const title   = document.getElementById("prop-title").value || "정책제안서";
  const problem = document.getElementById("prop-problem").value;
  const content = document.getElementById("prop-content").value;
  const effect  = document.getElementById("prop-effect").value;

  const text = `정책제안서: ${title}\n\n현황 및 문제점\n${problem}\n\n제안 내용\n${content}\n\n기대 효과\n${effect}`;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = `${title}.txt`; a.click();
  URL.revokeObjectURL(url);
  showToast("저장되었습니다.");
}

function printProposal() {
  updatePreview();
  const previewEl = document.getElementById("proposal-preview");
  const w = window.open("", "_blank");
  w.document.write(`<!DOCTYPE html><html><head>
    <meta charset="UTF-8"><title>정책제안서</title>
    <style>
      body { font-family: 'Malgun Gothic', sans-serif; padding: 40px; color: #1a1a1a; max-width: 800px; margin: 0 auto; }
      h4 { color: #8B6914; margin-top: 24px; border-bottom: 1px solid #ddd; padding-bottom: 6px; }
    </style>
  </head><body>${previewEl.innerHTML}</body></html>`);
  w.document.close();
  w.print();
}

// ── KEY MODAL ─────────────────────────────────
let _generateAfterSave = false;
let _activeProvider = "claude";

function showKeyModal(andGenerate = false) {
  _generateAfterSave = andGenerate;
  const modal = document.getElementById("api-modal");
  modal.classList.add("open");

  // 저장된 값 불러오기
  document.getElementById("claude-key").value = localStorage.getItem("claudeKey") || "";
  document.getElementById("openai-key").value = localStorage.getItem("openaiKey") || "";
  const savedModel = localStorage.getItem("aiModel") || "claude-sonnet-4-6";
  if (savedModel.startsWith("claude")) {
    switchProvider("claude");
    document.getElementById("claude-model").value = savedModel;
  } else {
    switchProvider("openai");
    document.getElementById("openai-model").value = savedModel;
  }

  // 버튼 텍스트 변경
  const saveBtn = document.getElementById("modal-save-btn");
  saveBtn.textContent = andGenerate ? "저장 후 생성" : "저장";

  // 입력란 자동 포커스
  setTimeout(() => {
    const input = _activeProvider === "claude"
      ? document.getElementById("claude-key")
      : document.getElementById("openai-key");
    input.focus();
  }, 100);
}

function closeKeyModal() {
  document.getElementById("api-modal").classList.remove("open");
  _generateAfterSave = false;
}

function switchProvider(provider) {
  _activeProvider = provider;
  document.querySelectorAll(".key-tab").forEach(t => t.classList.toggle("active", t.dataset.provider === provider));
  document.querySelectorAll(".provider-panel").forEach(p => p.classList.toggle("active", p.id === `provider-${provider}`));
}

function toggleVis(inputId, btn) {
  const input = document.getElementById(inputId);
  const isHidden = input.type === "password";
  input.type = isHidden ? "text" : "password";
  btn.querySelector("svg").style.opacity = isHidden ? "0.4" : "1";
}

function saveKeyOnly() {
  _persistKey();
  closeKeyModal();
  showToast("API 키가 저장되었습니다.");
  updateKeyStatusBtn();
}

async function saveKeyAndGenerate() {
  _persistKey();
  closeKeyModal();
  updateKeyStatusBtn();
  await generateProposal();
}

function _persistKey() {
  if (_activeProvider === "claude") {
    const k = document.getElementById("claude-key").value.trim();
    const m = document.getElementById("claude-model").value;
    if (k) { localStorage.setItem("claudeKey", k); localStorage.removeItem("openaiKey"); }
    localStorage.setItem("aiModel", m);
  } else {
    const k = document.getElementById("openai-key").value.trim();
    const m = document.getElementById("openai-model").value;
    if (k) { localStorage.setItem("openaiKey", k); localStorage.removeItem("claudeKey"); }
    localStorage.setItem("aiModel", m);
  }
}

document.getElementById("api-modal").addEventListener("click", function(e) {
  if (e.target === this) closeKeyModal();
});

// 하위 호환 — 다른 곳에서 showApiSettings() 를 부르는 경우 대비
function showApiSettings() { showKeyModal(false); }
function closeApiSettings() { closeKeyModal(); }
function saveApiSettings()  { saveKeyOnly(); }

// ── SCROLL HELPERS ─────────────────────────────
function scrollToNews()     { document.getElementById("news").scrollIntoView({ behavior: "smooth" }); }
function scrollToProposal() { document.getElementById("proposal").scrollIntoView({ behavior: "smooth" }); }

// ── INTERSECTION OBSERVER ─────────────────────
function setupIntersectionObserver() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-in").forEach(el => io.observe(el));
}

// ── TOAST ──────────────────────────────────────
function showToast(msg, isError = false) {
  const existing = document.getElementById("toast");
  if (existing) existing.remove();

  const t = document.createElement("div");
  t.id = "toast";
  t.textContent = msg;
  Object.assign(t.style, {
    position: "fixed", bottom: "32px", left: "50%",
    transform: "translateX(-50%) translateY(20px)",
    background: isError ? "#7F1D1D" : "rgba(201,168,76,0.95)",
    color: isError ? "#FCA5A5" : "#0A1628",
    padding: "12px 24px", borderRadius: "10px",
    fontSize: "14px", fontWeight: "600",
    fontFamily: "'Noto Sans KR', sans-serif",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    zIndex: "9999", opacity: "0",
    transition: "all 0.3s ease", pointerEvents: "none"
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => {
    t.style.opacity = "1";
    t.style.transform = "translateX(-50%) translateY(0)";
  });
  setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => t.remove(), 300);
  }, 3000);
}
