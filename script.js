/* ===== Mock Data ===== */
const DEMO_TASK_ID = 'T202506000';

const MOCK_DATA = {
  user: {
    name: '徐涵仪',
    role: '消保审查员',
    department: '消费者权益保护部'
  },

  materialTypes: ['产品说明书', '营销海报', '短信文案', 'App 弹窗', '销售话术', '合同条款', '风险揭示书'],
  departments: ['产品部', '零售金融部', '营销中心', '信用卡中心', '财富管理部', '合规部'],
  reviewStatuses: ['待解析', '待复核', '已通过', '退回修改', '已生成报告'],
  riskLevels: ['高风险', '中风险', '低风险', '未识别'],

  tasks: [
    {
      id: DEMO_TASK_ID,
      name: '稳盈精选理财产品营销海报',
      materialType: '营销海报',
      department: '营销中心',
      submitTime: '2025-06-29 10:00',
      reviewStatus: 'review',
      riskLevel: 'high',
      content: '',
      isDemo: true
    },
    {
      id: 'T202506012',
      name: '稳健增值180天理财产品说明书',
      materialType: '产品说明书',
      department: '财富管理部',
      submitTime: '2025-06-29 09:30',
      reviewStatus: 'review',
      riskLevel: 'high',
      content: '【稳健增值180天理财产品说明书】\n\n预期年化收益率：4.5%-5.2%\n产品特点：\n1. 收益稳定，历史兑付率100%\n2. 保本保息，零风险\n3. 灵活申赎，随时可取',
      suggestions: [
        { type: '违规', level: 'high', text: '「保本保息，零风险」违反理财新规，不得承诺保本保息。' },
        { type: '违规', level: 'high', text: '「历史兑付率100%」需添加"过往业绩不代表未来表现"免责声明。' }
      ]
    },
    {
      id: 'T202506011',
      name: '夏季信用卡开卡礼遇营销海报',
      materialType: '营销海报',
      department: '信用卡中心',
      submitTime: '2025-06-29 08:45',
      reviewStatus: 'parsing',
      riskLevel: 'unknown',
      content: '【夏季开卡礼遇】\n新户办卡即享200元立减金\n首刷满1000元再赠100元话费\n活动时间：2025年7月1日-8月31日',
      suggestions: []
    },
    {
      id: 'T202506010',
      name: '贷款审批通过短信通知模板',
      materialType: '短信文案',
      department: '零售金融部',
      submitTime: '2025-06-28 17:20',
      reviewStatus: 'review',
      riskLevel: 'medium',
      content: '【XX银行】尊敬的客户，您的个人消费贷款已审批通过，额度50万元，年化利率3.85%起，点击链接立即提款。',
      suggestions: [
        { type: '建议', level: 'medium', text: '短信中利率表述需注明"LPR基础上浮动"及实际利率以审批为准。' }
      ]
    },
    {
      id: 'T202506009',
      name: '手机银行首页理财推荐弹窗',
      materialType: 'App 弹窗',
      department: '产品部',
      submitTime: '2025-06-28 15:10',
      reviewStatus: 'returned',
      riskLevel: 'high',
      content: '【限时推荐】精选理财，预期收益6.8%！\n现在购买，稳赚不赔！\n立即抢购 >>',
      suggestions: [
        { type: '违规', level: 'high', text: '「稳赚不赔」属于违规承诺收益表述，必须删除。' },
        { type: '违规', level: 'high', text: '「预期收益6.8%」未标注产品风险等级及非保本属性。' }
      ]
    },
    {
      id: 'T202506008',
      name: '基金定投销售话术标准手册',
      materialType: '销售话术',
      department: '财富管理部',
      submitTime: '2025-06-28 11:35',
      reviewStatus: 'approved',
      riskLevel: 'low',
      content: '【基金定投话术】\n本产品为基金类产品，不保证本金和收益。\n定投可分散投资风险，但需承担市场波动带来的损失。\n请根据风险承受能力选择合适产品。',
      suggestions: []
    },
    {
      id: 'T202506007',
      name: '个人住房按揭贷款合同（2025版）',
      materialType: '合同条款',
      department: '零售金融部',
      submitTime: '2025-06-27 16:50',
      reviewStatus: 'reported',
      riskLevel: 'medium',
      content: '【个人住房按揭贷款合同】\n贷款金额、期限、利率调整方式...\n提前还款违约金条款...\n借款人权利与义务...',
      suggestions: [
        { type: '建议', level: 'medium', text: '提前还款违约金条款表述清晰，建议在签约前以粗体提示客户注意。' }
      ]
    },
    {
      id: 'T202506006',
      name: '结构性存款风险揭示书',
      materialType: '风险揭示书',
      department: '合规部',
      submitTime: '2025-06-27 14:20',
      reviewStatus: 'reported',
      riskLevel: 'low',
      content: '【结构性存款风险揭示书】\n1. 本产品为结构性存款，具有投资风险。\n2. 最不利情况下，客户可能仅获得保底收益。\n3. 产品存续期内不可提前支取。',
      suggestions: []
    },
    {
      id: 'T202506005',
      name: '618购物节分期付款推广短信',
      materialType: '短信文案',
      department: '营销中心',
      submitTime: '2025-06-27 10:15',
      reviewStatus: 'review',
      riskLevel: 'high',
      content: '【XX银行】618分期免息！0手续费0利息，最高可分24期，名额有限先到先得，回复Y办理。',
      suggestions: [
        { type: '违规', level: 'high', text: '「0手续费0利息」需明确活动条件、适用商户及有效期，避免绝对化表述。' }
      ]
    },
    {
      id: 'T202506004',
      name: '白金信用卡权益升级宣传页',
      materialType: '营销海报',
      department: '信用卡中心',
      submitTime: '2025-06-26 09:40',
      reviewStatus: 'approved',
      riskLevel: 'low',
      content: '【白金信用卡】\n机场贵宾厅、高端体检、道路救援...\n年费3600元，达标可减免。\n具体权益以银行官网公示为准。',
      suggestions: []
    },
    {
      id: 'T202506003',
      name: '小微企业经营贷产品说明书',
      materialType: '产品说明书',
      department: '产品部',
      submitTime: '2025-06-25 15:30',
      reviewStatus: 'returned',
      riskLevel: 'medium',
      content: '【小微企业经营贷】\n最高额度500万，最快当天放款\n无需抵押，纯信用贷款\n年化利率低至3.6%',
      suggestions: [
        { type: '建议', level: 'medium', text: '「最快当天放款」需注明审批条件，「无需抵押」应补充实际准入要求。' }
      ]
    },
    {
      id: 'T202506002',
      name: '财富私享客户专属理财弹窗',
      materialType: 'App 弹窗',
      department: '财富管理部',
      submitTime: '2025-06-24 11:00',
      reviewStatus: 'parsing',
      riskLevel: 'unknown',
      content: '【私享理财】\n专属高端理财产品，限量发售\n详情咨询您的专属理财经理',
      suggestions: []
    },
    {
      id: 'T202506001',
      name: '反诈安全提示短信（通用版）',
      materialType: '短信文案',
      department: '合规部',
      submitTime: '2025-06-23 08:50',
      reviewStatus: 'reported',
      riskLevel: 'low',
      content: '【XX银行】温馨提示：请勿向陌生人透露银行卡号、密码及验证码。如有疑问请拨打官方客服955XX。',
      suggestions: []
    }
  ],

  materials: [
    { id: 'M001', name: '稳健增值理财产品说明书.pdf', size: '2.4 MB', type: 'PDF', uploadTime: '2025-06-28 09:10', taskId: 'T202506001' },
    { id: 'M002', name: '信用卡权益对比表.xlsx', size: '856 KB', type: 'Excel', uploadTime: '2025-06-27 14:25', taskId: 'T202506002' },
    { id: 'M003', name: '手机银行隐私政策_v3.docx', size: '1.2 MB', type: 'Word', uploadTime: '2025-06-27 10:55', taskId: 'T202506003' },
    { id: 'M004', name: '个人贷款合同模板_修订版.docx', size: '980 KB', type: 'Word', uploadTime: '2025-06-20 16:40', taskId: 'T202506004' },
    { id: 'M005', name: '基金销售话术培训材料.pptx', size: '5.6 MB', type: 'PPT', uploadTime: '2025-06-26 10:15', taskId: 'T202506005' }
  ],

  statistics: {
    monthlyReview: [
      { month: '1月', count: 85 },
      { month: '2月', count: 92 },
      { month: '3月', count: 78 },
      { month: '4月', count: 105 },
      { month: '5月', count: 118 },
      { month: '6月', count: 128 }
    ],
    typeDistribution: [
      { type: '宣传材料', count: 45, percent: 35 },
      { type: '合同条款', count: 38, percent: 30 },
      { type: '隐私政策', count: 22, percent: 17 },
      { type: '其他', count: 23, percent: 18 }
    ],
    departmentRanking: [
      { name: '零售金融部', count: 32 },
      { name: '信用卡中心', count: 28 },
      { name: '数字银行部', count: 24 },
      { name: '财富管理部', count: 21 },
      { name: '个人金融部', count: 18 }
    ],
    complianceRate: 94.5,
    avgReviewTime: 1.8,
    weeklyTrend: [
      { date: '06-23', reviewCount: 12, highRiskCount: 3 },
      { date: '06-24', reviewCount: 15, highRiskCount: 4 },
      { date: '06-25', reviewCount: 10, highRiskCount: 2 },
      { date: '06-26', reviewCount: 18, highRiskCount: 5 },
      { date: '06-27', reviewCount: 14, highRiskCount: 4 },
      { date: '06-28', reviewCount: 16, highRiskCount: 6 },
      { date: '06-29', reviewCount: 11, highRiskCount: 3 }
    ],
    aiRiskPointsTotal: 186,
    manualReviewCount: 98,
    manualReviewRate: 78.6
  },

  reports: [
    {
      id: 'RPT202506003',
      taskId: 'T202506007',
      materialName: '个人住房按揭贷款合同（2025版）',
      materialType: '合同条款',
      department: '零售金融部',
      riskCount: 4,
      highRiskCount: 1,
      generator: '徐涵仪',
      generateTime: '2025-06-27 17:30',
      status: 'archived',
      submitTime: '2025-06-27 16:50',
      riskPoints: [
        { text: '提前还款违约金', violationType: '费用期限披露不清', riskLevel: 'medium', status: 'confirmed', suggestion: '建议在签约前以粗体提示客户注意。' }
      ]
    },
    {
      id: 'RPT202506002',
      taskId: 'T202506006',
      materialName: '结构性存款风险揭示书',
      materialType: '风险揭示书',
      department: '合规部',
      riskCount: 2,
      highRiskCount: 0,
      generator: '徐涵仪',
      generateTime: '2025-06-27 15:10',
      status: 'archived',
      submitTime: '2025-06-27 14:20',
      riskPoints: []
    },
    {
      id: 'RPT202506001',
      taskId: 'T202506001',
      materialName: '反诈安全提示短信（通用版）',
      materialType: '短信文案',
      department: '合规部',
      riskCount: 1,
      highRiskCount: 0,
      generator: '徐涵仪',
      generateTime: '2025-06-24 10:20',
      status: 'pending',
      submitTime: '2025-06-23 08:50',
      riskPoints: []
    }
  ]
};

