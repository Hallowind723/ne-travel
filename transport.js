"use strict";

const TRANSPORT_MODES = {
  driving: { label: "驾车／包车参考", type: "map", plugin: "Driving" },
  transfer: { label: "公交／地铁", type: "map", plugin: "Transfer" },
  walking: { label: "步行", type: "map", plugin: "Walking" },
  riding: { label: "骑行", type: "map", plugin: "Riding" },
  flight: { label: "飞机（人工班次）", type: "manual" },
  train: { label: "火车（人工班次）", type: "manual" },
  coach: { label: "客运（人工班次）", type: "manual" }
};

const TRANSPORT_HUBS = [
  { id: "can-airport", name: "广州白云国际机场", city: "广州市" },
  { id: "can-south", name: "广州南站", city: "广州市" },
  { id: "hrb-airport", name: "哈尔滨太平国际机场", city: "哈尔滨市" },
  { id: "hrb-station", name: "哈尔滨站", city: "哈尔滨市" },
  { id: "hrb-west", name: "哈尔滨西站", city: "哈尔滨市" },
  { id: "yabuli-west", name: "亚布力西站", city: "哈尔滨市" },
  { id: "qiqihar-station", name: "齐齐哈尔站", city: "齐齐哈尔市" },
  { id: "mudanjiang-station", name: "牡丹江站", city: "牡丹江市" },
  { id: "mohe-airport", name: "漠河古莲机场", city: "大兴安岭地区" },
  { id: "mohe-station", name: "漠河站", city: "大兴安岭地区" },
  { id: "changchun-station", name: "长春站", city: "长春市" },
  { id: "changchun-airport", name: "长春龙嘉国际机场", city: "长春市" },
  { id: "jilin-station", name: "吉林站", city: "吉林市" },
  { id: "changbai-station", name: "长白山站", city: "延边朝鲜族自治州" },
  { id: "changbai-airport", name: "长白山机场", city: "白山市" },
  { id: "shenyang-station", name: "沈阳站", city: "沈阳市" },
  { id: "shenyang-north", name: "沈阳北站", city: "沈阳市" },
  { id: "shenyang-airport", name: "沈阳桃仙国际机场", city: "沈阳市" }
];

const TRANSPORT_GUIDES = [
  { title: "飞机", text: "适合广州往返东北及长距离跨城。这里只记录你查到的航班和时间，不显示实时票价、余票或航路。", mode: "flight" },
  { title: "火车", text: "适合哈尔滨、长春、沈阳等铁路城市，以及部分延伸目的地。车站与景区之间仍需另算接驳。", mode: "train" },
  { title: "驾车／包车", text: "适合景区分散、六人同行或公共交通不便的路段。结果为道路参考，冬季仍需核实路况与营运资质。", mode: "driving" },
  { title: "公交／地铁", text: "主要适合城市内部。跨城无结果时不会被自动替换，请改用火车、客运或驾车参考。", mode: "transfer" },
  { title: "步行与骑行", text: "适合短距离接驳。服务可能对距离和区域有限制，冬季还要考虑积雪、结冰与体感温度。", mode: "walking" }
];

let transportInitialized = false;
let transportView = "quick";
let transportActiveService = null;
let transportManualOverlays = [];
let transportLastResult = null;
let transportQuerying = false;
const resolvedTransportHubs = new Map();

function transportModeLabel(mode) {
  return TRANSPORT_MODES[mode]?.label || "未选择方式";
}

function transportFormatDistance(meters) {
  if (!Number.isFinite(meters) || meters < 0) return "距离待核实";
  if (meters < 1000) return `${Math.round(meters)}米`;
  return `${(meters / 1000).toFixed(meters >= 10000 ? 1 : 2)}公里`;
}

function transportFormatDuration(minutes) {
  if (!Number.isFinite(minutes) || minutes < 0) return "时间待补充";
  if (minutes === 0) return "0分钟";
  const rounded = Math.max(1, Math.round(minutes));
  if (rounded < 60) return `约${rounded}分钟`;
  const hours = Math.floor(rounded / 60);
  const rest = rounded % 60;
  return `约${hours}小时${rest ? `${rest}分钟` : ""}`;
}

