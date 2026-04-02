/* =============================================
   AAPLE SARKAR PORTAL - Main JavaScript
   ============================================= */

// ---- SERVICES LIST ----
const SERVICES = [
  { id: 'income', name: 'Income Certificate', icon: '📋', dept: 'Revenue' },
  { id: 'domicile', name: 'Domicile Certificate', icon: '🏠', dept: 'Revenue' },
  { id: 'caste', name: 'Caste Certificate', icon: '📜', dept: 'Revenue' },
  { id: 'birth', name: 'Birth Certificate', icon: '👶', dept: 'Civil' },
  { id: 'death', name: 'Death Certificate', icon: '📰', dept: 'Civil' },
  { id: 'driving', name: 'Driving License', icon: '🚗', dept: 'Transport' },
  { id: 'ration', name: 'Ration Card', icon: '🌾', dept: 'Food & Civil' },
  { id: 'scholarship', name: 'Scholarship', icon: '🎓', dept: 'Education' },
  { id: 'pension', name: 'Pension Scheme', icon: '👴', dept: 'Social Welfare' },
  { id: 'electricity', name: 'Electricity Connection', icon: '⚡', dept: 'Energy' },
  { id: 'water', name: 'Water Connection', icon: '💧', dept: 'Water Supply' },
  { id: 'pan', name: 'PAN Card', icon: '🪪', dept: 'Income Tax' },
  { id: 'voter', name: 'Voter ID', icon: '🗳️', dept: 'Election' },
  { id: 'passport', name: 'Passport', icon: '📘', dept: 'MEA' },
  { id: 'police', name: 'Police Clearance', icon: '🚔', dept: 'Police' },
  { id: 'shop', name: 'Shop License', icon: '🏪', dept: 'Municipal' },
  { id: 'building', name: 'Building Permission', icon: '🏗️', dept: 'Municipal' },
  { id: 'health', name: 'Health Card', icon: '🏥', dept: 'Health' },
  { id: 'farmer', name: 'Farmer Scheme (PM-KISAN)', icon: '🌱', dept: 'Agriculture' },
  { id: 'marriage', name: 'Marriage Certificate', icon: '💍', dept: 'Civil' },
  { id: 'senior', name: 'Senior Citizen Card', icon: '🧓', dept: 'Social Welfare' },
  { id: 'disability', name: 'Disability Certificate', icon: '♿', dept: 'Health' },
  { id: 'fire', name: 'Fire NOC', icon: '🔥', dept: 'Municipal' },
  { id: 'trade', name: 'Trade License', icon: '💼', dept: 'Municipal' },
  { id: 'arms', name: 'Arms License', icon: '🔒', dept: 'Police' },
];

// ---- CHATBOT RULES ----
const CHATBOT_RULES = [
  {
    keywords: ['how to apply', 'apply kaise', 'apply', 'kaise kare', 'process', 'steps'],
    answer: '📝 <b>How to Apply:</b><br>1. Go to <b>Apply for Service</b><br>2. Fill your Name, Mobile, Address<br>3. Select the service you need<br>4. Upload documents<br>5. Click Submit<br>6. Note your Application ID for tracking.'
  },
  {
    keywords: ['documents', 'document', 'required', 'kya chahiye', 'papers', 'proof'],
    answer: '📂 <b>Common Documents Required:</b><br>• Aadhaar Card (identity + address)<br>• Ration Card (family details)<br>• Income proof (for schemes)<br>• Recent passport photo<br>• Caste proof (if applicable)<br>• Age proof (birth cert / school leaving)'
  },
  {
    keywords: ['status', 'check', 'application', 'track', 'where is', 'pending'],
    answer: '🔍 <b>Check Application Status:</b><br>1. Click <b>My Applications</b> in the menu<br>2. Find your Application ID<br>3. Status shows: Pending / Processing / Approved / Rejected<br>4. Approved applications are ready for download.'
  },
  {
    keywords: ['digilocker', 'digi locker', 'document fetch', 'digital'],
    answer: '📱 <b>DigiLocker:</b><br>Click the <b>Fetch from DigiLocker</b> button on the dashboard to auto-fill your documents. It fetches Aadhaar, PAN, and other govt. documents digitally.'
  },
  {
    keywords: ['fee', 'charge', 'cost', 'price', 'kitna', 'rupees', 'rs'],
    answer: '💰 <b>Service Fees:</b><br>• Most certificates: ₹30 - ₹100<br>• Driving License: ₹200 - ₹500<br>• Passport: ₹1500 - ₹2000<br>• BPL card holders may get <b>free services</b>. Check individual service for exact fee.'
  },
  {
    keywords: ['time', 'days', 'kitne din', 'how long', 'duration', 'approval'],
    answer: '⏳ <b>Processing Time:</b><br>• Income / Domicile: 7-15 days<br>• Caste Certificate: 15-30 days<br>• Driving License: 30 days<br>• Passport: 30-60 days<br>• Emergency certificates available in 3-5 days.'
  },
  {
    keywords: ['help', 'madad', 'support', 'contact', 'helpline'],
    answer: '📞 <b>Helpline:</b><br>• Toll-Free: <b>1800-120-8040</b> (9am - 6pm)<br>• Email: help@aaplesarkar.gov.in<br>• Visit nearest <b>Maha-e-Seva Kendra</b> for in-person help.'
  },
  {
    keywords: ['login', 'logout', 'sign in', 'account', 'password'],
    answer: '🔐 <b>Login Help:</b><br>Enter your Name or Aadhaar number to login. No password required for this portal. Your session is saved for 24 hours. Click <b>Logout</b> to end your session.'
  }
];