/* ===== Menu Config ===== */
const MENUS = [
  {
    id: 'task',
    label: '任务管理中心',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>'
  },
  {
    id: 'material',
    label: '材料提交与预览中心',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'
  },
  {
    id: 'review',
    label: 'AI 审查与在线编辑',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
  },
  {
    id: 'statistics',
    label: '台账与统计中心',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>'
  }
];

/* ===== State ===== */
let currentPage = 'task';
let currentReviewTask = null;
let taskFilters = {
  search: '',
  materialType: '',
  department: '',
  reviewStatus: '',
  riskLevel: ''
};

let taskSearchComposing = false;

let materialFormState = {
  fileName: '',
  fileType: '',
  uploadTime: '',
  materialName: '',
  materialType: '',
  department: '',
  productName: '',
  notes: '',
  previewContent: '',
  isEditing: false,
  taskId: null
};

let reviewPageState = {
  taskId: null,
  activeTab: 'ocr',
  sortBy: 'appearance',
  violationFilter: 'all',
  riskLevelFilter: 'all',
  riskPoints: [],
  activeRiskId: null,
  modal: { open: false, riskId: null, mode: 'view' }
};

let statisticsPageState = {
  modalReportId: null
};

let authState = {
  isLoggedIn: true,
  showUserMenu: false,
  showLoginModal: false
};

/* ===== Constants ===== */
const REVIEW_STATUS_MAP = {
  parsing: '待解析',
  review: '待复核',
  approved: '已通过',
  returned: '退回修改',
  reported: '已生成报告'
};

const RISK_LEVEL_MAP = {
  high: '高风险',
  medium: '中风险',
  low: '低风险',
  unknown: '未识别'
};

const VIOLATION_TYPES = [
  '误导宣传', '收益承诺', '风险披露不足',
  '适当性管理不足', '费用期限披露不清', '个人信息授权不清'
];

const DEFAULT_RISK_POINTS = [
  {
    id: 'rp1', order: 1, text: '保本保收益', violationType: '收益承诺', riskLevel: 'high',
    location: '第 1 段',
    description: '该表述容易使消费者误认为产品本金和收益得到保证。',
    suggestion: '建议改为"产品收益存在波动，过往业绩不代表未来表现，投资需谨慎。"',
    ruleBasis: '营销宣传不得明示或暗示保本、无风险、保收益。',
    status: 'pending', customSuggestion: ''
  },
  {
    id: 'rp2', order: 2, text: '零风险', violationType: '误导宣传', riskLevel: 'high',
    location: '第 1 段',
    description: '金融产品通常存在市场、信用或流动性风险，零风险表述不准确。',
    suggestion: '删除"零风险"，补充产品风险等级和主要风险提示。',
    ruleBasis: '信息披露应真实、准确、完整，不得误导消费者。',
    status: 'pending', customSuggestion: ''
  },
  {
    id: 'rp3', order: 3, text: '适合所有客户', violationType: '适当性管理不足', riskLevel: 'high',
    location: '第 1 段',
    description: '该表述忽略客户风险承受能力差异，可能违反适当性管理要求。',
    suggestion: '明确适用客户风险等级和目标客群。',
    ruleBasis: '金融机构应将合适的产品提供给合适的消费者。',
    status: 'pending', customSuggestion: ''
  },
  {
    id: 'rp4', order: 4, text: '最高收益 5.8%', violationType: '风险披露不足', riskLevel: 'medium',
    location: '第 2 段',
    description: '仅突出最高收益，未说明收益不确定性和风险条件。',
    suggestion: '补充收益测算依据，并提示收益不代表承诺收益。',
    ruleBasis: '营销宣传不得片面强调收益而弱化风险。',
    status: 'pending', customSuggestion: ''
  },
  {
    id: 'rp5', order: 5, text: '随时可赎回', violationType: '费用期限披露不清', riskLevel: 'medium',
    location: '第 2 段',
    description: '如产品存在封闭期、赎回限制或手续费，该表述可能引发误解。',
    suggestion: '补充赎回规则、到账时间和可能产生的费用。',
    ruleBasis: '产品期限、费用、限制条件应充分披露。',
    status: 'pending', customSuggestion: ''
  }
];

const DEMO_OCR_RAW_TEXT = `【稳盈精选理财产品营销海报】

主标题：稳盈精选 · 财富无忧
副标题：保本保收益，零风险理财新选择，适合所有客户

产品亮点：
• 业绩比较基准最高收益 5.8%，收益可观
• 灵活便捷，随时可赎回，T+0 到账
• 银行信誉背书，安全可靠

【风险提示】投资有风险，入市需谨慎。（字体较小，不易辨识）`;

const OCR_RAW_TEXT = DEMO_OCR_RAW_TEXT;

/* ===== Utility Functions ===== */
function formatDate(date) {
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}年${m}月${d}日 ${weekdays[date.getDay()]}`;
}

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateTime(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const h = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${h}:${min}`;
}

function getFileTypeFromName(fileName) {
  const ext = fileName.split('.').pop().toLowerCase();
  const map = { png: 'PNG', jpg: 'JPG', jpeg: 'JPG', pdf: 'PDF', doc: 'Word', docx: 'Word', txt: 'TXT' };
  return map[ext] || ext.toUpperCase();
}

function generateTaskId() {
  const maxNum = MOCK_DATA.tasks.reduce((max, t) => {
    const n = parseInt(t.id.replace('T202506', ''), 10);
    return n > max ? n : max;
  }, 0);
  return `T202506${String(maxNum + 1).padStart(3, '0')}`;
}

function generateMockPreviewContent(form) {
  const name = form.materialName || form.fileName.replace(/\.[^.]+$/, '') || '送审材料';
  const type = form.materialType || '未指定';
  const dept = form.department || '未指定';
  const product = form.productName || '无';
  const notes = form.notes || '无';

  const typeSamples = {
    '产品说明书': `【${name}】\n\n一、产品概述\n本产品面向合格投资者发售，投资期限及收益结构以产品合同为准。\n\n二、预期收益\n业绩比较基准：3.5%-4.2%（非承诺收益）\n\n三、风险提示\n本产品不保证本金和收益，投资者可能面临本金损失风险。\n\n关联产品：${product}\n备注：${notes}`,
    '营销海报': `【${name}】\n\n主标题：稳盈精选 · 财富无忧\n副标题：保本保收益，零风险理财新选择，适合所有客户\n\n产品亮点：\n• 业绩比较基准最高收益 5.8%，收益可观\n• 灵活便捷，随时可赎回，T+0 到账\n\n提交部门：${dept}\n关联产品：${product}\n备注：${notes}`,
    '短信文案': `【XX银行】${name}\n\n尊敬的客户，您关注的${product !== '无' ? product : '金融服务'}现已开放申请，详情咨询网点或客服955XX。退订回T。\n\n提交部门：${dept}\n备注：${notes}`,
    'App 弹窗': `【${name}】\n\n弹窗标题：为您推荐\n弹窗内容：根据您的偏好，为您精选以下产品/服务，点击查看详情。\n\n按钮：立即查看 | 稍后再说\n\n关联产品：${product}\n备注：${notes}`,
    '销售话术': `【${name}】\n\n开场：您好，我是XX银行客户经理，今天向您介绍${product !== '无' ? product : '我行产品'}。\n\n要点：\n1. 产品性质及风险等级说明\n2. 适合客户群体\n3. 不得承诺保本保息\n\n备注：${notes}`,
    '合同条款': `【${name}】\n\n第一条 贷款/产品金额与期限\n第二条 利率及费用\n第三条 还款/兑付方式\n第四条 双方权利义务\n第五条 违约责任\n\n关联产品：${product}\n备注：${notes}`,
    '风险揭示书': `【${name}】\n\n一、产品风险等级：R3\n二、可能面临的风险：市场风险、流动性风险等\n三、最不利情况：投资者可能损失全部本金\n四、投资者确认：已阅读并理解上述风险\n\n关联产品：${product}\n备注：${notes}`
  };

  return typeSamples[type] || `【${name}】\n\n材料类型：${type}\n提交部门：${dept}\n关联产品：${product}\n\n--- 模拟材料正文 ---\n\n本材料内容为送审预览示例，具体条款以正式文件为准。请审查人员重点关注收益承诺、风险提示及消费者适当性相关表述。\n\n备注：${notes}`;
}

