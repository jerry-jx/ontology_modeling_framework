(function () {
  "use strict";

  var STORE_KEY = "clife-ontology-studio-v02";
  var seed = {
    version: "0.8.0",
    status: "草稿",
    updated: "今天 14:32",
    domain: "C-Life 核心",
    concepts: [
      { id: "CLF-CLS-001", key: "Tenant", name: "平台租户", kind: "Class", domain: "组织治理", description: "在 C-Life 平台内拥有独立数据与资源边界的组织主体。", count: 6, color: "violet" },
      { id: "CLF-CLS-002", key: "ProductModel", name: "产品型号", kind: "Class", domain: "产品定义", description: "由品牌方定义并可量产、接入平台管理的智能产品型号。", count: 42, color: "blue" },
      { id: "CLF-CLS-003", key: "DeviceModel", name: "设备型号", kind: "Class", domain: "产品定义", description: "描述一类具有相同硬件规格、能力集合和协议配置的设备。", count: 68, color: "blue" },
      { id: "CLF-CLS-004", key: "Capability", name: "设备能力", kind: "Class", domain: "设备语义", description: "设备型号可提供的一组可观察属性、可执行动作或事件能力。", count: 27, color: "teal" },
      { id: "CLF-CLS-005", key: "PropertyDefinition", name: "属性定义", kind: "Class", domain: "设备语义", description: "设备能力暴露的数据属性，包含值类型、单位、读写方式和取值约束。", count: 186, color: "teal" },
      { id: "CLF-CLS-006", key: "ActionDefinition", name: "命令定义", kind: "Class", domain: "设备语义", description: "可由用户或服务向设备发出的操作请求及其输入参数。", count: 51, color: "amber" },
      { id: "CLF-CLS-007", key: "EventDefinition", name: "事件定义", kind: "Class", domain: "设备语义", description: "设备或平台产生的事实通知，包含事件类型、载荷结构和版本。", count: 34, color: "amber" },
      { id: "CLF-CLS-008", key: "Device", name: "设备实例", kind: "Class", domain: "设备运行", description: "接入 C-Life 并绑定到产品型号、租户和部署位置的实际设备。", count: 125840, color: "blue" },
      { id: "CLF-CLS-009", key: "Observation", name: "观测记录", kind: "Class", domain: "设备运行", description: "传感器在指定时间针对某个属性产生的观测结果。高频明细存放于时序系统。", count: 9832000, color: "teal" },
      { id: "CLF-CLS-010", key: "Location", name: "部署位置", kind: "Class", domain: "组织治理", description: "设备安装或部署的逻辑位置，例如园区、楼栋、房间或农田地块。", count: 3240, color: "violet" },
      { id: "CLF-CLS-011", key: "FirmwareVersion", name: "固件版本", kind: "Class", domain: "产品交付", description: "可发布到指定设备型号的固件制品及兼容性声明。", count: 213, color: "amber" },
      { id: "CLF-CLS-012", key: "ProtocolBinding", name: "协议绑定", kind: "Class", domain: "数据接入", description: "将语义属性、动作或事件映射到实际协议字段和消息结构。", count: 94, color: "slate" }
    ],
    relations: [
      { source: "Tenant", target: "ProductModel", label: "拥有产品", type: "association" },
      { source: "ProductModel", target: "DeviceModel", label: "定义型号", type: "composition" },
      { source: "DeviceModel", target: "Capability", label: "实现能力", type: "association" },
      { source: "Capability", target: "PropertyDefinition", label: "暴露属性", type: "composition" },
      { source: "Capability", target: "ActionDefinition", label: "支持命令", type: "composition" },
      { source: "Capability", target: "EventDefinition", label: "产生事件", type: "association" },
      { source: "Device", target: "DeviceModel", label: "实例化", type: "association" },
      { source: "Device", target: "Tenant", label: "归属租户", type: "association" },
      { source: "Device", target: "Location", label: "部署于", type: "association" },
      { source: "Observation", target: "Device", label: "由设备产生", type: "association" },
      { source: "Observation", target: "PropertyDefinition", label: "观测属性", type: "association" },
      { source: "DeviceModel", target: "FirmwareVersion", label: "兼容固件", type: "association" },
      { source: "ProtocolBinding", target: "PropertyDefinition", label: "映射属性", type: "mapping" },
      { source: "ProtocolBinding", target: "EventDefinition", label: "映射载荷", type: "mapping" }
    ],
    mappings: [
      { id: "MAP-001", concept: "PropertyDefinition.valueType", source: "iot_device_property.data_type", connector: "IoT Core · PostgreSQL", confidence: 0.98, status: "已确认" },
      { id: "MAP-002", concept: "Device.deviceId", source: "device_registry.device_code", connector: "Device Registry · MySQL", confidence: 0.96, status: "已确认" },
      { id: "MAP-003", concept: "Observation.resultTime", source: "telemetry.timestamp", connector: "Telemetry Hub · TSDB", confidence: 0.91, status: "已确认" },
      { id: "MAP-004", concept: "EventDefinition.eventType", source: "device_event.event_name", connector: "Event Bus · Kafka", confidence: 0.83, status: "待审核" },
      { id: "MAP-005", concept: "Location.locationCode", source: "site_area.area_no", connector: "Site Service · REST API", confidence: 0.72, status: "待审核" }
    ],
    releases: [
      { version: "0.7.0", name: "设备运行模型初始化", date: "2026-11-24 16:20", owner: "示例用户", status: "已发布", changes: "新增设备实例、观测记录及部署位置概念。" },
      { version: "0.6.2", name: "固件兼容关系补充", date: "2026-11-20 10:45", owner: "示例用户", status: "已发布", changes: "补充设备型号与固件版本之间的兼容关系。" },
      { version: "0.6.0", name: "设备能力模型", date: "2026-11-14 13:08", owner: "示例用户", status: "已发布", changes: "建立能力、属性、命令和事件的核心概念。" }
    ]
  };

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function domainPackage(name, prefix, concepts, relations) {
    var model = clone(seed);
    model.version = "0.1.0";
    model.status = "草稿";
    model.updated = "初始化样例";
    model.domain = name;
    model.releases = [];
    concepts.forEach(function (c, index) {
      model.concepts.push({ id: prefix + "-" + String(index + 1).padStart(3, "0"), key: c[0], name: c[1], kind: "Class", domain: name, description: c[2], count: 0, color: c[3] || "teal" });
    });
    relations.forEach(function (r, index) {
      model.relations.push({ id: prefix + "-REL-" + String(index + 1).padStart(3, "0"), source: r[0], target: r[1], label: r[2], type: r[3] || "association" });
    });
    if (name === "数智康养") model.mappings = [
      { id: "HLT-MAP-001", concept: "CareRecipient.recipientId", source: "eldercare_member.member_no", connector: "Care Service · MySQL", confidence: 0.97, status: "已确认" },
      { id: "HLT-MAP-002", concept: "CareVisit.serviceTime", source: "care_order.started_at", connector: "Care Service · REST API", confidence: 0.92, status: "已确认" },
      { id: "HLT-MAP-003", concept: "HealthMeasurement.systolicPressure", source: "health_observation.systolic", connector: "Health Hub · TSDB", confidence: 0.78, status: "待审核" }
    ];
    if (name === "数智农业") model.mappings = [
      { id: "AGR-MAP-001", concept: "FieldPlot.plotCode", source: "farm_plot.plot_code", connector: "Farm Service · PostgreSQL", confidence: 0.96, status: "已确认" },
      { id: "AGR-MAP-002", concept: "CultivationPlan.planId", source: "crop_plan.plan_id", connector: "Agri Service · REST API", confidence: 0.89, status: "已确认" },
      { id: "AGR-MAP-003", concept: "EnvironmentalObservation.soilMoisture", source: "sensor_telemetry.soil_moisture", connector: "Telemetry Hub · TSDB", confidence: 0.73, status: "待审核" }
    ];
    return model;
  }

  function loadWorkspace() {
    var packages = {
      "C-Life 核心": clone(seed),
      "数智康养": domainPackage("数智康养", "CLF-HLT", [
        ["CareOrganization", "照护机构", "提供居家、社区或机构养老服务的组织主体。", "violet"],
        ["CareRecipient", "服务对象", "接受养老照护或健康服务的个人。", "blue"],
        ["CarePlan", "照护计划", "针对服务对象制定的周期性照护目标、任务与安排。", "teal"],
        ["CareService", "照护服务", "由服务人员或设备执行的一项可记录、可评价的服务。", "amber"],
        ["CareVisit", "服务记录", "记录一次上门、巡访或机构内服务的过程与结果。", "amber"],
        ["HealthMeasurement", "健康测量", "血压、血糖、心率等设备或人工采集的健康测量结果。", "teal"]
      ], [
        ["Tenant", "CareOrganization", "管理服务机构"], ["CareOrganization", "CareRecipient", "服务对象"],
        ["CareRecipient", "CarePlan", "关联照护计划"], ["CarePlan", "CareService", "包含服务", "composition"],
        ["CareVisit", "CareRecipient", "服务于"], ["Device", "CareRecipient", "绑定对象设备"],
        ["Observation", "HealthMeasurement", "形成健康测量"]
      ]),
      "数智农业": domainPackage("数智农业", "CLF-AGR", [
        ["Farm", "农场", "经营农业生产活动并管理地块、作物和生产资源的主体。", "violet"],
        ["FieldPlot", "地块", "具有边界、面积和空间位置的农业生产单元。", "blue"],
        ["Crop", "作物", "在地块中种植并按农事周期管理的作物品类。", "teal"],
        ["CultivationPlan", "种植计划", "描述作物、地块、生产周期和关键农事安排的计划。", "amber"],
        ["IrrigationEvent", "灌溉事件", "记录灌溉设备、目标地块、开始结束时间和用水量。", "amber"],
        ["EnvironmentalObservation", "环境观测", "记录土壤、气象或水质传感器产生的环境观测。", "teal"]
      ], [
        ["Tenant", "Farm", "运营农场"], ["Farm", "FieldPlot", "包含地块", "composition"],
        ["FieldPlot", "Crop", "种植作物"], ["FieldPlot", "CultivationPlan", "执行种植计划"],
        ["Device", "FieldPlot", "部署于地块"], ["Observation", "EnvironmentalObservation", "形成环境观测"],
        ["CultivationPlan", "IrrigationEvent", "安排灌溉"]
      ])
    };
    var domain = "C-Life 核心";
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && saved.models && typeof saved.models === "object") {
          Object.keys(saved.models).forEach(function (key) { packages[key] = saved.models[key]; });
          if (packages[saved.domain]) domain = saved.domain;
          return { models: packages, domain: domain };
        }
        if (saved && Array.isArray(saved.concepts)) packages["C-Life 核心"] = saved;
      }
    } catch (e) { console.warn("本地模型读取失败，使用演示数据。", e); }
    return { models: packages, domain: domain };
  }

  var workspace = loadWorkspace();

  var state = {
    packages: workspace.models,
    model: workspace.models[workspace.domain],
    page: "overview",
    selected: "DeviceModel",
    domain: workspace.domain,
    search: "",
    modal: false,
    toast: "",
    toastTimer: null,
    validation: null
  };

  var pages = {
    overview: { title: "语义工作台", subtitle: "领域模型总览" },
    ontology: { title: "本体建模", subtitle: "概念、关系与语义定义" },
    devices: { title: "产品与设备", subtitle: "产品型号、设备能力与运行对象" },
    mappings: { title: "数据映射", subtitle: "本体语义与数据源字段的连接关系" },
    validation: { title: "校验中心", subtitle: "模型质量、引用关系与发布门禁" },
    releases: { title: "版本发布", subtitle: "模型评审、发布与变更记录" }
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function save() {
    state.model.updated = "刚刚";
    state.packages[state.domain] = state.model;
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ domain: state.domain, models: state.packages })); }
    catch (e) { console.warn("浏览器存储不可用。", e); }
  }
  function incrementPatchVersion() {
    var parts = state.model.version.split(".").map(Number);
    while (parts.length < 3) parts.push(0);
    parts[2] = (parts[2] || 0) + 1;
    state.model.version = parts.join(".");
  }
  function markModelChanged() {
    if (state.model.status === "已发布") incrementPatchVersion();
    state.model.status = "草稿";
    state.validation = null;
  }
  function conceptByKey(key) {
    for (var i = 0; i < state.model.concepts.length; i++) {
      if (state.model.concepts[i].key === key) return state.model.concepts[i];
    }
    return null;
  }
  function numberFormat(value) {
    return new Intl.NumberFormat("zh-CN").format(value);
  }
  function icon(name, size) {
    var paths = {
      grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
      box: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"/><path d="m3.5 8.2 8.5 4.9 8.5-4.9M12 13v8"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 17v3h14v-3"/>',
      arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
      chev: '<path d="m9 18 6-6-6-6"/>',
      nodes: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="9" cy="18" r="2"/><path d="m8 7 8 1m-9 6 1-6m2 9 6-7"/>',
      cloud: '<path d="M20 16.5a4.5 4.5 0 0 0-1.6-8.7 6 6 0 0 0-11.7 1.7A3.5 3.5 0 0 0 7 16.5h13Z"/>',
      cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3m6-3v3m-6 16v3m6-3v3M1 9h3m-3 6h3m16-6h3m-3 6h3M10 10h4v4h-4z"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.4.8l-.3 1.8h-2.8L13 18.7a8 8 0 0 1-1.6 0l-.4 1.8H8.2l-.3-1.8a8 8 0 0 1-1.4-.8l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.6l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.4-.8l.3-1.8h2.8l.4 1.8a8 8 0 0 1 1.6 0l.4-1.8h2.8l.3 1.8a8 8 0 0 1 1.4.8l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.6Z"/>'
    };
    return '<svg class="icon" width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.grid) + '</svg>';
  }

  function renderShell() {
    var p = pages[state.page] || pages.overview;
    var nav = [
      ["overview", "概览", "grid"],
      ["ontology", "本体建模", "layers"],
      ["devices", "产品与设备", "box"],
      ["mappings", "数据映射", "link"],
      ["validation", "校验中心", "check"],
      ["releases", "版本发布", "clock"]
    ];
    var navHtml = nav.map(function (item) {
      return '<button class="nav-item ' + (state.page === item[0] ? "active" : "") + '" data-page="' + item[0] + '">' + icon(item[2], 18) + '<span>' + item[1] + '</span>' + (item[0] === "validation" ? '<span class="nav-count">2</span>' : '') + '</button>';
    }).join("");

    document.getElementById("app").innerHTML =
      '<div class="app-frame">' +
        '<aside class="sidebar">' +
          '<div class="brand"><div class="brand-mark"><span></span><span></span><span></span></div><div><strong>C-Life</strong><small>ONTOLOGY STUDIO</small></div></div>' +
          '<div class="workspace-switch"><div class="workspace-icon">CL</div><div class="workspace-label"><small>当前工作空间</small><strong>数联天下 · 平台语义</strong></div><span class="workspace-caret">⌄</span></div>' +
          '<div class="nav-section-label">工作台</div><nav class="main-nav">' + navHtml + '</nav>' +
          '<div class="sidebar-divider"></div>' +
          '<div class="nav-section-label">领域模型包</div>' +
          '<button class="pack-item ' + (state.domain === "C-Life 核心" ? "selected" : "") + '" data-domain="C-Life 核心"><span class="pack-dot core"></span><span>C-Life 核心</span><span class="pack-version">12</span></button>' +
          '<button class="pack-item ' + (state.domain === "数智康养" ? "selected" : "") + '" data-domain="数智康养"><span class="pack-dot health"></span><span>数智康养</span><span class="pack-version">6</span></button>' +
          '<button class="pack-item ' + (state.domain === "数智农业" ? "selected" : "") + '" data-domain="数智农业"><span class="pack-dot agri"></span><span>数智农业</span><span class="pack-version">4</span></button>' +
          '<button class="add-pack" data-action="toast" data-message="行业模型包将在后续版本开放配置">＋ 添加领域模型包</button>' +
          '<div class="sidebar-bottom"><div class="storage-card"><div class="storage-icon">' + icon("cloud", 17) + '</div><div><strong>本地演示工作区</strong><small>数据保存在当前浏览器</small></div><span class="online-dot"></span></div><button class="profile-button"><span class="avatar">演</span><span class="profile-text"><strong>演示用户</strong><small>本体建模</small></span><span class="profile-more">···</span></button></div>' +
        '</aside>' +
        '<main class="main-area">' +
          '<header class="topbar"><div class="breadcrumbs"><span>工作空间</span>' + icon("chev", 14) + '<span>' + esc(state.domain) + '</span>' + icon("chev", 14) + '<strong>' + p.title + '</strong></div><div class="top-actions"><label class="global-search">' + icon("search", 17) + '<input id="globalSearch" placeholder="搜索概念、关系、模型 ID..." value="' + esc(state.search) + '" /><kbd>⌘ K</kbd></label><button class="icon-button" title="设置" data-action="toast" data-message="工作区设置即将开放">' + icon("settings", 18) + '</button><div class="top-avatar">演</div></div></header>' +
          '<div class="page-wrap"><div class="page-heading"><div><div class="eyebrow">' + esc(state.domain) + ' / ONTOLOGY WORKSPACE</div><h1>' + p.title + '</h1><p>' + (state.page === "overview" ? esc(state.domain) + "模型总览" : p.subtitle) + '</p></div><div class="heading-actions"><span class="save-status"><i></i> ' + esc(state.model.updated) + '已保存</span><button class="button button-secondary" data-action="export">' + icon("download", 16) + ' 导出模型</button><button class="button button-primary" data-action="new-concept">' + icon("plus", 16) + ' 新建概念</button></div></div><section id="pageContent">' + renderPage() + '</section></div>' +
        '</main>' +
      '</div>' +
      renderModal() +
      (state.toast ? '<div class="toast">' + icon("check", 17) + esc(state.toast) + '</div>' : '');
    bindSearch();
    bindPageEvents();
  }

  function renderPage() {
    if (state.page === "ontology") return renderOntology();
    if (state.page === "devices") return renderDevices();
    if (state.page === "mappings") return renderMappings();
    if (state.page === "validation") return renderValidation();
    if (state.page === "releases") return renderReleases();
    return renderOverview();
  }

  function renderOverview() {
    var classes = state.model.concepts.length;
    var relationships = state.model.relations.length;
    var confirmed = state.model.mappings.filter(function (m) { return m.status === "已确认"; }).length;
    var issues = state.validation ? state.validation.errors.length + state.validation.warnings.length : 2;
    return '<div class="stats-grid">' +
      statCard("概念类", numberFormat(classes), "个语义类型", "layers", "blue", "+3 本周") +
      statCard("语义关系", numberFormat(relationships), "条关系定义", "nodes", "teal", "+5 本周") +
      statCard("数据映射", numberFormat(state.model.mappings.length), confirmed + " 条已确认", "link", "violet", "2 待审核") +
      statCard("待处理校验", String(issues), "条需要关注", "check", "amber", "查看问题") +
      '</div>' +
      '<div class="overview-grid"><div class="card graph-card"><div class="card-heading"><div><h2>核心语义关系</h2><p>产品、设备、能力与观测之间的核心关联</p></div><button class="text-button" data-page="ontology">打开建模器 ' + icon("arrow", 15) + '</button></div>' + renderGraph(true) + '<div class="graph-legend"><span><i class="legend-dot blue"></i>产品与设备</span><span><i class="legend-dot teal"></i>语义能力</span><span><i class="legend-line"></i>对象关系</span><span><i class="legend-line dashed"></i>数据映射</span></div></div>' +
      '<div class="card activity-card"><div class="card-heading"><div><h2>模型动态</h2><p>最近的模型变更和治理活动</p></div><button class="more-button" data-action="toast" data-message="已显示最近活动">•••</button></div><div class="activity-list">' +
        activityItem("avatar-indigo", "本", "本体架构师", "新增「设备实例」关系", "今天 14:32", "产品/设备") +
        activityItem("avatar-green", "数", "数据治理专家", "确认 3 条数据字段映射", "今天 13:18", "映射审核") +
        activityItem("avatar-orange", "领", "领域专家", "提交模型版本 0.8.0 评审", "昨天 17:46", "版本发布") +
        activityItem("avatar-blue", "AI", "模型助手", "建议补充观测时间属性", "昨天 16:05", "AI 建议") +
      '</div><button class="activity-footer" data-page="releases">查看全部动态 ' + icon("arrow", 15) + '</button></div></div>' +
      '<div class="lower-grid"><div class="card table-card"><div class="card-heading"><div><h2>最近更新概念</h2><p>当前版本中的语义定义</p></div><button class="text-button" data-page="ontology">查看全部 ' + icon("arrow", 15) + '</button></div>' + renderConceptTable(state.model.concepts.slice(0, 5)) + '</div>' +
      '<div class="card release-card"><div class="card-heading"><div><h2>版本状态</h2><p>模型发布与审核进度</p></div><span class="status-pill status-draft">' + esc(state.model.status) + '</span></div><div class="release-current"><div class="release-version"><span class="version-dot"></span><strong>v' + esc(state.model.version) + '</strong><span class="muted">当前草稿</span></div><p>包含 ' + classes + ' 个概念、' + relationships + ' 条关系定义</p><div class="release-progress"><span style="width:76%"></span></div><div class="progress-caption"><span>发布准备度</span><strong>76%</strong></div></div><div class="release-note"><span class="note-icon">' + icon("clock", 16) + '</span><span>最近发布版本 <strong>v0.7.0</strong><small>2026-11-24 · 设备运行模型初始化</small></span></div><button class="button button-secondary button-full" data-page="releases">管理版本与评审</button></div></div>';
  }

  function statCard(title, value, label, iconName, color, foot) {
    return '<div class="stat-card"><div class="stat-top"><span>' + title + '</span><span class="stat-icon ' + color + '">' + icon(iconName, 18) + '</span></div><div class="stat-value">' + value + '<small>' + label + '</small></div><div class="stat-foot"><span class="foot-dot ' + color + '"></span>' + foot + '</div></div>';
  }
  function activityItem(color, letter, name, text, date, tag) {
    return '<div class="activity-item"><span class="activity-avatar ' + color + '">' + letter + '</span><div class="activity-copy"><strong>' + name + '</strong><p>' + text + '</p><small>' + date + '</small></div><span class="activity-tag">' + tag + '</span></div>';
  }

  function renderConceptTable(list) {
    return '<div class="table-scroll"><table class="data-table"><thead><tr><th>概念名称</th><th>类型</th><th>所属领域</th><th>实例 / 引用</th><th>标识符</th><th></th></tr></thead><tbody>' +
      list.map(function (c) {
        return '<tr class="select-row" data-select="' + esc(c.key) + '"><td><div class="concept-name"><span class="concept-glyph ' + esc(c.color) + '">' + icon(c.kind === "Class" ? "box" : "link", 15) + '</span><span><strong>' + esc(c.name) + '</strong><small>' + esc(c.key) + '</small></span></div></td><td><span class="type-label">' + esc(c.kind === "Class" ? "类" : c.kind) + '</span></td><td>' + esc(c.domain) + '</td><td>' + numberFormat(c.count || 0) + '</td><td><code>' + esc(c.id) + '</code></td><td>' + icon("chev", 15) + '</td></tr>';
      }).join("") + '</tbody></table></div>';
  }

  function nodePositions() {
    return {
      Tenant: [95, 95], ProductModel: [285, 95], DeviceModel: [475, 95], Capability: [665, 95],
      PropertyDefinition: [805, 220], ActionDefinition: [570, 220], EventDefinition: [330, 220],
      Device: [95, 280], Observation: [330, 425], Location: [570, 425],
      FirmwareVersion: [805, 425], ProtocolBinding: [95, 465]
    };
  }

  function renderGraph(compact, requestedConcepts) {
    var positions = nodePositions();
    var visible = requestedConcepts || state.model.concepts;
    if (compact && !requestedConcepts && visible.length > 12) visible = visible.slice(0, 12);
    var unplaced = visible.filter(function (c) { return !positions[c.key]; });
    unplaced.forEach(function (c, index) { positions[c.key] = [110 + (index % 4) * 230, 520 + Math.floor(index / 4) * 110]; });
    var visibleKeys = {};
    visible.forEach(function (c) { visibleKeys[c.key] = true; });
    var viewW = compact ? 900 : 960;
    var viewH = compact ? 540 : Math.max(590, 590 + Math.ceil(unplaced.length / 4) * 110);
    var edges = state.model.relations.map(function (r, idx) {
      if (!visibleKeys[r.source] || !visibleKeys[r.target]) return "";
      var a = positions[r.source], b = positions[r.target];
      if (!a || !b) return "";
      var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 11;
      return '<g class="edge-group"><line class="edge-line ' + (r.type === "mapping" ? "mapping-edge" : "") + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/><text class="edge-label" x="' + mx + '" y="' + my + '">' + esc(r.label) + '</text></g>';
    }).join("");
    var nodes = visible.map(function (c, idx) {
      var pos = positions[c.key];
      var selected = state.selected === c.key;
      var label = c.name.length > 8 ? c.name.slice(0, 8) + "…" : c.name;
      return '<g class="graph-node ' + (selected ? "is-selected" : "") + '" data-select="' + esc(c.key) + '" tabindex="0" role="button" aria-label="选择概念 ' + esc(c.name) + '"><circle class="node-halo ' + esc(c.color) + '" cx="' + pos[0] + '" cy="' + pos[1] + '" r="27"/><circle class="node-core ' + esc(c.color) + '" cx="' + pos[0] + '" cy="' + pos[1] + '" r="18"/><text class="node-mark" x="' + pos[0] + '" y="' + (pos[1] + 4) + '">' + (c.kind === "Class" ? "C" : "R") + '</text><text class="node-label" x="' + pos[0] + '" y="' + (pos[1] + 42) + '">' + esc(label) + '</text><text class="node-id" x="' + pos[0] + '" y="' + (pos[1] + 57) + '">' + esc(c.id) + '</text></g>';
    }).join("");
    var canvasStyle = !compact && unplaced.length ? ' style="height:' + (570 + Math.ceil(unplaced.length / 4) * 110) + 'px"' : "";
    return '<div class="graph-canvas ' + (compact ? "compact-graph" : "full-graph") + '"' + canvasStyle + '><svg viewBox="0 0 ' + viewW + ' ' + viewH + '" role="img" aria-label="本体概念关系图"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#e5eaf2"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/>' + edges + nodes + '</svg></div>';
  }

  function renderDetailPanel() {
    var c = conceptByKey(state.selected) || state.model.concepts[0];
    if (!c) return '<div class="empty-state">尚无概念</div>';
    var rels = state.model.relations.filter(function (r) { return r.source === c.key || r.target === c.key; });
    return '<div class="detail-panel"><div class="detail-heading"><span class="concept-glyph ' + esc(c.color) + '">' + icon("box", 17) + '</span><div><small>语义概念 · ' + esc(c.kind) + '</small><h3>' + esc(c.name) + '</h3></div><button class="more-button" data-action="toast" data-message="概念编辑将在后续版本开放">•••</button></div><p class="detail-description">' + esc(c.description) + '</p><div class="detail-section"><div class="detail-label">稳定标识</div><code class="id-block">' + esc(c.id) + '</code></div><div class="detail-section detail-properties"><div class="detail-label">概念属性 <button data-action="toast" data-message="属性建模即将开放">＋ 添加</button></div><div class="property-row"><span>语义键</span><strong>' + esc(c.key) + '</strong></div><div class="property-row"><span>所属领域</span><strong>' + esc(c.domain) + '</strong></div><div class="property-row"><span>关联实例</span><strong>' + numberFormat(c.count || 0) + '</strong></div><div class="property-row"><span>约束语言</span><strong><span class="mini-badge">SHACL</span></strong></div></div><div class="detail-section"><div class="detail-label">关系引用 <span>' + rels.length + '</span></div>' + (rels.length ? rels.slice(0, 5).map(function (r) { var other = conceptByKey(r.source === c.key ? r.target : r.source); return '<div class="relation-row"><span class="relation-type">' + (r.source === c.key ? '→' : '←') + '</span><span>' + esc(r.label) + '</span><strong>' + esc(other ? other.name : r.target) + '</strong></div>'; }).join("") : '<div class="empty-inline">暂无关系</div>') + '</div><button class="button button-secondary button-full" data-action="toast" data-message="已打开概念详情">查看完整定义 ' + icon("arrow", 15) + '</button></div>';
  }

  function renderOntology() {
    var query = state.search.toLowerCase();
    var relationMatches = {};
    if (query) state.model.relations.forEach(function (r) {
      if (r.label.toLowerCase().indexOf(query) !== -1) { relationMatches[r.source] = true; relationMatches[r.target] = true; }
    });
    var list = state.model.concepts.filter(function (c) {
      return !query || (c.name + c.key + c.id + c.domain).toLowerCase().indexOf(query) !== -1 || relationMatches[c.key];
    });
    return '<div class="ontology-toolbar card"><div class="view-tabs"><button class="view-tab active">' + icon("nodes", 16) + ' 关系图</button><button class="view-tab" data-action="toast" data-message="表格视图将在后续版本开放">☷ 表格</button><button class="view-tab" data-action="export">导出 JSON-LD</button><button class="view-tab" data-action="export-ttl">导出 Turtle</button></div><div class="toolbar-right"><span class="model-version">v' + esc(state.model.version) + ' · ' + list.length + ' 个概念</span><button class="button button-secondary button-small" data-action="new-relation">' + icon("link", 15) + ' 新建关系</button><button class="button button-primary button-small" data-action="new-concept">' + icon("plus", 15) + ' 新建概念</button></div></div><div class="ontology-layout"><div class="card ontology-graph-card"><div class="card-heading"><div><h2>语义关系图</h2><p>选择节点查看定义和关系引用</p></div><div class="graph-controls"><button title="缩小" data-action="toast" data-message="缩放控制即将开放">−</button><span>100%</span><button title="放大" data-action="toast" data-message="缩放控制即将开放">＋</button></div></div>' + renderGraph(false, list) + '<div class="graph-legend"><span><i class="legend-dot blue"></i>产品与设备</span><span><i class="legend-dot teal"></i>能力与属性</span><span><i class="legend-dot amber"></i>命令与事件</span><span><i class="legend-line dashed"></i>数据映射</span></div></div>' + renderDetailPanel() + '</div><div class="card table-card ontology-table"><div class="card-heading"><div><h2>概念目录</h2><p>当前模型包中定义的语义类型</p></div><span class="table-total">' + list.length + ' 个概念</span></div>' + renderConceptTable(list) + '</div>';
  }

  function renderDevices() {
    var deviceModels = state.model.concepts.filter(function (c) { return ["ProductModel", "DeviceModel", "Capability", "PropertyDefinition", "ActionDefinition", "EventDefinition", "FirmwareVersion", "ProtocolBinding"].indexOf(c.key) !== -1 || (state.domain !== "C-Life 核心" && c.domain === state.domain); });
    return '<div class="device-summary"><div class="card device-hero"><div class="hero-copy"><span class="hero-kicker">C-LIFE DEVICE SEMANTICS</span><h2>把产品定义连接到设备运行</h2><p>用统一语义管理产品型号、设备能力、交互契约和运行数据。公共模型可被行业包复用。</p><div class="hero-tags"><span>RDF / OWL</span><span>WoT TD</span><span>SOSA / SSN</span></div><button class="button button-primary" data-page="ontology">查看语义关系 ' + icon("arrow", 15) + '</button></div><div class="hero-visual"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit-core">' + icon("cpu", 31) + '</div><span class="orbit-node n1">设备型号</span><span class="orbit-node n2">能力</span><span class="orbit-node n3">观测</span><span class="orbit-node n4">命令</span></div></div><div class="device-kpis">' + miniKpi("产品型号", "42", "+4 本月", "blue") + miniKpi("设备型号", "68", "12 个品类", "teal") + miniKpi("能力定义", "27", "已发布 24", "violet") + '</div></div><div class="card table-card device-catalog"><div class="card-heading"><div><h2>核心设备语义目录</h2><p>产品定义、设备能力及交互契约</p></div><div class="table-actions"><select class="select-control" id="kindFilter"><option value="all">所有类型</option><option value="Class">概念类</option></select><button class="button button-secondary button-small" data-action="toast" data-message="导入设备模型模板即将开放">导入模型</button></div></div>' + renderConceptTable(deviceModels) + '</div><div class="three-info-grid"><div class="card info-card"><span class="info-icon teal">' + icon("nodes", 18) + '</span><h3>设备能力</h3><p>统一描述设备属性、动作和事件，让型号间能力可以比较与复用。</p><span class="info-link" data-page="ontology">浏览能力模型 ' + icon("arrow", 14) + '</span></div><div class="card info-card"><span class="info-icon blue">' + icon("link", 18) + '</span><h3>协议映射</h3><p>将语义字段绑定到 MQTT、REST 或时序点位，并保留转换与来源信息。</p><span class="info-link" data-page="mappings">管理映射 ' + icon("arrow", 14) + '</span></div><div class="card info-card"><span class="info-icon amber">' + icon("check", 18) + '</span><h3>观测与事件</h3><p>模型定义留在图谱；高频观测数据由时序平台保存并通过稳定 ID 关联。</p><span class="info-link" data-action="toast" data-message="观测数据绑定将在后续版本开放">查看数据边界 ' + icon("arrow", 14) + '</span></div></div>';
  }
  function miniKpi(label, value, note, color) { return '<div class="card mini-kpi"><span class="mini-kpi-label">' + label + '</span><strong>' + value + '</strong><small class="' + color + '">' + note + '</small></div>'; }

  function confidenceClass(value) { return value >= 0.9 ? "high" : value >= 0.75 ? "medium" : "low"; }
  function renderMappings() {
    var rows = state.model.mappings;
    var confirmed = rows.filter(function (m) { return m.status === "已确认"; }).length;
    return '<div class="mapping-intro"><div class="card mapping-intro-card"><div class="mapping-intro-icon">' + icon("link", 22) + '</div><div><h2>语义到数据源的映射</h2><p>把标准概念连接到 C-Life 业务库、IoT 消息、API 和时序测点。所有映射均保存来源、置信度和审核状态。</p></div><button class="button button-secondary button-small" data-action="toast" data-message="数据源连接配置即将开放">' + icon("plus", 15) + ' 添加数据源</button></div><div class="mapping-summary"><div class="mapping-summary-cell"><strong>' + rows.length + '</strong><span>映射总数</span></div><div class="mapping-summary-cell"><strong>' + confirmed + '</strong><span>已确认</span></div><div class="mapping-summary-cell"><strong>' + (rows.length - confirmed) + '</strong><span>待审核</span></div><div class="mapping-summary-cell"><strong>4</strong><span>已连接数据源</span></div></div></div><div class="card mapping-board"><div class="card-heading"><div><h2>字段映射列表</h2><p>语义属性与实际数据字段之间的连接</p></div><div class="table-actions"><label class="table-search">' + icon("search", 15) + '<input id="mappingSearch" placeholder="搜索概念或字段..." /></label><button class="button button-primary button-small" data-action="toast" data-message="映射向导即将开放">' + icon("plus", 15) + ' 新建映射</button></div></div><div class="table-scroll"><table class="data-table mapping-table"><thead><tr><th>语义属性</th><th></th><th>数据源字段</th><th>连接器</th><th>置信度</th><th>状态</th><th></th></tr></thead><tbody>' + rows.map(function (m) {
      return '<tr class="mapping-row" data-mapping-search="' + esc((m.concept + m.source + m.connector).toLowerCase()) + '"><td><div class="field-ref"><span class="field-icon">' + icon("layers", 15) + '</span><div><strong>' + esc(m.concept.split(".")[1] || m.concept) + '</strong><small>' + esc(m.concept.split(".")[0]) + '</small></div></div></td><td><span class="mapping-arrow">' + icon("arrow", 17) + '</span></td><td><code class="source-field">' + esc(m.source) + '</code></td><td><span class="connector-cell"><span class="connector-dot ' + (m.connector.indexOf("Kafka") !== -1 ? "kafka" : m.connector.indexOf("REST") !== -1 ? "api" : "db") + '"></span>' + esc(m.connector) + '</span></td><td><div class="confidence-cell"><div class="confidence-track"><i class="' + confidenceClass(m.confidence) + '" style="width:' + Math.round(m.confidence * 100) + '%"></i></div><strong>' + Math.round(m.confidence * 100) + '%</strong></div></td><td><span class="status-pill ' + (m.status === "已确认" ? "status-confirmed" : "status-review") + '">' + (m.status === "已确认" ? '<i></i>' : '') + esc(m.status) + '</span></td><td><button class="row-action" data-action="toggle-mapping" data-id="' + esc(m.id) + '" title="切换审核状态">•••</button></td></tr>';
    }).join("") + '</tbody></table></div><div class="mapping-footer"><span>显示 ' + rows.length + ' 条映射</span><span>映射变更将进入模型版本记录</span></div></div><div class="mapping-note"><span>' + icon("check", 16) + '</span><p><strong>数据与语义分离</strong> 高频遥测保留在时序系统中；映射层记录语义定位、转换方式和数据来源，不复制遥测明细。</p></div>';
  }

  function assessModel() {
    var errors = [], warnings = [];
    var ids = {}, keys = {};
    state.model.concepts.forEach(function (c) {
      if (ids[c.id]) errors.push({ title: "概念标识重复", detail: c.id + " 已被多个概念使用", level: "error" });
      ids[c.id] = true;
      if (keys[c.key]) errors.push({ title: "语义键重复", detail: c.key + " 不是唯一标识", level: "error" });
      keys[c.key] = true;
      if (!c.name || !c.description) warnings.push({ title: "概念定义不完整", detail: (c.name || c.key) + " 缺少名称或定义", level: "warning" });
    });
    state.model.relations.forEach(function (r) {
      if (!conceptByKey(r.source) || !conceptByKey(r.target)) errors.push({ title: "关系引用目标不存在", detail: r.source + " → " + r.target, level: "error" });
    });
    state.model.mappings.forEach(function (m) {
      if (m.status !== "已确认") warnings.push({ title: "数据映射待审核", detail: m.concept + " 尚未完成业务确认", level: "warning" });
      if (m.confidence < 0.75 && m.status !== "已确认") warnings.push({ title: "低置信度映射待复核", detail: m.concept + " 当前置信度 " + Math.round(m.confidence * 100) + "%", level: "warning" });
    });
    return { errors: errors, warnings: warnings, time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }) };
  }

  function runValidation() {
    state.validation = assessModel();
    renderShell();
  }

  function renderValidation() {
    var result = state.validation || assessModel();
    var all = result.errors.concat(result.warnings);
    var idsUnique = !result.errors.some(function (item) { return item.title === "概念标识重复"; });
    var keysUnique = !result.errors.some(function (item) { return item.title === "语义键重复"; });
    var referencesResolve = !result.errors.some(function (item) { return item.title === "关系引用目标不存在"; });
    var definitionsComplete = !result.warnings.some(function (item) { return item.title === "概念定义不完整"; });
    var mappingsReviewed = state.model.mappings.every(function (m) { return m.status === "已确认"; });
    var latest = state.model.releases[0];
    var findingHtml = all.length ? '<div class="finding-list">' + all.map(function (item) { return '<div class="finding-item"><span class="finding-icon ' + item.level + '">' + (item.level === "error" ? "!" : "△") + '</span><div><strong>' + esc(item.title) + '</strong><p>' + esc(item.detail) + '</p></div><button class="text-button" data-action="toast" data-message="定位到模型定义">定位模型 ' + icon("arrow", 14) + '</button></div>'; }).join("") + '</div>' : '<div class="validation-success">' + icon("check", 20) + ' 当前没有待处理的问题</div>';
    return '<div class="validation-banner' + (result.errors.length ? ' is-error' : '') + '"><div class="validation-banner-icon">' + icon("check", 22) + '</div><div><h2>' + (result.errors.length ? "模型存在需要修复的问题" : "模型结构校验通过") + '</h2><p>' + (result.time ? "最近校验于 " + result.time + " · " : "") + '检查概念标识、关系引用、映射置信度与定义完整性。</p></div><button class="button button-primary" data-action="validate">' + icon("check", 16) + ' 运行校验</button></div>' +
      '<div class="validation-stats"><div class="card validation-stat"><span>错误</span><strong class="' + (result.errors.length ? "text-red" : "") + '">' + result.errors.length + '</strong><small>阻断发布</small></div><div class="card validation-stat"><span>警告</span><strong class="' + (result.warnings.length ? "text-amber" : "") + '">' + result.warnings.length + '</strong><small>建议处理</small></div><div class="card validation-stat"><span>通过规则</span><strong class="text-green">' + [idsUnique, keysUnique, referencesResolve, definitionsComplete, mappingsReviewed].filter(Boolean).length + '</strong><small>5 条模型质量规则</small></div><div class="card validation-stat"><span>最后发布</span><strong class="version-small">' + (latest ? 'v' + esc(latest.version) : '暂无发布') + '</strong><small>' + (latest ? esc(latest.date) : '尚无发布版本') + '</small></div></div>' +
      '<div class="card validation-list-card"><div class="card-heading"><div><h2>校验发现</h2><p>按严重程度处理模型风险</p></div><div class="view-tabs small-tabs"><button class="view-tab active">全部 ' + all.length + '</button><button class="view-tab">错误 ' + result.errors.length + '</button><button class="view-tab">警告 ' + result.warnings.length + '</button></div></div>' + findingHtml + '</div>' +
      '<div class="card rules-card"><div class="card-heading"><div><h2>发布门禁规则</h2><p>模型版本发布前自动执行</p></div></div><div class="gate-grid"><span>' + gate("概念 ID 唯一", idsUnique) + '</span><span>' + gate("语义键唯一", keysUnique) + '</span><span>' + gate("关系引用可解析", referencesResolve) + '</span><span>' + gate("概念定义完整", definitionsComplete) + '</span><span>' + gate("映射均已审核", mappingsReviewed) + '</span></div></div>';
  }
  function gate(label, pass) { return '<span class="gate-check ' + (pass ? "pass" : "pending") + '">' + (pass ? "✓" : "•") + '</span>' + label; }

  function renderReleases() {
    var status = state.model.status;
    var canSubmit = status === "草稿";
    var canPublish = status === "评审中";
    var check = assessModel();
    var pendingMappings = state.model.mappings.filter(function (m) { return m.status !== "已确认"; }).length;
    var hasReferenceError = check.errors.some(function (item) { return item.title === "关系引用目标不存在"; });
    var structurePass = check.errors.length === 0;
    var history = state.model.releases.map(function (r) { return '<div class="release-table-row"><span class="release-table-version"><i></i><strong>' + esc(r.version) + '</strong></span><span><strong>' + esc(r.name) + '</strong><small>' + esc(r.changes) + '</small></span><span>' + esc(r.owner) + '</span><span>' + esc(r.date) + '</span><span class="status-pill status-confirmed"><i></i>' + esc(r.status) + '</span></div>'; }).join("");
    var actionHtml = canSubmit ? '<button class="button button-primary" data-action="submit-review">提交评审 ' + icon("arrow", 15) + '</button>' : canPublish ? '<button class="button button-primary" data-action="publish">批准并发布 ' + icon("arrow", 15) + '</button><button class="button button-secondary" data-action="back-to-draft">退回草稿</button>' : '<button class="button button-secondary" data-action="new-version">创建新版本</button>';
    return '<div class="release-overview"><div class="card release-main-card"><div class="release-main-heading"><div><span class="eyebrow">CURRENT WORKING VERSION</span><h2>模型版本 v' + esc(state.model.version) + '</h2><p>最近更新 · ' + esc(state.model.updated) + ' · ' + state.model.concepts.length + ' 个概念 · ' + state.model.relations.length + ' 条关系</p></div><span class="status-pill ' + (status === "已发布" ? "status-confirmed" : status === "评审中" ? "status-review" : "status-draft") + '">' + esc(status) + '</span></div><div class="release-flow"><div class="flow-step done"><span>✓</span><strong>草稿</strong><small>模型编辑完成</small></div><i class="flow-line ' + (status !== "草稿" ? "done" : "") + '"></i><div class="flow-step ' + (status !== "草稿" ? "done" : "current") + '"><span>' + (status === "草稿" ? "2" : "✓") + '</span><strong>评审</strong><small>领域专家审核</small></div><i class="flow-line ' + (status === "已发布" ? "done" : "") + '"></i><div class="flow-step ' + (status === "已发布" ? "done" : "") + '"><span>' + (status === "已发布" ? "✓" : "3") + '</span><strong>发布</strong><small>生成不可变快照</small></div></div><div class="release-actions">' + actionHtml + '<button class="button button-secondary" data-action="export">' + icon("download", 15) + ' 导出发布物</button></div></div><div class="card release-check-card"><h3>发布前检查</h3><p>草稿提交或批准发布前会再次执行校验</p><div class="check-row"><span class="' + (structurePass ? "check-pass" : "check-warn") + '">' + (structurePass ? "✓" : "!") + '</span><span>模型结构校验</span><strong>' + (structurePass ? "通过" : "有错误") + '</strong></div><div class="check-row"><span class="' + (hasReferenceError ? "check-warn" : "check-pass") + '">' + (hasReferenceError ? "!" : "✓") + '</span><span>关系引用完整</span><strong>' + (hasReferenceError ? "需修复" : "通过") + '</strong></div><div class="check-row"><span class="' + (pendingMappings ? "check-warn" : "check-pass") + '">' + (pendingMappings ? "!" : "✓") + '</span><span>待审核数据映射</span><strong>' + pendingMappings + ' 条</strong></div><button class="text-button" data-page="validation">前往校验中心 ' + icon("arrow", 14) + '</button></div></div><div class="card release-history"><div class="card-heading"><div><h2>发布历史</h2><p>每次发布记录当前版本快照</p></div></div><div class="release-table"><div class="release-table-head"><span>版本</span><span>版本说明</span><span>发布人</span><span>发布时间</span><span>状态</span></div>' + (history || '<div class="empty-state">当前模型包还没有发布记录</div>') + '</div></div>';
  }

  function renderModal() {
    if (!state.modal) return "";
    if (state.modal === "relation") {
      var options = state.model.concepts.map(function (c) { return '<option value="' + esc(c.key) + '">' + esc(c.name) + ' · ' + esc(c.key) + '</option>'; }).join("");
      return '<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" data-modal-content><div class="modal-header"><div><span class="eyebrow">ONTOLOGY RELATION</span><h2 id="modalTitle">新建语义关系</h2></div><button class="modal-close" data-action="close-modal">×</button></div><p class="modal-intro">定义两个语义概念之间的业务关系。关系会进入当前草稿并参与引用校验。</p><form id="relationForm"><label>关系名称 <span>*</span><input name="label" placeholder="例如：部署于" required maxlength="40" /></label><div class="form-row"><label>起点概念 <span>*</span><select name="source" required>' + options + '</select></label><label>终点概念 <span>*</span><select name="target" required>' + options + '</select></label></div><label>关系类型<select name="type"><option value="association">关联关系</option><option value="composition">组成关系</option><option value="mapping">映射关系</option></select></label><div class="modal-footer"><button type="button" class="button button-secondary" data-action="close-modal">取消</button><button type="submit" class="button button-primary">添加关系</button></div></form></div></div>';
    }
    return '<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" data-modal-content><div class="modal-header"><div><span class="eyebrow">ONTOLOGY ELEMENT</span><h2 id="modalTitle">新建语义概念</h2></div><button class="modal-close" data-action="close-modal">×</button></div><p class="modal-intro">为当前模型包添加概念草稿。保存后会进入本地工作区，需校验并经评审才能发布。</p><form id="conceptForm"><label>概念名称 <span>*</span><input name="name" placeholder="例如：传感器" required maxlength="40" /></label><div class="form-row"><label>语义键 <span>*</span><input name="key" placeholder="例如：Sensor" required pattern="[A-Za-z][A-Za-z0-9]*" /></label><label>概念类型<select name="kind"><option value="Class">类 Class</option><option value="ObjectProperty">对象属性</option><option value="DatatypeProperty">数据属性</option></select></label></div><label>所属领域<select name="domain"><option>设备语义</option><option>产品定义</option><option>设备运行</option><option>组织治理</option><option>数据接入</option><option>产品交付</option></select></label><label>业务定义 <span>*</span><textarea name="description" rows="3" placeholder="说明这个概念代表什么，以及它与 C-Life 业务的关系。" required></textarea></label><div class="modal-footer"><button type="button" class="button button-secondary" data-action="close-modal">取消</button><button type="submit" class="button button-primary">' + icon("plus", 15) + ' 添加到草稿</button></div></form></div></div>';
  }

  function bindSearch() {
    var input = document.getElementById("globalSearch");
    if (input) input.addEventListener("input", function () {
      state.search = input.value;
      if (state.page !== "ontology" && state.search) {
        state.page = "ontology";
        renderShell();
        var refreshed = document.getElementById("globalSearch");
        if (refreshed) { refreshed.focus(); refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length); }
        return;
      }
      var content = document.getElementById("pageContent");
      if (content) content.innerHTML = renderPage();
      bindPageEvents();
    });
  }

  function bindPageEvents() {
    var search = document.getElementById("mappingSearch");
    if (search) search.addEventListener("input", function () {
      var q = search.value.toLowerCase();
      document.querySelectorAll(".mapping-row").forEach(function (row) {
        row.style.display = row.getAttribute("data-mapping-search").indexOf(q) !== -1 ? "" : "none";
      });
    });
  }

  function showToast(message) {
    state.toast = message;
    renderShell();
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { state.toast = ""; renderShell(); }, 2500);
  }

  function downloadFile(name, type, value) {
    var blob = new Blob([value], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function owlType(kind) {
    if (kind === "ObjectProperty") return "owl:ObjectProperty";
    if (kind === "DatatypeProperty") return "owl:DatatypeProperty";
    return "owl:Class";
  }

  function turtleLiteral(value) {
    return '"' + String(value == null ? "" : value).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r/g, "\\r").replace(/\n/g, "\\n").replace(/\t/g, "\\t") + '"';
  }

  function packageSlug() {
    return state.domain === "数智康养" ? "health" : state.domain === "数智农业" ? "agriculture" : "core";
  }
  function conceptUri(key) { return "https://ontology.clife.cn/" + packageSlug() + "/" + encodeURIComponent(key); }
  function relationUri(relation, index) { return "https://ontology.clife.cn/" + packageSlug() + "/relation/" + encodeURIComponent(relation.id || ("seed-relation-" + (index + 1))); }

  function exportJSONLD() {
    var graph = state.model.concepts.map(function (c) {
      return { "@id": conceptUri(c.key), "@type": owlType(c.kind), "rdfs:label": { "@value": c.name, "@language": "zh-CN" }, "skos:definition": { "@value": c.description, "@language": "zh-CN" }, "clife:domain": c.domain };
    });
    graph.unshift({ "@id": "https://ontology.clife.cn/" + packageSlug() + "/", "@type": "owl:Ontology", "owl:versionInfo": state.model.version, "rdfs:label": { "@value": state.domain + "本体模型", "@language": "zh-CN" } });
    graph.push({ "@id": "https://ontology.clife.cn/vocab/ModelRelation", "@type": "rdfs:Class", "rdfs:label": { "@value": "模型关系记录", "@language": "zh-CN" } });
    state.model.relations.forEach(function (r, index) {
      graph.push({ "@id": relationUri(r, index), "@type": "clife:ModelRelation", "rdfs:label": { "@value": r.label, "@language": "zh-CN" }, "clife:source": { "@id": conceptUri(r.source) }, "clife:target": { "@id": conceptUri(r.target) }, "clife:relationType": r.type || "association" });
    });
    var doc = { "@context": { "owl": "http://www.w3.org/2002/07/owl#", "rdfs": "http://www.w3.org/2000/01/rdf-schema#", "skos": "http://www.w3.org/2004/02/skos/core#", "clife": "https://ontology.clife.cn/vocab/", "source": { "@id": "clife:source", "@type": "@id" }, "target": { "@id": "clife:target", "@type": "@id" } }, "@graph": graph };
    downloadFile("clife-" + packageSlug() + "-v" + state.model.version + ".jsonld", "application/ld+json;charset=utf-8", JSON.stringify(doc, null, 2));
    showToast("JSON-LD 语义导出已生成");
  }

  function exportTurtle() {
    var lines = [
      '@prefix owl: <http://www.w3.org/2002/07/owl#> .',
      '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .',
      '@prefix skos: <http://www.w3.org/2004/02/skos/core#> .',
      '@prefix clife: <https://ontology.clife.cn/vocab/> .',
      '@prefix model: <https://ontology.clife.cn/' + packageSlug() + '/> .',
      '<https://ontology.clife.cn/' + packageSlug() + '/> a owl:Ontology ; owl:versionInfo ' + turtleLiteral(state.model.version) + ' ; rdfs:label ' + turtleLiteral(state.domain + "本体模型") + '@zh-CN .',
      'clife:ModelRelation a rdfs:Class ; rdfs:label "模型关系记录"@zh-CN .',
      'clife:source a owl:ObjectProperty .',
      'clife:target a owl:ObjectProperty .',
      'clife:relationType a owl:DatatypeProperty .',
      'clife:domain a owl:DatatypeProperty .',
      ""
    ];
    state.model.concepts.forEach(function (c) {
      lines.push("model:" + c.key + " a " + owlType(c.kind) + " ;");
      lines.push("  rdfs:label " + turtleLiteral(c.name) + "@zh-CN ;");
      lines.push("  skos:definition " + turtleLiteral(c.description) + "@zh-CN ;");
      lines.push("  clife:domain " + turtleLiteral(c.domain) + " .");
      lines.push("");
    });
    state.model.relations.forEach(function (r, index) {
      lines.push("<" + relationUri(r, index) + "> a clife:ModelRelation ;");
      lines.push("  rdfs:label " + turtleLiteral(r.label) + "@zh-CN ;");
      lines.push("  clife:source <" + conceptUri(r.source) + "> ;");
      lines.push("  clife:target <" + conceptUri(r.target) + "> ;");
      lines.push("  clife:relationType " + turtleLiteral(r.type || "association") + " .");
      lines.push("");
    });
    downloadFile("clife-" + packageSlug() + "-v" + state.model.version + ".ttl", "text/turtle;charset=utf-8", lines.join("\n"));
    showToast("Turtle 语义导出已生成");
  }

  document.addEventListener("click", function (event) {
    var pageButton = event.target.closest("[data-page]");
    if (pageButton) {
      state.page = pageButton.getAttribute("data-page");
      state.search = "";
      renderShell();
      return;
    }
    var domainButton = event.target.closest("[data-domain]");
    if (domainButton) {
      state.packages[state.domain] = state.model;
      state.domain = domainButton.getAttribute("data-domain");
      state.model = state.packages[state.domain];
      if (!conceptByKey(state.selected)) state.selected = "DeviceModel";
      state.validation = null;
      try { localStorage.setItem(STORE_KEY, JSON.stringify({ domain: state.domain, models: state.packages })); } catch (e) { console.warn("浏览器存储不可用。", e); }
      renderShell();
      return;
    }
    var selected = event.target.closest("[data-select]");
    if (selected) {
      state.selected = selected.getAttribute("data-select");
      renderShell();
      return;
    }
    var action = event.target.closest("[data-action]");
    if (!action) return;
    var name = action.getAttribute("data-action");
    if (name === "new-concept") { state.modal = "concept"; renderShell(); document.querySelector('[name="name"]').focus(); }
    if (name === "new-relation") { state.modal = "relation"; renderShell(); document.querySelector('[name="label"]').focus(); }
    if (name === "close-modal") { if (event.target.closest("[data-modal-content]") && !event.target.closest(".modal-close,.modal-footer [data-action]")) return; state.modal = false; renderShell(); }
    if (name === "export") { state.modal = false; renderShell(); exportJSONLD(); }
    if (name === "export-ttl") exportTurtle();
    if (name === "toast") showToast(action.getAttribute("data-message") || "操作已完成");
    if (name === "validate") runValidation();
    if (name === "toggle-mapping") {
      var map = state.model.mappings.find(function (m) { return m.id === action.getAttribute("data-id"); });
      if (map) { map.status = map.status === "已确认" ? "待审核" : "已确认"; markModelChanged(); save(); renderShell(); }
    }
    if (name === "submit-review") {
      var reviewCheck = assessModel();
      state.validation = reviewCheck;
      if (reviewCheck.errors.length) { showToast("请先修复模型校验错误"); return; }
      if (state.model.mappings.some(function (m) { return m.status !== "已确认"; })) { showToast("请先处理待审核的数据映射"); return; }
      state.model.status = "评审中"; save(); renderShell(); showToast("模型已提交给领域专家评审");
    }
    if (name === "publish") {
      var publishCheck = assessModel();
      state.validation = publishCheck;
      if (publishCheck.errors.length) { showToast("请先修复校验错误"); return; }
      if (state.model.mappings.some(function (m) { return m.status !== "已确认"; })) { showToast("请先处理待审核的数据映射"); return; }
      var version = state.model.version;
      state.model.status = "已发布";
      state.model.releases.unshift({ version: version, name: state.domain + "模型发布", date: new Date().toLocaleString("zh-CN"), owner: "演示用户", status: "已发布", changes: state.model.concepts.length + " 个概念与 " + state.model.relations.length + " 条关系。", snapshot: clone({ concepts: state.model.concepts, relations: state.model.relations, mappings: state.model.mappings }) });
      save(); renderShell(); showToast("模型版本 v" + version + " 已发布");
    }
    if (name === "back-to-draft") { state.model.status = "草稿"; save(); renderShell(); showToast("模型已退回草稿"); }
    if (name === "new-version") {
      incrementPatchVersion();
      state.model.status = "草稿"; state.validation = null;
      save(); renderShell(); showToast("新版本草稿已创建");
    }
  });

  document.addEventListener("submit", function (event) {
    if (event.target.id === "relationForm") {
      event.preventDefault();
      var relationForm = new FormData(event.target);
      var source = String(relationForm.get("source"));
      var target = String(relationForm.get("target"));
      var label = String(relationForm.get("label")).trim();
      if (state.model.relations.some(function (r) { return r.source === source && r.target === target && r.label === label; })) { showToast("该关系已存在"); return; }
      var relNumber = state.model.relations.length + 1;
      state.model.relations.push({ id: "CLF-REL-" + String(relNumber).padStart(3, "0"), source: source, target: target, label: label, type: String(relationForm.get("type")) });
      markModelChanged();
      state.modal = false;
      save();
      renderShell();
      showToast("关系已添加到本地草稿");
      return;
    }
    if (event.target.id !== "conceptForm") return;
    event.preventDefault();
    var form = new FormData(event.target);
    var key = String(form.get("key")).trim();
    if (conceptByKey(key)) { showToast("语义键已存在，请使用唯一标识"); return; }
    var kind = String(form.get("kind"));
    var idPrefix = kind === "ObjectProperty" ? "CLF-OPR" : kind === "DatatypeProperty" ? "CLF-DTP" : "CLF-CLS";
    var nextNumber = state.model.concepts.reduce(function (highest, c) {
      var match = String(c.id).match(new RegExp("^" + idPrefix + "-(\\d+)$"));
      return match ? Math.max(highest, Number(match[1])) : highest;
    }, 0) + 1;
    state.model.concepts.push({
      id: idPrefix + "-" + String(nextNumber).padStart(3, "0"), key: key, name: String(form.get("name")).trim(), kind: kind,
      domain: String(form.get("domain")), description: String(form.get("description")).trim(),
      count: 0, color: "teal"
    });
    markModelChanged();
    state.modal = false;
    save();
    renderShell();
    showToast("概念已添加到本地草稿");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && state.modal) { state.modal = false; renderShell(); }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      var search = document.getElementById("globalSearch");
      if (search) search.focus();
    }
  });

  renderShell();
})();
