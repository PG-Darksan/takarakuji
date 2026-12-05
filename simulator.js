/* ==========================================================================
   宝くじ完全図鑑 — 確率体験ラボ（3つのインタラクティブ実験）
   Tab 1: 宝くじ購入・抽せんモンテカルロシミュレーター
   Tab 2: 累積当選確率 ＆ 予算計算機
   Tab 3: あなたに合う宝くじ診断（3問）
   ========================================================================== */

(function () {
  "use strict";

  function formatYen(n) {
    return `${Math.round(n).toLocaleString("ja-JP")}円`;
  }

  function formatProbPercent(p) {
    if (p <= 0) return "0%";
    if (p >= 0.99995) return "99.99%以上";
    const pct = p * 100;
    if (pct >= 10) return `${pct.toFixed(2)}%`;
    if (pct >= 0.1) return `${pct.toFixed(3)}%`;
    if (pct >= 0.001) return `${pct.toFixed(5)}%`;
    return `${pct.toFixed(7)}%`;
  }

  function buildSimProfile(lottery) {
    // ナンバーズは1申込タイプ（ストレート）単体でシミュレート
    if (lottery.id === "numbers4") {
      return {
        price: 200,
        tiers: [
          { grade: "ストレート（4ケタ完全一致）", prize: 900000, prob: 1 / 10000, probLabel: "1 / 10,000" }
        ]
      };
    }
    if (lottery.id === "numbers3") {
      return {
        price: 200,
        tiers: [
          { grade: "ストレート（3ケタ完全一致）", prize: 90000, prob: 1 / 1000, probLabel: "1 / 1,000" }
        ]
      };
    }
    return {
      price: lottery.price,
      tiers: lottery.tiers.map((t) => ({
        grade: t.grade,
        prize: t.prize,
        prob: t.prob,
        probLabel: t.probLabel
      }))
    };
  }

  function initProbabilityLab(lotteries, onOpenDetail) {
    // タブ切替
    const tabBtns = document.querySelectorAll(".lab-tab");
    const panels = document.querySelectorAll(".lab-panel");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-lab-tab");
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.classList.toggle("is-active", p.id === `lab-panel-${target}`);
        });
      });
    });

    /* ------------------------------------------------------------------
       Tab 1: 宝くじ購入・抽せんシミュレーター
       ------------------------------------------------------------------ */
    const simLotteries = lotteries.filter((l) => l.simSupported);
    const simSelect = document.getElementById("sim-lottery-select");
    const simTbody = document.getElementById("sim-tiers-tbody");
    const simFeedback = document.getElementById("sim-feedback");
    const simCountEl = document.getElementById("sim-total-tickets");
    const simSpentEl = document.getElementById("sim-total-spent");
    const simWonEl = document.getElementById("sim-total-won");
    const simRoiEl = document.getElementById("sim-roi");

    let simState = {
      lottery: simLotteries[0],
      profile: buildSimProfile(simLotteries[0]),
      tickets: 0,
      spent: 0,
      won: 0,
      hits: []
    };

    function resetSim(lottery) {
      const profile = buildSimProfile(lottery);
      simState = {
        lottery,
        profile,
        tickets: 0,
        spent: 0,
        won: 0,
        hits: profile.tiers.map(() => 0)
      };
      renderSimState("上の購入ボタンから枚数を選んで模擬抽せんを実行してください。");
    }

    function renderSimState(message, isJackpot) {
      if (simCountEl) simCountEl.textContent = `${simState.tickets.toLocaleString("ja-JP")}枚`;
      if (simSpentEl) simSpentEl.textContent = formatYen(simState.spent);
      if (simWonEl) simWonEl.textContent = formatYen(simState.won);

      const roi = simState.spent > 0 ? (simState.won / simState.spent) * 100 : 0;
      if (simRoiEl) {
        simRoiEl.textContent = `${roi.toFixed(1)}%`;
        simRoiEl.classList.toggle("is-positive", simState.tickets > 0 && roi >= 100);
        simRoiEl.classList.toggle("is-negative", simState.tickets > 0 && roi < 100);
      }

      if (simFeedback) {
        simFeedback.classList.toggle("is-jackpot", Boolean(isJackpot));
        simFeedback.innerHTML = `<span>${message}</span><span class="mono" style="font-size:0.82rem;color:var(--ink-muted);">収支：${
          simState.won - simState.spent >= 0 ? "+" : ""
        }${formatYen(simState.won - simState.spent)}</span>`;
      }

      if (simTbody) {
        simTbody.innerHTML = simState.profile.tiers
          .map((t, idx) => {
            const count = simState.hits[idx];
            const subtotal = count * t.prize;
            return `
              <tr class="${count > 0 ? "has-hit" : ""}">
                <td>${t.grade}</td>
                <td class="mono">${formatYen(t.prize)}</td>
                <td class="mono">${t.probLabel}</td>
                <td class="mono">${count.toLocaleString("ja-JP")} 本</td>
                <td class="mono">${formatYen(subtotal)}</td>
              </tr>`;
          })
          .join("");
      }
    }

    function runSimulation(batchSize) {
      const tiers = simState.profile.tiers;
      // 累積分布テーブル作成
      const cdf = [];
      let acc = 0;
      for (let i = 0; i < tiers.length; i++) {
        acc += tiers[i].prob;
        cdf.push(acc);
      }
      const totalWinProb = acc;

      let batchWon = 0;
      let batchHits = 0;
      let bestTierIdx = -1;

      for (let k = 0; k < batchSize; k++) {
        const r = Math.random();
        if (r >= totalWinProb) continue;
        for (let i = 0; i < cdf.length; i++) {
          if (r < cdf[i]) {
            simState.hits[i] += 1;
            batchWon += tiers[i].prize;
            batchHits += 1;
            if (bestTierIdx === -1 || i < bestTierIdx) bestTierIdx = i;
            break;
          }
        }
      }

      simState.tickets += batchSize;
      simState.spent += batchSize * simState.profile.price;
      simState.won += batchWon;

      let msg = "";
      let jackpot = false;
      if (bestTierIdx === 0) {
        msg = `🎉 奇跡の【${tiers[0].grade}（${formatYen(tiers[0].prize)}）】に当せん！今回の${batchSize.toLocaleString("ja-JP")}枚で合計 ${formatYen(batchWon)} 獲得！`;
        jackpot = true;
      } else if (batchHits > 0) {
        msg = `${batchSize.toLocaleString("ja-JP")}枚（${formatYen(batchSize * simState.profile.price)}）購入 → ${batchHits.toLocaleString("ja-JP")}本当せん！最高は【${tiers[bestTierIdx].grade}】、獲得計 ${formatYen(batchWon)}。`;
        if (tiers[bestTierIdx].prize >= 1000000) jackpot = true;
      } else {
        msg = `${batchSize.toLocaleString("ja-JP")}枚（${formatYen(batchSize * simState.profile.price)}）購入 → すべてハズレでした。`;
      }
      renderSimState(msg, jackpot);
    }

    if (simSelect) {
      simSelect.innerHTML = simLotteries
        .map((l) => `<option value="${l.id}">${l.name}（${l.priceLabel}）</option>`)
        .join("");

      simSelect.addEventListener("change", () => {
        const found = simLotteries.find((l) => l.id === simSelect.value);
        if (found) resetSim(found);
      });
    }

    document.querySelectorAll("[data-sim-buy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qty = parseInt(btn.getAttribute("data-sim-buy"), 10);
        if (qty > 0) runSimulation(qty);
      });
    });

    const resetBtn = document.getElementById("sim-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => resetSim(simState.lottery));
    }

    resetSim(simLotteries[0]);

    /* ------------------------------------------------------------------
       Tab 2: 累積当選確率 & 予算計算機
       ------------------------------------------------------------------ */
    const calcSelect = document.getElementById("calc-lottery-select");
    const calcPerDraw = document.getElementById("calc-per-draw");
    const calcYears = document.getElementById("calc-years");
    const calcPerDrawVal = document.getElementById("calc-per-draw-val");
    const calcYearsVal = document.getElementById("calc-years-val");
    const calcProbOut = document.getElementById("calc-prob-out");
    const calcTotalTickets = document.getElementById("calc-total-tickets");
    const calcTotalCost = document.getElementById("calc-total-cost");
    const calcHalfway = document.getElementById("calc-halfway");
    const calcDrawsPerYear = document.getElementById("calc-draws-year");
    const calcAnalogy = document.getElementById("calc-analogy");

    const DRAWS_PER_YEAR_MAP = {
      "nenmatsu-jumbo": 1,
      "nenmatsu-mini": 1,
      "summer-premium": 1,
      "summer-jumbo": 1,
      "summer-mini": 1,
      "dream-jumbo": 1,
      "halloween-jumbo": 1,
      "valentine-jumbo": 1,
      "tsujyo-block": 12,
      "loto7": 52,
      "loto6": 104,
      "miniloto": 52,
      "bingo5": 52,
      "numbers4": 260,
      "numbers3": 260,
      "scratch": 52,
      "quickone": 52,
      "mega-big": 45,
      "big": 45,
      "big-series": 45
    };

    const calcLotteries = lotteries.filter((l) => l.status === "active");

    function updateCalculator() {
      const lottery = calcLotteries.find((l) => l.id === calcSelect.value) || calcLotteries[0];
      const perDraw = parseInt(calcPerDraw.value, 10) || 1;
      const years = parseInt(calcYears.value, 10) || 1;
      const drawsPerYear = DRAWS_PER_YEAR_MAP[lottery.id] || 12;

      if (calcPerDrawVal) calcPerDrawVal.textContent = `${perDraw}枚(口)`;
      if (calcYearsVal) calcYearsVal.textContent = `${years}年間`;

      const totalN = perDraw * drawsPerYear * years;
      const totalCost = totalN * lottery.price;
      const p = 1 / lottery.firstProbDenom;
      // 高精度計算: 1 - (1 - p)^N = -expm1(N * log1p(-p))
      const cumProb = -Math.expm1(totalN * Math.log1p(-p));
      const ticketsFor50 = Math.ceil(Math.log(0.5) / Math.log1p(-p));
      const yearsFor50 = ticketsFor50 / (perDraw * drawsPerYear);

      if (calcProbOut) calcProbOut.textContent = formatProbPercent(cumProb);
      if (calcTotalTickets) calcTotalTickets.textContent = `${totalN.toLocaleString("ja-JP")} 枚(口)`;
      if (calcTotalCost) calcTotalCost.textContent = formatYen(totalCost);
      if (calcDrawsPerYear) calcDrawsPerYear.textContent = `年 ${drawsPerYear} 回ペース`;
      if (calcHalfway) {
        if (yearsFor50 >= 10000) {
          calcHalfway.textContent = `約 ${(yearsFor50 / 10000).toFixed(1)} 万年`;
        } else if (yearsFor50 >= 1) {
          calcHalfway.textContent = `約 ${Math.round(yearsFor50).toLocaleString("ja-JP")} 年`;
        } else {
          calcHalfway.textContent = `約 ${Math.max(1, Math.round(yearsFor50 * 12))} ヶ月`;
        }
      }

      if (calcAnalogy) {
        const expectedReturn = totalN * lottery.expectedValue;
        calcAnalogy.innerHTML = `
          <strong>${lottery.name}</strong>（1等確率 ${lottery.firstProbLabel}・最高 ${lottery.maxPrizeLabel}）を毎回 ${perDraw} 枚ずつ ${years} 年間（計 ${totalN.toLocaleString("ja-JP")} 枚・総投資 ${formatYen(totalCost)}）買い続けた場合、1等が1回以上当たる確率は <strong>${formatProbPercent(cumProb)}</strong> です。全等級を含めた理論上の期待払戻総額は約 <strong>${formatYen(expectedReturn)}</strong> となります。
        `;
      }
    }

    if (calcSelect) {
      calcSelect.innerHTML = calcLotteries
        .map((l) => `<option value="${l.id}">${l.name}（1等 ${l.firstProbLabel}）</option>`)
        .join("");
      calcSelect.addEventListener("change", updateCalculator);
    }
    if (calcPerDraw) calcPerDraw.addEventListener("input", updateCalculator);
    if (calcYears) calcYears.addEventListener("input", updateCalculator);
    updateCalculator();

    /* ------------------------------------------------------------------
       Tab 3: あなたに合う宝くじ診断（3問）
       ------------------------------------------------------------------ */
    const quizState = { goal: "high", pick: "auto", speed: "wait" };
    const recsEl = document.getElementById("quiz-recs");

    function computeRecommendations() {
      const candidates = lotteries.filter((l) => l.status === "active");
      const scored = candidates.map((l) => {
        let score = 0;
        const reasons = [];

        // Q1: 狙いたいスタイル
        if (quizState.goal === "high") {
          if (l.maxPrize >= 500000000) {
            score += 45;
            reasons.push(`最高${l.maxPrizeLabel}の超大型賞金`);
          } else if (l.maxPrize >= 100000000) {
            score += 22;
          }
        } else if (quizState.goal === "balance") {
          if (l.maxPrize >= 5000000 && l.maxPrize <= 600000000 && l.firstProbDenom <= 6500000) {
            score += 42;
            reasons.push("賞金規模と確率のバランスが良好");
          }
        } else {
          // steady
          if (l.firstProbDenom <= 400000) {
            score += 45;
            reasons.push(`1等 ${l.firstProbLabel} の高い現実味`);
          }
          if (l.id === "bingo5" || l.id === "numbers3" || l.id === "quickone" || l.id === "scratch") {
            score += 15;
          }
        }

        // Q2: 数字選び
        if (quizState.pick === "self") {
          if (l.chooseNumbers) {
            score += 35;
            reasons.push("好きな数字・法則で戦略的に選べる");
          }
        } else {
          if (!l.chooseNumbers) {
            score += 30;
            reasons.push("知識や予想不要で完全運まかせ");
          } else if (l.category === "number") {
            score += 10; // クイックピック対応
          }
        }

        // Q3: 結果のわかり方
        if (quizState.speed === "instant") {
          if (l.instantResult) {
            score += 45;
            reasons.push("購入直後にその場で結果が判明");
          } else if (l.id === "numbers3" || l.id === "numbers4") {
            score += 18;
            reasons.push("平日毎日抽せんで待ち時間が短い");
          }
        } else {
          if (!l.instantResult) {
            score += 25;
            reasons.push("抽せん日を待つ高揚感が楽しめる");
          }
        }

        // 自治宝くじを標準優先（同点時）
        if (l.category !== "sports") score += 4;

        return { lottery: l, score, reason: reasons.slice(0, 2).join("・") || l.maxPrizeNote };
      });

      scored.sort((a, b) => b.score - a.score);
      const top3 = scored.slice(0, 3);

      if (recsEl) {
        recsEl.innerHTML = top3
          .map(
            (item, i) => `
            <article class="rec-card">
              <span class="rec-rank">RECOMMEND #${i + 1}</span>
              <h4>${item.lottery.name}</h4>
              <div class="mono" style="font-size:0.82rem;color:var(--accent-vermilion);font-weight:700;">
                最高 ${item.lottery.maxPrizeLabel} ／ 1等 ${item.lottery.firstProbLabel}
              </div>
              <p>${item.reason}。${item.lottery.priceLabel}・${item.lottery.schedule}。</p>
              <button type="button" class="btn btn-secondary btn-sm" data-open-lottery="${item.lottery.id}">
                全等級の詳細を見る →
              </button>
            </article>`
          )
          .join("");

        recsEl.querySelectorAll("[data-open-lottery]").forEach((btn) => {
          btn.addEventListener("click", () => onOpenDetail(btn.getAttribute("data-open-lottery")));
        });
      }
    }

    document.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qKey = btn.getAttribute("data-quiz-q");
        const qVal = btn.getAttribute("data-quiz-v");
        quizState[qKey] = qVal;
        document.querySelectorAll(`.quiz-opt-btn[data-quiz-q="${qKey}"]`).forEach((b) => {
          b.classList.toggle("is-selected", b === btn);
        });
        computeRecommendations();
      });
    });

    computeRecommendations();
  }

  window.TakarakujiLab = {
    initProbabilityLab
  };
})();