function transportNormalizeEndpoint(endpoint) {
  const lat = Number(endpoint?.lat);
  const lng = Number(endpoint?.lng);
  const name = typeof endpoint?.name === "string" ? endpoint.name.trim().slice(0, 120) : "";
  if (!name || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    throw new Error("交通端点格式无效");
  }
  return {
    refType: typeof endpoint.refType === "string" ? endpoint.refType.slice(0, 20) : "saved",
    refId: typeof endpoint.refId === "string" ? endpoint.refId.slice(0, 140) : "",
    name,
    city: typeof endpoint.city === "string" ? endpoint.city.slice(0, 100) : "",
    province: typeof endpoint.province === "string" ? endpoint.province.slice(0, 100) : "",
    lat,
    lng,
    coordSystem: "gcj02"
  };
}

function normalizeTransportState(source) {
  if (source.transportPlans !== undefined && !Array.isArray(source.transportPlans)) throw new Error("交通方案格式无效");
  const input = Array.isArray(source.transportPlans) ? source.transportPlans : [];
  if (input.length > 300) throw new Error("交通段数量超出限制");
  const ids = new Set();
  const plans = input.map((plan) => {
    if (typeof plan.id !== "string" || !/^transport-[A-Za-z0-9-]+$/.test(plan.id) || ids.has(plan.id)) throw new Error("交通段编号无效或重复");
    if (!TRANSPORT_MODES[plan.mode]) throw new Error("交通方式不受支持");
    ids.add(plan.id);
    const distanceM = plan.distanceM === null || plan.distanceM === undefined ? null : Number(plan.distanceM);
    const durationMin = plan.durationMin === null || plan.durationMin === undefined ? null : Number(plan.durationMin);
    const transfers = plan.transfers === null || plan.transfers === undefined ? null : Number(plan.transfers);
    if ((distanceM !== null && (!Number.isFinite(distanceM) || distanceM < 0)) || (durationMin !== null && (!Number.isFinite(durationMin) || durationMin < 0)) || (transfers !== null && (!Number.isFinite(transfers) || transfers < 0))) {
      throw new Error("交通结果数值无效");
    }
    const status = ["unplanned", "calculated", "manual", "same"].includes(plan.status) ? plan.status : "unplanned";
    return {
      id: plan.id,
      source: plan.source === "custom-route" ? "custom-route" : "quick",
      from: transportNormalizeEndpoint(plan.from),
      to: transportNormalizeEndpoint(plan.to),
      mode: plan.mode,
      status,
      distanceM,
      durationMin,
      transfers,
      serviceNo: typeof plan.serviceNo === "string" ? plan.serviceNo.slice(0, 100) : "",
      departure: typeof plan.departure === "string" ? plan.departure.slice(0, 40) : "",
      arrival: typeof plan.arrival === "string" ? plan.arrival.slice(0, 40) : "",
      notes: typeof plan.notes === "string" ? plan.notes.slice(0, 800) : "",
      updatedAt: typeof plan.updatedAt === "string" ? plan.updatedAt.slice(0, 50) : ""
    };
  });
  return {
    plans,
    routeSignature: typeof source.transportRouteSignature === "string" ? source.transportRouteSignature.slice(0, 30000) : ""
  };
}

function transportEndpointFromPoi(poi) {
  const position = getPoiPosition(poi);
  return {
    refType: poi.kind === "custom" ? "custom" : "poi",
    refId: poi.id,
    name: poi.name,
    city: poi.city || "",
    province: poi.province || "",
    lat: position.lat,
    lng: position.lng,
    coordSystem: "gcj02"
  };
}

function transportCurrentRouteSignature() {
  return JSON.stringify(state.routeStops.map((stop) => [stop.uid, stop.poiId]));
}

