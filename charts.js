/* ==========================================================================
   宝くじ完全図鑑 — データ可視化モジュール
   1) 確率 × 最高賞金 インタラクティブ対数散布図（SVG・無衝突エルボー引き出し線配置）
   2) 令和6年度 売上配分バー ＆ 公営競技 払戻率比較バー
   ========================================================================== */

(function () {
  "use strict";

  const CAT_COLORS = {
    jumbo: "#C63527",
    number: "#1F4E79",
    instant: "#1E6F5C",
    sports: "#9E621C",
    archive: "#5E6775"
  };

  // 20点すべてのラベルを空き余白へ無衝突配置（絶対SVG座標 lx, ly 指定で厳密に整列）
  const LABEL_LAYOUT = {
    // 左側引き出し列（超高額クラス左半分）
    "summer-premium": { lx: 468, ly: 66, anchor: "end", short: "サマープレミアム", leader: true },
    "big": { lx: 468, ly: 86, anchor: "end", short: "BIG", leader: true },
    "loto6": { lx: 468, ly: 106, anchor: "end", short: "ロト6", leader: true },
    "tsujyo-block": { lx: 468, ly: 126, anchor: "end", short: "通常・ブロック", leader: true },

    // 右側引き出し列（超高額クラス右半分：縦に綺麗に整列）
    "mega-big": { lx: 632, ly: 68, anchor: "start", short: "MEGA BIG", leader: true },
    "loto7": { lx: 632, ly: 87, anchor: "start", short: "ロト7", leader: true },
    "nenmatsu-jumbo": { lx: 632, ly: 106, anchor: "start", short: "年末ジャンボ", leader: true },
    "summer-jumbo": { lx: 632, ly: 125, anchor: "start", short: "サマージャンボ", leader: true },
    "dream-jumbo": { lx: 632, ly: 144, anchor: "start", short: "ドリーム", leader: true },
    "halloween-jumbo": { lx: 632, ly: 163, anchor: "start", short: "ハロウィン", leader: true },
    "valentine-jumbo": { lx: 632, ly: 182, anchor: "start", short: "バレンタイン", leader: true },

    // 中央帯
    "big-series": { lx: 368, ly: 112, anchor: "end", short: "BIG1000等", leader: true },
    "nenmatsu-mini": { lx: 452, ly: 152, anchor: "end", short: "年末ミニ", leader: true },
    "quickone": { lx: 494, ly: 168, anchor: "start", short: "クイックワン", leader: true },
    "miniloto": { lx: 368, ly: 164, anchor: "end", short: "ミニロト", leader: true },
    "bingo5": { lx: 444, ly: 196, anchor: "start", short: "ビンゴ5", leader: true },
    "scratch": { lx: 382, ly: 226, anchor: "start", short: "スクラッチ", leader: true },

    // 左下（高確率・コツコツ帯）
    "numbers4": { lx: 238, ly: 184, anchor: "end", short: "ナンバーズ4", leader: true },
    "numbers3": { lx: 180, ly: 326, anchor: "start", short: "ナンバーズ3", leader: true },
    "kisekae-qoochan": { lx: 156, ly: 400, anchor: "start", short: "クーちゃん(終)", leader: true }
  };

  function renderScatterPlot(lotteries, onSelectLottery) {
    const wrap = document.getElementById("scatter-wrap");
    const tooltip = document.getElementById("scatter-tooltip");
    if (!wrap) return;

    // 同一座標のサマージャンボミニは年末ミニと同位置のため代表1点に集約
    const items = lotteries.filter((d) => d.id !== "summer-mini");

    const W = 740;
    const H = 480;
    const pad = { top: 34, right: 118, bottom: 58, left: 96 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    // X: log10(firstProbDenom) from 2.55 (~1/355) to 7.45 (~1/28,200,000)
    const xMin = 2.55;
    const xMax = 7.45;
    // Y: log10(maxPrize) from 3.7 (~5,000円) to 9.45 (~28億円)
    const yMin = 3.7;
    const yMax = 9.45;

    const scaleX = (denom) => {
      const v = Math.log10(Math.max(100, denom));
      return pad.left + ((v - xMin) / (xMax - xMin)) * plotW;
    };

    const scaleY = (prize) => {
      const v = Math.log10(Math.max(1000, prize));
      return pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
    };

    const xTicks = [
      { exp: 3, label: "1/1,000" },
      { exp: 4, label: "1/1万" },
      { exp: 5, label: "1/10万" },
      { exp: 6, label: "1/100万" },
      { exp: 7, label: "1/1,000万" }
    ];

    const yTicks = [
      { exp: 4, label: "1万円" },
      { exp: 5, label: "10万円" },
      { exp: 6, label: "100万円" },
      { exp: 7, label: "1,000万円" },
      { exp: 8, label: "1億円" },
      { exp: 9, label: "10億円" }
    ];

    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("class", "scatter-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "宝くじの1等当選確率と最高賞金の対数散布図");

    // 背景プロット領域
    const bgRect = document.createElementNS(ns, "rect");
    bgRect.setAttribute("x", pad.left);
    bgRect.setAttribute("y", pad.top);
    bgRect.setAttribute("width", plotW);
    bgRect.setAttribute("height", plotH);
    bgRect.setAttribute("fill", "#FAF7F0");
    bgRect.setAttribute("stroke", "#DFD6C0");
    bgRect.setAttribute("rx", "4");
    svg.appendChild(bgRect);

    // 縦グリッド & X軸ラベル
    xTicks.forEach((t) => {
      const x = scaleX(Math.pow(10, t.exp));
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", x);
      line.setAttribute("y1", pad.top);
      line.setAttribute("x2", x);
      line.setAttribute("y2", pad.top + plotH);
      line.setAttribute("stroke", "#E7DFCD");
      line.setAttribute("stroke-dasharray", "3 4");
      svg.appendChild(line);

      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", x);
      txt.setAttribute("y", pad.top + plotH + 20);
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("fill", "#5C6573");
      txt.setAttribute("font-size", "11");
      txt.setAttribute("font-family", "IBM Plex Mono, monospace");
      txt.textContent = t.label;
      svg.appendChild(txt);
    });

    // 横グリッド & Y軸ラベル
    yTicks.forEach((t) => {
      const y = scaleY(Math.pow(10, t.exp));
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", pad.left);
      line.setAttribute("y1", y);
      line.setAttribute("x2", pad.left + plotW);
      line.setAttribute("y2", y);
      line.setAttribute("stroke", "#E7DFCD");
      line.setAttribute("stroke-dasharray", "3 4");
      svg.appendChild(line);

      const txt = document.createElementNS(ns, "text");
      txt.setAttribute("x", pad.left - 10);
      txt.setAttribute("y", y + 4);
      txt.setAttribute("text-anchor", "end");
      txt.setAttribute("fill", "#5C6573");
      txt.setAttribute("font-size", "11");
      txt.setAttribute("font-family", "Noto Sans JP, sans-serif");
      txt.textContent = t.label;
      svg.appendChild(txt);
    });

    // 軸タイトル
    const xTitle = document.createElementNS(ns, "text");
    xTitle.setAttribute("x", pad.left + plotW / 2);
    xTitle.setAttribute("y", H - 10);
    xTitle.setAttribute("text-anchor", "middle");
    xTitle.setAttribute("fill", "#3F4A5A");
    xTitle.setAttribute("font-size", "12");
    xTitle.setAttribute("font-weight", "600");
    xTitle.textContent = "← 当たりやすい　　1等当せん確率（対数スケール）　　超難関 →";
    svg.appendChild(xTitle);

    const yTitle = document.createElementNS(ns, "text");
    yTitle.setAttribute("transform", `translate(18, ${pad.top + plotH / 2}) rotate(-90)`);
    yTitle.setAttribute("text-anchor", "middle");
    yTitle.setAttribute("fill", "#3F4A5A");
    yTitle.setAttribute("font-size", "12");
    yTitle.setAttribute("font-weight", "600");
    yTitle.textContent = "最高当せん金額（対数スケール）";
    svg.appendChild(yTitle);

    // ガイド注釈（空き象限の左上・右下に配置して完全分離）
    const zoneTopLeft = document.createElementNS(ns, "text");
    zoneTopLeft.setAttribute("x", pad.left + 12);
    zoneTopLeft.setAttribute("y", pad.top + 18);
    zoneTopLeft.setAttribute("text-anchor", "start");
    zoneTopLeft.setAttribute("fill", "#8A6D2F");
    zoneTopLeft.setAttribute("font-size", "10.2");
    zoneTopLeft.setAttribute("font-weight", "700");
    zoneTopLeft.textContent = "↖ 左上ほど高賞金×高確率（実際は右斜め上に分布）";
    svg.appendChild(zoneTopLeft);

    const zoneBottomRight = document.createElementNS(ns, "text");
    zoneBottomRight.setAttribute("x", pad.left + plotW - 10);
    zoneBottomRight.setAttribute("y", pad.top + plotH - 12);
    zoneBottomRight.setAttribute("text-anchor", "end");
    zoneBottomRight.setAttribute("fill", "#1E6F5C");
    zoneBottomRight.setAttribute("font-size", "10.2");
    zoneBottomRight.setAttribute("font-weight", "700");
    zoneBottomRight.textContent = "ドット・名称クリックで全等級データを開く →";
    svg.appendChild(zoneBottomRight);

    const leaderGroup = document.createElementNS(ns, "g");
    const pointsGroup = document.createElementNS(ns, "g");
    const labelsGroup = document.createElementNS(ns, "g");
    svg.appendChild(leaderGroup);
    svg.appendChild(pointsGroup);
    svg.appendChild(labelsGroup);

    const coordOverrides = {
      "summer-premium": { xOff: -3, yOff: -3 },
      "loto7": { xOff: 4, yOff: 3 },
      "nenmatsu-mini": { xOff: -3, yOff: -2 },
      "quickone": { xOff: 3, yOff: 2 }
    };

    items.forEach((item) => {
      const ov = coordOverrides[item.id] || { xOff: 0, yOff: 0 };
      const cx = scaleX(item.firstProbDenom) + ov.xOff;
      const cy = scaleY(item.maxPrize) + ov.yOff;
      const color = CAT_COLORS[item.category] || "#162133";
      const cfg = LABEL_LAYOUT[item.id] || { lx: cx + 14, ly: cy + 4, anchor: "start", short: item.name, leader: false };

      // 引き出し線（細いニュートラル線）
      if (cfg.leader) {
        const line = document.createElementNS(ns, "line");
        const endX = cfg.anchor === "end" ? cfg.lx + 4 : cfg.lx - 4;
        const endY = cfg.ly - 3.5;
        line.setAttribute("x1", cx);
        line.setAttribute("y1", cy);
        line.setAttribute("x2", endX);
        line.setAttribute("y2", endY);
        line.setAttribute("stroke", "#C5B99E");
        line.setAttribute("stroke-width", "1");
        leaderGroup.appendChild(line);
      }

      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", "scatter-point");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${item.name}：最高${item.maxPrizeLabel}、1等確率${item.firstProbLabel}`);

      // 外枠ハロー
      const halo = document.createElementNS(ns, "circle");
      halo.setAttribute("cx", cx);
      halo.setAttribute("cy", cy);
      halo.setAttribute("r", item.maxPrize >= 1000000000 ? "10" : "7.5");
      halo.setAttribute("fill", color);
      halo.setAttribute("fill-opacity", "0.16");
      g.appendChild(halo);

      // 本体ドット
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", cy);
      dot.setAttribute("r", item.maxPrize >= 1000000000 ? "5.8" : "4.6");
      dot.setAttribute("fill", color);
      dot.setAttribute("stroke", "#FFFFFF");
      dot.setAttribute("stroke-width", "1.5");
      g.appendChild(dot);

      // ラベル（白縁取り付きでグリッド線上でも高可読性）
      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", cfg.lx);
      label.setAttribute("y", cfg.ly);
      label.setAttribute("text-anchor", cfg.anchor);
      label.setAttribute("fill", "#1B2538");
      label.setAttribute("font-size", "10.4");
      label.setAttribute("font-weight", "600");
      label.setAttribute("paint-order", "stroke");
      label.setAttribute("stroke", "#FFFFFF");
      label.setAttribute("stroke-width", "3.2");
      label.setAttribute("stroke-linejoin", "round");
      label.setAttribute("style", "cursor:pointer;");
      label.textContent = cfg.short;
      labelsGroup.appendChild(label);

      const showTip = () => {
        if (!tooltip) return;
        tooltip.innerHTML = `
          <strong>${item.name}</strong>
          <div>最高当せん金：<b>${item.maxPrizeLabel}</b></div>
          <div>1等当せん確率：${item.firstProbLabel}</div>
          <div>価格：${item.priceLabel}</div>
          <div style="margin-top:4px;font-size:0.72rem;color:#E6C775;">クリックで全等級の詳細を開く →</div>
        `;
        const rect = wrap.getBoundingClientRect();
        const tipW = Math.min(tooltip.offsetWidth || 220, rect.width - 12);
        const tipH = tooltip.offsetHeight || 110;
        const xPct = cx / W;
        const yPct = cy / H;
        let left = xPct * rect.width + 14;
        let top = yPct * rect.height - 20;
        if (left + tipW > rect.width - 6) {
          left = xPct * rect.width - tipW - 14;
        }
        left = Math.max(6, Math.min(left, Math.max(6, rect.width - tipW - 6)));
        top = Math.max(6, Math.min(top, Math.max(6, rect.height - tipH - 6)));
        tooltip.style.left = `${left}px`;
        tooltip.style.top = `${top}px`;
        tooltip.classList.add("is-visible");
      };

      const hideTip = () => {
        if (tooltip) tooltip.classList.remove("is-visible");
      };

      [g, label].forEach((el) => {
        el.addEventListener("mouseenter", showTip);
        el.addEventListener("mouseleave", hideTip);
        el.addEventListener("click", () => onSelectLottery(item.id));
      });
      g.addEventListener("focus", showTip);
      g.addEventListener("blur", hideTip);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectLottery(item.id);
        }
      });

      pointsGroup.appendChild(g);
    });

    if (tooltip) {
      window.addEventListener(
        "resize",
        () => tooltip.classList.remove("is-visible"),
        { passive: true }
      );
    }

    const existing = wrap.querySelector("svg");
    if (existing) existing.remove();
    wrap.insertBefore(svg, tooltip);
  }

  function renderRevenueCharts(revenueData, payoutData) {
    const barEl = document.getElementById("revenue-stacked-bar");
    const listEl = document.getElementById("revenue-list");
    const payoutEl = document.getElementById("payout-compare-bars");

    if (barEl) {
      barEl.innerHTML = revenueData
        .map(
          (seg) =>
            `<div class="stacked-seg" style="width:${seg.percent}%;background-color:${seg.color};" title="${seg.label}：${seg.percent}%（${seg.amount}）"></div>`
        )
        .join("");
    }

    if (listEl) {
      listEl.innerHTML = revenueData
        .map(
          (seg) => `
          <li class="revenue-row">
            <span class="revenue-name">
              <span class="revenue-swatch" style="background-color:${seg.color};"></span>
              <span>${seg.label}</span>
            </span>
            <span class="revenue-val">${seg.percent.toFixed(1)}%（${seg.amount}）</span>
          </li>`
        )
        .join("");
    }

    if (payoutEl) {
      payoutEl.innerHTML = payoutData
        .map(
          (row) => `
          <div class="payout-bar-item">
            <div class="payout-bar-head">
              <span>${row.name}</span>
              <strong class="mono">${row.rate.toFixed(1)}%</strong>
            </div>
            <div class="payout-bar-track">
              <div class="payout-bar-fill" style="width:${row.rate}%;background-color:${row.color};"></div>
            </div>
          </div>`
        )
        .join("");
    }
  }

  window.TakarakujiCharts = {
    renderScatterPlot,
    renderRevenueCharts
  };
})();