// ---- AUTH HELPERS ----
function getUser() {
  return localStorage.getItem('sarkar_user');
}

function requireLogin() {
  if (!getUser()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function logout() {
  localStorage.removeItem('sarkar_user');
  window.location.href = 'login.html';
}

// ---- APPLICATION HELPERS ----
function getApplications() {
  return JSON.parse(localStorage.getItem('sarkar_apps') || '[]');
}

function saveApplication(app) {
  const apps = getApplications();
  apps.unshift(app);
  localStorage.setItem('sarkar_apps', JSON.stringify(apps));
}

function generateRefNo() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'MH-';
  for (let i = 0; i < 8; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

function getStats() {
  const apps = getApplications();
  return {
    total: apps.length,
    pending: apps.filter(a => a.status === 'Pending').length,
    approved: apps.filter(a => a.status === 'Approved').length,
    processing: apps.filter(a => a.status === 'Processing').length,
    rejected: apps.filter(a => a.status === 'Rejected').length,
  };
}

// ---- CHATBOT ENGINE ----
function getChatbotResponse(input) {
  const lower = input.toLowerCase().trim();
  if (!lower) return null;

  // Greeting check
  if (/^(hi|hello|namaste|namaskar|hey|jai hind)/.test(lower)) {
    return '🙏 Namaste! Welcome to Aaple Sarkar. How can I help you today? Use the quick buttons below or type your question.';
  }

  for (const rule of CHATBOT_RULES) {
    if (rule.keywords.some(kw => lower.includes(kw))) {
      return rule.answer;
    }
  }

  return '🤔 I did not understand that. Please try:<br>• <i>"How to apply?"</i><br>• <i>"What documents required?"</i><br>• <i>"Check my status"</i><br>• <i>"Helpline number"</i>';
}

// ---- SHARED CHATBOT WIDGET ----
function initChatbot() {
  const toggle = document.getElementById('chatbotToggle');
  const win = document.getElementById('chatbotWindow');
  const closeBtn = document.getElementById('chatbotClose');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
  const messages = document.getElementById('chatMessages');

  if (!toggle) return;

  toggle.addEventListener('click', () => {
    win.classList.toggle('open');
    if (win.classList.contains('open') && messages.children.length === 0) {
      addBotMessage('🙏 Namaste! I am your Sarkar Mitra. Ask me anything about government services.');
    }
  });

  closeBtn.addEventListener('click', () => win.classList.remove('open'));

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });

  function sendMessage() {
    const txt = input.value.trim();
    if (!txt) return;
    addUserMessage(txt);
    input.value = '';
    setTimeout(() => {
      const resp = getChatbotResponse(txt);
      addBotMessage(resp);
    }, 400);
  }

  function addBotMessage(html) {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = html;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function addUserMessage(txt) {
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.textContent = txt;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  // Quick buttons
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.q;
      addUserMessage(q);
      win.classList.add('open');
      setTimeout(() => addBotMessage(getChatbotResponse(q)), 300);
    });
  });
}

