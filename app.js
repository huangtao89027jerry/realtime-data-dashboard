const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;
const REFRESH_INTERVAL = 5000;
const ANIMATION_DURATION = 720;
const TIME_ZONE = "Asia/Shanghai";
const DAILY_TREND_DAYS = 30;
const HOURLY_START = 8;
const HOURLY_END = 24;
const HOURLY_POINT_COUNT = HOURLY_END - HOURLY_START + 1;
const HOT_RELOAD_FILES = ["index.html", "styles.css", "app.js"];
const isLocalPreview =
  window.location.protocol === "file:" ||
  ["localhost", "127.0.0.1"].includes(window.location.hostname) ||
  /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(window.location.hostname);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ENTRANCE_DELAY = reduceMotion ? 0 : 500;
const SWAP_OUT_DURATION = reduceMotion ? 10 : 320;

const ICONS = {
  signin:
    '<circle cx="8.5" cy="7.5" r="3.1"/><path d="M3 19c.5-3 2.3-4.8 5.5-4.8s5 1.8 5.5 4.8"/><path d="m15.8 15.8 2 2 3.2-3.4"/>',
  message:
    '<path d="M4.5 6.5h15v10h-8.2L7.2 19v-2.5H4.5z"/><path d="M8 10h8M8 13h5"/>',
  register:
    '<path d="M7 4.5h10v15H7z"/><path d="M9.5 9h5M9.5 12h5M9.5 15h3"/>',
  photo:
    '<path d="M4.5 8.5h3l1.3-2h6.4l1.3 2h3v10h-15z"/><circle cx="12" cy="13.5" r="3"/><path d="M17.5 10.5h.01"/>',
  grade:
    '<path d="M6 4.5h9l3 3v12H6z"/><path d="M15 4.5v3h3M9 13l2 2 4-4"/>',
  mistake:
    '<path d="M6.5 4.5h11v15h-11z"/><path d="M9 4.5v15"/><path d="m11.8 9.2 3.4 3.4M15.2 9.2l-3.4 3.4"/><path d="M11.5 16h3"/>',
  summary:
    '<path d="M6 4.5h12v15H6z"/><path d="M9 8h6M9 11.5h6M9 15h3"/><path d="m15.2 15.1 1.4 1.4 2.4-2.5"/>',
  mistakePaper:
    '<path d="M7 4.5h8l3 3v11H7z"/><path d="M15 4.5v3h3M10.2 11h3.6M12 9.2v3.6"/>',
};

