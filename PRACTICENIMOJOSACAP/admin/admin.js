/* =============================================
   SUGARLOOM ADMIN — admin.js
   ============================================= */

/* ---- SEED DATA ---- */
const SEED = {
  users: [
    { id:'u1', fname:'Admin', lname:'SugarLoom', email:'admin@sugarloom.ph', password:'admin123', role:'Administrator', active:true },
  ],
  products: [
    { id:'p1',  name:'Chocolate Chip Cookies', category:'Cookies',  flavor:'Chocolate', size:'Regular', price:120, stock:40, threshold:10, description:'Classic chewy chocolate chip cookies baked fresh daily.', active:true, img:'https://www.meatloafandmelodrama.com/wp-content/uploads/2024/10/best-chocolate-chip-cookies-recipe.jpg' },
    { id:'p2',  name:'Oatmeal Cookies',         category:'Cookies',  flavor:'Oatmeal',   size:'Regular', price:100, stock:35, threshold:10, description:'Hearty oatmeal cookies with chocolate chips.', active:true, img:'https://whatsgabycooking.com/wp-content/uploads/2023/04/WGC-__-Oatmeal-Chocolate-Chip-Cookies-1200x800-1.jpg' },
    { id:'p3',  name:'Matcha Cookies',           category:'Cookies',  flavor:'Matcha',    size:'Regular', price:130, stock:30, threshold:8,  description:'Chewy matcha-infused cookie with a rich earthy taste.', active:true, img:'https://teakandthyme.com/wp-content/uploads/2023/09/matcha-white-chocolate-cookies-DSC_5105-1x1-1200.jpg' },
    { id:'p4',  name:'Fudge Brownies',           category:'Brownies', flavor:'Chocolate', size:'Regular', price:150, stock:25, threshold:8,  description:'Ultra-fudgy brownies with a crinkly top.', active:true, img:'https://cafedelites.com/wp-content/uploads/2016/08/Fudgy-Cocoa-Brownies-44-1.jpg' },
    { id:'p5',  name:'Dark Chocolate Brownies',  category:'Brownies', flavor:'Dark Choco',size:'Regular', price:160, stock:20, threshold:8,  description:'Intense dark chocolate brownies for true choco lovers.', active:true, img:'https://organicallyaddison.com/wp-content/uploads/2022/09/2022-09-04_17-44-12_390.jpeg' },
    { id:'p6',  name:'Red Velvet Brownies',      category:'Brownies', flavor:'Red Velvet',size:'Regular', price:180, stock:18, threshold:6,  description:'Beautiful red velvet brownies with cream cheese swirl.', active:true, img:'https://cakesbymk.com/wp-content/uploads/2025/02/Template-Size-for-Blog-21.jpg' },
    { id:'p7',  name:'Vanilla Cupcake',          category:'Cupcakes', flavor:'Vanilla',   size:'Regular', price:90,  stock:24, threshold:8,  description:'Light and fluffy vanilla cupcake with buttercream frosting.', active:true, img:'https://clipart-library.com/2024/image-of-a-cupcake/image-of-a-cupcake-4.jpg' },
    { id:'p8',  name:'Chocolate Cupcake',        category:'Cupcakes', flavor:'Chocolate', size:'Regular', price:100, stock:20, threshold:8,  description:'Rich chocolate cupcake topped with chocolate ganache frosting.', active:true, img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c' },
    { id:'p9',  name:'Strawberry Cupcake',       category:'Cupcakes', flavor:'Strawberry',size:'Regular', price:110, stock:16, threshold:6,  description:'Fresh strawberry cupcake with strawberry cream frosting.', active:true, img:'https://images.unsplash.com/photo-1607478900766-efe13248b125' },
    { id:'p10', name:'Chocolate Chip Cookies Box',category:'Boxes',   flavor:'Chocolate', size:'Box of 6',price:110, stock:15, threshold:5,  description:'A curated box of our classic chocolate chip cookies.', active:true, img:'https://www.thesevenpantry.com/cdn/shop/files/TSP-50-Shades-FOOD-Cookies-in-a-Box.jpg?v=1700633437&width=800' },
    { id:'p11', name:'Fudge Brownies Box',        category:'Boxes',   flavor:'Chocolate', size:'Box of 6',price:110, stock:12, threshold:5,  description:'A gift-ready box of our fudgy brownies.', active:true, img:'https://cravingskitchenph.com/cdn/shop/files/DSCF6636.jpg?v=1721989391' },
    { id:'p12', name:'Red Velvet Brownies Box',   category:'Boxes',   flavor:'Red Velvet',size:'Box of 6',price:110, stock:10, threshold:5,  description:'Premium box of red velvet brownies, perfect for gifting.', active:true, img:'https://freshaprilflours.com/wp-content/uploads/2020/02/red-velvet-brownies-9.jpg' }
  ],
  ingredients: [
    { id:'i1', name:'All-purpose Flour', unit:'kg',    stock:25,  threshold:10 },
    { id:'i2', name:'Butter',            unit:'kg',    stock:8,   threshold:4  },
    { id:'i3', name:'White Sugar',       unit:'kg',    stock:15,  threshold:5  },
    { id:'i4', name:'Brown Sugar',       unit:'kg',    stock:3,   threshold:4  },
    { id:'i5', name:'Eggs',              unit:'dozen', stock:6,   threshold:3  },
    { id:'i6', name:'Cream Cheese',      unit:'kg',    stock:2,   threshold:2  },
    { id:'i7', name:'Cocoa Powder',      unit:'kg',    stock:4,   threshold:2  },
    { id:'i8', name:'Vanilla Extract',   unit:'ml',    stock:300, threshold:100 }
  ],
  orders: [
    { id:'ORD-001', customer:'Walk-in',      items:[{id:'p1', name:'Chocolate Chip Cookies',qty:2,price:120},{id:'p4',name:'Fudge Brownies',qty:1,price:150}],        total:390, type:'Walk-in', status:'Fulfilled', date:daysAgo(0), payment:'Cash'  },
    { id:'ORD-002', customer:'Pia Reyes',    items:[{id:'p6', name:'Red Velvet Brownies',qty:2,price:180}],                                                           total:360, type:'Online',  status:'Pending',   date:daysAgo(0), payment:'GCash' },
    { id:'ORD-003', customer:'Marco Cruz',   items:[{id:'p10',name:'Chocolate Chip Cookies Box',qty:2,price:110},{id:'p3',name:'Matcha Cookies',qty:1,price:130}],    total:350, type:'Online',  status:'Confirmed', date:daysAgo(1), payment:'GCash' },
    { id:'ORD-004', customer:'Walk-in',      items:[{id:'p8', name:'Chocolate Cupcake',qty:2,price:100},{id:'p9',name:'Strawberry Cupcake',qty:2,price:110}],         total:420, type:'Walk-in', status:'Fulfilled', date:daysAgo(1), payment:'Cash'  },
    { id:'ORD-005', customer:'Lena Bautista',items:[{id:'p11',name:'Fudge Brownies Box',qty:1,price:110}],                                                            total:110, type:'Online',  status:'Pending',   date:daysAgo(2), payment:'GCash' },
    { id:'ORD-006', customer:'Walk-in',      items:[{id:'p1', name:'Chocolate Chip Cookies',qty:3,price:120}],                                                        total:360, type:'Walk-in', status:'Fulfilled', date:daysAgo(3), payment:'Card'  },
    { id:'ORD-007', customer:'Jess Torres',  items:[{id:'p6', name:'Red Velvet Brownies',qty:1,price:180},{id:'p12',name:'Red Velvet Brownies Box',qty:1,price:110}], total:290, type:'Online',  status:'Fulfilled', date:daysAgo(5), payment:'GCash' }
  ],
  transactions: []
};

function daysAgo(n){
  const d = new Date();
  d.setDate(d.getDate()-n);
  return d.toISOString();
}

/* ---- STATE ---- */
let DB = {};
let currentUser = null;
let orderFilter = 'All';
let reportPeriod = 'day';
let revenueChartPeriod = 'weekly';
let revenueChartInst = null, categoryChartInst = null, reportChartInst = null, bestSellerChartInst = null;
let currentOrderId = null;
let notifList = [];

/* ---- INIT ---- */
const DB_VERSION = '3';

function initDB(){
  const savedVersion = localStorage.getItem('sl_admin_db_v');
  const saved = localStorage.getItem('sl_admin_db');
  if(saved && savedVersion === DB_VERSION){
    DB = JSON.parse(saved);
  } else {
    // reset to new seed (version changed or first run)
    DB = JSON.parse(JSON.stringify(SEED));
    DB.orders.filter(o=>o.status==='Fulfilled').forEach(o=>{
      DB.transactions.push({ id:'TX-'+o.id, customer:o.customer, items:o.items, total:o.total, date:o.date, payment:o.payment||'Cash' });
    });
    saveDB();
  }
}

function saveDB(){
  localStorage.setItem('sl_admin_db', JSON.stringify(DB));
  localStorage.setItem('sl_admin_db_v', DB_VERSION);
}

function checkLogin(){
  const sess = localStorage.getItem('sl_admin_sess');
  if(sess){
    currentUser = JSON.parse(sess);
    showApp();
  }
}

function adminLogin(){
  const email = document.getElementById('login-email').value.trim();
  const pw    = document.getElementById('login-password').value;
  const u = DB.users.find(u=>u.email===email && u.password===pw && u.active);
  if(!u){ showLoginError('Invalid credentials'); return; }
  currentUser = u;
  localStorage.setItem('sl_admin_sess', JSON.stringify(u));
  showApp();
}
function showLoginError(msg){
  const el = document.getElementById('login-error');
  el.textContent = msg; el.classList.remove('hidden');
  setTimeout(()=>el.classList.add('hidden'), 3000);
}
function adminLogout(){
  localStorage.removeItem('sl_admin_sess');
  location.reload();
}

/* =============================================
   FORGOT PASSWORD
   ============================================= */
let fpVerified = false;

function fpShow(panelId){
  ['fp-panel-login','fp-panel-step1','fp-panel-step2','fp-panel-step3'].forEach(id=>{
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(panelId).classList.remove('hidden');
}

function fpShowMsg(elId, text, type='error'){
  const el = document.getElementById(elId);
  el.textContent = text;
  el.className = 'login-error ' + (type==='success' ? 'success' : '');
  el.classList.remove('hidden');
  if(type !== 'success') setTimeout(()=>el.classList.add('hidden'), 3000);
}

function fpSendOTP(){
  const email = document.getElementById('fp-email').value.trim();
  if(!email){ fpShowMsg('fp-msg','Enter your email first'); return; }
  const exists = DB.users.find(u=>u.email.toLowerCase()===email.toLowerCase());
  if(!exists){ fpShowMsg('fp-msg','No admin account found for this email'); return; }

  fetch('http://127.0.0.1:5000/send-otp',{
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ email })
  })
  .then(r=>r.json())
  .then(data=>{
    if(data.success){
      fpShowMsg('fp-msg','OTP sent to your email','success');
      document.getElementById('fp-email-label').textContent = email;
      setTimeout(()=>fpShow('fp-panel-step2'), 1000);
    } else {
      fpShowMsg('fp-msg','Failed to send OTP. Try again.');
    }
  })
  .catch(()=>fpShowMsg('fp-msg','Server error. Make sure the server is running.'));
}

function fpVerifyOTP(){
  const email = document.getElementById('fp-email').value.trim();
  const otp   = document.getElementById('fp-otp').value.trim();
  if(!otp){ fpShowMsg('fp-msg2','Enter the OTP code'); return; }

  fetch('http://127.0.0.1:5000/verify-otp',{
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ email, otp })
  })
  .then(r=>r.json())
  .then(data=>{
    if(data.success){
      fpVerified = true;
      fpShowMsg('fp-msg2','OTP verified!','success');
      setTimeout(()=>fpShow('fp-panel-step3'), 1000);
    } else {
      fpShowMsg('fp-msg2','Invalid OTP. Please try again.');
    }
  })
  .catch(()=>fpShowMsg('fp-msg2','Server error. Make sure the server is running.'));
}