function generateMockAISuggestions(content) {
  const suggestions = [];
  const rules = [
    { keywords: ['保本', '保息', '零风险', '稳赚', '稳赚不赔'], type: '违规', level: 'high', text: '检测到承诺保本保息或零风险表述，违反消费者权益保护及理财销售相关规定。' },
    { keywords: ['100%', '历史兑付率', '绝对'], type: '违规', level: 'high', text: '检测到绝对化或过往业绩暗示表述，需添加免责声明。' },
    { keywords: ['预期收益', '年化', '利率'], type: '建议', level: 'medium', text: '收益/利率相关表述需注明基准依据及"非承诺收益"提示。' },
    { keywords: ['免费', '0手续费', '0利息'], type: '建议', level: 'medium', text: '优惠活动表述需明确适用条件、有效期及限制条款。' }
  ];

  rules.forEach(rule => {
    if (rule.keywords.some(kw => content.includes(kw))) {
      suggestions.push({ type: rule.type, level: rule.level, text: rule.text });
    }
  });

  if (suggestions.length === 0) {
    suggestions.push(
      { type: '建议', level: 'medium', text: '建议在材料显著位置补充完整风险提示及免责声明。' },
      { type: '建议', level: 'low', text: '部分表述可进一步规范，建议参照最新消保审查标准修订。' }
    );
  }

  return suggestions;
}

function inferRiskFromSuggestions(suggestions) {
  if (suggestions.some(s => s.level === 'high')) return 'high';
  if (suggestions.some(s => s.level === 'medium')) return 'medium';
  if (suggestions.length > 0) return 'low';
  return 'unknown';
}

function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function syncModalBodyScroll() {
  const locked = !!statisticsPageState.modalReportId
    || (currentPage === 'review' && reviewPageState.modal.open)
    || authState.showLoginModal;
  document.body.classList.toggle('modal-open', locked);
}

function openModal(modalId, payload) {
  if (modalId === 'reportModal') {
    statisticsPageState.modalReportId = payload;
    syncModalBodyScroll();
    if (currentPage === 'statistics') renderContent();
  }
}

function closeModal(modalId) {
  if (modalId === 'reportModal') {
    closeReportModal();
  }
}

function openReportModal(reportId) {
  openModal('reportModal', reportId);
}

function closeReportModal() {
  statisticsPageState.modalReportId = null;
  syncModalBodyScroll();
  if (currentPage === 'statistics') {
    renderContent();
  }
}

let statisticsClickBound = false;

function handleStatisticsDelegatedClick(e) {
  if (currentPage !== 'statistics') return;

  const target = e.target;

  if (target.closest('#reportModalClose') || target.id === 'reportModalCloseBtn') {
    e.preventDefault();
    closeReportModal();
    return;
  }

  if (target.id === 'reportModal') {
    closeReportModal();
    return;
  }

  const archiveModalBtn = target.closest('#reportModalArchiveBtn');
  if (archiveModalBtn) {
    archiveReport(archiveModalBtn.dataset.id);
    closeReportModal();
    showToast('报告已归档');
    return;
  }

  const viewBtn = target.closest('[data-action="view-report"]');
  if (viewBtn) {
    openReportModal(viewBtn.dataset.id);
    return;
  }

  const archiveBtn = target.closest('[data-action="archive-report"]');
  if (archiveBtn) {
    archiveReport(archiveBtn.dataset.id);
    showToast('报告已归档');
    renderContent();
  }
}

function initModalEscHandler() {
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (statisticsPageState.modalReportId) {
      e.preventDefault();
      closeReportModal();
      return;
    }

    if (currentPage === 'review' && reviewPageState.modal.open) {
      e.preventDefault();
      closeReviewModal();
      renderContent();
      return;
    }

    if (authState.showLoginModal) {
      e.preventDefault();
      closeLoginModal();
      renderTopbarUser();
    }
  });
}

function renderEmptyState(message, hint) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">📋</div>
      <p>${message}</p>
      ${hint ? `<small>${hint}</small>` : ''}
    </div>
  `;
}

function getDemoTask() {
  return MOCK_DATA.tasks.find(t => t.id === DEMO_TASK_ID) || MOCK_DATA.tasks[0];
}

function getOcrTextForTask(task) {
  if (!task) return DEMO_OCR_RAW_TEXT;
  if (task.isDemo || task.id === DEMO_TASK_ID) return DEMO_OCR_RAW_TEXT;
  return task.content || DEMO_OCR_RAW_TEXT;
}

function initDemoTask() {
  const demo = MOCK_DATA.tasks.find(t => t.id === DEMO_TASK_ID);
  if (!demo) return;
  demo.content = DEMO_OCR_RAW_TEXT;
  if (!demo.riskPoints || demo.riskPoints.length === 0) {
    demo.riskPoints = cloneDefaultRiskPoints();
  }
  currentReviewTask = demo;
}

function saveReviewStateToTask() {
  if (!reviewPageState.taskId) return;
  const idx = MOCK_DATA.tasks.findIndex(t => t.id === reviewPageState.taskId);
  if (idx < 0) return;
  MOCK_DATA.tasks[idx].riskPoints = reviewPageState.riskPoints.map(rp => ({ ...rp }));
  if (currentReviewTask && currentReviewTask.id === reviewPageState.taskId) {
    currentReviewTask = MOCK_DATA.tasks[idx];
  }
}

function computeTaskStats(tasks) {
  const today = getTodayStr();
  return {
    pendingReview: tasks.filter(t => t.reviewStatus === 'review').length,
    highRisk: tasks.filter(t => t.riskLevel === 'high').length,
    todaySubmit: tasks.filter(t => t.submitTime.startsWith(today)).length,
    reported: tasks.filter(t => t.reviewStatus === 'reported').length
  };
}

function sortTasksByTime(tasks) {
  return [...tasks].sort((a, b) => new Date(b.submitTime) - new Date(a.submitTime));
}

function filterTasks(tasks, filters) {
  return tasks.filter(t => {
    if (filters.search && !t.name.includes(filters.search)) return false;
    if (filters.materialType && t.materialType !== filters.materialType) return false;
    if (filters.department && t.department !== filters.department) return false;
    if (filters.reviewStatus && t.reviewStatus !== filters.reviewStatus) return false;
    if (filters.riskLevel && t.riskLevel !== filters.riskLevel) return false;
    return true;
  });
}

function getReviewStatusTag(status) {
  const map = {
    parsing: '<span class="tag tag-status-parsing">待解析</span>',
    review: '<span class="tag tag-status-review">待复核</span>',
    approved: '<span class="tag tag-status-approved">已通过</span>',
    returned: '<span class="tag tag-status-returned">退回修改</span>',
    reported: '<span class="tag tag-status-reported">已生成报告</span>'
  };
  return map[status] || status;
}

function getRiskLevelTag(level) {
  const map = {
    high: '<span class="tag tag-high">高风险</span>',
    medium: '<span class="tag tag-medium">中风险</span>',
    low: '<span class="tag tag-low">低风险</span>',
    unknown: '<span class="tag tag-risk-unknown">未识别</span>'
  };
  return map[level] || level;
}

function getFileTypeAbbr(type) {
  const map = { PDF: 'PDF', Excel: 'XLS', Word: 'DOC', PPT: 'PPT' };
  return map[type] || 'FILE';
}

function getSuggestionLevelTag(level) {
  const map = {
    high: '<span class="tag tag-high">高风险</span>',
    medium: '<span class="tag tag-medium">中风险</span>',
    low: '<span class="tag tag-low">低风险</span>'
  };
  return map[level] || '';
}

const TASK_STAT_ICONS = {
  pending: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/><line x1="8" y1="9" x2="10" y2="9"/></svg>`,
  highRisk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  todaySubmit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/><line x1="8" y1="11" x2="16" y2="11"/></svg>`,
  reported: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 14 11 16 15 12"/></svg>`
};

function renderTaskStatCard(label, value, trend, valueClass, iconKey) {
  return `
    <div class="stat-card stat-card-dashboard">
      <div class="stat-card-content">
        <div class="stat-label">${label}</div>
        <div class="stat-value ${valueClass}">${value}</div>
        <div class="stat-trend">${trend}</div>
      </div>
      <div class="stat-card-icon" aria-hidden="true">${TASK_STAT_ICONS[iconKey]}</div>
    </div>
  `;
}