function transportPopulateEndpoints() {
  const origin = $("#transportOrigin");
  const destination = $("#transportDestination");
  if (!origin || !destination) return;
  const previous = [origin.value, destination.value];
  const hubOptions = TRANSPORT_HUBS.map((hub) => `<option value="hub:${hub.id}">${escapeHtml(hub.name)} · ${escapeHtml(hub.city)}</option>`).join("");
  const baseOptions = POIS.map((poi) => `<option value="poi:${escapeHtml(poi.id)}">${escapeHtml(poi.name)} · ${escapeHtml(poi.city)}</option>`).join("");
  const customOptions = state.customPois.map((poi) => `<option value="poi:${escapeHtml(poi.id)}">${escapeHtml(poi.name)} · 自定义点</option>`).join("");
  const html = `<optgroup label="常用机场与车站（首次使用经高德定位）">${hubOptions}</optgroup><optgroup label="现有城市与景点">${baseOptions}</optgroup>${customOptions ? `<optgroup label="我的自定义点">${customOptions}</optgroup>` : ""}`;
  origin.innerHTML = html;
  destination.innerHTML = html;
  origin.value = previous[0] && origin.querySelector(`option[value="${CSS.escape(previous[0])}"]`) ? previous[0] : "hub:can-airport";
  destination.value = previous[1] && destination.querySelector(`option[value="${CSS.escape(previous[1])}"]`) ? previous[1] : "hub:hrb-airport";
}

async function resolveTransportEndpoint(value) {
  const [type, ...rest] = value.split(":");
  const id = rest.join(":");
  if (type === "poi") {
    const poi = findPoi(id);
    if (!poi) throw new Error("所选地点已不存在，请重新选择");
    return transportEndpointFromPoi(poi);
  }
  const hub = TRANSPORT_HUBS.find((item) => item.id === id);
  if (!hub) throw new Error("未知交通枢纽");
  if (resolvedTransportHubs.has(id)) return resolvedTransportHubs.get(id);
  setTransportStatus(`正在通过高德核对${hub.name}的位置…`);
  const results = await searchAmapPois(hub.name);
  if (!results.length) throw new Error(`未找到${hub.name}，可通过地图搜索新增为自定义点`);
  const match = results.find((result) => result.name === hub.name) || results.find((result) => result.name.includes(hub.name) || hub.name.includes(result.name)) || results[0];
  const endpoint = {
    refType: "hub",
    refId: hub.id,
    name: match.name,
    city: match.city || hub.city,
    province: match.province || "",
    lat: match.lat,
    lng: match.lng,
    coordSystem: "gcj02"
  };
  resolvedTransportHubs.set(id, endpoint);
  return endpoint;
}

function transportSameEndpoints(from, to) {
  if (from.refType === to.refType && from.refId && from.refId === to.refId) return true;
  return Math.abs(from.lat - to.lat) < 0.000001 && Math.abs(from.lng - to.lng) < 0.000001;
}

function transportStraightLineMeters(from, to) {
  const toRadians = (value) => value * Math.PI / 180;
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);
  const deltaLat = lat2 - lat1;
  const deltaLng = toRadians(to.lng - from.lng);
  const value = Math.sin(deltaLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function transportNewPlan(from, to, mode, source = "quick") {
  const same = transportSameEndpoints(from, to);
  return {
    id: newId("transport"),
    source,
    from,
    to,
    mode,
    status: same ? "same" : "unplanned",
    distanceM: same ? 0 : null,
    durationMin: same ? 0 : null,
    transfers: same ? 0 : null,
    serviceNo: "",
    departure: "",
    arrival: "",
    notes: "",
    updatedAt: ""
  };
}

function setTransportStatus(message, error = false) {
  const status = $("#transportStatus");
  if (!status) return;
  status.textContent = message;
  status.classList.toggle("error", Boolean(error));
  status.hidden = !message;
}

function clearTransportArtifacts() {
  if (transportActiveService) {
    try {
      if (typeof transportActiveService.clear === "function") transportActiveService.clear();
    } catch (error) {}
  }
  transportActiveService = null;
  if (map && transportManualOverlays.length) map.remove(transportManualOverlays);
  transportManualOverlays = [];
  const panel = $("#transportRoutePanel");
  if (panel) panel.innerHTML = "";
}

function showTransportManualEndpoints(plan) {
  clearTransportArtifacts();
  if (!map || typeof AMap === "undefined") return;
  [plan.from, plan.to].forEach((endpoint, index) => {
    const marker = new AMap.Marker({
      position: [endpoint.lng, endpoint.lat],
      content: `<span class="transport-endpoint-marker">${index === 0 ? "起" : "终"}</span>`,
      anchor: "bottom-center",
      title: endpoint.name,
      zIndex: 150
    });
    transportManualOverlays.push(marker);
  });
  map.add(transportManualOverlays);
  map.setFitView(transportManualOverlays, false, [60, 60, 60, 60], 8);
}

function transportManualDuration(departure, arrival) {
  if (!departure || !arrival) return { duration: null, error: "" };
  const start = new Date(departure).getTime();
  const end = new Date(arrival).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end)) return { duration: null, error: "时间格式无效" };
  if (end <= start) return { duration: null, error: "到达时间必须晚于出发时间" };
  return { duration: (end - start) / 60000, error: "" };
}