function fpResetPassword(){
  const email   = document.getElementById('fp-email').value.trim();
  const newpass = document.getElementById('fp-newpass').value;
  const confirm = document.getElementById('fp-confirmpass').value;

  if(!fpVerified){ fpShowMsg('fp-msg3','Please verify OTP first'); return; }
  if(!newpass || newpass.length < 6){ fpShowMsg('fp-msg3','Password must be at least 6 characters'); return; }
  if(newpass !== confirm){ fpShowMsg('fp-msg3','Passwords do not match'); return; }

  const u = DB.users.find(u=>u.email.toLowerCase()===email.toLowerCase());
  if(!u){ fpShowMsg('fp-msg3','Account not found'); return; }

  u.password = newpass;
  saveDB();
  fpVerified = false;
  fpShowMsg('fp-msg3','Password updated! Redirecting...','success');
  setTimeout(()=>{ fpShow('fp-panel-login'); }, 1800);
}
function showApp(){
  document.getElementById('login-overlay').classList.add('hidden');
  document.getElementById('app-layout').style.display = 'flex';
  updateUserUI();
  if(currentUser.role !== 'Administrator'){
    document.getElementById('users-nav').style.display='none';
  }
  syncStoreOrders();
  switchView('dashboard');
  updateBadges();
  buildNotifs();
  renderNotifPanel();

  // Poll every 15s for new customer orders + Lalamove tracking updates
  setInterval(()=>{
    const added = syncStoreOrders();
    if(added > 0){
      updateBadges();
      buildNotifs();
      renderNotifPanel();
      if(document.getElementById('view-orders').classList.contains('active')) renderOrders();
    }
    pollLalamoveStatuses();
  }, 15000);
}

/* =============================================
   SYNC CUSTOMER ORDERS → ADMIN
   ============================================= */
function syncStoreOrders(){
  const incoming = JSON.parse(localStorage.getItem('sl_store_orders')) || [];
  if(incoming.length === 0) return 0;

  let added = 0;
  incoming.forEach(order => {
    if(!DB.orders.find(o => o.id === order.id)){
      DB.orders.push(order);
      added++;
    }
  });

  if(added > 0){
    localStorage.setItem('sl_store_orders', JSON.stringify([]));
    saveDB();
  }
  return added;
}
function updateUserUI(){
  const name = currentUser.fname + ' ' + currentUser.lname;
  const init = currentUser.fname[0].toUpperCase();
  document.getElementById('sidebar-name').textContent = name;
  document.getElementById('sidebar-role').textContent = currentUser.role;
  document.getElementById('sidebar-avatar').textContent = init;
  document.getElementById('topbar-name').textContent = name;
  document.getElementById('topbar-avatar').textContent = init;
}

/* ---- NAVIGATION ---- */
function switchView(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const el = document.getElementById('view-'+view);
  if(el) el.classList.add('active');
  const nav = document.querySelector(`.nav-item[data-view="${view}"]`);
  if(nav) nav.classList.add('active');

  if(view==='dashboard') renderDashboard();
  if(view==='products')  renderProducts();
  if(view==='orders'){   syncStoreOrders(); renderOrders(); }
  if(view==='inventory') renderInventory();
  if(view==='reports')   renderReports();
  if(view==='users')     renderUsers();
}