/* ===== Page Renderers ===== */
function renderTaskTableBody(tasks, filtered) {
  if (tasks.length === 0) {
    return `
      <tr>
        <td colspan="7">
          ${renderEmptyState('暂无送审材料', '请前往「材料提交与预览中心」上传材料')}
        </td>
      </tr>
    `;
  }
  if (filtered.length === 0) {
    return `
      <tr>
        <td colspan="7">
          ${renderEmptyState('未找到符合条件的材料', '请调整筛选条件或点击重置')}
        </td>
      </tr>
    `;
  }
  return filtered.map(t => `
    <tr>
      <td>${t.name}</td>
      <td>${t.materialType}</td>
      <td>${t.department}</td>
      <td>${t.submitTime}</td>
      <td>${getReviewStatusTag(t.reviewStatus)}</td>
      <td>${getRiskLevelTag(t.riskLevel)}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-link" data-action="view" data-id="${t.id}">查看</button>
          <button class="btn btn-link" data-action="review" data-id="${t.id}">进入审查</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function getFilteredTaskList() {
  return sortTasksByTime(filterTasks(MOCK_DATA.tasks, taskFilters));
}

function updateTaskTable() {
  const tbody = document.getElementById('taskTableBody');
  const hint = document.getElementById('taskFilterHint');
  if (!tbody) return;

  const { tasks } = MOCK_DATA;
  const filtered = getFilteredTaskList();
  tbody.innerHTML = renderTaskTableBody(tasks, filtered);
  if (hint) hint.textContent = `共 ${filtered.length} 条记录`;
  bindTaskTableActions();
}

function bindTaskTableActions() {
  document.querySelectorAll('#taskTableBody [data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const taskId = btn.dataset.id;
      const action = btn.dataset.action;
      const task = MOCK_DATA.tasks.find(t => t.id === taskId);
      if (!task) return;

      if (action === 'view') {
        viewTaskDetail(task);
      } else if (action === 'review') {
        enterReview(taskId);
      }
    });
  });
}

function renderTaskPage() {
  const { tasks, materialTypes, departments } = MOCK_DATA;
  const stats = computeTaskStats(tasks);
  const filtered = getFilteredTaskList();

  const statusOptions = [
    { value: 'parsing', label: '待解析' },
    { value: 'review', label: '待复核' },
    { value: 'approved', label: '已通过' },
    { value: 'returned', label: '退回修改' },
    { value: 'reported', label: '已生成报告' }
  ];

  const riskOptions = [
    { value: 'high', label: '高风险' },
    { value: 'medium', label: '中风险' },
    { value: 'low', label: '低风险' },
    { value: 'unknown', label: '未识别' }
  ];

  return `
    <div class="page-header">
      <h2 class="page-title">任务管理中心</h2>
      <p class="page-desc">查看所有送审材料，支持筛选、搜索和进入审查</p>
    </div>

    <div class="stats-row stats-row-dashboard">
      ${renderTaskStatCard('待复核材料数', stats.pendingReview, '需优先处理', 'primary', 'pending')}
      ${renderTaskStatCard('高风险材料数', stats.highRisk, '重点关注', 'danger', 'highRisk')}
      ${renderTaskStatCard('今日提交数', stats.todaySubmit, '今日新增送审', 'warning', 'todaySubmit')}
      ${renderTaskStatCard('已生成报告数', stats.reported, '审查已完成归档', 'success', 'reported')}
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">送审材料列表</span>
      </div>
      <div class="filter-bar task-filter-bar">
        <input type="text" id="taskSearch" class="search-input" placeholder="搜索材料名称..." value="${taskFilters.search}">
        <select id="filterMaterialType" class="select-input">
          <option value="">全部材料类型</option>
          ${materialTypes.map(t => `<option value="${t}" ${taskFilters.materialType === t ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
        <select id="filterDepartment" class="select-input">
          <option value="">全部提交部门</option>
          ${departments.map(d => `<option value="${d}" ${taskFilters.department === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
        <select id="filterReviewStatus" class="select-input">
          <option value="">全部审查状态</option>
          ${statusOptions.map(s => `<option value="${s.value}" ${taskFilters.reviewStatus === s.value ? 'selected' : ''}>${s.label}</option>`).join('')}
        </select>
        <select id="filterRiskLevel" class="select-input">
          <option value="">全部风险等级</option>
          ${riskOptions.map(r => `<option value="${r.value}" ${taskFilters.riskLevel === r.value ? 'selected' : ''}>${r.label}</option>`).join('')}
        </select>
        <button id="filterReset" class="btn btn-default">重置</button>
        <span id="taskFilterHint" class="filter-result-hint">共 ${filtered.length} 条记录</span>
      </div>
      <div class="card-body" style="padding-top: 0;">
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>材料名称</th>
                <th>材料类型</th>
                <th>提交部门</th>
                <th>提交时间</th>
                <th>审查状态</th>
                <th>风险等级</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody id="taskTableBody">
              ${renderTaskTableBody(tasks, filtered)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function bindTaskPageEvents() {
  const searchInput = document.getElementById('taskSearch');
  const materialTypeSelect = document.getElementById('filterMaterialType');
  const departmentSelect = document.getElementById('filterDepartment');
  const reviewStatusSelect = document.getElementById('filterReviewStatus');
  const riskLevelSelect = document.getElementById('filterRiskLevel');
  const resetBtn = document.getElementById('filterReset');

  if (!searchInput) return;

  function syncTaskFiltersFromDOM() {
    taskFilters = {
      search: searchInput.value.trim(),
      materialType: materialTypeSelect.value,
      department: departmentSelect.value,
      reviewStatus: reviewStatusSelect.value,
      riskLevel: riskLevelSelect.value
    };
  }

  function applyFilters() {
    syncTaskFiltersFromDOM();
    updateTaskTable();
  }

  searchInput.addEventListener('compositionstart', () => {
    taskSearchComposing = true;
  });

  searchInput.addEventListener('compositionend', () => {
    taskSearchComposing = false;
    applyFilters();
  });

  searchInput.addEventListener('input', () => {
    if (taskSearchComposing) return;
    applyFilters();
  });

  materialTypeSelect.addEventListener('change', applyFilters);
  departmentSelect.addEventListener('change', applyFilters);
  reviewStatusSelect.addEventListener('change', applyFilters);
  riskLevelSelect.addEventListener('change', applyFilters);

  resetBtn.addEventListener('click', () => {
    taskFilters = { search: '', materialType: '', department: '', reviewStatus: '', riskLevel: '' };
    taskSearchComposing = false;
    searchInput.value = '';
    materialTypeSelect.value = '';
    departmentSelect.value = '';
    reviewStatusSelect.value = '';
    riskLevelSelect.value = '';
    updateTaskTable();
  });

  bindTaskTableActions();
}

function viewTaskDetail(task) {
  alert(
    `材料名称：${task.name}\n` +
    `材料类型：${task.materialType}\n` +
    `提交部门：${task.department}\n` +
    `提交时间：${task.submitTime}\n` +
    `审查状态：${REVIEW_STATUS_MAP[task.reviewStatus]}\n` +
    `风险等级：${RISK_LEVEL_MAP[task.riskLevel]}`
  );
}

function enterReview(taskId) {
  const task = MOCK_DATA.tasks.find(t => t.id === taskId);
  if (!task) return;
  currentReviewTask = task;
  ensureReviewPageState(task);
  switchPage('review', true);
}

function cloneDefaultRiskPoints() {
  return DEFAULT_RISK_POINTS.map(rp => ({ ...rp }));
}

function ensureReviewPageState(task) {
  if (reviewPageState.taskId !== task.id) {
    reviewPageState.taskId = task.id;
    reviewPageState.activeTab = 'ocr';
    reviewPageState.sortBy = 'appearance';
    reviewPageState.violationFilter = 'all';
    reviewPageState.riskLevelFilter = 'all';
    reviewPageState.riskPoints = task.riskPoints
      ? task.riskPoints.map(rp => ({ ...rp }))
      : cloneDefaultRiskPoints();
    reviewPageState.activeRiskId = null;
    reviewPageState.modal = { open: false, riskId: null, mode: 'view' };
  }
}

function getRiskPointStatusLabel(status) {
  const map = { pending: '待确认', confirmed: '已确认', modified: '已人工修改' };
  return map[status] || status;
}

function getRiskPointStatusTag(status) {
  const map = {
    pending: '<span class="tag tag-status-review">待确认</span>',
    confirmed: '<span class="tag tag-status-approved">已确认</span>',
    modified: '<span class="tag tag-status-modified">已人工修改</span>'
  };
  return map[status] || status;
}

function buildOcrHtml(text, riskPoints) {
  let html = escapeHtml(text || DEMO_OCR_RAW_TEXT);
  const sorted = [...riskPoints].sort((a, b) => b.text.length - a.text.length);
  sorted.forEach(rp => {
    const escaped = escapeHtml(rp.text);
    const isLocated = reviewPageState.activeRiskId === rp.id;
    const locatedClass = isLocated ? ' risk-highlight-located' : '';
    const mark = `<mark class="risk-highlight risk-${rp.riskLevel}${locatedClass}" data-risk-id="${rp.id}">${escaped}</mark>`;
    html = html.split(escaped).join(mark);
  });
  return html.replace(/\n/g, '<br>');
}

function focusRiskPoint(riskId) {
  if (!riskId) return;
  reviewPageState.activeRiskId = riskId;

  if (reviewPageState.activeTab !== 'ocr') {
    reviewPageState.activeTab = 'ocr';
    renderContent();
  } else {
    updateRiskHighlightUI();
  }

  requestAnimationFrame(() => scrollToRiskTargets(riskId));
}

function updateRiskHighlightUI() {
  document.querySelectorAll('.risk-highlight[data-risk-id]').forEach(el => {
    el.classList.toggle('risk-highlight-located', el.dataset.riskId === reviewPageState.activeRiskId);
  });
  document.querySelectorAll('.risk-card[data-risk-id]').forEach(card => {
    const isActive = card.dataset.riskId === reviewPageState.activeRiskId;
    card.classList.toggle('risk-card-active', isActive);
  });
}

function scrollToRiskTargets(riskId) {
  const highlight = document.querySelector(`.risk-highlight[data-risk-id="${riskId}"]`);
  const card = document.getElementById(`risk-card-${riskId}`);
  if (highlight) {
    highlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function getFilteredRiskPoints() {
  let points = [...reviewPageState.riskPoints];

  if (reviewPageState.violationFilter !== 'all') {
    points = points.filter(rp => rp.violationType === reviewPageState.violationFilter);
  }
  if (reviewPageState.riskLevelFilter !== 'all') {
    points = points.filter(rp => rp.riskLevel === reviewPageState.riskLevelFilter);
  }

  if (reviewPageState.sortBy === 'risk') {
    const order = { high: 0, medium: 1, low: 2 };
    points.sort((a, b) => (order[a.riskLevel] ?? 9) - (order[b.riskLevel] ?? 9));
  } else {
    points.sort((a, b) => a.order - b.order);
  }

  return points;
}

function getRiskPointById(id) {
  return reviewPageState.riskPoints.find(rp => rp.id === id);
}

function confirmRiskPoint(id) {
  const rp = getRiskPointById(id);
  if (rp) rp.status = 'confirmed';
  saveReviewStateToTask();
}

function modifyRiskPoint(id, customSuggestion) {
  const rp = getRiskPointById(id);
  if (rp) {
    rp.customSuggestion = customSuggestion;
    rp.status = 'modified';
  }
  saveReviewStateToTask();
}

function renderReviewModal() {
  if (!reviewPageState.modal.open || !reviewPageState.modal.riskId) return '';

  const rp = getRiskPointById(reviewPageState.modal.riskId);
  if (!rp) return '';

  const isEdit = reviewPageState.modal.mode === 'edit';
  const suggestionText = rp.customSuggestion || rp.suggestion;

  return `
    <div class="modal-overlay" id="reviewModal">
      <div class="modal-dialog">
        <div class="modal-header">
          <span class="modal-title">审查意见详情</span>
          <button type="button" class="modal-close" id="modalCloseBtn">&times;</button>
        </div>
        <div class="modal-body">
          <div class="modal-field">
            <div class="modal-field-label">原文</div>
            <div class="modal-field-value modal-highlight-text">${escapeHtml(rp.text)}</div>
          </div>
          <div class="modal-field">
            <div class="modal-field-label">风险说明</div>
            <div class="modal-field-value">${escapeHtml(rp.description)}</div>
          </div>
          <div class="modal-field">
            <div class="modal-field-label">修改建议</div>
            ${isEdit ? `
              <textarea id="modalEditTextarea" class="modal-textarea">${escapeHtml(suggestionText)}</textarea>
            ` : `
              <div class="modal-field-value">${escapeHtml(suggestionText)}</div>
            `}
          </div>
          <div class="modal-field">
            <div class="modal-field-label">规则依据</div>
            <div class="modal-field-value modal-rule-text">${escapeHtml(rp.ruleBasis)}</div>
          </div>
        </div>
        <div class="modal-footer">
          ${isEdit ? `
            <button type="button" class="btn btn-default" id="modalCancelEditBtn">取消</button>
            <button type="button" class="btn btn-primary" id="modalSaveEditBtn">保存修改</button>
          ` : `
            <button type="button" class="btn btn-default" id="modalModifyBtn">我要修改</button>
            <button type="button" class="btn btn-primary" id="modalAdoptBtn">确定采纳</button>
          `}
        </div>
      </div>
    </div>
  `;
}

function renderRiskCard(rp) {
  const isActive = reviewPageState.activeRiskId === rp.id;
  const isDone = rp.status === 'confirmed' || rp.status === 'modified';

  return `
    <div class="risk-card ${isActive ? 'risk-card-active' : ''} ${isDone ? 'risk-card-done' : ''}" id="risk-card-${rp.id}" data-risk-id="${rp.id}" role="button" tabindex="0" aria-pressed="${isActive}">
      <div class="risk-card-header">
        ${isDone ? '<span class="risk-card-check">✓</span>' : ''}
        <span class="risk-card-text">${escapeHtml(rp.text)}</span>
      </div>
      <div class="risk-card-meta">
        <span class="risk-card-type">${escapeHtml(rp.violationType)}</span>
        ${getRiskLevelTag(rp.riskLevel)}
        <span class="risk-card-location">${escapeHtml(rp.location)}</span>
      </div>
      <div class="risk-card-status">${getRiskPointStatusTag(rp.status)}</div>
      <div class="risk-card-actions">
        <button type="button" class="btn btn-link" data-action="view-opinion" data-id="${rp.id}">查看修改意见</button>
        ${rp.status === 'pending' ? `<button type="button" class="btn btn-primary btn-sm" data-action="confirm" data-id="${rp.id}">确认</button>` : ''}
      </div>
    </div>
  `;
}

function renderReviewPage() {
  const task = currentReviewTask || getDemoTask();
  ensureReviewPageState(task);

  const riskPoints = reviewPageState.riskPoints;
  const filteredPoints = getFilteredRiskPoints();
  const pendingCount = riskPoints.filter(rp => rp.status === 'pending').length;
  const ocrText = getOcrTextForTask(task);

  return `
    <div class="page-header">
      <h2 class="page-title">AI 审查与在线编辑</h2>
      <p class="page-desc">查看 OCR 识别结果，逐条确认或修改 AI 生成的审查意见</p>
    </div>

    <div class="card review-info-card">
      <div class="review-info-grid">
        <div class="review-info-item">
          <span class="review-info-label">材料名称</span>
          <span class="review-info-value">${escapeHtml(task.name)}</span>
        </div>
        <div class="review-info-item">
          <span class="review-info-label">材料类型</span>
          <span class="review-info-value">${escapeHtml(task.materialType)}</span>
        </div>
        <div class="review-info-item">
          <span class="review-info-label">提交部门</span>
          <span class="review-info-value">${escapeHtml(task.department)}</span>
        </div>
        <div class="review-info-item">
          <span class="review-info-label">提交时间</span>
          <span class="review-info-value">${escapeHtml(task.submitTime)}</span>
        </div>
        <div class="review-info-item">
          <span class="review-info-label">当前审查状态</span>
          <span class="review-info-value">${getReviewStatusTag(task.reviewStatus)}</span>
        </div>
        <div class="review-info-item">
          <span class="review-info-label">AI 识别风险点</span>
          <span class="review-info-value review-info-highlight">${riskPoints.length} 处</span>
        </div>
      </div>
    </div>

    <div class="review-layout">
      <div class="review-left">
        <div class="card review-panel-card">
          <div class="review-tabs">
            <button type="button" class="review-tab ${reviewPageState.activeTab === 'source' ? 'active' : ''}" data-tab="source">源文件视图</button>
            <button type="button" class="review-tab ${reviewPageState.activeTab === 'ocr' ? 'active' : ''}" data-tab="ocr">OCR 识别结果</button>
          </div>
          <div class="review-tab-content">
            ${reviewPageState.activeTab === 'source' ? `
              <div class="source-doc-card">
                <div class="source-doc-header">
                  <span class="source-doc-icon">📄</span>
                  <span class="source-doc-name">${escapeHtml(task.name)}</span>
                </div>
                <div class="source-doc-body">${escapeHtml(ocrText).replace(/\n/g, '<br>')}</div>
                <div class="source-doc-footer">模拟源文件预览 · ${escapeHtml(task.materialType)}</div>
              </div>
            ` : `
              <div class="ocr-result-body" id="ocrResultBody">${buildOcrHtml(ocrText, riskPoints)}</div>
              <div class="ocr-legend">
                <span class="ocr-legend-item"><i class="legend-dot legend-high"></i>高风险</span>
                <span class="ocr-legend-item"><i class="legend-dot legend-medium"></i>中风险</span>
                <span class="ocr-legend-item"><i class="legend-dot legend-low"></i>低风险</span>
              </div>
            `}
          </div>
        </div>
      </div>

      <div class="review-right">
        <div class="card review-panel-card review-risk-panel">
          <div class="review-risk-filters">
            <select id="reviewSortBy" class="select-input select-sm">
              <option value="appearance" ${reviewPageState.sortBy === 'appearance' ? 'selected' : ''}>按出现顺序</option>
              <option value="risk" ${reviewPageState.sortBy === 'risk' ? 'selected' : ''}>按风险等级</option>
            </select>
            <select id="reviewViolationFilter" class="select-input select-sm">
              <option value="all">全部违规类型</option>
              ${VIOLATION_TYPES.map(v => `<option value="${v}" ${reviewPageState.violationFilter === v ? 'selected' : ''}>${v}</option>`).join('')}
            </select>
            <select id="reviewRiskFilter" class="select-input select-sm">
              <option value="all">全部风险等级</option>
              <option value="high" ${reviewPageState.riskLevelFilter === 'high' ? 'selected' : ''}>高风险</option>
              <option value="medium" ${reviewPageState.riskLevelFilter === 'medium' ? 'selected' : ''}>中风险</option>
              <option value="low" ${reviewPageState.riskLevelFilter === 'low' ? 'selected' : ''}>低风险</option>
            </select>
          </div>
          <div class="review-risk-summary">
            共 ${filteredPoints.length} 条风险点 · 待确认 ${pendingCount} 条
          </div>
          <div class="review-risk-list" id="reviewRiskList">
            ${filteredPoints.length === 0 ? renderEmptyState('暂无符合条件的风险点', '请调整筛选条件') : filteredPoints.map(rp => renderRiskCard(rp)).join('')}
          </div>
          <div class="review-risk-footer">
            <button type="button" id="generateReportBtn" class="btn btn-primary btn-block">生成审查报告</button>
          </div>
        </div>
      </div>
    </div>

    ${renderReviewModal()}
  `;
}

function bindReviewPageEvents() {
  document.querySelectorAll('.review-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      reviewPageState.activeTab = tab.dataset.tab;
      renderContent();
    });
  });

  document.getElementById('reviewSortBy')?.addEventListener('change', (e) => {
    reviewPageState.sortBy = e.target.value;
    renderContent();
  });

  document.getElementById('reviewViolationFilter')?.addEventListener('change', (e) => {
    reviewPageState.violationFilter = e.target.value;
    renderContent();
  });

  document.getElementById('reviewRiskFilter')?.addEventListener('change', (e) => {
    reviewPageState.riskLevelFilter = e.target.value;
    renderContent();
  });

  document.querySelectorAll('.risk-highlight[data-risk-id]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      focusRiskPoint(el.dataset.riskId);
    });
  });

  document.querySelectorAll('.risk-card[data-risk-id]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-action]')) return;
      focusRiskPoint(card.dataset.riskId);
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-action]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusRiskPoint(card.dataset.riskId);
      }
    });
  });

  document.querySelectorAll('[data-action="view-opinion"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      reviewPageState.modal = { open: true, riskId: btn.dataset.id, mode: 'view' };
      reviewPageState.activeRiskId = btn.dataset.id;
      renderContent();
    });
  });

  document.querySelectorAll('[data-action="confirm"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      confirmRiskPoint(btn.dataset.id);
      showToast('风险点已确认');
      renderContent();
    });
  });

  document.getElementById('modalCloseBtn')?.addEventListener('click', () => {
    closeReviewModal();
    renderContent();
  });
  document.getElementById('modalAdoptBtn')?.addEventListener('click', () => {
    if (reviewPageState.modal.riskId) confirmRiskPoint(reviewPageState.modal.riskId);
    closeReviewModal();
    showToast('风险点已确认');
    renderContent();
  });
  document.getElementById('modalModifyBtn')?.addEventListener('click', () => {
    reviewPageState.modal.mode = 'edit';
    renderContent();
  });
  document.getElementById('modalCancelEditBtn')?.addEventListener('click', () => {
    reviewPageState.modal.mode = 'view';
    renderContent();
  });
  document.getElementById('modalSaveEditBtn')?.addEventListener('click', () => {
    const textarea = document.getElementById('modalEditTextarea');
    if (textarea && reviewPageState.modal.riskId) {
      modifyRiskPoint(reviewPageState.modal.riskId, textarea.value.trim());
    }
    closeReviewModal();
    showToast('修改意见已保存');
    renderContent();
  });

  document.getElementById('reviewModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'reviewModal') {
      closeReviewModal();
      renderContent();
    }
  });

  document.getElementById('generateReportBtn')?.addEventListener('click', handleGenerateReport);
  syncModalBodyScroll();
}