// ---- DIGILOCKER SIMULATION ----
function initDigiLocker() {
  const btn = document.getElementById('digilockerBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = '⏳ Connecting...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✅ Fetched!';
      // Auto-fill form if on apply page
      const nameField = document.getElementById('applicantName');
      const mobileField = document.getElementById('mobileNo');
      const addressField = document.getElementById('address');
      const user = getUser();
      if (nameField) nameField.value = user || 'Rajesh Kumar';
      if (mobileField) mobileField.value = '9876543210';
      if (addressField) addressField.value = 'Village Nandgaon, Tal. Sangamner, Dist. Ahmednagar, Maharashtra - 422605';
      showToast('✅ Documents fetched from DigiLocker successfully!');
      setTimeout(() => {
        btn.textContent = '📱 Fetch from DigiLocker';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

// ---- TOAST NOTIFICATION ----
function showToast(msg, type = 'success') {
  let toast = document.getElementById('govToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'govToast';
    toast.style.cssText = `
      position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
      background: ${type === 'success' ? '#155724' : '#721c24'};
      color: white; padding: 12px 24px; border-radius: 8px;
      font-size: 0.88rem; font-weight: 600; z-index: 9999;
      box-shadow: 0 4px 16px rgba(0,0,0,0.25); max-width: 90vw;
      text-align: center; transition: opacity 0.3s;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'success' ? '#155724' : '#721c24';
  toast.style.opacity = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; }, 3000);
}

// ---- VIDEO TUTORIAL ----
function initVideoTutorial() {
  const btn = document.getElementById('watchTutorialBtn');
  const placeholder = document.getElementById('videoPlaceholder');
  if (!btn || !placeholder) return;
  btn.addEventListener('click', () => {
    placeholder.classList.toggle('show');
    if (placeholder.classList.contains('show')) {
      placeholder.innerHTML = `<iframe src="https://www.youtube.com/embed/qMeDFsE6HFM?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
      btn.textContent = '🔼 Hide Tutorial';
    } else {
      placeholder.innerHTML = '';
      btn.textContent = '▶ Watch Tutorial';
    }
  });
}

// ---- POPULATE SERVICE DROPDOWN ----
function populateServiceDropdown(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  SERVICES.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.name} (${s.dept})`;
    sel.appendChild(opt);
  });

  // Pre-select if URL param provided
  const params = new URLSearchParams(window.location.search);
  const pre = params.get('service');
  if (pre) sel.value = pre;
}

// ---- RENDER SERVICE CARDS (dashboard) ----
function renderServiceCards(containerId) {
  const cont = document.getElementById(containerId);
  if (!cont) return;
  SERVICES.forEach(s => {
    const a = document.createElement('a');
    a.href = `apply.html?service=${s.id}`;
    a.className = 'service-card';
    a.innerHTML = `<span class="icon">${s.icon}</span><span class="name">${s.name}</span>`;
    cont.appendChild(a);
  });
}

// ---- RENDER STATS ----
function renderStats() {
  const stats = getStats();
  const totalEl = document.getElementById('statTotal');
  const pendEl = document.getElementById('statPending');
  const appEl = document.getElementById('statApproved');
  const rejEl = document.getElementById('statRejected');
  if (totalEl) totalEl.textContent = stats.total;
  if (pendEl) pendEl.textContent = stats.pending;
  if (appEl) appEl.textContent = stats.approved;
  if (rejEl) rejEl.textContent = stats.rejected;
}

// ---- LOGIN PAGE ----
function initLogin() {
  if (!document.getElementById('loginForm')) return;
  const user = getUser();
  if (user) { window.location.href = 'dashboard.html'; return; }

  document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const errEl = document.getElementById('usernameError');

    if (!username) {
      document.getElementById('username').classList.add('error');
      errEl.classList.add('show');
      return;
    }
    document.getElementById('username').classList.remove('error');
    errEl.classList.remove('show');
    localStorage.setItem('sarkar_user', username);
    window.location.href = 'dashboard.html';
  });

  document.getElementById('username').addEventListener('input', function () {
    this.classList.remove('error');
    document.getElementById('usernameError').classList.remove('show');
  });
}

// ---- APPLY PAGE ----
function initApply() {
  if (!document.getElementById('applyForm')) return;
  if (!requireLogin()) return;

  const user = getUser();
  // Pre-fill username if field exists
  const nameField = document.getElementById('applicantName');
  if (nameField && !nameField.value) nameField.value = user;

  populateServiceDropdown('serviceSelect');

  // File upload display
  const fileInput = document.getElementById('docUpload');
  const fileNameEl = document.getElementById('fileName');
  if (fileInput && fileNameEl) {
    fileInput.addEventListener('change', () => {
      fileNameEl.textContent = fileInput.files[0] ? `📎 ${fileInput.files[0].name}` : '';
    });
  }

  document.getElementById('applyForm').addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('applicantName').value.trim();
    const mobile = document.getElementById('mobileNo').value.trim();
    const address = document.getElementById('address').value.trim();
    const service = document.getElementById('serviceSelect').value;

    // Validate
    [{ id: 'applicantName', errId: 'nameError', val: name },
     { id: 'mobileNo', errId: 'mobileError', val: mobile },
     { id: 'address', errId: 'addressError', val: address },
     { id: 'serviceSelect', errId: 'serviceError', val: service }]
    .forEach(({ id, errId, val }) => {
      const field = document.getElementById(id);
      const err = document.getElementById(errId);
      if (!val) {
        field.classList.add('error');
        if (err) err.classList.add('show');
        valid = false;
      } else {
        field.classList.remove('error');
        if (err) err.classList.remove('show');
      }
    });

    // Mobile validation
    if (mobile && !/^[6-9]\d{9}$/.test(mobile)) {
      document.getElementById('mobileNo').classList.add('error');
      document.getElementById('mobileError').textContent = 'Enter valid 10-digit mobile number';
      document.getElementById('mobileError').classList.add('show');
      valid = false;
    }

    if (!valid) return;

    const serviceObj = SERVICES.find(s => s.id === service);
    const refNo = generateRefNo();
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    // Simulate status distribution
    const statuses = ['Pending', 'Pending', 'Pending', 'Processing', 'Approved', 'Rejected'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    saveApplication({
      refNo,
      name,
      mobile,
      address,
      serviceId: service,
      serviceName: serviceObj ? serviceObj.name : service,
      date: dateStr,
      timestamp: now.toISOString(),
      status: 'Pending', // all new apps start as Pending
      hasDoc: fileInput && fileInput.files.length > 0
    });

    // Show success
    document.getElementById('refNoDisplay').textContent = refNo;
    document.getElementById('serviceNameDisplay').textContent = serviceObj ? serviceObj.name : service;
    document.getElementById('successBox').classList.add('show');
    document.getElementById('applyForm').reset();
    if (fileNameEl) fileNameEl.textContent = '';
    if (nameField) nameField.value = user;
    window.scrollTo({ top: document.getElementById('successBox').offsetTop - 20, behavior: 'smooth' });
    renderStats();
  });

  // Clear errors on input
  ['applicantName', 'mobileNo', 'address', 'serviceSelect'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', function () {
      this.classList.remove('error');
    });
  });
}

// ---- MY APPLICATIONS PAGE ----
function initMyApplications() {
  const tbody = document.getElementById('appTableBody');
  if (!tbody) return;
  if (!requireLogin()) return;

  const apps = getApplications();

  if (apps.length === 0) {
    document.getElementById('emptyState').style.display = 'block';
    document.getElementById('tableWrap').style.display = 'none';
    return;
  }

  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('tableWrap').style.display = 'block';

  const statusClass = { Pending: 'badge-pending', Processing: 'badge-processing', Approved: 'badge-approved', Rejected: 'badge-rejected' };

  apps.forEach((app, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><b style="font-family:monospace;color:#00529B">${app.refNo}</b></td>
      <td>${app.serviceName}</td>
      <td>${app.name}</td>
      <td>${app.date}</td>
      <td><span class="badge ${statusClass[app.status] || 'badge-pending'}">${app.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="viewApp(${idx})">View</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function viewApp(idx) {
  const apps = getApplications();
  const app = apps[idx];
  if (!app) return;
  alert(`APPLICATION DETAILS\n\nRef No: ${app.refNo}\nApplicant: ${app.name}\nMobile: ${app.mobile}\nService: ${app.serviceName}\nDate: ${app.date}\nStatus: ${app.status}\nDocs Uploaded: ${app.hasDoc ? 'Yes' : 'No (simulated)'}`);
}

// ---- DASHBOARD INIT ----
function initDashboard() {
  if (!document.getElementById('welcomeUser')) return;
  if (!requireLogin()) return;
  const user = getUser();
  document.getElementById('welcomeUser').textContent = user;
  document.querySelectorAll('.user-name-display').forEach(el => el.textContent = user);
  renderServiceCards('servicesGrid');
  renderStats();
}

// ---- USER NAME IN NAV ----
function initUserNav() {
  const user = getUser();
  const el = document.getElementById('navUserName');
  if (el && user) el.textContent = user;
  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', logout);
  });
}

// ---- BOOT ----
document.addEventListener('DOMContentLoaded', function () {
  initLogin();
  initDashboard();
  initApply();
  initMyApplications();
  initChatbot();
  initDigiLocker();
  initVideoTutorial();
  initUserNav();
});