function toggleSidebar(){
  document.getElementById('sidebar').classList.toggle('open');
}

/* ---- TOAST ---- */
let toastTimer;
function toast(msg, type=''){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast' + (type?' '+type:'');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.add('hidden'), 3000);
}

/* ---- GLOBAL SEARCH ---- */
function globalSearch(q){
  if(!q.trim()) return;
  const lq = q.toLowerCase();
  const match = DB.products.find(p=>p.name.toLowerCase().includes(lq));
  if(match){ switchView('products'); setTimeout(()=>{ document.getElementById('product-search').value=q; renderProducts(); },100); }
}

/* =============================================
   DASHBOARD
   ============================================= */
function renderDashboard(){
  // date
  document.getElementById('dash-date').textContent = new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});

  // stats
  const activeProds = DB.products.filter(p=>p.active).length;
  document.getElementById('stat-products').textContent = DB.products.length;
  document.getElementById('stat-products-active').textContent = activeProds + ' active';

  const allOrders = DB.orders;
  const todayOrders = allOrders.filter(o=>isToday(o.date));
  document.getElementById('stat-orders').textContent = allOrders.length;
  document.getElementById('stat-orders-today').textContent = todayOrders.length + ' today';

  const totalRev = DB.transactions.reduce((s,t)=>s+t.total,0);
  const todayRev  = DB.transactions.filter(t=>isToday(t.date)).reduce((s,t)=>s+t.total,0);
  document.getElementById('stat-revenue').textContent = '₱'+totalRev.toLocaleString();
  document.getElementById('stat-revenue-today').textContent = '₱'+todayRev.toLocaleString()+' today';

  const lowStock = getLowStockItems();
  document.getElementById('stat-lowstock').textContent = lowStock.length;

  // revenue bar chart — drawn by renderSalesRevenueChart
  renderSalesRevenueChart('week');

  // product showcase
  const showcaseProds = DB.products.filter(p=>p.active).slice(0,8);
  document.getElementById('dash-product-grid').innerHTML = showcaseProds.map(p=>`
    <div class="dash-prod-card" onclick="switchView('products')">
      <img src="${p.img||''}" onerror="this.style.background='var(--bg-2)'" alt="${p.name}">
      <div class="dash-prod-info">
        <span class="dash-prod-name">${p.name}</span>
        <span class="dash-prod-cat">${p.category||''}</span>
        <span class="dash-prod-price">₱${Number(p.price).toLocaleString()}</span>
      </div>
      <span class="dash-prod-stock${p.stock<=p.threshold?' low':''}">${p.stock} left</span>
    </div>`).join('') || '<p style="color:var(--text-2);font-size:13px;padding:8px 0">No active products</p>';

  // recent activity
  const tbody = document.getElementById('recent-activity-body');
  const recent = [...DB.orders].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,6);
  tbody.innerHTML = recent.map(o=>`
    <tr>
      <td><span class="fw-bold">${o.id}</span><br><small class="text-muted">${o.customer}</small></td>
      <td>${fmtDate(o.date)}</td>
      <td>${o.type}</td>
      <td><span class="pill ${o.status.toLowerCase()}">${o.status}</span></td>
    </tr>`).join('');

  // top products
  const sales = {};
  DB.transactions.forEach(t=>t.items.forEach(i=>{
    if(!sales[i.id]) sales[i.id]={name:i.name,sold:0,price:i.price,rev:0};
    sales[i.id].sold += i.qty;
    sales[i.id].rev  += i.qty*i.price;
  }));
  const top = Object.values(sales).sort((a,b)=>b.sold-a.sold).slice(0,5);
  document.getElementById('top-products-body').innerHTML = top.map(p=>`
    <tr>
      <td class="fw-bold">${p.name}</td>
      <td>${p.sold}</td>
      <td>₱${p.price}</td>
      <td>₱${p.rev.toLocaleString()}</td>
    </tr>`).join('') || '<tr><td colspan="4" class="text-muted" style="text-align:center;padding:20px">No sales yet</td></tr>';
}

function setRevenueChart(period, btn){
  revenueChartPeriod = period;
  document.querySelectorAll('.chart-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderRevenueChart();
}

function chartTheme(){
  const dark = document.body.classList.contains('dark');
  return {
    grid: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)',
    text: dark ? '#9CA3AF' : '#6B7280',
    border: dark ? '#22223A' : '#fff'
  };
}

// ── Sales Revenue Bar Chart (dashboard) ──────────────────────────────────────
let salesRevPeriod = 'week';
let salesRevChartInst = null;