function transportExtractSummary(mode, result) {
  if (mode === "transfer") {
    const plan = result.plans?.[0];
    if (!plan) throw new Error("没有可用公交方案");
    const distanceM = Number(plan.distance);
    const durationMin = Number(plan.time) / 60;
    const segments = Array.isArray(plan.transits) ? plan.transits.length : 0;
    const transfers = Number.isFinite(Number(plan.transfers)) ? Number(plan.transfers) : Math.max(0, segments - 1);
    return { distanceM, durationMin, transfers };
  }
  const route = result.routes?.[0];
  if (!route) throw new Error("没有可用路线方案");
  return { distanceM: Number(route.distance), durationMin: Number(route.time) / 60, transfers: null };
}

function queryTransportRoute(plan) {
  return new Promise((resolve, reject) => {
    const mode = TRANSPORT_MODES[plan.mode];
    if (!map || typeof AMap === "undefined" || !mode || mode.type !== "map") {
      reject(new Error("地图或交通方式不可用"));
      return;
    }
    let settled = false;
    let service = null;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error("路线查询超时，请稍后重试"));
    }, 20000);
    AMap.plugin(`AMap.${mode.plugin}`, () => {
      if (settled) return;
      try {
        const options = { map, panel: $("#transportRoutePanel") };
        if (plan.mode === "driving") options.policy = 0;
        if (plan.mode === "transfer") {
          options.city = plan.from.city || "全国";
          if (plan.to.city && plan.to.city !== plan.from.city) options.cityd = plan.to.city;
          options.policy = 0;
        }
        service = new AMap[mode.plugin](options);
        transportActiveService = service;
        service.search([plan.from.lng, plan.from.lat], [plan.to.lng, plan.to.lat], (status, result) => {
          if (settled) return;
          clearTimeout(timer);
          settled = true;
          if (status === "no_data") {
            reject(new Error(plan.mode === "transfer" ? "未找到公交方案；跨城路段请改用火车、客运或驾车参考" : "未找到该方式的路线，可更换交通方式"));
            return;
          }
          if (status !== "complete") {
            reject(new Error("高德路线查询失败，请稍后重试"));
            return;
          }
          try {
            resolve(transportExtractSummary(plan.mode, result));
          } catch (error) {
            reject(error);
          }
        });
      } catch (error) {
        clearTimeout(timer);
        settled = true;
        reject(error);
      }
    });
  });
}

function renderTransportResult(plan) {
  const transferText = plan.mode === "transfer" && Number.isFinite(plan.transfers) ? `<div><dt>换乘</dt><dd>${plan.transfers}次</dd></div>` : "";
  $("#transportResult").innerHTML = `<div class="transport-result-title"><strong>${escapeHtml(plan.from.name)} → ${escapeHtml(plan.to.name)}</strong><span class="tag">${escapeHtml(transportModeLabel(plan.mode))}</span></div><dl class="transport-metrics"><div><dt>距离</dt><dd>${transportFormatDistance(plan.distanceM)}</dd></div><div><dt>参考耗时</dt><dd>${transportFormatDuration(plan.durationMin)}</dd></div>${transferText}</dl><p>地图结果为本次查询参考，不含等候、候车、游览或额外接驳，也不代表2027年实际情况。</p>`;
  $("#transportResult").hidden = false;
}