const METRICS = [
  {
    id: "signin",
    color: "#19d8df",
    label: "当日签到学员人数",
    chartLabel: "签到学员",
    prefix: "",
    unit: "人",
    decimals: 0,
    value: 1287,
    yesterday: 1246,
    stepMin: 1,
    stepMax: 3,
    spark: [82, 87, 91, 94, 97, 101, 105, 108],
    dayShape: [0.84, 0.9, 0.93, 0.88, 0.97, 0.94, 1],
    hourShape: [0, 0, 0, 0, 0, 0, 4, 14, 34, 49, 62, 58, 42, 46, 53, 49, 43, 36, 28, 22, 13, 8, 3, 1],
  },
  {
    id: "message",
    color: "#23d39b",
    label: "当日发送消息数",
    chartLabel: "发送消息",
    prefix: "",
    unit: "条",
    decimals: 0,
    value: 8463,
    yesterday: 7520,
    stepMin: 8,
    stepMax: 24,
    spark: [74, 79, 84, 88, 94, 97, 103, 109],
    dayShape: [0.74, 0.83, 0.79, 0.91, 0.86, 0.95, 1],
    hourShape: [0, 0, 0, 0, 0, 1, 4, 12, 28, 42, 54, 58, 45, 48, 56, 58, 51, 44, 39, 31, 22, 14, 8, 4],
  },
  {
    id: "register",
    color: "#9fe64a",
    label: "当日登记作业数",
    chartLabel: "登记作业",
    prefix: "",
    unit: "份",
    decimals: 0,
    value: 1742,
    yesterday: 1696,
    stepMin: 1,
    stepMax: 2,
    spark: [81, 84, 87, 91, 95, 99, 102, 106],
    dayShape: [0.88, 0.82, 0.92, 0.89, 0.98, 0.93, 1],
    hourShape: [0, 0, 0, 0, 0, 0, 2, 6, 14, 26, 28, 24, 22, 31, 44, 55, 62, 58, 49, 39, 27, 16, 8, 3],
  },
  {
    id: "photo",
    color: "#ffd044",
    label: "当日拍照作业数",
    chartLabel: "拍照作业",
    prefix: "",
    unit: "份",
    decimals: 0,
    value: 1538,
    yesterday: 1454,
    stepMin: 1,
    stepMax: 2,
    spark: [79, 84, 88, 91, 93, 98, 102, 107],
    dayShape: [0.79, 0.88, 0.84, 0.92, 0.9, 0.96, 1],
    hourShape: [0, 0, 0, 0, 0, 0, 1, 5, 12, 22, 25, 23, 19, 29, 42, 54, 59, 55, 48, 37, 25, 14, 7, 2],
  },
  {
    id: "grade",
    color: "#ff9846",
    label: "当日批改作业数",
    chartLabel: "批改作业",
    prefix: "",
    unit: "份",
    decimals: 0,
    value: 1624,
    yesterday: 1479,
    stepMin: 1,
    stepMax: 5,
    spark: [76, 81, 85, 90, 94, 99, 103, 109],
    dayShape: [0.83, 0.86, 0.78, 0.91, 0.96, 0.89, 1],
    hourShape: [0, 0, 0, 0, 0, 0, 2, 7, 16, 27, 31, 29, 25, 34, 46, 53, 48, 42, 33, 25, 16, 9, 4, 2],
  },
  {
    id: "mistake",
    color: "#ff5f80",
    label: "当日错题收集数",
    chartLabel: "错题收集",
    prefix: "",
    unit: "题",
    decimals: 0,
    value: 3917,
    yesterday: 3691,
    stepMin: 2,
    stepMax: 10,
    spark: [80, 84, 88, 92, 96, 99, 104, 108],
    dayShape: [0.76, 0.84, 0.9, 0.86, 0.94, 0.91, 1],
    hourShape: [0, 0, 0, 0, 0, 1, 3, 9, 20, 31, 37, 34, 27, 36, 48, 56, 61, 57, 52, 45, 34, 21, 10, 4],
  },
  {
    id: "summary",
    color: "#9e7bff",
    label: "当日作业总结数",
    chartLabel: "作业总结",
    prefix: "",
    unit: "份",
    decimals: 0,
    value: 1486,
    yesterday: 1512,
    stepMin: 1,
    stepMax: 2,
    spark: [111, 108, 109, 105, 104, 102, 100, 98],
    dayShape: [1.07, 1.01, 1.04, 0.96, 0.94, 0.98, 1],
    hourShape: [0, 0, 0, 0, 0, 0, 1, 4, 10, 18, 22, 21, 17, 25, 36, 44, 49, 46, 39, 31, 22, 13, 6, 2],
  },
  {
    id: "mistakePaper",
    color: "#3f8dff",
    label: "当日错题组卷数",
    chartLabel: "错题组卷",
    prefix: "",
    unit: "份",
    decimals: 0,
    value: 198,
    yesterday: 241,
    stepMin: 1,
    stepMax: 2,
    spark: [105, 102, 104, 100, 98, 99, 101, 98],
    dayShape: [1, 1, 1, 1, 1, 1, 1],
    dayValues: [
      386, 264, 398, 517, 3458, 711, 164, 299, 245, 317, 539, 2425, 578, 185, 186, 248, 344, 493, 2683,
      651, 181, 332, 447, 297, 358, 2461, 641, 176, 241, 198,
    ],
    hourShape: [0, 0, 0, 0, 0, 0, 1, 3, 8, 15, 18, 17, 14, 22, 31, 40, 45, 43, 37, 30, 21, 12, 6, 2],
  },
];