function setRevPeriod(period, btn){
  salesRevPeriod = period;
  document.querySelectorAll('.rev-period-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSalesRevenueChart(period);
}

function renderSalesRevenueChart(period){
  const txs = DB.transactions;
  let labels = [], cashData = [];

  if(period === 'week'){
    for(let i = 6; i >= 0; i--){
      const d = new Date(); d.setDate(d.getDate() - i);
      labels.push(d.toLocaleDateString('en', {weekday:'short'}));
      const dayStr = d.toDateString();
      const day = txs.filter(t => new Date(t.date).toDateString() === dayStr);
      cashData.push(day.filter(t => t.payment === 'Cash').reduce((s,t) => s+t.total, 0));
    }
  } else if(period === 'month'){
    labels = ['Week 1','Week 2','Week 3','Week 4'];
    cashData = Array(4).fill(0);
    const now = new Date();
    txs.filter(t => { const d=new Date(t.date); return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear(); })
      .forEach(t => {
        if(t.payment === 'Cash'){
          const w = Math.min(3, Math.floor((new Date(t.date).getDate()-1)/7));
          cashData[w] += t.total;
        }
      });
  } else {
    const months = {}; const now = new Date();
    for(let i = 5; i >= 0; i--){ const d=new Date(now.getFullYear(), now.getMonth()-i, 1); months[`${d.getFullYear()}-${d.getMonth()}`]={label:d.toLocaleDateString('en',{month:'short'}),cash:0}; }
    txs.forEach(t => {
      const d=new Date(t.date); const key=`${d.getFullYear()}-${d.getMonth()}`;
      if(months[key] && t.payment==='Cash') months[key].cash+=t.total;
    });
    Object.values(months).forEach(m => { labels.push(m.label); cashData.push(m.cash); });
  }

  const canvas = document.getElementById('sales-revenue-chart');
  if(!canvas) return;
  if(salesRevChartInst){ salesRevChartInst.destroy(); salesRevChartInst = null; }

  const maxVal = Math.max(...cashData, 1);
  const yMax = Math.ceil(maxVal * 1.25);

  salesRevChartInst = new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Cash',
          data: cashData,
          backgroundColor: 'rgba(99,102,241,0.75)',
          borderColor: 'rgba(99,102,241,0)',
          borderWidth: 0,
          borderRadius: 6,
          borderSkipped: false,
          barPercentage: 0.5,
          categoryPercentage: 0.7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#fff',
          borderColor: '#e5e7eb',
          borderWidth: 1,
          titleColor: '#111827',
          bodyColor: '#6B7280',
          padding: 12,
          callbacks: {
            label: ctx => `  ${ctx.dataset.label}: ₱${ctx.parsed.y.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 12 }, color: '#9CA3AF' }
        },
        y: {
          beginAtZero: true,
          max: yMax || undefined,
          grid: { color: 'rgba(0,0,0,0.05)', drawBorder: false },
          border: { display: false },
          ticks: {
            font: { size: 11 }, color: '#9CA3AF',
            callback: v => v >= 1000 ? (v/1000)+'K' : v
          }
        }
      }
    }
  });
}

function renderRevenueChart(){
  const ctx = document.getElementById('revenueChart').getContext('2d');
  const {labels, data1, data2} = getRevenueData(revenueChartPeriod);
  const t = chartTheme();
  if(revenueChartInst) revenueChartInst.destroy();
  revenueChartInst = new Chart(ctx,{
    type:'bar',
    data:{
      labels,
      datasets:[
        { label:'One-Time Revenue', data:data1, backgroundColor:'#6366F1', borderRadius:6, borderSkipped:false },
        { label:'Recurring Revenue', data:data2, backgroundColor:'#818CF8', borderRadius:6, borderSkipped:false }
      ]
    },
    options:{ responsive:true,
      plugins:{ legend:{ position:'top', labels:{ font:{size:11}, color:t.text } } },
      scales:{
        x:{ grid:{display:false}, ticks:{color:t.text} },
        y:{ grid:{color:t.grid}, ticks:{color:t.text, callback:v=>'₱'+v} }
      }
    }
  });
}

function getRevenueData(period){
  const txs = DB.transactions;
  let labels=[], data1=[], data2=[];
  if(period==='weekly'){
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    labels = days;
    data1 = Array(7).fill(0); data2 = Array(7).fill(0);
    txs.forEach(t=>{ const d=new Date(t.date); data1[d.getDay()]+=t.total; });
    // simulate recurring as 30%
    data2 = data1.map(v=>Math.floor(v*0.3));
    data1 = data1.map((v,i)=>v-data2[i]);
  } else {
    const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    labels = months;
    data1 = Array(12).fill(0); data2 = Array(12).fill(0);
    txs.forEach(t=>{ const d=new Date(t.date); data1[d.getMonth()]+=t.total; });
    data2 = data1.map(v=>Math.floor(v*0.3));
    data1 = data1.map((v,i)=>v-data2[i]);
  }
  return {labels,data1,data2};
}

function renderCategoryChart(){
  const ctx = document.getElementById('categoryChart').getContext('2d');
  const catTotals={};
  DB.transactions.forEach(t=>t.items.forEach(i=>{
    const p = DB.products.find(pp=>pp.id===i.id);
    const cat = p?p.category:'Other';
    catTotals[cat] = (catTotals[cat]||0) + i.qty*i.price;
  }));
  const cats = Object.keys(catTotals);
  const vals = cats.map(c=>catTotals[c]);
  const colors = ['#6366F1','#10B981','#F59E0B','#EF4444','#06B6D4','#8B5CF6'];
  const t = chartTheme();
  if(categoryChartInst) categoryChartInst.destroy();
  categoryChartInst = new Chart(ctx,{
    type:'doughnut',
    data:{ labels:cats, datasets:[{ data:vals, backgroundColor:colors.slice(0,cats.length), borderWidth:2, borderColor:t.border }] },
    options:{ responsive:true, plugins:{legend:{display:false}}, cutout:'65%' }
  });
  document.getElementById('category-legend').innerHTML = cats.map((c,i)=>`
    <div class="legend-item">
      <div class="legend-dot" style="background:${colors[i]}"></div>
      <span class="legend-label">${c}</span>
      <span class="legend-pct">₱${catTotals[c].toLocaleString()}</span>
    </div>`).join('') || '<div class="text-muted" style="font-size:12px">No data yet</div>';
}

/* =============================================
   PRODUCTS
   ============================================= */
function renderProducts(){
  const q   = (document.getElementById('product-search')?.value||'').toLowerCase();
  const cat = document.getElementById('product-filter-cat')?.value||'';
  const st  = document.getElementById('product-filter-status')?.value||'';
  let list = DB.products.filter(p=>{
    const mq = !q || p.name.toLowerCase().includes(q) || (p.flavor||'').toLowerCase().includes(q);
    const mc = !cat || p.category===cat;
    const ms = !st || (st==='active'?p.active:!p.active);
    return mq && mc && ms;
  });
  const tbody = document.getElementById('products-body');
  tbody.innerHTML = list.map(p=>`
    <tr>
      <td>
        <div class="product-cell">
          <div class="product-thumb"><img src="${p.img||''}" alt="${p.name}" onerror="this.style.display='none'"></div>
          <div>
            <div class="product-name">${p.name}</div>
            <div class="product-desc">${p.description||''}</div>
          </div>
        </div>
      </td>
      <td>${p.category}</td>
      <td>${p.flavor||'—'}</td>
      <td>${p.size||'—'}</td>
      <td class="fw-bold">₱${p.price}</td>
      <td>
        <div class="stock-bar-wrap">
          <div class="stock-bar"><div class="stock-bar-fill ${stockClass(p)}" style="width:${stockPct(p)}%"></div></div>
          <div class="stock-label">${p.stock} units</div>
        </div>
      </td>
      <td><span class="pill ${p.active?'active':'inactive'}">${p.active?'Active':'Inactive'}</span></td>
      <td>
        <div class="td-actions">
          <button class="btn-icon edit" onclick="openProductModal('${p.id}')" title="Edit"><i class='bx bx-edit'></i></button>
          <button class="btn-icon ${p.active?'danger':'success'}" onclick="toggleProduct('${p.id}')" title="${p.active?'Deactivate':'Activate'}">
            <i class='bx bx-${p.active?'hide':'show'}'></i>
          </button>
        </div>
      </td>
    </tr>`).join('') || '<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-2)">No products found</td></tr>';
}

function stockClass(p){ const r=p.stock/Math.max(p.threshold,1); return r<=1?'low':r<=2?'warn':'ok'; }
function stockPct(p){ return Math.min(100,Math.round((p.stock/Math.max(p.threshold*3,1))*100)); }

function openProductModal(id){
  const p = id ? DB.products.find(pp=>pp.id===id) : null;
  document.getElementById('product-modal-title').textContent = p ? 'Edit Product' : 'Add Product';
  document.getElementById('pm-id').value       = p?.id||'';
  document.getElementById('pm-name').value     = p?.name||'';
  document.getElementById('pm-category').value = p?.category||'';
  document.getElementById('pm-flavor').value   = p?.flavor||'';
  document.getElementById('pm-size').value     = p?.size||'';
  document.getElementById('pm-price').value    = p?.price||'';
  document.getElementById('pm-stock').value    = p?.stock||'';
  document.getElementById('pm-threshold').value= p?.threshold||5;
  document.getElementById('pm-img').value      = p?.img||'';
  document.getElementById('pm-desc').value     = p?.description||'';
  document.getElementById('pm-active').checked = p?.active!==false;
  openModal('product-modal');
}

function saveProduct(){
  const id    = document.getElementById('pm-id').value;
  const name  = document.getElementById('pm-name').value.trim();
  const cat   = document.getElementById('pm-category').value;
  const price = parseFloat(document.getElementById('pm-price').value);
  if(!name||!cat||isNaN(price)){ toast('Fill required fields','danger'); return; }
  const data = {
    name, category:cat,
    flavor:    document.getElementById('pm-flavor').value.trim(),
    size:      document.getElementById('pm-size').value,
    price,
    stock:     parseInt(document.getElementById('pm-stock').value)||0,
    threshold: parseInt(document.getElementById('pm-threshold').value)||5,
    img:       document.getElementById('pm-img').value.trim(),
    description: document.getElementById('pm-desc').value.trim(),
    active:    document.getElementById('pm-active').checked
  };
  if(id){
    const idx = DB.products.findIndex(p=>p.id===id);
    DB.products[idx] = {...DB.products[idx], ...data};
    toast('Product updated','success');
  } else {
    DB.products.push({id:'p'+Date.now(), ...data});
    toast('Product added','success');
  }
  saveDB(); closeModal('product-modal'); renderProducts(); updateBadges();
}

function toggleProduct(id){
  const p = DB.products.find(pp=>pp.id===id);
  if(p.active){
    showConfirm({
      title: 'Deactivate Product',
      message: `Are you sure you want to deactivate "${p.name}"? It will no longer be visible in the store.`,
      okText: 'Deactivate',
      icon: 'bx-x-circle',
      onConfirm: () => {
        p.active = false;
        saveDB(); renderProducts(); updateBadges();
        toast('Product deactivated', '');
      }
    });
  } else {
    p.active = true;
    saveDB(); renderProducts(); updateBadges();
    toast('Product activated', 'success');
  }
}


/* =============================================
   ORDERS
   ============================================= */
function renderOrders(){
  const counts = { Pending:0, Confirmed:0, Fulfilled:0 };
  DB.orders.filter(o=>!o.archived).forEach(o=>{ if(counts[o.status]!==undefined) counts[o.status]++; });
  document.getElementById('o-pending').textContent   = counts.Pending;
  document.getElementById('o-confirmed').textContent = counts.Confirmed;
  document.getElementById('o-fulfilled').textContent = counts.Fulfilled;

  let list;
  if(orderFilter==='Archived'){
    list = DB.orders.filter(o=>o.archived);
  } else if(orderFilter==='All'){
    list = DB.orders.filter(o=>!o.archived);
  } else {
    list = DB.orders.filter(o=>!o.archived && o.status===orderFilter);
  }
  list = [...list].sort((a,b)=>new Date(b.date)-new Date(a.date));

  document.getElementById('orders-body').innerHTML = list.map(o=>`
    <tr>
      <td class="fw-bold">${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.items.map(i=>i.name+(i.qty>1?' x'+i.qty:'')).join(', ')}</td>
      <td class="fw-bold">₱${o.total.toLocaleString()}</td>
      <td>${o.type}</td>
      <td>${fmtDate(o.date)}</td>
      <td><span class="pill ${o.status.toLowerCase()}">${o.status}</span></td>
      <td>
        <div class="td-actions">
          <button class="btn-icon edit" onclick="openOrderModal('${o.id}')" title="View"><i class='bx bx-show'></i></button>
          ${!o.archived?`<button class="btn-icon danger" onclick="archiveOrder('${o.id}')" title="Archive"><i class='bx bx-archive-in'></i></button>`:`<button class="btn-icon success" onclick="unarchiveOrder('${o.id}')" title="Unarchive"><i class='bx bx-archive-out'></i></button>`}
          ${o.status==='Pending'&&!o.archived?`<button class="btn-icon success" onclick="updateOrderStatus('${o.id}','Confirmed')" title="Confirm"><i class='bx bx-check'></i></button>`:''}
          ${o.status==='Confirmed'&&!o.archived?`<button class="btn-icon success" onclick="openFulfillModal('${o.id}')" title="Fulfill"><i class='bx bx-check-double'></i></button>`:''}
        </div>
      </td>
    </tr>`).join('') || '<tr><td colspan="8" style="text-align:center;padding:24px;color:var(--text-2)">No orders found</td></tr>';
}

function archiveOrder(id){
  showConfirm({
    title: 'Archive Order',
    message: 'Are you sure you want to archive this order? It will be moved to the Archived tab.',
    okText: 'Archive',
    onConfirm: () => {
      const o = DB.orders.find(oo=>oo.id===id);
      if(o){ o.archived=true; saveDB(); renderOrders(); updateBadges(); toast('Order archived','success'); }
    }
  });
}

function showConfirm({ title='Confirm', message='', okText='Confirm', icon='bx-archive-in', onConfirm }){
  document.getElementById('confirm-modal-title').textContent = title;
  document.getElementById('confirm-modal-message').textContent = message;
  document.getElementById('confirm-modal-icon').innerHTML = `<i class='bx ${icon}'></i>`;
  const okBtn = document.getElementById('confirm-modal-ok');
  okBtn.textContent = okText;
  okBtn.onclick = () => { closeConfirmModal(); onConfirm(); };
  document.getElementById('confirm-modal').classList.remove('hidden');
}

function closeConfirmModal(){
  document.getElementById('confirm-modal').classList.add('hidden');
}

function unarchiveOrder(id){
  const o = DB.orders.find(oo=>oo.id===id);
  if(o){ o.archived=false; saveDB(); renderOrders(); updateBadges(); toast('Order restored','success'); }
}

function filterOrders(status, btn){
  orderFilter=status;
  document.querySelectorAll('.status-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderOrders();
}

function openOrderModal(id){
  currentOrderId = id;
  const o = DB.orders.find(oo=>oo.id===id);
  document.getElementById('order-modal-title').textContent = 'Order '+o.id;

  // Pull any saved Lalamove tracking for this order
  const allTracking = JSON.parse(localStorage.getItem('sl_order_tracking') || '{}');
  const tracking    = allTracking[o.id] || null;

  // Build Lalamove tracking section
  let lalamoveHTML = '';
  if(tracking){
    const statusLabels = {
      ASSIGNING_DRIVER: 'Finding Driver',
      ON_GOING:         'Driver on the Way',
      PICKED_UP:        'Picked Up',
      COMPLETED:        'Delivered',
      CANCELED:         'Cancelled',
      REJECTED:         'Rejected',
      EXPIRED:          'Expired'
    };
    const statusLabel = statusLabels[tracking.status] || tracking.status;
    const driverHTML  = tracking.driver
      ? `<div style="margin-top:10px;padding:10px 14px;background:var(--bg);border-radius:8px;font-size:13px">
           <strong>Driver:</strong> ${tracking.driver.name} &nbsp;|&nbsp;
           <strong>Phone:</strong> ${tracking.driver.phone} &nbsp;|&nbsp;
           <strong>Plate:</strong> ${tracking.driver.plate}
         </div>` : '';
    const linkHTML = tracking.shareLink
      ? `<a href="${tracking.shareLink}" target="_blank" style="display:inline-block;margin-top:8px;font-size:12px;color:var(--accent)">📍 Live tracking link</a>`
      : '';
    lalamoveHTML = `
      <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
        <div style="font-size:11px;font-weight:700;color:var(--text-2);margin-bottom:8px">LALAMOVE DELIVERY</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:13px;font-weight:600">Ref:</span>
          <code style="font-size:12px;background:var(--bg);padding:2px 7px;border-radius:4px">${tracking.lalamoveRef}</code>
          <span class="pill ${tracking.status==='COMPLETED'?'fulfilled':tracking.status==='CANCELED'?'danger':'confirmed'}">${statusLabel}</span>
        </div>
        ${driverHTML}
        ${linkHTML}
      </div>`;
  }

  document.getElementById('order-modal-body').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div><label style="font-size:11px;color:var(--text-2);font-weight:700">CUSTOMER</label><div class="fw-bold">${o.customer}</div></div>
      <div><label style="font-size:11px;color:var(--text-2);font-weight:700">STATUS</label><div><span class="pill ${o.status.toLowerCase()}">${o.status}</span></div></div>
      <div><label style="font-size:11px;color:var(--text-2);font-weight:700">DATE</label><div>${fmtDateTime(o.date)}</div></div>
      <div><label style="font-size:11px;color:var(--text-2);font-weight:700">TYPE</label><div>${o.type}</div></div>
      ${o.address?`<div style="grid-column:1/-1"><label style="font-size:11px;color:var(--text-2);font-weight:700">DELIVERY ADDRESS</label><div>${o.address}</div></div>`:''}
    </div>
    <table class="data-table">
      <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead>
      <tbody>${o.items.map(i=>`<tr><td>${i.name}</td><td>${i.qty}</td><td>₱${i.price}</td><td class="fw-bold">₱${(i.qty*i.price).toLocaleString()}</td></tr>`).join('')}</tbody>
    </table>
    <div style="text-align:right;font-size:16px;font-weight:700;margin-top:12px">Total: ₱${o.total.toLocaleString()}</div>
    ${o.payment?`<div style="text-align:right;font-size:13px;color:var(--text-2)">Payment: ${o.payment}</div>`:''}
    ${lalamoveHTML}`;

  const btn         = document.getElementById('order-confirm-btn');
  const lalamoveBtn = document.getElementById('order-lalamove-btn');

  if(o.status==='Pending'){
    btn.textContent='Confirm Order'; btn.style.display='';
    lalamoveBtn.style.display='none';
  } else if(o.status==='Confirmed'){
    btn.textContent='Mark Fulfilled'; btn.style.display='';
    // Show Book Lalamove only if not already booked
    if(!tracking){
      lalamoveBtn.textContent='🛵 Book Lalamove';
      lalamoveBtn.disabled=false;
      lalamoveBtn.style.display='';
    } else {
      lalamoveBtn.style.display='none';
    }
  } else {
    btn.style.display='none';
    lalamoveBtn.style.display='none';
  }

  openModal('order-modal');
}

/* Book a Lalamove delivery for the currently-open order */
function bookLalamove(){
  const o = DB.orders.find(oo=>oo.id===currentOrderId);
  if(!o) return;

  const btn = document.getElementById('order-lalamove-btn');
  btn.disabled   = true;
  btn.textContent = 'Booking...';

  fetch('http://localhost:5000/lalamove/create-order', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customerName:    o.customer,
      customerPhone:   o.phone,
      deliveryAddress: o.address
    })
  })
  .then(r => r.json())
  .then(data => {
    if(data.success){
      const allTracking = JSON.parse(localStorage.getItem('sl_order_tracking') || '{}');
      allTracking[o.id] = {
        lalamoveRef: data.orderRef,
        shareLink:   data.shareLink || null,
        status:      'ASSIGNING_DRIVER',
        driver:      null,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem('sl_order_tracking', JSON.stringify(allTracking));

      // Also tag the admin order record
      o.lalamoveRef = data.orderRef;
      saveDB();

      toast('Lalamove booked! Ref: ' + data.orderRef, 'success');
      closeModal('order-modal');
      openOrderModal(o.id); // reopen to show tracking section
    } else {
      btn.disabled   = false;
      btn.textContent = '🛵 Book Lalamove';
      const errMsg = typeof data.error === 'string' ? data.error : JSON.stringify(data.error);
      toast('Lalamove error: ' + errMsg, 'error');
    }
  })
  .catch(err => {
    btn.disabled   = false;
    btn.textContent = '🛵 Book Lalamove';
    toast('Network error: ' + err.message, 'error');
  });
}