async function executeTransportQuery(plan, savedId = null) {
  if (transportQuerying) return;
  if (plan.status === "same") {
    setTransportStatus("同一起终点，无需交通查询");
    renderTransportResult(plan);
    return;
  }
  const crossCity = (plan.from.city && plan.to.city && plan.from.city !== plan.to.city) || transportStraightLineMeters(plan.from, plan.to) > 100000;
  if (plan.mode === "transfer" && crossCity) {
    clearTransportArtifacts();
    $("#transportResult").hidden = true;
    $("#transportSaveQuickBtn").hidden = true;
    setTransportStatus("公交／地铁仅用于同城路段；跨城火车请人工记录班次，也可查询驾车道路作参考", true);
    return;
  }
  if (TRANSPORT_MODES[plan.mode]?.type === "manual") {
    showTransportManualEndpoints(plan);
    renderTransportResult(plan);
    setTransportStatus("这是人工班次记录，不绘制虚假航路或铁路线，也不提供实时票价和余票");
    return;
  }
  transportQuerying = true;
  $("#transportQueryBtn").disabled = true;
  transportLastResult = null;
  $("#transportSaveQuickBtn").hidden = true;
  clearTransportArtifacts();
  $("#transportResult").hidden = true;
  $("#transportRoutePanel").innerHTML = "";
  setTransportStatus("正在向高德查询真实路线…");
  try {
    const summary = await queryTransportRoute(plan);
    if (!Number.isFinite(summary.distanceM) || !Number.isFinite(summary.durationMin)) throw new Error("路线结果缺少距离或时间");
    const updated = { ...plan, ...summary, status: "calculated", updatedAt: new Date().toISOString() };
    if (savedId) {
      const index = state.transportPlans.findIndex((item) => item.id === savedId);
      if (index >= 0) {
        state.transportPlans[index] = updated;
        saveState();
        renderTransportPlans();
      }
    } else {
      transportLastResult = updated;
      $("#transportSaveQuickBtn").hidden = false;
    }
    renderTransportResult(updated);
    setTransportStatus("路线查询完成；可在下方查看高德分段结果");
  } catch (error) {
    clearTransportArtifacts();
    setTransportStatus(error.message || "路线查询失败", true);
  } finally {
    transportQuerying = false;
    $("#transportQueryBtn").disabled = false;
  }
}

async function buildQuickPlan() {
  const [from, to] = await Promise.all([
    resolveTransportEndpoint($("#transportOrigin").value),
    resolveTransportEndpoint($("#transportDestination").value)
  ]);
  return transportNewPlan(from, to, $("#transportMode").value, "quick");
}

async function handleTransportSubmit(event) {
  event.preventDefault();
  if (transportQuerying) return;
  transportLastResult = null;
  $("#transportSaveQuickBtn").hidden = true;
  $("#transportResult").hidden = true;
  try {
    const plan = await buildQuickPlan();
    if (TRANSPORT_MODES[plan.mode].type === "manual") {
      plan.serviceNo = $("#transportServiceNo").value.trim();
      plan.departure = $("#transportDeparture").value;
      plan.arrival = $("#transportArrival").value;
      plan.notes = $("#transportNotes").value.trim();
      const result = transportManualDuration(plan.departure, plan.arrival);
      if (result.error) {
        setTransportStatus(result.error, true);
        return;
      }
      plan.durationMin = result.duration;
      plan.status = plan.serviceNo || result.duration !== null || plan.notes ? "manual" : "unplanned";
      plan.updatedAt = new Date().toISOString();
      state.transportPlans.push(plan);
      saveState();
      renderTransportPlans();
      showTransportManualEndpoints(plan);
      renderTransportResult(plan);
      setTransportStatus("人工交通段已保存；班次和时间需要另行核实");
      showToast("已加入交通清单");
      return;
    }
    await executeTransportQuery(plan);
  } catch (error) {
    setTransportStatus(error.message || "无法建立交通查询", true);
  }
}