const state = {
  mode: "day",
  swapping: false,
  metrics: METRICS.map((metric) => ({ ...metric, spark: [...metric.spark] })),
};

const screen = document.getElementById("screen");
const metricGrid = document.getElementById("metricGrid");
const chartGrid = document.getElementById("chartGrid");
const rangeHint = document.getElementById("rangeHint");
const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");
const lastUpdated = document.getElementById("lastUpdated");
const refreshProgress = document.getElementById("refreshProgress");
const fullscreenButton = document.getElementById("fullscreenButton");

function hexToRgb(color) {
  const value = Number.parseInt(color.slice(1), 16);
  return `${value >> 16}, ${(value >> 8) & 255}, ${value & 255}`;
}

function fitScreen() {
  const scale = Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT);
  const offsetX = (window.innerWidth - DESIGN_WIDTH * scale) / 2;
  const offsetY = (window.innerHeight - DESIGN_HEIGHT * scale) / 2;
  screen.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
}

function formatNumber(value, decimals) {
  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function formatClock(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function formatDate(date) {
  const day = new Intl.DateTimeFormat("zh-CN", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  const weekday = new Intl.DateTimeFormat("zh-CN", {
    timeZone: TIME_ZONE,
    weekday: "short",
  }).format(date);
  return `${day} · ${weekday}`;
}

function buildDailyDates() {
  const now = new Date();
  return Array.from({ length: DAILY_TREND_DAYS }, (_, index) => {
    const day = new Date(now.getTime() - (DAILY_TREND_DAYS - 1 - index) * 86400000);
    return new Intl.DateTimeFormat("zh-CN", {
      timeZone: TIME_ZONE,
      month: "2-digit",
      day: "2-digit",
    }).format(day);
  });
}

function buildDailyValues(metric) {
  if (metric.dayValues) {
    const baseLatest = metric.dayValues[metric.dayValues.length - 1];
    const scale = metric.value / baseLatest;
    return metric.dayValues.map((value, index) =>
      index === metric.dayValues.length - 1 ? metric.value : value * scale,
    );
  }

  const anchors = metric.dayShape;
  const seed = [...metric.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);

  return Array.from({ length: DAILY_TREND_DAYS }, (_, index) => {
    const position = (index / (DAILY_TREND_DAYS - 1)) * (anchors.length - 1);
    const left = Math.floor(position);
    const right = Math.min(left + 1, anchors.length - 1);
    const fraction = position - left;
    const base = anchors[left] * (1 - fraction) + anchors[right] * fraction;
    const jitter =
      Math.sin((index + 1) * 1.17 + seed * 0.13) * 0.018 +
      Math.sin((index + 1) * 0.43 + seed * 0.07) * 0.012;
    const ratio = index === DAILY_TREND_DAYS - 1 ? 1 : Math.max(0.45, base + jitter);
    return metric.value * ratio;
  });
}

function buildHourlyLabels() {
  return Array.from(
    { length: HOURLY_POINT_COUNT },
    (_, index) => `${String(HOURLY_START + index).padStart(2, "0")}:00`,
  );
}

function normalizedValues(shape, total) {
  const shapeTotal = shape.reduce((sum, item) => sum + item, 0);
  if (shapeTotal === 0) {
    return shape;
  }
  const factor = total / shapeTotal;
  return shape.map((item) => item * factor);
}

function getChartData(metric, mode) {
  if (mode === "hour") {
    const shape = [...metric.hourShape.slice(HOURLY_START, HOURLY_END), metric.hourShape[HOURLY_END - 1] || 1];
    return {
      labels: buildHourlyLabels(),
      values: normalizedValues(shape, metric.value),
    };
  }

  return {
    labels: buildDailyDates(),
    values: buildDailyValues(metric),
  };
}

function createMetricCard(metric) {
  const delta = ((metric.value - metric.yesterday) / metric.yesterday) * 100;
  const isDown = delta < 0;
  const card = document.createElement("article");
  card.className = "metric-card";
  card.dataset.id = metric.id;
  card.style.setProperty("--metric-rgb", hexToRgb(metric.color));
  card.innerHTML = `
    <div class="metric-head">
      <div class="metric-label">
        <span>${metric.label}</span>
      </div>
      <div class="metric-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">${ICONS[metric.id]}</svg>
      </div>
    </div>
    <div class="metric-value-row">
      ${metric.prefix ? `<span class="metric-prefix">${metric.prefix}</span>` : ""}
      <span class="metric-value ${metric.decimals ? "is-compact" : ""}" data-role="value">0</span>
      ${metric.unit ? `<span class="metric-unit">${metric.unit}</span>` : ""}
    </div>
    <div class="metric-foot">
      <div class="delta-block">
        <span class="delta-value ${isDown ? "is-down" : ""}" data-role="delta">
          <svg viewBox="0 0 12 12" aria-hidden="true">${isDown ? '<path d="m2.5 4.5 3.5 3 3.5-3"/>' : '<path d="m2.5 7.5 3.5-3 3.5 3"/>'}</svg>
          <span>${Math.abs(delta).toFixed(1)}%</span>
        </span>
        <span>较昨日</span>
      </div>
      <div class="spark-wrap">
        <span class="spark-label">今日实时走势</span>
        <svg class="sparkline" data-role="spark" viewBox="0 0 84 27" aria-hidden="true"></svg>
      </div>
    </div>
  `;
  return card;
}

function buildSmoothPath(points) {
  if (points.length < 2) {
    return "";
  }

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[Math.max(0, index - 1)];
    const p1 = points[index];
    const p2 = points[index + 1];
    const p3 = points[Math.min(points.length - 1, index + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  return path;
}

function buildPolylinePath(points) {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");
}

function renderSparkline(metric) {
  const svg = document.querySelector(`[data-id="${metric.id}"] [data-role="spark"]`);
  if (!svg) {
    return;
  }

  const values = metric.spark;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const width = 84;
  const height = 27;
  const padding = 3;
  const range = max - min || 1;
  const points = values.map((value, index) => ({
    x: padding + (index / (values.length - 1)) * (width - padding * 2),
    y: height - padding - ((value - min) / range) * (height - padding * 2),
  }));
  const path = buildSmoothPath(points);
  const last = points[points.length - 1];

  svg.innerHTML = `
    <path d="${path}" />
    <circle cx="${last.x.toFixed(2)}" cy="${last.y.toFixed(2)}" r="2.6" />
  `;
}

function updateDelta(card, metric) {
  const delta = ((metric.value - metric.yesterday) / metric.yesterday) * 100;
  const isDown = delta < 0;
  const deltaEl = card.querySelector('[data-role="delta"]');
  deltaEl.classList.toggle("is-down", isDown);
  deltaEl.innerHTML = `
    <svg viewBox="0 0 12 12" aria-hidden="true">${isDown ? '<path d="m2.5 4.5 3.5 3 3.5-3"/>' : '<path d="m2.5 7.5 3.5-3 3.5 3"/>'}</svg>
    <span>${Math.abs(delta).toFixed(1)}%</span>
  `;
}

function animateNumber(element, from, to, decimals, duration = ANIMATION_DURATION) {
  if (element._frame) {
    cancelAnimationFrame(element._frame);
  }

  const effectiveDuration = reduceMotion ? 1 : duration;
  let startedAt = null;

  function draw(now) {
    if (startedAt === null) {
      startedAt = now;
    }
    const progress = Math.min(Math.max((now - startedAt) / effectiveDuration, 0), 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = from + (to - from) * eased;
    element.textContent = formatNumber(current, decimals);
    if (progress < 1) {
      element._frame = requestAnimationFrame(draw);
    }
  }

  element._frame = requestAnimationFrame(draw);
}

function renderMetrics() {
  metricGrid.innerHTML = "";
  state.metrics.forEach((metric) => {
    const card = createMetricCard(metric);
    card.classList.add("is-entering-up");
    metricGrid.appendChild(card);
  });

  requestAnimationFrame(() => {
    state.metrics.forEach((metric) => {
      const card = metricGrid.querySelector(`[data-id="${metric.id}"]`);
      const valueEl = card.querySelector('[data-role="value"]');
      animateNumber(valueEl, 0, metric.value, metric.decimals, 900);
      renderSparkline(metric);
    });
  });
}

function getNiceStep(range, tickCount = 4) {
  const rough = range / tickCount;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const normalized = rough / magnitude;
  let nice;

  if (normalized <= 1) {
    nice = 1;
  } else if (normalized <= 2) {
    nice = 2;
  } else if (normalized <= 2.5) {
    nice = 2.5;
  } else if (normalized <= 5) {
    nice = 5;
  } else {
    nice = 10;
  }

  return nice * magnitude;
}

function formatAxisValue(value) {
  if (Math.abs(value) >= 10000) {
    const scaled = value / 10000;
    return `${Number.isInteger(scaled) ? scaled : scaled.toFixed(1)}万`;
  }
  return formatNumber(Math.round(value), 0);
}

function estimateLabelWidth(text) {
  let width = 0;

  for (const char of text) {
    if (char === "," || char === ".") {
      width += 1.6;
    } else if (char === "-") {
      width += 2.8;
    } else {
      width += 3.22;
    }
  }

  return width;
}

function buildChartSvg(metric, mode, animate) {
  const { labels, values } = getChartData(metric, mode);
  const width = 420;
  const height = 132;
  const left = 44;
  const right = 412;
  const top = 22;
  const bottom = 104;

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const rawRange = rawMax - rawMin || Math.max(rawMax * 0.1, 1);
  const tickStep = getNiceStep(rawRange * 1.1, 4);
  const min = mode === "day" ? Math.max(0, Math.floor((rawMin - rawRange * 0.12) / tickStep) * tickStep) : 0;
  const max = Math.ceil((rawMax + rawRange * 0.04) / tickStep) * tickStep;
  const range = max - min || 1;

  const points = values.map((value, index) => ({
    x: left + (index / Math.max(values.length - 1, 1)) * (right - left),
    y: bottom - ((value - min) / range) * (bottom - top),
  }));

  const linePath = buildPolylinePath(points);
  const last = points[points.length - 1];

  const axisIntervalCount = mode === "day" ? 6 : 4;
  const axisTicks = Array.from({ length: axisIntervalCount + 1 }, (_, tickIndex) => {
    const position = tickIndex / axisIntervalCount;
    return {
      x: left + position * (right - left),
      index: Math.round(position * (labels.length - 1)),
      anchor: tickIndex === 0 ? "start" : tickIndex === axisIntervalCount ? "end" : "middle",
    };
  });

  const xAxis = axisTicks
    .map(({ x, index, anchor }) => {
      const label = mode === "day" ? labels[index] : labels[index].slice(0, 2);
      return `
        <line class="chart-grid-line is-vertical" x1="${x.toFixed(1)}" y1="${top}" x2="${x.toFixed(1)}" y2="${bottom}" />
        <line class="chart-axis-tick" x1="${x.toFixed(1)}" y1="${bottom}" x2="${x.toFixed(1)}" y2="${bottom + 3}" />
        <text class="chart-axis-label" x="${x.toFixed(1)}" y="124" text-anchor="${anchor}">${label}</text>
      `;
    })
    .join("");

  const yTicks = [];
  for (let value = min; value <= max + tickStep * 0.001; value += tickStep) {
    yTicks.push(Number(value.toFixed(10)));
  }

  const yAxis = yTicks
    .map((value) => {
      const y = bottom - ((value - min) / range) * (bottom - top);
      return `
        <line class="chart-grid-line" x1="${left}" y1="${y.toFixed(1)}" x2="${right}" y2="${y.toFixed(1)}" />
        <line class="chart-axis-tick" x1="${left - 3}" y1="${y.toFixed(1)}" x2="${left}" y2="${y.toFixed(1)}" />
        <text class="chart-y-label" x="${left - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end">${formatAxisValue(value)}</text>
      `;
    })
    .join("");

  const labelOrder = [points.length - 1, ...points.slice(0, -1).map((_, index) => index)];
  const placedBoxes = [];
  const placedLabels = [];

  labelOrder.forEach((index) => {
    const point = points[index];
    const text = formatNumber(values[index], metric.decimals);
    const anchor = index === 0 ? "start" : index === points.length - 1 ? "end" : "middle";
    const width = estimateLabelWidth(text);
    const left = anchor === "start" ? point.x : anchor === "end" ? point.x - width : point.x - width / 2;
    const offsets = index % 2 === 0 ? [4, 15] : [15, 4];

    for (const offset of offsets) {
      const top = point.y - offset - 7;
      const box = { left, right: left + width, top, bottom: top + 8.05 };
      const overlaps = placedBoxes.some(
        (placed) =>
          box.left < placed.right + 1 &&
          box.right + 1 > placed.left &&
          box.top < placed.bottom + 0.5 &&
          box.bottom + 0.5 > placed.top,
      );

      if (top >= 1 && !overlaps) {
        placedBoxes.push(box);
        placedLabels.push({ index, point, text, anchor, offset });
        break;
      }
    }
  });

  placedLabels.sort((a, b) => a.index - b.index);

  const valueLabels = placedLabels
    .map(({ index, point, text, anchor, offset }) => {
      const pointProgress = (index / Math.max(points.length - 1, 1)).toFixed(4);
      return `<text class="chart-value-label ${animate ? "is-animated" : ""}" style="--point-progress:${pointProgress}" x="${point.x.toFixed(1)}" y="${(point.y - offset).toFixed(1)}" text-anchor="${anchor}">${text}</text>`;
    })
    .join("");

  const pointDots = points
    .map(
      (point, index) => {
        const pointProgress = (index / Math.max(points.length - 1, 1)).toFixed(4);
        return `<circle class="chart-point ${index === points.length - 1 ? "is-last" : ""} ${animate ? "is-animated" : ""}" style="--point-progress:${pointProgress}" cx="${point.x.toFixed(2)}" cy="${point.y.toFixed(2)}" r="${index === points.length - 1 ? 2.1 : 1.4}"><title>${labels[index]} · ${formatNumber(values[index], metric.decimals)}${metric.unit}</title></circle>`;
      },
    )
    .join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="${metric.chartLabel}趋势图">
      ${yAxis}
      ${xAxis}
      <line class="chart-axis-line" x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" />
      <line class="chart-axis-line" x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" />
      <path class="chart-line ${animate ? "is-animated" : ""}" d="${linePath}" pathLength="1" />
      <circle class="chart-endpoint-halo" cx="${last.x.toFixed(2)}" cy="${last.y.toFixed(2)}" r="5" />
      ${pointDots}
      ${valueLabels}
    </svg>
  `;
}

function renderCharts(mode = state.mode, animate = true, initial = false) {
  chartGrid.innerHTML = "";

  state.metrics.forEach((metric) => {
    const card = document.createElement("article");
    card.className = `chart-card ${initial ? "is-entering-up" : "no-entry"}`;
    card.innerHTML = `
      <div class="chart-head">
        <div class="chart-title">
          <span class="chart-title-dot" aria-hidden="true"></span>
          <span>${metric.chartLabel}</span>
        </div>
        <span class="chart-current">${metric.prefix}${formatNumber(metric.value, metric.decimals)}${metric.unit ? `<span class="chart-current-unit">${metric.unit}</span>` : ""}</span>
      </div>
      <div class="chart-svg-wrap">
        ${buildChartSvg(metric, mode, animate)}
      </div>
    `;
    chartGrid.appendChild(card);
  });
}

function updateClock() {
  const now = new Date();
  currentDate.textContent = formatDate(now);
  currentTime.textContent = formatClock(now);
}

function updateTimestamp() {
  lastUpdated.textContent = formatClock(new Date());
}

function restartRefreshMeter() {
  refreshProgress.style.animation = "none";
  void refreshProgress.offsetWidth;
  refreshProgress.style.animation = "";
}

function updateFullscreenButton() {
  const isFullscreen = Boolean(document.fullscreenElement);
  const label = isFullscreen ? "退出全屏" : "全屏显示";
  fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
  fullscreenButton.setAttribute("aria-label", label);
  fullscreenButton.title = label;
  fitScreen();
}

function toggleFullscreen() {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  } else {
    document.documentElement.requestFullscreen().catch(() => {});
  }
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function refreshMetrics() {
  if (state.swapping || metricGrid.children.length === 0) {
    return;
  }

  state.swapping = true;
  const cards = [...metricGrid.querySelectorAll(".metric-card")];
  cards.forEach((card) => {
    card.classList.remove("is-entering-up");
    card.classList.add("is-leaving-up");
  });

  const previousValues = state.metrics.map((metric) => {
    const previous = metric.value;
    const increment =
      metric.decimals > 0
        ? Math.round(randomBetween(metric.stepMin, metric.stepMax) * 100) / 100
        : Math.round(randomBetween(metric.stepMin, metric.stepMax));

    metric.value = Math.round((previous + increment) * 100) / 100;
    metric.spark[metric.spark.length - 1] += Math.max(0.5, Math.min(4, increment / Math.max(previous * 0.01, 1)));
    return previous;
  });

  updateTimestamp();
  restartRefreshMeter();

  window.setTimeout(() => {
    state.metrics.forEach((metric, index) => {
      const card = metricGrid.querySelector(`[data-id="${metric.id}"]`);
      if (!card) {
        return;
      }

      const valueEl = card.querySelector('[data-role="value"]');
      card.classList.remove("is-leaving-up");
      void card.offsetWidth;
      card.classList.add("is-entering-up");
      window.setTimeout(() => card.classList.remove("is-entering-up"), 620);

      animateNumber(valueEl, previousValues[index], metric.value, metric.decimals, 620);
      updateDelta(card, metric);
      renderSparkline(metric);
    });

    renderCharts(state.mode, false, false);
    window.setTimeout(() => {
      state.swapping = false;
    }, 620);
  }, SWAP_OUT_DURATION);
}

function switchMode(mode) {
  if (state.mode === mode) {
    return;
  }

  state.mode = mode;
  document.querySelectorAll(".mode-button").forEach((button) => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  rangeHint.textContent = mode === "day" ? "近 30 日变化趋势" : "今日 08:00–24:00 变化趋势";
  renderCharts(mode, true, false);
}

function startDashboard() {
  fitScreen();
  updateClock();
  updateTimestamp();

  window.addEventListener("resize", fitScreen);
  fullscreenButton.disabled = !document.fullscreenEnabled;
  fullscreenButton.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", updateFullscreenButton);
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.addEventListener("click", () => switchMode(button.dataset.mode));
  });

  window.setInterval(updateClock, 1000);
  window.setInterval(refreshMetrics, REFRESH_INTERVAL);
  window.setTimeout(() => {
    renderMetrics();
    renderCharts("day", true, true);
  }, ENTRANCE_DELAY);
  if (isLocalPreview) {
    startHotReload();
  }
}

async function getAssetVersion() {
  const versions = await Promise.all(
    HOT_RELOAD_FILES.map(async (file) => {
      const response = await fetch(`${file}?watch=${Date.now()}`, { method: "HEAD", cache: "no-store" });
      return `${file}:${response.headers.get("last-modified") || response.headers.get("etag") || response.headers.get("content-length")}`;
    }),
  );
  return versions.join("|");
}

function startHotReload() {
  let previousVersion = null;

  async function checkForChanges() {
    try {
      const currentVersion = await getAssetVersion();
      if (previousVersion !== null && currentVersion !== previousVersion) {
        window.location.reload();
        return;
      }
      previousVersion = currentVersion;
    } catch {
      // Keep polling while the local preview server is temporarily unavailable.
    }
    window.setTimeout(checkForChanges, 1000);
  }

  checkForChanges();
}

startDashboard();