function closeReviewModal() {
  reviewPageState.modal = { open: false, riskId: null, mode: 'view' };
  syncModalBodyScroll();
}

function handleGenerateReport() {
  const pending = reviewPageState.riskPoints.filter(rp => rp.status === 'pending');
  if (pending.length > 0) {
    if (!window.confirm('仍有未确认风险点，是否继续生成报告？')) return;
  }

  const task = currentReviewTask || getDemoTask();
  task.reviewStatus = 'reported';
  task.riskLevel = inferRiskFromSuggestions(reviewPageState.riskPoints.map(rp => ({
    level: rp.riskLevel
  })));
  task.riskPoints = reviewPageState.riskPoints.map(rp => ({ ...rp }));

  const idx = MOCK_DATA.tasks.findIndex(t => t.id === task.id);
  if (idx >= 0) MOCK_DATA.tasks[idx] = { ...task };

  if (!MOCK_DATA.reports) MOCK_DATA.reports = [];

  const riskPoints = reviewPageState.riskPoints.map(rp => ({ ...rp }));
  const highRiskCount = riskPoints.filter(rp => rp.riskLevel === 'high').length;

  MOCK_DATA.reports.unshift({
    id: generateReportId(),
    taskId: task.id,
    materialName: task.name,
    materialType: task.materialType,
    department: task.department,
    riskCount: riskPoints.length,
    highRiskCount,
    generator: MOCK_DATA.user.name,
    generateTime: formatDateTime(new Date()),
    status: 'pending',
    submitTime: task.submitTime,
    riskPoints
  });

  reviewPageState.taskId = null;
  switchPage('statistics', true);
  showToast('报告已生成');
}