/* Poll Lalamove statuses for all active bookings and write back to localStorage */
function pollLalamoveStatuses(){
  const allTracking = JSON.parse(localStorage.getItem('sl_order_tracking') || '{}');
  const activeIds   = Object.keys(allTracking).filter(id => {
    const t = allTracking[id];
    return t.lalamoveRef && t.status !== 'COMPLETED' && t.status !== 'CANCELED' && t.status !== 'EXPIRED' && t.status !== 'REJECTED';
  });

  activeIds.forEach(orderId => {
    const t = allTracking[orderId];
    fetch(`http://localhost:5000/lalamove/track/${t.lalamoveRef}`)
      .then(r => r.json())
      .then(data => {
        if(!data.success) return;
        const updated = JSON.parse(localStorage.getItem('sl_order_tracking') || '{}');
        updated[orderId].status      = data.status;
        updated[orderId].lastUpdated = new Date().toISOString();
        if(data.driver) updated[orderId].driver = data.driver;
        localStorage.setItem('sl_order_tracking', JSON.stringify(updated));

        // Propagate tracking back to user's order key so the customer can see it
        const adminOrder = DB.orders.find(o => o.id === orderId);
        if(adminOrder && adminOrder.customerEmail){
          const userKey    = 'orders_' + adminOrder.customerEmail;
          const userOrders = JSON.parse(localStorage.getItem(userKey) || '[]');
          const userOrder  = userOrders.find(uo => uo.id === orderId);
          if(userOrder){
            userOrder.tracking = updated[orderId];
            localStorage.setItem(userKey, JSON.stringify(userOrders));
          }
        }
      })
      .catch(() => {}); // silently skip on network error
  });
}

