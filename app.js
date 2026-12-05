/* ==========================================================================
   宝くじ完全図鑑（Takarakuji Almanac 2026）— メインアプリケーション制御
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.TAKARAKUJI_DATA;
  if (!DATA) return;

  const state = {
    category: "all",
    search: "",
    sort: "featured",
    tableSortKey: "maxPrize",
    tableSortDir: "desc",
    includeSportsInTable: true,
    includeArchiveInTable: true
  };

  let lastFocusedEl = null;

  function badgeClass(cat) {
    return `cat-badge cat-badge--${cat}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. カテゴリタブ生成
     ------------------------------------------------------------------------ */
  function renderCategoryTabs() {
    const container = document.getElementById("category-tabs");
    if (!container) return;

    container.innerHTML = DATA.CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? DATA.LOTTERIES.length
          : DATA.LOTTERIES.filter((l) => l.category === cat.id).length;
      const active = state.category === cat.id;
      return `
        <button
          type="button"
          class="cat-tab ${active ? "is-active" : ""}"
          id="cat-tab-${cat.id}"
          data-cat="${cat.id}"
          aria-pressed="${active}"
        >
          <span>${escapeHtml(cat.label)}</span>
          <span class="cat-tab-count">${count}</span>
        </button>`;
    }).join("");

    container.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat");
        renderCategoryTabs();
        renderCatalog();
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. 宝くじカード一覧レンダリング
     ------------------------------------------------------------------------ */
  function getFilteredLotteries() {
    const q = state.search.trim().toLowerCase();
    let list = DATA.LOTTERIES.filter((l) => {
      if (state.category !== "all" && l.category !== state.category) return false;
      if (!q) return true;
      const hay = `${l.name} ${l.englishName} ${l.categoryLabel} ${l.summary} ${l.mechanics} ${l.schedule} ${l.maxPrizeLabel}`.toLowerCase();
      return hay.includes(q);
    });

    list = list.slice();
    if (state.sort === "maxPrizeDesc") {
      list.sort((a, b) => b.maxPrize - a.maxPrize);
    } else if (state.sort === "probAsc") {
      list.sort((a, b) => a.firstProbDenom - b.firstProbDenom);
    } else if (state.sort === "priceAsc") {
      list.sort((a, b) => a.price - b.price || b.maxPrize - a.maxPrize);
    }
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("lottery-grid");
    const countEl = document.getElementById("catalog-result-count");
    if (!grid) return;

    const list = getFilteredLotteries();
    if (countEl) {
      countEl.innerHTML = `全 <strong>${DATA.LOTTERIES.length}</strong> 種中 <strong>${list.length}</strong> 種を表示`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 12px;font-weight:600;">条件に一致する宝くじが見つかりませんでした。</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-catalog-filter-btn">条件をリセット</button>
        </div>`;
      const resetBtn = document.getElementById("reset-catalog-filter-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.category = "all";
          state.search = "";
          const input = document.getElementById("catalog-search");
          if (input) input.value = "";
          renderCategoryTabs();
          renderCatalog();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((l) => {
        const isDiscontinued = l.status === "discontinued";
        return `
          <article class="lottery-card ${isDiscontinued ? "is-discontinued" : ""}" data-id="${l.id}">
            <div class="card-top-row">
              <span class="${badgeClass(l.category)}">${escapeHtml(l.categoryLabel)}</span>
              <span class="card-price-tag">${escapeHtml(l.priceLabel)}</span>
            </div>
            <div class="card-head">
              <h3 class="card-title">${escapeHtml(l.name)}</h3>
              <p class="card-subtitle">${escapeHtml(l.englishName)}</p>
            </div>
            <div class="card-stats">
              <div class="stat-block">
                <span class="stat-label">最高当せん金額</span>
                <span class="stat-prize">${escapeHtml(l.maxPrizeLabel)}</span>
                <span class="stat-note">${escapeHtml(l.maxPrizeNote)}</span>
              </div>
              <div class="stat-block">
                <span class="stat-label">1等当せん確率</span>
                <span class="stat-prob">${escapeHtml(l.firstProbLabel)}</span>
                <span class="stat-note">${escapeHtml(l.firstProbPercent)}</span>
              </div>
            </div>
            <p class="card-summary">${escapeHtml(l.summary)}</p>
            <div class="card-meta-row">
              <span class="meta-chip">${escapeHtml(l.schedule)}</span>
              ${l.carryover ? '<span class="meta-chip">キャリーオーバー有</span>' : ""}
              ${l.chooseNumbers ? '<span class="meta-chip">数字選択可</span>' : ""}
              ${l.instantResult ? '<span class="meta-chip">即時判定</span>' : ""}
            </div>
            <div class="card-footer">
              <button
                type="button"
                class="card-detail-btn"
                id="open-detail-${l.id}"
                data-open-id="${l.id}"
              >
                <span>全等級の賞金・確率・解説を見る</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDetailModal(btn.getAttribute("data-open-id"), btn);
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. ソート可能な全種類比較テーブル
     ------------------------------------------------------------------------ */
  function renderCompareTable() {
    const tbody = document.getElementById("compare-tbody");
    if (!tbody) return;

    let rows = DATA.LOTTERIES.filter((l) => {
      if (!state.includeSportsInTable && l.category === "sports") return false;
      if (!state.includeArchiveInTable && l.category === "archive") return false;
      return true;
    });

    const dir = state.tableSortDir === "asc" ? 1 : -1;
    rows.sort((a, b) => {
      const k = state.tableSortKey;
      if (k === "name") return a.name.localeCompare(b.name, "ja") * dir;
      if (k === "price") return (a.price - b.price) * dir;
      if (k === "maxPrize") return (a.maxPrize - b.maxPrize) * dir;
      if (k === "firstProbDenom") return (a.firstProbDenom - b.firstProbDenom) * dir;
      if (k === "expectedValue") return (a.expectedValue / a.price - b.expectedValue / b.price) * dir;
      return 0;
    });

    tbody.innerHTML = rows
      .map((l) => {
        const rate = ((l.expectedValue / l.price) * 100).toFixed(1);
        return `
          <tr>
            <td>
              <button type="button" class="table-name-btn" data-table-open="${l.id}">
                ${escapeHtml(l.name)}
              </button>
            </td>
            <td><span class="${badgeClass(l.category)}">${escapeHtml(l.categoryLabel)}</span></td>
            <td class="cell-num">${escapeHtml(l.priceLabel)}</td>
            <td class="cell-prize">${escapeHtml(l.maxPrizeLabel)}</td>
            <td class="cell-num">${escapeHtml(l.firstProbLabel)}</td>
            <td class="cell-num">約${rate}%</td>
            <td>${l.carryover ? '<span class="co-yes">あり</span>' : '<span class="co-no">なし</span>'}</td>
            <td style="font-size:0.8rem;color:var(--ink-secondary);">${escapeHtml(l.schedule)}</td>
          </tr>`;
      })
      .join("");

    tbody.querySelectorAll("[data-table-open]").forEach((btn) => {
      btn.addEventListener("click", () => openDetailModal(btn.getAttribute("data-table-open"), btn));
    });

    document.querySelectorAll(".compare-table thead th.sortable").forEach((th) => {
      const key = th.getAttribute("data-sort-key");
      const isSorted = key === state.tableSortKey;
      th.classList.toggle("is-sorted", isSorted);
      const ind = th.querySelector(".sort-indicator");
      if (ind) {
        ind.textContent = isSorted ? (state.tableSortDir === "asc" ? "▲" : "▼") : "⇅";
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. 詳細モーダル（全等級テーブル・仕組み・確率のたとえ）
     ------------------------------------------------------------------------ */
  function openDetailModal(lotteryId, triggerEl) {
    const lottery = DATA.LOTTERIES.find((l) => l.id === lotteryId);
    const backdrop = document.getElementById("detail-modal-backdrop");
    const content = document.getElementById("detail-modal-content");
    if (!lottery || !backdrop || !content) return;

    lastFocusedEl = triggerEl || document.activeElement;

    const tiersRows = lottery.tiers
      .map(
        (t) => `
        <tr>
          <td style="font-weight:700;white-space:nowrap;">${escapeHtml(t.grade)}</td>
          <td style="font-weight:700;color:var(--accent-vermilion);white-space:nowrap;">${escapeHtml(t.prizeLabel)}</td>
          <td>${escapeHtml(t.condition)}</td>
          <td class="mono" style="white-space:nowrap;">${escapeHtml(t.probLabel)}</td>
        </tr>`
      )
      .join("");

    const suitableItems = lottery.suitableFor
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");

    content.innerHTML = `
      <div class="modal-header">
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="${badgeClass(lottery.category)}">${escapeHtml(lottery.categoryLabel)}</span>
            <span style="font-size:0.75rem;color:var(--ink-muted);">${escapeHtml(lottery.legalType)}</span>
          </div>
          <h2 class="modal-title" id="modal-lottery-title">${escapeHtml(lottery.name)}</h2>
          <p class="modal-subtitle">${escapeHtml(lottery.englishName)} ｜ ${escapeHtml(lottery.schedule)}</p>
        </div>
        <button type="button" class="modal-close-btn" id="modal-close-x" aria-label="閉じる">×</button>
      </div>

      <div class="modal-body">
        <div class="modal-kpi-strip">
          <div class="modal-kpi">
            <span>購入価格</span>
            <strong class="mono">${escapeHtml(lottery.priceLabel)}</strong>
          </div>
          <div class="modal-kpi">
            <span>最高当せん金額</span>
            <strong class="is-prize">${escapeHtml(lottery.maxPrizeLabel)}</strong>
          </div>
          <div class="modal-kpi">
            <span>1等当せん確率</span>
            <strong class="mono">${escapeHtml(lottery.firstProbLabel)}</strong>
          </div>
          <div class="modal-kpi">
            <span>理論払戻率・全体確率</span>
            <strong>${escapeHtml(lottery.payoutRate)}</strong>
          </div>
        </div>

        <div>
          <h3 class="modal-section-h">仕組みと特徴</h3>
          <p class="modal-text">${escapeHtml(lottery.summary)}</p>
          <p class="modal-text" style="margin-top:8px;">${escapeHtml(lottery.mechanics)}</p>
        </div>

        <div class="modal-note-box">
          <strong>確率のスケール感：</strong>${escapeHtml(lottery.analogy)}
          <div style="margin-top:5px;font-size:0.8rem;color:var(--ink-muted);">
            いずれかの等級に当たる確率目安：${escapeHtml(lottery.anyWinProbLabel)} ／ 1枚(1口)あたり理論期待値目安：約${Math.round(lottery.expectedValue).toLocaleString("ja-JP")}円
          </div>
        </div>

        <div>
          <h3 class="modal-section-h">等級別 当せん金額・条件・当せん確率一覧</h3>
          <div class="modal-table-wrap">
            <table class="modal-tier-table">
              <thead>
                <tr>
                  <th>等級・タイプ</th>
                  <th>当せん金額（理論値・規定額）</th>
                  <th>当せん条件</th>
                  <th>当せん確率</th>
                </tr>
              </thead>
              <tbody>${tiersRows}</tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 class="modal-section-h">こんな人におすすめ</h3>
          <ul class="guide-list">${suitableItems}</ul>
        </div>
      </div>
    `;

    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeX = document.getElementById("modal-close-x");
    if (closeX) {
      closeX.addEventListener("click", closeDetailModal);
      closeX.focus();
    }
  }

  function closeDetailModal() {
    const backdrop = document.getElementById("detail-modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ------------------------------------------------------------------------
     5. FAQ レンダリング
     ------------------------------------------------------------------------ */
  function renderFaqs() {
    const container = document.getElementById("faq-list");
    if (!container) return;
    container.innerHTML = DATA.FAQS.map(
      (item, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${escapeHtml(item.q)}</summary>
        <div class="faq-body">${escapeHtml(item.a)}</div>
      </details>`
    ).join("");
  }

  /* ------------------------------------------------------------------------
     6. イベント初期化＆モジュール起動
     ------------------------------------------------------------------------ */
  function init() {
    renderCategoryTabs();
    renderCatalog();
    renderCompareTable();
    renderFaqs();

    // 検索・ソート
    const searchInput = document.getElementById("catalog-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.search = searchInput.value;
        renderCatalog();
      });
    }

    const sortSelect = document.getElementById("catalog-sort");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    // 比較テーブルソート＆トグル
    document.querySelectorAll(".compare-table thead th.sortable").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.getAttribute("data-sort-key");
        if (state.tableSortKey === key) {
          state.tableSortDir = state.tableSortDir === "asc" ? "desc" : "asc";
        } else {
          state.tableSortKey = key;
          state.tableSortDir = key === "firstProbDenom" || key === "price" ? "asc" : "desc";
        }
        renderCompareTable();
      });
    });

    const toggleSports = document.getElementById("toggle-table-sports");
    if (toggleSports) {
      toggleSports.addEventListener("change", () => {
        state.includeSportsInTable = toggleSports.checked;
        renderCompareTable();
      });
    }

    const toggleArchive = document.getElementById("toggle-table-archive");
    if (toggleArchive) {
      toggleArchive.addEventListener("change", () => {
        state.includeArchiveInTable = toggleArchive.checked;
        renderCompareTable();
      });
    }

    // モーダル閉じイベント
    const backdrop = document.getElementById("detail-modal-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeDetailModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDetailModal();
    });

    // モバイルメニュー
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-nav-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 可視化チャート初期化
    if (window.TakarakujiCharts) {
      window.TakarakujiCharts.renderScatterPlot(DATA.LOTTERIES, (id) => openDetailModal(id));
      window.TakarakujiCharts.renderRevenueCharts(DATA.REVENUE_BREAKDOWN, DATA.PAYOUT_COMPARISON);
    }

    // 確率体験ラボ初期化
    if (window.TakarakujiLab) {
      window.TakarakujiLab.initProbabilityLab(DATA.LOTTERIES, (id) => openDetailModal(id));
    }

    // 来客数カウンター初期化
    if (typeof window.initTakarakujiVisitorCounter === "function") {
      window.initTakarakujiVisitorCounter();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
