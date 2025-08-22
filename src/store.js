import { reactive, computed } from 'vue';

const state = reactive({
  users: {
    user: { password: '123', role: 'normal' },
    suser: { password: '123', role: 'special' },
    engineer: { password: '123', role: 'engineer' }
  },
  currentUser: null,
  currentRole: null,
  currentOrderId: null,
  uploadedImages: [],
  mockOrders: [
    { id: "HR2023102612345678901", username: "user", repairUnit: "某某公司", repairDate: "2023-10-26", description: "办公室电脑无法开机，电源指示灯不亮。", contactPerson: "张三", userAddress: "某市某区某街道101室", emergencyLevel: "medium", createTime: "2023-10-26 10:30", status: "待处理", serviceInfo: { type: "待填写", product: "待填写", engineer: "待填写" }, cost: "待填写", progress: [{ time: "2023-10-26 10:30", info: "工单已提交", status: "submitted" }] },
    { id: "HR2023102509000012345", username: "user", repairUnit: "某某学校", repairDate: "2023-10-25", description: "教室投影仪显示模糊，有横纹。", contactPerson: "李四", userAddress: "某市某区某学校教学楼203", emergencyLevel: "low", createTime: "2023-10-25 09:00", status: "已完成", serviceInfo: { type: "设备维修", product: "投影仪", engineer: "工程师A" }, cost: "200元", progress: [
      { time: "2023-10-25 09:00", info: "工单已提交", status: "submitted" },
      { time: "2023-10-25 09:30", info: "工程师A已接单", status: "accepted" },
      { time: "2023-10-25 10:30", info: "上门检查，发现灯泡老化", status: "in-progress" },
      { time: "2023-10-25 11:30", info: "更换灯泡，测试正常", status: "in-progress" },
      { time: "2023-10-25 12:00", info: "工单已完成", status: "completed" }
    ] },
    { id: "HR2023102708000000001", username: "suser", repairUnit: "新客户公司", repairDate: "2023-10-27", description: "服务器宕机，无法访问。", contactPerson: "王五", userAddress: "某市某区科技园A座", emergencyLevel: "high", createTime: "2023-10-27 08:00", status: "待接单", serviceInfo: { type: "待填写", product: "待填写", engineer: "待填写" }, cost: "待填写", progress: [{ time: "2023-10-27 08:00", info: "工单已提交", status: "submitted" }] },
    { id: "HR2023102709300000002", username: "suser", repairUnit: "老客户工厂", repairDate: "2023-10-27", description: "生产线设备异响，影响生产。", contactPerson: "赵六", userAddress: "某市某区工业园B区", emergencyLevel: "medium", createTime: "2023-10-27 09:30", status: "待接单", serviceInfo: { type: "待填写", product: "待填写", engineer: "待填写" }, cost: "待填写", images: [], progress: [{ time: "2023-10-27 09:30", info: "工单已提交", status: "submitted" }] }
  ],
  mockProducts: [
    { id: "productA", name: "商品A - 内存条", description: "高性能DDR4内存，适用于各类台式机电脑。", image: "https://design.gemcoder.com/staticResource/echoAiSystemImages/3a989af498f7c461e67c470aa4879ed1.png", prices: [{ date: "2023-08", price: 200 }, { date: "2023-09", price: 210 }, { date: "2023-10", price: 205 }] },
    { id: "productB", name: "商品B - CPU", description: "最新一代处理器，提供卓越性能和稳定性。", image: "https://design.gemcoder.com/staticResource/echoAiSystemImages/13a0c26ac1d2ecbec729cf96414d041b.png", prices: [{ date: "2023-08", price: 1200 }, { date: "2023-09", price: 1250 }, { date: "2023-10", price: 1230 }] }
  ],
  mockComplaints: [
    { id: "CPL202310241500001", username: "user", type: "service", description: "工程师上门不及时，服务态度一般。", submitTime: "2023-10-24 15:00", status: "处理中" }
  ]
});

function login(username, password) {
  const u = state.users[username];
  if (u && u.password === password) {
    state.currentUser = username;
    state.currentRole = u.role;
    return { ok: true };
  }
  return { ok: false, message: '用户名或密码错误' };
}

function register(username, password) {
  if (!username || !password) return { ok: false, message: '用户名或密码不能为空' };
  if (state.users[username]) return { ok: false, message: '该用户名已存在' };
  state.users[username] = { password, role: 'normal' };
  return { ok: true };
}

function logout() {
  state.currentUser = null;
  state.currentRole = null;
}

function generateOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const r = Math.floor(10000 + Math.random() * 90000);
  return `HR${y}${m}${d}${hh}${mm}${ss}${r}`;
}

function submitRepair(payload) {
  if (!state.currentUser) return { ok: false, message: '请先登录' };
  const id = generateOrderId();
  const createTime = new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  const newOrder = {
    id,
    username: state.currentUser,
    repairUnit: payload.repairUnit,
    repairDate: payload.repairDate,
    description: payload.description,
    contactPerson: payload.contactPerson,
    userAddress: payload.userAddress,
    expectedArrivalTime: payload.expectedArrivalTime,
    emergencyLevel: payload.emergencyLevel,
    createTime,
    status: '待处理',
    serviceInfo: { type: '待填写', product: '待填写', engineer: '待填写' },
    cost: '待填写',
    images: payload.images || [],
    progress: [{ time: createTime, info: '工单已提交', status: 'submitted' }]
  };
  state.mockOrders.push(newOrder);
  return { ok: true, id };
}

function getUserOrders(username) {
  return state.mockOrders.filter(o => o.username === username).sort((a,b)=> new Date(b.createTime) - new Date(a.createTime));
}
function getOrderById(id) {
  return state.mockOrders.find(o => o.id === id);
}

function takeOrder(id, engineerName) {
  const o = getOrderById(id);
  if (!o || o.status !== '待接单') return { ok: false, message: '无法接单' };
  o.status = '处理中';
  o.serviceInfo.engineer = engineerName;
  const time = new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  o.progress.push({ time, info: `${engineerName}已接单`, status: 'accepted' });
  return { ok: true };
}

function updateProgress(id, info) {
  const o = getOrderById(id);
  if (!o) return { ok: false };
  const time = new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  o.progress.push({ time, info, status: 'in-progress' });
  return { ok: true };
}

function completeOrder(id) {
  const o = getOrderById(id);
  if (!o) return { ok: false };
  o.status = '已完成';
  const time = new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  o.progress.push({ time, info: '工单已完成', status: 'completed' });
  return { ok: true };
}

function submitComplaint(payload) {
  if (!state.currentUser) return { ok: false, message: '请先登录' };
  const id = `CPL${Date.now()}`;
  const submitTime = new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  const c = { id, username: state.currentUser, type: payload.type, description: payload.description, submitTime, status: '处理中' };
  state.mockComplaints.push(c);
  return { ok: true };
}

const getters = {
  myOrders: computed(()=> state.currentUser ? getUserOrders(state.currentUser) : []),
  allPendingOrders: computed(()=> state.mockOrders.filter(o => o.status === '待接单'))
};

export default {
  state,
  login,
  logout,
  register,
  submitRepair,
  getUserOrders,
  getOrderById,
  takeOrder,
  updateProgress,
  completeOrder,
  submitComplaint,
  getters
};