function openFulfillModal(id){
  currentOrderId = id;
  openOrderModal(id);
}

function confirmOrderAction(){
  const o = DB.orders.find(oo=>oo.id===currentOrderId);
  if(!o) return;
  if(o.status==='Pending') updateOrderStatus(o.id,'Confirmed');
  else if(o.status==='Confirmed'){
    // deduct stock and record transaction
    o.items.forEach(item=>{
      const p = DB.products.find(pp=>pp.id===item.id);
      if(p) p.stock=Math.max(0,p.stock-item.qty);
    });
    updateOrderStatus(o.id,'Fulfilled');
    DB.transactions.push({ id:'TX-'+o.id, customer:o.customer, items:o.items, total:o.total, date:new Date().toISOString(), payment:o.payment||'GCash' });
  }
  saveDB(); closeModal('order-modal'); renderOrders(); updateBadges();
}

function updateOrderStatus(id, status){
  const o = DB.orders.find(oo=>oo.id===id);
  if(o){ o.status=status; saveDB(); renderOrders(); updateBadges(); toast('Order '+status,'success'); }
}

/* =============================================
   INVENTORY
   ============================================= */
function renderInventory(){
  // Product stock
  document.getElementById('product-stock-body').innerHTML = DB.products.map(p=>{
    const sc = stockClass(p);
    return `<tr>
      <td><div class="product-cell"><div class="product-thumb"><img src="${p.img||''}" alt="${p.name}" onerror="this.style.display='none'"></div><div class="product-name">${p.name}</div></div></td>
      <td>${p.category}</td>
      <td>
        <div class="stock-bar-wrap">
          <div class="stock-bar"><div class="stock-bar-fill ${sc}" style="width:${stockPct(p)}%"></div></div>
          <div class="stock-label">${p.stock} units</div>
        </div>
      </td>
      <td>${p.threshold}</td>
      <td><span class="pill ${sc==='low'?'low':'ok'}">${sc==='low'?'Low Stock':'In Stock'}</span></td>
      <td>
        <button class="btn-icon warn" onclick="openAdjustStock('${p.id}','product')" title="Adjust stock"><i class='bx bx-slider'></i></button>
      </td>
    </tr>`;
  }).join('');

  // Ingredients
  document.getElementById('ingredients-body').innerHTML = DB.ingredients.map(ing=>{
    const low = ing.stock <= ing.threshold;
    const pct = Math.min(100,Math.round((ing.stock/Math.max(ing.threshold*3,1))*100));
    return `<tr>
      <td class="fw-bold">${ing.name}</td>
      <td>${ing.unit}</td>
      <td>
        <div class="stock-bar-wrap">
          <div class="stock-bar"><div class="stock-bar-fill ${low?'low':'ok'}" style="width:${pct}%"></div></div>
          <div class="stock-label">${ing.stock} ${ing.unit}</div>
        </div>
      </td>
      <td>${ing.threshold} ${ing.unit}</td>
      <td><span class="pill ${low?'low':'ok'}">${low?'Low Stock':'OK'}</span></td>
      <td>
        <div class="td-actions">
          <button class="btn-icon warn" onclick="openAdjustStock('${ing.id}','ingredient')" title="Adjust"><i class='bx bx-slider'></i></button>
          <button class="btn-icon edit" onclick="openIngredientModal('${ing.id}')" title="Edit"><i class='bx bx-edit'></i></button>
          <button class="btn-icon danger" onclick="deleteIngredient('${ing.id}')" title="Delete"><i class='bx bx-trash'></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function openAdjustStock(id, type){
  document.getElementById('adj-id').value   = id;
  document.getElementById('adj-type').value = type;
  let current;
  if(type==='product'){
    const p = DB.products.find(pp=>pp.id===id);
    current = p.stock;
    document.getElementById('adjust-title').textContent = 'Adjust Stock — '+p.name;
  } else {
    const i = DB.ingredients.find(ii=>ii.id===id);
    current = i.stock;
    document.getElementById('adjust-title').textContent = 'Adjust Stock — '+i.name;
  }
  document.getElementById('adj-current').textContent = current;
  document.getElementById('adj-amount').value = '';
  document.getElementById('adj-note').value   = '';
  openModal('adjust-stock-modal');
}

function confirmAdjustStock(){
  const id     = document.getElementById('adj-id').value;
  const type   = document.getElementById('adj-type').value;
  const op     = document.getElementById('adj-op').value;
  const amount = parseFloat(document.getElementById('adj-amount').value)||0;
  if(amount<=0&&op!=='set'){ toast('Enter valid amount','warning'); return; }

  let item;
  if(type==='product') item = DB.products.find(p=>p.id===id);
  else                 item = DB.ingredients.find(i=>i.id===id);

  if(op==='add')      item.stock = item.stock + amount;
  else if(op==='sub') item.stock = Math.max(0, item.stock - amount);
  else                item.stock = amount;

  saveDB(); closeModal('adjust-stock-modal'); renderInventory(); updateBadges();
  toast('Stock updated','success');
}

function openIngredientModal(id){
  const ing = id ? DB.ingredients.find(i=>i.id===id) : null;
  document.getElementById('ing-modal-title').textContent = ing?'Edit Ingredient':'Add Ingredient';
  document.getElementById('ing-id').value        = ing?.id||'';
  document.getElementById('ing-name').value      = ing?.name||'';
  document.getElementById('ing-unit').value      = ing?.unit||'kg';
  document.getElementById('ing-stock').value     = ing?.stock||'';
  document.getElementById('ing-threshold').value = ing?.threshold||'';
  openModal('ingredient-modal');
}

function saveIngredient(){
  const id   = document.getElementById('ing-id').value;
  const name = document.getElementById('ing-name').value.trim();
  const unit = document.getElementById('ing-unit').value;
  const stock= parseFloat(document.getElementById('ing-stock').value);
  const thr  = parseFloat(document.getElementById('ing-threshold').value);
  if(!name||isNaN(stock)||isNaN(thr)){ toast('Fill all fields','danger'); return; }
  if(id){
    const idx = DB.ingredients.findIndex(i=>i.id===id);
    DB.ingredients[idx] = {...DB.ingredients[idx], name, unit, stock, threshold:thr};
    toast('Ingredient updated','success');
  } else {
    DB.ingredients.push({id:'i'+Date.now(), name, unit, stock, threshold:thr});
    toast('Ingredient added','success');
  }
  saveDB(); closeModal('ingredient-modal'); renderInventory(); updateBadges();
}

function deleteIngredient(id){
  if(!confirm('Delete this ingredient?')) return;
  DB.ingredients = DB.ingredients.filter(i=>i.id!==id);
  saveDB(); renderInventory();
  toast('Ingredient deleted');
}

function openProductStockModal(){
  toast('Select a product row to adjust its stock','');
}

/* =============================================
   REPORTS
   ============================================= */
function setReportPeriod(period, btn){
  reportPeriod=period;
  document.querySelectorAll('.period-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderReports();
}

function renderReports(){
  const txs = getFilteredTxs();
  const revenue     = txs.reduce((s,t)=>s+t.total,0);
  const items       = txs.reduce((s,t)=>s+t.items.reduce((ss,i)=>ss+i.qty,0),0);
  const avg         = txs.length ? revenue/txs.length : 0;

  document.getElementById('rpt-revenue').textContent      = '₱'+revenue.toLocaleString();
  document.getElementById('rpt-transactions').textContent  = txs.length;
  document.getElementById('rpt-items').textContent         = items;
  document.getElementById('rpt-avg').textContent           = '₱'+Math.round(avg).toLocaleString();

  renderRevenueTrend(txs);
  renderBestSellers(txs);

  // transaction table
  const sorted = [...txs].sort((a,b)=>new Date(b.date)-new Date(a.date));
  document.getElementById('transactions-body').innerHTML = sorted.map(t=>`
    <tr>
      <td class="fw-bold">${t.id}</td>
      <td>${t.customer}</td>
      <td>${t.items.map(i=>i.name+(i.qty>1?' x'+i.qty:'')).join(', ')}</td>
      <td>${t.payment||'Cash'}</td>
      <td class="fw-bold">₱${t.total.toLocaleString()}</td>
      <td>${fmtDateTime(t.date)}</td>
    </tr>`).join('') || '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-2)">No transactions</td></tr>';
}

function getFilteredTxs(){
  const now = new Date();
  return DB.transactions.filter(t=>{
    const d = new Date(t.date);
    if(reportPeriod==='day')   return d.toDateString()===now.toDateString();
    if(reportPeriod==='week'){
      const start = new Date(now); start.setDate(now.getDate()-7);
      return d>=start;
    }
    if(reportPeriod==='month'){
      return d.getMonth()===now.getMonth() && d.getFullYear()===now.getFullYear();
    }
    return true;
  });
}

let revenueTrendChart = null;
function renderRevenueTrend(txs){
  let labels=[], slots=[];
  if(reportPeriod==='day'){
    labels=['12am–3am','3am–6am','6am–9am','9am–12pm','12pm–3pm','3pm–6pm','6pm–9pm','9pm–12am'];
    slots=Array(8).fill(0);
    txs.forEach(t=>{ const h=new Date(t.date).getHours(); slots[Math.floor(h/3)]+=t.total; });
  } else if(reportPeriod==='week'){
    for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); labels.push(d.toLocaleDateString('en',{weekday:'short',month:'short',day:'numeric'})); slots.push(0); }
    txs.forEach(t=>{ const d=new Date(t.date); const di=6-Math.floor((new Date()-d)/86400000); if(di>=0&&di<7) slots[di]+=t.total; });
  } else {
    labels=['Week 1','Week 2','Week 3','Week 4'];
    slots=Array(4).fill(0);
    txs.forEach(t=>{ const d=new Date(t.date); const w=Math.min(3,Math.floor((d.getDate()-1)/7)); slots[w]+=t.total; });
  }
  const canvas = document.getElementById('revenue-trend-info');
  if(revenueTrendChart){ revenueTrendChart.destroy(); revenueTrendChart=null; }
  revenueTrendChart = new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Revenue',
        data: slots,
        fill: true,
        backgroundColor: 'rgba(99,102,241,0.1)',
        borderColor: 'rgba(99,102,241,1)',
        borderWidth: 2.5,
        pointBackgroundColor: 'rgba(99,102,241,1)',
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => '₱' + ctx.parsed.y.toLocaleString()
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { font: { size: 11 } }
        },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: {
            font: { size: 11 },
            callback: v => '₱' + v.toLocaleString()
          }
        }
      }
    }
  });
}

function renderBestSellers(txs){
  const sales={};
  txs.forEach(t=>t.items.forEach(i=>{
    if(!sales[i.id]) sales[i.id]={id:i.id,name:i.name,price:i.price,qty:0,rev:0};
    sales[i.id].qty+=i.qty; sales[i.id].rev+=i.qty*i.price;
  }));
  const top=Object.values(sales).sort((a,b)=>b.qty-a.qty).slice(0,5);
  document.getElementById('best-sellers-info').innerHTML = top.map((p,idx)=>{
    return `
      <div class="bs-item">
        <span class="bs-rank rank-${idx+1}">${idx+1}</span>
        <div class="bs-info">
          <span class="bs-name">${p.name}</span>
          <span class="bs-sub">${p.qty} sold · ₱${p.price} each</span>
        </div>
        <span class="bs-rev">₱${p.rev.toLocaleString()}</span>
      </div>`;
  }).join('')||'<p style="color:var(--text-2);font-size:13px;padding:12px 0">No sales data yet</p>';
}

function exportCSV(){
  const txs = getFilteredTxs();
  const rows = [['Tx ID','Customer','Items','Payment','Total','Date']];
  txs.forEach(t=>rows.push([t.id,t.customer,t.items.map(i=>i.name+' x'+i.qty).join('; '),t.payment||'',t.total,fmtDateTime(t.date)]));
  const csv = rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,'+encodeURIComponent(csv);
  a.download = 'sugarloom_transactions.csv';
  a.click();
}

/* =============================================
   USERS
   ============================================= */
function renderUsers(){
  document.getElementById('users-body').innerHTML = DB.users.map(u=>`
    <tr>
      <td>
        <div class="product-cell">
          <div class="avatar sm ${u.role==='Administrator'?'':'green'}">${u.fname[0]}</div>
          <div><div class="product-name">${u.fname} ${u.lname}</div></div>
        </div>
      </td>
      <td>${u.email}</td>
      <td><span class="pill ${u.role==='Administrator'?'confirmed':'active'}">${u.role}</span></td>
      <td><span class="pill ${u.active?'active':'inactive'}">${u.active?'Active':'Inactive'}</span></td>
      <td>
        <div class="td-actions">
          <button class="btn-icon edit" onclick="openUserModal('${u.id}')" title="Edit"><i class='bx bx-edit'></i></button>
          ${u.id!==currentUser.id?`<button class="btn-icon ${u.active?'danger':'success'}" onclick="toggleUser('${u.id}')" title="${u.active?'Deactivate':'Activate'}"><i class='bx bx-${u.active?'x':'check'}'></i></button>`:''}
        </div>
      </td>
    </tr>`).join('');
}

function openUserModal(id){
  const u = id ? DB.users.find(uu=>uu.id===id) : null;
  document.getElementById('user-modal-title').textContent = u?'Edit User':'Add User';
  document.getElementById('um-id').value       = u?.id||'';
  document.getElementById('um-fname').value    = u?.fname||'';
  document.getElementById('um-lname').value    = u?.lname||'';
  document.getElementById('um-email').value    = u?.email||'';
  document.getElementById('um-password').value = '';
  document.getElementById('um-role').value     = u?.role||'Administrator';
  const pwLabel = u ? 'New Password (leave blank to keep)' : 'Password *';
  document.querySelector('#user-modal [for=um-password]').textContent = pwLabel;
  openModal('user-modal');
}

function saveUser(){
  const id    = document.getElementById('um-id').value;
  const fname = document.getElementById('um-fname').value.trim();
  const lname = document.getElementById('um-lname').value.trim();
  const email = document.getElementById('um-email').value.trim();
  const pw    = document.getElementById('um-password').value;
  const role  = document.getElementById('um-role').value;
  if(!fname||!lname||!email){ toast('Fill required fields','danger'); return; }
  if(!id && !pw){ toast('Password required for new user','danger'); return; }
  if(id){
    const idx = DB.users.findIndex(u=>u.id===id);
    DB.users[idx] = {...DB.users[idx], fname, lname, email, role, ...(pw?{password:pw}:{})};
    toast('User updated','success');
  } else {
    if(DB.users.find(u=>u.email===email)){ toast('Email already exists','danger'); return; }
    DB.users.push({id:'u'+Date.now(), fname, lname, email, password:pw, role, active:true});
    toast('User added','success');
  }
  saveDB(); closeModal('user-modal'); renderUsers();
}

function toggleUser(id){
  const u = DB.users.find(uu=>uu.id===id);
  u.active=!u.active; saveDB(); renderUsers();
  toast(u.active?'User activated':'User deactivated', u.active?'success':'');
}

/* =============================================
   NOTIFICATIONS & BADGES
   ============================================= */
function getLowStockItems(){
  const lowP = DB.products.filter(p=>p.active && p.stock<=p.threshold);
  const lowI = DB.ingredients.filter(i=>i.stock<=i.threshold);
  return [...lowP, ...lowI];
}

function updateBadges(){
  const pending = DB.orders.filter(o=>o.status==='Pending'&&!o.archived).length;
  const pb = document.getElementById('pending-badge');
  pb.textContent=pending; pb.style.display=pending?'':'none';

  const low = getLowStockItems().length;
  const lb = document.getElementById('low-stock-badge');
  lb.style.display = low ? '' : 'none';

  const notifDot = document.getElementById('notif-dot');
  notifDot.classList.toggle('hidden', low===0 && pending===0);
}

function buildNotifs(){
  notifList=[];
  getLowStockItems().forEach(item=>{
    notifList.push({ icon:'bx-error', text:`Low stock: ${item.name} (${item.stock} left)` });
  });
  DB.orders.filter(o=>o.status==='Pending').forEach(o=>{
    notifList.push({ icon:'bx-shopping-bag', text:`New order ${o.id} from ${o.customer}` });
  });
}

function toggleNotifPanel(){
  document.getElementById('notif-panel').classList.toggle('hidden');
}
function clearNotifs(){
  notifList=[];
  renderNotifPanel();
  document.getElementById('notif-dot').classList.add('hidden');
}
function renderNotifPanel(){
  const list = document.getElementById('notif-list');
  if(notifList.length===0){ list.innerHTML='<div class="notif-empty">No new notifications</div>'; return; }
  list.innerHTML = notifList.map(n=>`
    <div class="notif-item"><i class='bx ${n.icon}'></i><span>${n.text}</span></div>`).join('');
}

document.addEventListener('click', e=>{
  if(!e.target.closest('.notif-btn') && !e.target.closest('.notif-panel')){
    document.getElementById('notif-panel')?.classList.add('hidden');
  }
});

/* =============================================
   MODAL HELPERS
   ============================================= */
function openModal(id){ document.getElementById(id).classList.remove('hidden'); }
function closeModal(id){ document.getElementById(id).classList.add('hidden'); }

document.addEventListener('keydown', e=>{
  if(e.key==='Escape') document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m=>m.classList.add('hidden'));
});

/* =============================================
   THEME
   ============================================= */
function toggleTheme(){
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('sl_theme', isDark ? 'dark' : 'light');
  const icon = document.querySelector('#theme-btn i');
  icon.className = isDark ? 'bx bx-sun' : 'bx bx-moon';
  renderRevenueTrend(getFilteredTxs());
  renderBestSellers(getFilteredTxs());
}

function applyTheme(){
  const saved = localStorage.getItem('sl_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if(saved === 'dark' || (!saved && prefersDark)){
    document.body.classList.add('dark');
    const icon = document.querySelector('#theme-btn i');
    if(icon) icon.className = 'bx bx-sun';
  }
}

/* =============================================
   DATE HELPERS
   ============================================= */
function isToday(dateStr){
  return new Date(dateStr).toDateString() === new Date().toDateString();
}
function fmtDate(d){
  return new Date(d).toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'});
}
function fmtDateTime(d){
  return new Date(d).toLocaleString('en-PH',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
}

/* =============================================
   BOOT
   ============================================= */
document.addEventListener('DOMContentLoaded', ()=>{
  applyTheme();
  initDB();
  checkLogin();
  document.getElementById('login-password')?.addEventListener('keydown', e=>{ if(e.key==='Enter') adminLogin(); });
});