function renderMaterialPage() {
  const { materialTypes, departments } = MOCK_DATA;
  const s = materialFormState;
  const hasFile = !!s.fileName;

  return `
    <div class="page-header">
      <h2 class="page-title">材料提交与预览中心</h2>
      <p class="page-desc">上传送审材料、填写材料信息，并进行源文件预览</p>
    </div>

    <div class="material-submit-layout">
      <div class="card material-form-card">
        <div class="card-header">
          <span class="card-title">材料上传与信息填写</span>
        </div>
        <div class="card-body">
          <div class="upload-zone" id="uploadZone">
            <input type="file" id="materialFileInput" class="upload-file-input"
              accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,.txt">
            <div class="upload-zone-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>
            <div class="upload-zone-title">点击或拖拽上传送审材料</div>
            <div class="upload-zone-hints">
              <span>支持 PNG / JPG / PDF / Word / TXT</span>
              <span>单文件建议 10MB 以内</span>
            </div>
            ${hasFile ? `<div class="upload-file-name">📎 ${s.fileName}</div>` : ''}
          </div>

          <div class="form-group">
            <label class="form-label">材料名称<span class="required">*</span></label>
            <input type="text" id="materialName" class="form-input" placeholder="请输入材料名称" value="${escapeHtml(s.materialName)}">
          </div>

          <div class="form-group">
            <label class="form-label">材料类型<span class="required">*</span></label>
            <select id="materialType" class="form-select">
              <option value="">请选择材料类型</option>
              ${materialTypes.map(t => `<option value="${t}" ${s.materialType === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">提交部门<span class="required">*</span></label>
            <select id="materialDepartment" class="form-select">
              <option value="">请选择提交部门</option>
              ${departments.map(d => `<option value="${d}" ${s.department === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">关联产品名称</label>
            <input type="text" id="materialProduct" class="form-input" placeholder="请输入关联产品名称" value="${escapeHtml(s.productName)}">
          </div>

          <div class="form-group">
            <label class="form-label">备注说明</label>
            <textarea id="materialNotes" class="form-textarea" placeholder="请输入备注说明">${escapeHtml(s.notes)}</textarea>
          </div>

          <div class="form-actions">
            <button type="button" id="saveDraftBtn" class="btn btn-default">保存为草稿</button>
            <button type="button" id="submitMaterialBtn" class="btn btn-primary">提交审查</button>
          </div>
        </div>
      </div>

      <div class="card material-preview-card">
        <div class="card-header">
          <span class="card-title">源文件预览</span>
        </div>
        <div class="card-body">
          ${hasFile ? renderMaterialPreviewContent(s) : `
            <div class="preview-empty">
              <div class="preview-empty-icon">📄</div>
              <p>上传材料后将在此处预览源文件</p>
            </div>
          `}
          ${hasFile ? `
            <div class="preview-actions">
              <button type="button" id="onlineEditBtn" class="btn btn-default">${s.isEditing ? '保存编辑' : '在线编辑'}</button>
              <button type="button" id="parseMaterialBtn" class="btn btn-primary">进行解析</button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderMaterialPreviewContent(s) {
  if (s.isEditing) {
    return `
      <div class="preview-content-wrap">
        <div class="preview-meta">
          <div class="preview-meta-item">
            <span class="preview-meta-label">文件名</span>
            <span class="preview-meta-value">${escapeHtml(s.fileName)}</span>
          </div>
          <div class="preview-meta-item">
            <span class="preview-meta-label">文件类型</span>
            <span class="preview-meta-value">${escapeHtml(s.fileType)}</span>
          </div>
          <div class="preview-meta-item">
            <span class="preview-meta-label">上传时间</span>
            <span class="preview-meta-value">${escapeHtml(s.uploadTime)}</span>
          </div>
        </div>
        <textarea id="previewEditTextarea" class="preview-edit-textarea">${escapeHtml(s.previewContent)}</textarea>
      </div>
    `;
  }

  return `
    <div class="preview-content-wrap">
      <div class="preview-meta">
        <div class="preview-meta-item">
          <span class="preview-meta-label">文件名</span>
          <span class="preview-meta-value">${escapeHtml(s.fileName)}</span>
        </div>
        <div class="preview-meta-item">
          <span class="preview-meta-label">文件类型</span>
          <span class="preview-meta-value">${escapeHtml(s.fileType)}</span>
        </div>
        <div class="preview-meta-item">
          <span class="preview-meta-label">上传时间</span>
          <span class="preview-meta-value">${escapeHtml(s.uploadTime)}</span>
        </div>
      </div>
      <div class="preview-body">
        <div class="preview-body-text">${escapeHtml(s.previewContent)}</div>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function syncMaterialFormFromDOM() {
  const nameEl = document.getElementById('materialName');
  if (!nameEl) return;

  materialFormState.materialName = nameEl.value.trim();
  materialFormState.materialType = document.getElementById('materialType').value;
  materialFormState.department = document.getElementById('materialDepartment').value;
  materialFormState.productName = document.getElementById('materialProduct').value.trim();
  materialFormState.notes = document.getElementById('materialNotes').value.trim();

  const editTextarea = document.getElementById('previewEditTextarea');
  if (editTextarea) {
    materialFormState.previewContent = editTextarea.value;
  }
}

function handleMaterialFile(file) {
  if (!file) return;

  materialFormState.fileName = file.name;
  materialFormState.fileType = getFileTypeFromName(file.name);
  materialFormState.uploadTime = formatDateTime(new Date());
  materialFormState.isEditing = false;

  if (!materialFormState.materialName) {
    materialFormState.materialName = file.name.replace(/\.[^.]+$/, '');
  }

  syncMaterialFormFromDOM();
  materialFormState.previewContent = generateMockPreviewContent(materialFormState);
  renderContent();
}

function buildMaterialTask(options = {}) {
  const {
    reviewStatus = 'parsing',
    riskLevel = 'unknown',
    generateAI = false
  } = options;

  const content = materialFormState.previewContent || generateMockPreviewContent(materialFormState);
  const suggestions = generateAI ? generateMockAISuggestions(content) : [];
  const resolvedRisk = generateAI ? inferRiskFromSuggestions(suggestions) : riskLevel;

  return {
    id: materialFormState.taskId || generateTaskId(),
    name: materialFormState.materialName || materialFormState.fileName.replace(/\.[^.]+$/, ''),
    materialType: materialFormState.materialType || '产品说明书',
    department: materialFormState.department || '产品部',
    submitTime: materialFormState.uploadTime || formatDateTime(new Date()),
    reviewStatus,
    riskLevel: resolvedRisk,
    content,
    suggestions,
    productName: materialFormState.productName,
    notes: materialFormState.notes
  };
}

function upsertMaterialTask(task) {
  const idx = MOCK_DATA.tasks.findIndex(t => t.id === task.id);
  if (idx >= 0) {
    MOCK_DATA.tasks[idx] = task;
  } else {
    MOCK_DATA.tasks.unshift(task);
  }
  materialFormState.taskId = task.id;
}

function bindMaterialPageEvents() {
  const uploadZone = document.getElementById('uploadZone');
  const fileInput = document.getElementById('materialFileInput');
  if (!uploadZone || !fileInput) return;

  uploadZone.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    fileInput.click();
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) {
      handleMaterialFile(fileInput.files[0]);
    }
  });

  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
  });

  uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
  });

  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleMaterialFile(e.dataTransfer.files[0]);
    }
  });

  ['materialName', 'materialType', 'materialDepartment', 'materialProduct', 'materialNotes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', () => {
        syncMaterialFormFromDOM();
        if (materialFormState.fileName) {
          materialFormState.previewContent = generateMockPreviewContent(materialFormState);
          if (!materialFormState.isEditing) {
            renderContent();
          }
        }
      });
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.addEventListener('input', () => syncMaterialFormFromDOM());
      }
    }
  });

  document.getElementById('saveDraftBtn')?.addEventListener('click', () => {
    syncMaterialFormFromDOM();
    showToast('草稿已保存');
  });

  document.getElementById('submitMaterialBtn')?.addEventListener('click', () => {
    syncMaterialFormFromDOM();
    if (!materialFormState.fileName) {
      showToast('请先上传材料');
      return;
    }
    if (!materialFormState.materialName) {
      showToast('请填写材料名称');
      return;
    }
    if (!materialFormState.materialType) {
      showToast('请选择材料类型');
      return;
    }
    if (!materialFormState.department) {
      showToast('请选择提交部门');
      return;
    }

    const task = buildMaterialTask({ reviewStatus: 'parsing', riskLevel: 'unknown' });
    upsertMaterialTask(task);
    showToast('提交成功');
  });

  document.getElementById('onlineEditBtn')?.addEventListener('click', () => {
    if (materialFormState.isEditing) {
      syncMaterialFormFromDOM();
      materialFormState.isEditing = false;
      showToast('编辑内容已保存');
      renderContent();
    } else {
      syncMaterialFormFromDOM();
      materialFormState.isEditing = true;
      renderContent();
    }
  });

  document.getElementById('parseMaterialBtn')?.addEventListener('click', () => {
    syncMaterialFormFromDOM();
    if (!materialFormState.fileName) {
      showToast('请先上传材料');
      return;
    }

    if (!materialFormState.materialName) {
      materialFormState.materialName = materialFormState.fileName.replace(/\.[^.]+$/, '');
    }
    if (!materialFormState.materialType) {
      materialFormState.materialType = '产品说明书';
    }
    if (!materialFormState.department) {
      materialFormState.department = '产品部';
    }

    const task = buildMaterialTask({ reviewStatus: 'review', generateAI: true });
    task.riskPoints = cloneDefaultRiskPoints();
    upsertMaterialTask(task);
    currentReviewTask = task;
    ensureReviewPageState(task);
    materialFormState.isEditing = false;
    switchPage('review', true);
    showToast('解析完成');
  });
}

function renderStatisticsPage() {
  const { statistics, reports } = MOCK_DATA;
  const monthlyCount = statistics.monthlyReview[statistics.monthlyReview.length - 1].count;
  const reportCount = reports.length;

  const weeklyTrend = statistics.weeklyTrend || [];
  const maxReview = Math.max(...weeklyTrend.map(d => d.reviewCount), 1);
  const maxHigh = Math.max(...weeklyTrend.map(d => d.highRiskCount), 1);
  const chartMax = Math.max(maxReview, maxHigh);

  return `
    <div class="page-header">
      <h2 class="page-title">台账与统计中心</h2>
      <p class="page-desc">审查工作量、人工复检情况、风险识别统计及审查报告台账</p>
    </div>

    <div class="stats-row stats-row-5">
      <div class="stat-card">
        <div class="stat-label">本月审查数量</div>
        <div class="stat-value primary">${monthlyCount}</div>
        <div class="stat-trend up">较上月 +8.5%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">AI 识别风险点数量</div>
        <div class="stat-value danger">${statistics.aiRiskPointsTotal}</div>
        <div class="stat-trend">累计识别</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">人工复检数量</div>
        <div class="stat-value warning">${statistics.manualReviewCount}</div>
        <div class="stat-trend">已完成复检</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">人工复检率</div>
        <div class="stat-value success">${statistics.manualReviewRate}%</div>
        <div class="stat-trend up">较上月 +2.1%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已生成报告数量</div>
        <div class="stat-value primary">${reportCount}</div>
        <div class="stat-trend">含待提交 ${reports.filter(r => r.status === 'pending').length} 份</div>
      </div>
    </div>

    <div class="card" style="margin-bottom: 20px;">
      <div class="card-header">
        <span class="card-title">近 7 天审查趋势</span>
        <div class="trend-chart-legend">
          <span class="trend-legend-item"><i class="trend-legend-dot trend-legend-review"></i>审查材料数量</span>
          <span class="trend-legend-item"><i class="trend-legend-dot trend-legend-high"></i>高风险材料数量</span>
        </div>
      </div>
      <div class="card-body">
        <div class="trend-chart">
          <div class="trend-chart-bars">
            ${weeklyTrend.map(day => `
              <div class="trend-day-group">
                <div class="trend-bar-pair">
                  <div class="trend-bar trend-bar-review" style="height: ${(day.reviewCount / chartMax) * 140}px;" title="审查 ${day.reviewCount} 件">
                    <span class="trend-bar-value">${day.reviewCount}</span>
                  </div>
                  <div class="trend-bar trend-bar-high" style="height: ${(day.highRiskCount / chartMax) * 140}px;" title="高风险 ${day.highRiskCount} 件">
                    <span class="trend-bar-value">${day.highRiskCount}</span>
                  </div>
                </div>
                <div class="trend-day-label">${day.date}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">审查报告台账</span>
        <span class="filter-result-hint">共 ${reports.length} 份报告</span>
      </div>
      <div class="card-body" style="padding-top: 0;">
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>报告编号</th>
                <th>材料名称</th>
                <th>材料类型</th>
                <th>提交部门</th>
                <th>风险点数量</th>
                <th>高风险数量</th>
                <th>生成人</th>
                <th>生成时间</th>
                <th>报告状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${reports.length === 0 ? `
                <tr><td colspan="10">${renderEmptyState('暂无审查报告', '请在 AI 审查页面生成审查报告')}</td></tr>
              ` : reports.map(r => `
                <tr>
                  <td>${escapeHtml(r.id)}</td>
                  <td>${escapeHtml(r.materialName)}</td>
                  <td>${escapeHtml(r.materialType)}</td>
                  <td>${escapeHtml(r.department)}</td>
                  <td>${r.riskCount}</td>
                  <td>${r.highRiskCount}</td>
                  <td>${escapeHtml(r.generator)}</td>
                  <td>${escapeHtml(r.generateTime)}</td>
                  <td>${getReportStatusTag(r.status)}</td>
                  <td>
                    <div class="table-actions">
                      <button type="button" class="btn btn-link" data-action="view-report" data-id="${r.id}">查看报告</button>
                      ${r.status === 'pending' ? `<button type="button" class="btn btn-link" data-action="archive-report" data-id="${r.id}">归档</button>` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    ${renderReportModal()}
  `;
}

function generateReportId() {
  const maxNum = (MOCK_DATA.reports || []).reduce((max, r) => {
    const n = parseInt(String(r.id).replace('RPT202506', ''), 10);
    return n > max ? n : max;
  }, 0);
  return `RPT202506${String(maxNum + 1).padStart(3, '0')}`;
}

function getReportStatusTag(status) {
  const map = {
    pending: '<span class="tag tag-status-review">待提交</span>',
    archived: '<span class="tag tag-status-approved">已归档</span>'
  };
  return map[status] || status;
}

function renderReportModal() {
  if (!statisticsPageState.modalReportId) return '';

  const report = MOCK_DATA.reports.find(r => r.id === statisticsPageState.modalReportId);
  if (!report) return '';

  return `
    <div class="modal-overlay" id="reportModal">
      <div class="modal-dialog modal-dialog-lg">
        <div class="modal-header">
          <span class="modal-title">消费者权益保护审查报告</span>
          <button type="button" class="modal-close" id="reportModalClose">&times;</button>
        </div>
        <div class="modal-body report-doc-body">
          ${buildReportDocument(report)}
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-default" id="reportModalCloseBtn">关闭</button>
          ${report.status === 'pending' ? `<button type="button" class="btn btn-primary" id="reportModalArchiveBtn" data-id="${report.id}">确认归档</button>` : ''}
        </div>
      </div>
    </div>
  `;
}

function buildReportDocument(report) {
  const task = MOCK_DATA.tasks.find(t => t.id === report.taskId);
  const riskPoints = report.riskPoints && report.riskPoints.length > 0
    ? report.riskPoints
    : DEFAULT_RISK_POINTS.map(rp => ({ ...rp }));

  const highRisks = riskPoints.filter(rp => rp.riskLevel === 'high');
  const confirmed = riskPoints.filter(rp => rp.status === 'confirmed');
  const modified = riskPoints.filter(rp => rp.status === 'modified');
  const conclusion = highRisks.length > 0
    ? '经审查，该材料存在高风险表述，建议在完成整改并复核确认后方可对外发布。'
    : '经审查，该材料整体合规性较好，建议按照审查意见完善后可进入发布流程。';

  return `
    <div class="report-doc">
      <div class="report-doc-header">
        <h3 class="report-doc-title">金融消费者权益保护审查报告</h3>
        <p class="report-doc-no">报告编号：${escapeHtml(report.id)}</p>
      </div>

      <section class="report-section">
        <h4 class="report-section-title">一、材料基本信息</h4>
        <table class="report-info-table">
          <tr><td>材料名称</td><td>${escapeHtml(report.materialName)}</td></tr>
          <tr><td>材料类型</td><td>${escapeHtml(report.materialType)}</td></tr>
          <tr><td>提交部门</td><td>${escapeHtml(report.department)}</td></tr>
          <tr><td>送审时间</td><td>${escapeHtml(report.submitTime || (task && task.submitTime) || '—')}</td></tr>
          <tr><td>审查人员</td><td>${escapeHtml(report.generator)}</td></tr>
          <tr><td>报告生成时间</td><td>${escapeHtml(report.generateTime)}</td></tr>
        </table>
      </section>

      <section class="report-section">
        <h4 class="report-section-title">二、AI 识别风险点汇总</h4>
        <p class="report-text">本次审查共识别风险点 <strong>${riskPoints.length}</strong> 处，其中高风险 <strong>${highRisks.length}</strong> 处、中风险 <strong>${riskPoints.filter(rp => rp.riskLevel === 'medium').length}</strong> 处。</p>
        <ul class="report-list">
          ${riskPoints.map((rp, i) => `
            <li>${i + 1}. 「${escapeHtml(rp.text)}」— ${escapeHtml(rp.violationType || '违规表述')}（${RISK_LEVEL_MAP[rp.riskLevel] || rp.riskLevel}）</li>
          `).join('')}
        </ul>
      </section>

      <section class="report-section">
        <h4 class="report-section-title">三、审查意见摘要</h4>
        <p class="report-text">经 AI 智能审查与人工复核，该材料在收益承诺、风险披露、适当性管理等方面存在需关注事项。主要问题集中在夸大收益、弱化风险及客群适用性表述不当等，具体意见如下：</p>
        <ul class="report-list">
          ${riskPoints.slice(0, 4).map(rp => `
            <li><strong>${escapeHtml(rp.text)}</strong>：${escapeHtml(rp.description || rp.suggestion || '存在合规风险，建议修订。')}</li>
          `).join('')}
        </ul>
      </section>

      <section class="report-section">
        <h4 class="report-section-title">四、人工确认记录</h4>
        <p class="report-text">审查员 ${escapeHtml(report.generator)} 已完成人工复检，确认记录如下：</p>
        <ul class="report-list">
          <li>已确认采纳 AI 意见：${confirmed.length} 处</li>
          <li>已人工修改意见：${modified.length} 处</li>
          <li>待确认事项：${riskPoints.filter(rp => rp.status === 'pending').length} 处</li>
        </ul>
      </section>

      <section class="report-section">
        <h4 class="report-section-title">五、整改建议</h4>
        <ol class="report-list report-list-ordered">
          ${riskPoints.map(rp => `
            <li>针对「${escapeHtml(rp.text)}」：${escapeHtml(rp.customSuggestion || rp.suggestion || '请按照监管要求修订相关表述。')}</li>
          `).join('')}
        </ol>
      </section>

      <section class="report-section">
        <h4 class="report-section-title">六、审查结论</h4>
        <p class="report-text report-conclusion">${conclusion}</p>
        <p class="report-text report-sign">审查人：${escapeHtml(report.generator)}　　日期：${escapeHtml(report.generateTime.split(' ')[0])}</p>
      </section>
    </div>
  `;
}

function archiveReport(reportId) {
  const report = MOCK_DATA.reports.find(r => r.id === reportId);
  if (report) report.status = 'archived';
}

function bindStatisticsPageEvents() {
  if (!statisticsClickBound) {
    document.getElementById('mainContent').addEventListener('click', handleStatisticsDelegatedClick);
    statisticsClickBound = true;
  }
  syncModalBodyScroll();
}

const PAGE_RENDERERS = {
  task: renderTaskPage,
  material: renderMaterialPage,
  review: renderReviewPage,
  statistics: renderStatisticsPage
};

/* ===== Navigation ===== */
function renderMenu() {
  const menuList = document.getElementById('menuList');
  menuList.innerHTML = MENUS.map(menu => `
    <li class="menu-item">
      <a class="menu-link ${currentPage === menu.id ? 'active' : ''}"
         data-page="${menu.id}">
        <span class="menu-icon">${menu.icon}</span>
        <span>${menu.label}</span>
      </a>
    </li>
  `).join('');

  menuList.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      switchPage(link.dataset.page);
    });
  });
}

function switchPage(pageId, force) {
  if (pageId === currentPage && !force) return;

  if (pageId === 'review') {
    if (!currentReviewTask) currentReviewTask = getDemoTask();
    ensureReviewPageState(currentReviewTask);
  }

  currentPage = pageId;

  const menu = MENUS.find(m => m.id === pageId);
  document.getElementById('breadcrumb').textContent = menu ? menu.label : '';

  renderMenu();
  renderContent();
}

function renderContent() {
  const mainContent = document.getElementById('mainContent');
  const renderer = PAGE_RENDERERS[currentPage];
  mainContent.innerHTML = renderer ? renderer() : '<div class="empty-state"><p>页面不存在</p></div>';

  if (currentPage === 'task') {
    bindTaskPageEvents();
  } else if (currentPage === 'material') {
    bindMaterialPageEvents();
  } else if (currentPage === 'review') {
    bindReviewPageEvents();
  } else if (currentPage === 'statistics') {
    bindStatisticsPageEvents();
  }
}

function initDate() {
  document.getElementById('currentDate').textContent = formatDate(new Date());
}

function getUserInitial(name) {
  return name ? name.charAt(0) : '用';
}

function renderLoginModal() {
  return `
    <div class="modal-overlay" id="loginModal">
      <div class="modal-dialog">
        <div class="modal-header">
          <span class="modal-title">登录智能消保审查平台</span>
          <button type="button" class="modal-close" id="loginModalClose">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">账号</label>
            <input type="text" id="loginAccount" class="form-input" placeholder="请输入账号" value="${escapeHtml(MOCK_DATA.user.name)}">
          </div>
          <div class="form-group">
            <label class="form-label">密码</label>
            <input type="password" id="loginPassword" class="form-input" placeholder="请输入密码" value="demo123">
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-default" id="loginCancelBtn">取消</button>
          <button type="button" class="btn btn-primary" id="loginSubmitBtn">登录</button>
        </div>
      </div>
    </div>
  `;
}

function renderTopbarUser() {
  const container = document.getElementById('topbarUserArea');
  if (!container) return;

  const { user } = MOCK_DATA;

  if (!authState.isLoggedIn) {
    container.innerHTML = `
      <button type="button" id="loginBtn" class="btn btn-primary btn-login-topbar">登录</button>
      ${authState.showLoginModal ? renderLoginModal() : ''}
    `;
  } else {
    container.innerHTML = `
      <div class="topbar-user-area">
        <button type="button" class="topbar-user" id="userMenuTrigger" aria-expanded="${authState.showUserMenu}">
          <div class="user-avatar">${getUserInitial(user.name)}</div>
          <div class="user-info">
            <span class="user-role">${user.role}</span>
            <span class="user-name">${user.name}</span>
          </div>
          <span class="user-menu-arrow ${authState.showUserMenu ? 'open' : ''}" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </span>
        </button>
        ${authState.showUserMenu ? `
          <div class="user-dropdown" id="userDropdown">
            <div class="user-dropdown-meta">
              <span class="user-dropdown-label">当前账号</span>
              <span class="user-dropdown-value">${user.name}</span>
            </div>
            <div class="user-dropdown-meta">
              <span class="user-dropdown-label">角色</span>
              <span class="user-dropdown-value">${user.role}</span>
            </div>
            <div class="user-dropdown-divider"></div>
            <button type="button" class="user-dropdown-action" id="logoutBtn">登出</button>
          </div>
        ` : ''}
      </div>
      ${authState.showLoginModal ? renderLoginModal() : ''}
    `;
  }

  bindTopbarUserEvents();
  syncModalBodyScroll();
}

function closeLoginModal() {
  authState.showLoginModal = false;
  syncModalBodyScroll();
}

function bindTopbarUserEvents() {
  document.getElementById('loginBtn')?.addEventListener('click', () => {
    authState.showLoginModal = true;
    renderTopbarUser();
  });

  document.getElementById('userMenuTrigger')?.addEventListener('click', (e) => {
    e.stopPropagation();
    authState.showUserMenu = !authState.showUserMenu;
    renderTopbarUser();
  });

  document.getElementById('userDropdown')?.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    authState.showUserMenu = false;
    if (window.confirm('确认退出当前账号吗？')) {
      authState.isLoggedIn = false;
      showToast('已退出登录');
    }
    renderTopbarUser();
  });

  document.getElementById('loginModalClose')?.addEventListener('click', () => {
    closeLoginModal();
    renderTopbarUser();
  });

  document.getElementById('loginCancelBtn')?.addEventListener('click', () => {
    closeLoginModal();
    renderTopbarUser();
  });

  document.getElementById('loginSubmitBtn')?.addEventListener('click', () => {
    authState.isLoggedIn = true;
    authState.showLoginModal = false;
    authState.showUserMenu = false;
    showToast('登录成功');
    renderTopbarUser();
  });

  document.getElementById('loginModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'loginModal') {
      closeLoginModal();
      renderTopbarUser();
    }
  });
}

function initTopbarUser() {
  document.addEventListener('click', () => {
    if (authState.showUserMenu) {
      authState.showUserMenu = false;
      renderTopbarUser();
    }
  });
  renderTopbarUser();
}

/* ===== Init ===== */
function init() {
  initDate();
  initDemoTask();
  initTopbarUser();
  initModalEscHandler();
  renderMenu();
  renderContent();
}

document.addEventListener('DOMContentLoaded', init);