function renderTransportPlans() {
  const list = $("#transportPlanList");
  if (!list) return;
  const plans = state.transportPlans;
  const known = plans.filter((plan) => plan.distanceM !== null || plan.durationMin !== null).length;
  const distanceValues = plans.map((plan) => plan.distanceM).filter((value) => Number.isFinite(value));
  const durationValues = plans.map((plan) => plan.durationMin).filter((value) => Number.isFinite(value));
  const distanceTotal = distanceValues.length ? distanceValues.reduce((sum, value) => sum + value, 0) : null;
  const durationTotal = durationValues.length ? durationValues.reduce((sum, value) => sum + value, 0) : null;
  $("#transportPlanCount").textContent = `${plans.length}段`;
  $("#transportPlanSummary").innerHTML = plans.length ? `<strong>${plans.length}个交通段</strong><span>已有距离或时间：${known}/${plans.length}段</span><span>已知距离合计：${distanceTotal === null ? "待补充" : transportFormatDistance(distanceTotal)}</span><span>已知历时合计：${durationTotal === null ? "待补充" : transportFormatDuration(durationTotal)}</span><small>合计不包含未知路段，也不是门到门总时间。</small>` : "";
  list.innerHTML = plans.length ? plans.map((plan, index) => {
    const same = plan.status === "same";
    const modeOptions = Object.entries(TRANSPORT_MODES).map(([id, mode]) => `<option value="${id}" ${plan.mode === id ? "selected" : ""}>${mode.label}</option>`).join("");
    const transfers = plan.mode === "transfer" && Number.isFinite(plan.transfers) ? ` · 换乘${plan.transfers}次` : "";
    const statusLabel = same ? "同站" : plan.status === "calculated" ? "已查询" : plan.status === "manual" ? "人工记录" : "待规划";
    const manualFields = TRANSPORT_MODES[plan.mode].type === "manual" ? `<div class="transport-manual-grid"><label>班次／航班／车次<input class="input" data-manual-field="serviceNo" maxlength="100" value="${escapeHtml(plan.serviceNo)}"></label><label>出发时间<input class="input" type="datetime-local" data-manual-field="departure" value="${escapeHtml(plan.departure)}"></label><label>到达时间<input class="input" type="datetime-local" data-manual-field="arrival" value="${escapeHtml(plan.arrival)}"></label><label>备注<input class="input" data-manual-field="notes" maxlength="800" value="${escapeHtml(plan.notes)}"></label><button class="button small" data-transport-action="save-manual" data-id="${plan.id}">保存班次记录</button></div>` : "";
    return `<article class="transport-plan-card" data-plan-id="${plan.id}"><div class="transport-plan-head"><span class="transport-leg-number">${index + 1}</span><div><strong>${escapeHtml(plan.from.name)} → ${escapeHtml(plan.to.name)}</strong><p>${escapeHtml(transportModeLabel(plan.mode))} · ${statusLabel}</p></div></div><div class="transport-plan-metrics"><span>${transportFormatDistance(plan.distanceM)}</span><span>${transportFormatDuration(plan.durationMin)}${transfers}</span></div><div class="transport-plan-controls"><select class="select" data-transport-mode="${plan.id}" ${same ? "disabled" : ""} aria-label="第${index + 1}段交通方式">${modeOptions}</select><button class="button small primary" data-transport-action="query" data-id="${plan.id}" ${same ? "disabled" : ""}>${TRANSPORT_MODES[plan.mode].type === "manual" ? "定位端点" : "查询／重算"}</button><button class="button small danger" data-transport-action="remove" data-id="${plan.id}" aria-label="移除第${index + 1}个交通段">×</button></div>${manualFields}${plan.notes && TRANSPORT_MODES[plan.mode].type !== "manual" ? `<p class="transport-plan-note">${escapeHtml(plan.notes)}</p>` : ""}</article>`;
  }).join("") : `<div class="empty-state"><strong>还没有交通段</strong>在快速查询中保存一段，或同步“我的路线”的相邻站点。</div>`;
  renderTransportRouteState();
}

function renderTransportRouteState() {
  const element = $("#transportRouteSyncState");
  if (!element) return;
  if (!state.transportRouteSignature) {
    element.textContent = `当前“我的路线”有${Math.max(0, state.routeStops.length - 1)}个相邻路段可供同步`;
    element.className = "transport-sync-state";
    return;
  }
  const stale = state.transportRouteSignature !== transportCurrentRouteSignature();
  element.textContent = stale ? "“我的路线”已变化；现有交通段未自动改写，需要时请重新同步" : "交通段对应当前“我的路线”快照";
  element.className = `transport-sync-state${stale ? " warning" : ""}`;
}

