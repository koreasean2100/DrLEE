/* ═══════════════════════════════════════════════
   국민권익위원회 정책제안 플랫폼 · App Logic
   ═══════════════════════════════════════════════ */

// ── SAMPLE DATA ────────────────────────────────
const SAMPLE_DATA = {
  news: [
    {
      id: 1, type: "news", category: "뉴스",
      title: "국민권익위, 공공기관 부패 방지 지침 전면 개정 추진",
      summary: "국민권익위원회가 공공기관의 부패 방지 지침을 대폭 강화하는 방향으로 전면 개정을 추진한다. 이번 개정안에는 신고자 보호 조치 강화, 내부 감사 체계 개선, 디지털 기반 비위 탐지 시스템 도입 등의 내용이 포함된다.",
      source: "국민권익위원회 공식 발표", date: "2025.06.30", ref: "https://www.acrc.go.kr"
    },
    {
      id: 2, type: "news", category: "뉴스",
      title: "민원처리 평균 소요기간 12.3일→7.8일로 단축 목표",
      summary: "권익위가 발표한 2025 민원행정 혁신 계획에 따르면 현행 평균 12.3일인 민원 처리 기간을 2026년까지 7.8일로 단축하는 것을 목표로 한다. AI 기반 자동분류 시스템과 창구 통합 운영이 핵심 수단이다.",
      source: "연합뉴스", date: "2025.06.30", ref: "#"
    },
    {
      id: 3, type: "news", category: "주요이슈",
      title: "공직자 이해충돌방지법 위반 신고 건수 전년比 43% 증가",
      summary: "2025년 상반기 이해충돌방지법 위반 신고 건수가 전년 동기 대비 43% 급증했다. 권익위는 이를 법 인지도 상승에 따른 자연 증가로 분석하면서도, 처리 인력 보강과 신속 처리 체계 마련이 시급하다고 밝혔다.",
      source: "경향신문", date: "2025.06.30", ref: "#"
    },
    {
      id: 4, type: "papers", category: "논문",
      title: "행정 민원 처리 과정의 AI 도입 효과 분석 — 한국 사례를 중심으로",
      summary: "본 연구는 2022~2024년 국내 14개 지자체의 AI 민원 분류 시스템 도입 전후를 비교 분석하였다. 처리시간 평균 34% 단축, 오분류율 61% 감소, 민원인 만족도 18점(100점 기준) 향상의 성과가 확인되었다.",
      source: "한국행정학보 Vol.59 No.2", date: "2025.06.28", ref: "#"
    },
    {
      id: 5, type: "papers", category: "논문",
      title: "부패 신고 채널 다양화가 신고 의향에 미치는 영향",
      summary: "온라인·모바일·익명 신고 채널 확대가 부패 신고 의향에 미치는 효과를 설문조사 데이터(n=1,852)로 분석했다. 특히 익명성 보장 채널의 도입이 내부신고자 의향을 2.3배 높이는 것으로 나타났다.",
      source: "정부학연구 제31권 제2호", date: "2025.06.25", ref: "#"
    },
    {
      id: 6, type: "issues", category: "주요이슈",
      title: "권익위 '국민신문고' 앱 개편 — 민원 접수 UI/UX 전면 재설계",
      summary: "노인·장애인 등 디지털 취약계층의 접근성 강화를 위해 국민신문고 앱이 전면 개편된다. 음성 민원 접수, 대화형 인터페이스, 실시간 처리 현황 조회 기능 등이 새롭게 추가된다.",
      source: "디지털타임스", date: "2025.06.29", ref: "#"
    }
  ]
};

// ── STATE ──────────────────────────────────────
let currentTab = "news";
let selectedSources = new Set();
let displayedCount = 6;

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

  // 키 상태 버튼 업데이트
  updateKeyStatusBtn();
});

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
      displayedCount = 6;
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