function syncTransportFromRoute() {
  if (state.routeStops.length < 2) {
    showToast("我的路线至少需要两个站点");
    return;
  }
  if (state.transportPlans.length && !window.confirm("重新同步将替换当前交通清单，但不会修改“我的路线”。是否继续？")) return;
  const plans = [];
  for (let index = 0; index < state.routeStops.length - 1; index += 1) {
    const fromPoi = findPoi(state.routeStops[index].poiId);
    const toPoi = findPoi(state.routeStops[index + 1].poiId);
    if (!fromPoi || !toPoi) continue;
    plans.push(transportNewPlan(transportEndpointFromPoi(fromPoi), transportEndpointFromPoi(toPoi), "driving", "custom-route"));
  }
  state.transportPlans = plans;
  state.transportRouteSignature = transportCurrentRouteSignature();
  saveState();
  renderTransportPlans();
  setTransportView("plans");
  showToast(`已生成${plans.length}个交通段`);
}

function transportPlanCard(id) {
  return Array.from(document.querySelectorAll(".transport-plan-card")).find((card) => card.dataset.planId === id);
}

function saveManualTransportPlan(id) {
  const plan = state.transportPlans.find((item) => item.id === id);
  const card = transportPlanCard(id);
  if (!plan || !card) return;
  const value = (field) => card.querySelector(`[data-manual-field="${field}"]`)?.value || "";
  const departure = value("departure");
  const arrival = value("arrival");
  const result = transportManualDuration(departure, arrival);
  if (result.error) {
    setTransportStatus(result.error, true);
    return;
  }
  plan.serviceNo = value("serviceNo").trim();
  plan.departure = departure;
  plan.arrival = arrival;
  plan.notes = value("notes").trim();
  plan.durationMin = result.duration;
  plan.distanceM = null;
  plan.transfers = null;
  plan.status = plan.serviceNo || plan.notes || result.duration !== null ? "manual" : "unplanned";
  plan.updatedAt = new Date().toISOString();
  saveState();
  renderTransportPlans();
  setTransportStatus("人工班次记录已保存");
}

function buildTransportText() {
  if (!state.transportPlans.length) return "";
  const lines = state.transportPlans.map((plan, index) => {
    const transfer = plan.mode === "transfer" && Number.isFinite(plan.transfers) ? `，换乘${plan.transfers}次` : "";
    const service = plan.serviceNo ? `，班次 ${plan.serviceNo}` : "";
    const schedule = plan.departure || plan.arrival ? `，${plan.departure || "时间待定"} → ${plan.arrival || "时间待定"}` : "";
    return `${index + 1}. ${plan.from.name} → ${plan.to.name}\n   ${transportModeLabel(plan.mode)}${service}${schedule}\n   ${transportFormatDistance(plan.distanceM)}，${transportFormatDuration(plan.durationMin)}${transfer}${plan.notes ? `\n   备注：${plan.notes}` : ""}`;
  });
  return `东北旅行交通清单\n\n${lines.join("\n\n")}\n\n地图路线为查询时参考，人工班次不是实时信息；不含等候、候车、游览或额外接驳。`;
}

function copyTransportText() {
  const text = buildTransportText();
  if (!text) { showToast("交通清单还是空的"); return; }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
  textarea.remove();
  if (copied) showToast("交通清单已复制");
  else window.prompt("请手动复制下面的交通清单", text);
}

function setTransportView(view) {
  transportView = ["quick", "plans", "guide"].includes(view) ? view : "quick";
  $$('[data-transport-view]').forEach((button) => button.classList.toggle("active", button.dataset.transportView === transportView));
  ["quick", "plans", "guide"].forEach((name) => {
    $(`#transport-view-${name}`).hidden = name !== transportView;
  });
  if (transportView === "plans") renderTransportPlans();
}

function renderTransportGuide() {
  $("#transportGuide").innerHTML = TRANSPORT_GUIDES.map((guide) => `<article class="transport-guide-card"><strong>${escapeHtml(guide.title)}</strong><p>${escapeHtml(guide.text)}</p><button class="text-button" data-guide-mode="${guide.mode}">用这种方式查询 →</button></article>`).join("");
}

function updateTransportModeFields() {
  const manual = TRANSPORT_MODES[$("#transportMode").value]?.type === "manual";
  $("#transportManualFields").hidden = !manual;
  $("#transportQueryBtn").textContent = manual ? "保存人工交通段" : "查询真实路线";
  $("#transportSaveQuickBtn").hidden = true;
  transportLastResult = null;
  $("#transportResult").hidden = true;
}

function renderTransportState() {
  if (!transportInitialized || !$("#panel-transport")) return;
  transportPopulateEndpoints();
  renderTransportPlans();
}

function initTransport() {
  if (transportInitialized) return;
  transportInitialized = true;
  transportPopulateEndpoints();
  renderTransportGuide();
  renderTransportPlans();
  setTransportView("quick");
  updateTransportModeFields();
  $$('[data-transport-view]').forEach((button) => button.addEventListener("click", () => setTransportView(button.dataset.transportView)));
  $("#transportForm").addEventListener("submit", handleTransportSubmit);
  $("#transportMode").addEventListener("change", updateTransportModeFields);
  $("#transportSwapBtn").addEventListener("click", () => {
    const origin = $("#transportOrigin").value;
    $("#transportOrigin").value = $("#transportDestination").value;
    $("#transportDestination").value = origin;
  });
  $("#transportClearMapBtn").addEventListener("click", () => {
    clearTransportArtifacts();
    $("#transportResult").hidden = true;
    setTransportStatus("已清除交通查询覆盖物，原路线与景点标记未改变");
  });
  $("#transportSaveQuickBtn").addEventListener("click", () => {
    if (!transportLastResult) return;
    state.transportPlans.push({ ...transportLastResult, id: newId("transport") });
    saveState();
    renderTransportPlans();
    $("#transportSaveQuickBtn").hidden = true;
    showToast("已加入交通清单");
  });
  $("#transportSyncBtn").addEventListener("click", syncTransportFromRoute);
  $("#transportOpenPlansBtn").addEventListener("click", () => setTransportView("plans"));
  $("#transportCopyBtn").addEventListener("click", copyTransportText);
  $("#transportClearPlansBtn").addEventListener("click", () => {
    if (!state.transportPlans.length) { showToast("交通清单已经是空的"); return; }
    if (!window.confirm("清空交通清单？这不会修改“我的路线”。")) return;
    state.transportPlans = [];
    state.transportRouteSignature = "";
    saveState();
    renderTransportPlans();
    showToast("交通清单已清空");
  });
  $("#transportPlanList").addEventListener("click", (event) => {
    const target = event.target.closest("[data-transport-action]");
    if (!target) return;
    const plan = state.transportPlans.find((item) => item.id === target.dataset.id);
    if (!plan) return;
    if (target.dataset.transportAction === "query") executeTransportQuery(plan, plan.id);
    if (target.dataset.transportAction === "save-manual") saveManualTransportPlan(plan.id);
    if (target.dataset.transportAction === "remove") {
      state.transportPlans = state.transportPlans.filter((item) => item.id !== plan.id);
      saveState();
      renderTransportPlans();
    }
  });
  $("#transportPlanList").addEventListener("change", (event) => {
    const select = event.target.closest("[data-transport-mode]");
    if (!select) return;
    const plan = state.transportPlans.find((item) => item.id === select.dataset.transportMode);
    if (!plan) return;
    plan.mode = select.value;
    plan.status = "unplanned";
    plan.distanceM = null;
    plan.durationMin = null;
    plan.transfers = null;
    plan.updatedAt = "";
    saveState();
    renderTransportPlans();
  });
  $("#transportGuide").addEventListener("click", (event) => {
    const button = event.target.closest("[data-guide-mode]");
    if (!button) return;
    $("#transportMode").value = button.dataset.guideMode;
    updateTransportModeFields();
    setTransportView("quick");
  });
}
