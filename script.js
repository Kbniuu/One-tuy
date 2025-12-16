// --- Mock Database ---
const db = {
  users: [
    {
      id: 1,
      name: "Budi Santoso",
      email: "budi@kampus.ac.id",
      password: "123",
      role: "mahasiswa",
      nim: "12345678",
      avatar:
        "https://ui-avatars.com/api/?name=Budi+Santoso&background=4F46E5&color=fff",
    },
    {
      id: 2,
      name: "Dr. Siti Aminah",
      email: "siti@kampus.ac.id",
      password: "123",
      role: "dosen",
      nidn: "98765432",
      avatar:
        "https://ui-avatars.com/api/?name=Siti+Aminah&background=06b6d4&color=fff",
    },
    {
      id: 3,
      name: "Admin Kampus",
      email: "admin@kampus.ac.id",
      password: "admin",
      role: "admin",
      role: "admin",
      avatar: "https://ui-avatars.com/api/?name=Admin&background=ef4444&color=fff",
    },
  ],
  reports: [
    { id: 1, type: 'Spam', content: 'Joki Tugas Akhir Murah!!!', reporterId: 2, date: '2 Jam lalu', status: 'Pending' },
    { id: 2, type: 'Penipuan', content: 'Jual iPhone 15 Pro Max 2 Juta', reporterId: 1, date: '1 Hari lalu', status: 'Pending' }
  ],
  discussions: [
    {
      id: 1,
      authorId: 1,
      title: "Tips Menghadapi Ujian Akhir Semester?",
      category: "akademik",
      content:
        "Halo semua, ada saran belajar efektif untuk mata kuliah Algoritma?",
      likes: 12,
      comments: 3,
      date: "2 Jam yang lalu",
    },
    {
      id: 2,
      authorId: 2,
      title: "Lowongan Magang: Lab Komputer",
      category: "karier",
      content: "Dibuka kesempatan magang bagi mahasiswa semester 5 ke atas.",
      likes: 45,
      comments: 8,
      date: "1 Hari yang lalu",
    },
    {
      id: 3,
      authorId: 1,
      title: "Jadwal Pendaftaran UKM Kapan?",
      category: "organisasi",
      content: "Mau tanya pendaftaran UKM Musik kapan dibuka ya?",
      likes: 5,
      comments: 1,
      date: "3 Hari yang lalu",
    },
  ],
  market: [
    {
      id: 1,
      sellerId: 1,
      name: "Buku Kalkulus Purcel Edisi 9",
      price: "Rp 150.000",
      category: "buku",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300&h=200",
      status: "Tersedia",
    },
    {
      id: 2,
      sellerId: 1,
      name: "Laptop Gaming Bekas",
      price: "Rp 5.500.000",
      category: "elektronik",
      image:
        "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=300&h=200",
      status: "Terjual",
    },
    {
      id: 3,
      sellerId: 1,
      name: "Jasa Desain Poster",
      price: "Rp 50.000",
      category: "jasa",
      image:
        "https://images.unsplash.com/photo-1626785774573-4b799314346d?auto=format&fit=crop&q=80&w=300&h=200",
      status: "Tersedia",
    },
  ],
  events: [
    {
      id: 1,
      title: "Seminar Nasional Teknologi AI",
      date: "2023-12-25",
      location: "Auditorium Utama",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=100&h=100",
      type: "akademik",
    },
    {
      id: 2,
      title: "Konser Amal Mahasiswa",
      date: "2024-01-10",
      location: "Lapangan Kampus",
      image:
        "https://images.unsplash.com/photo-1459749411177-287ce3276916?auto=format&fit=crop&q=80&w=100&h=100",
      type: "non-akademik",
    },
  ],
};

// --- State ---
let currentUser = JSON.parse(localStorage.getItem("user")) || null;
let currentSearchQuery = '';

// --- DOM Elements ---
const app = document.getElementById("app");
const authContainer = document.getElementById("auth-container");
const mainLayout = document.getElementById("main-layout");
const pageContent = document.getElementById("page-content");
const pageTitle = document.getElementById("page-title");
const navItems = document.querySelectorAll(".nav-item");
const themeToggle = document.getElementById("theme-toggle");
const searchInput = document.getElementById('global-search-input');

// --- Initialization ---
function init() {
  checkAuth();
  setupEventListeners(); // This will be updated to use event delegation for navigation
  applyTheme();
  if (currentUser) renderPage("dashboard");
}

function renderSidebarMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (currentUser.role === 'admin') {
        // ADMIN MENU
        const adminMenuHtml = `
            <div class="text-xs font-bold text-muted uppercase tracking-wider mb-2 px-4 mt-2">Admin Menu</div>
            <a href="#" class="nav-item" data-page="dashboard">
                <i class="fa-solid fa-gauge-high"></i>
                <span>Admin Dashboard</span>
            </a>
            <a href="#" class="nav-item" data-page="admin-users">
                <i class="fa-solid fa-users-gear"></i>
                <span>Kelola User</span>
            </a>
            <a href="#" class="nav-item" data-page="admin-content">
                <i class="fa-solid fa-layer-group"></i>
                <span>Moderasi Konten</span>
            </a>
            <a href="#" class="nav-item" data-page="admin-reports">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>Laporan</span>
            </a>
            <div class="nav-divider"></div>
            <a href="#" class="nav-item" data-page="profile">
                <i class="fa-solid fa-user-shield"></i>
                <span>Profil Admin</span>
            </a>
        `;
        navMenu.innerHTML = adminMenuHtml;
        
        // Hide/Disable Mobile Nav for Admin (or adapt it)
        if(mobileNav) mobileNav.style.display = 'none'; // Admin usually desktop focused, but let's hide for now to avoid confusion or keep simple
        
    } else {
        // USER MENU (Default)
        const userMenuHtml = `
            <a href="#" class="nav-item" data-page="dashboard">
                <i class="fa-solid fa-house"></i>
                <span>Dashboard</span>
            </a>
            <a href="#" class="nav-item" data-page="forum">
                <i class="fa-solid fa-comments"></i>
                <span>Forum Diskusi</span>
            </a>
            <a href="#" class="nav-item" data-page="market">
                <i class="fa-solid fa-store"></i>
                <span>Market Kampus</span>
            </a>
            <a href="#" class="nav-item" data-page="events">
                <i class="fa-solid fa-calendar-day"></i>
                <span>Event Kampus</span>
            </a>
            <div class="nav-divider"></div>
            <a href="#" class="nav-item" data-page="profile">
                <i class="fa-solid fa-user"></i>
                <span>Profil Saya</span>
            </a>
        `;
        navMenu.innerHTML = userMenuHtml;
        if(mobileNav) mobileNav.style.display = ''; // Restore for users
    }
}

// --- Auth Handling ---
function checkAuth() {
  if (!currentUser) {
    mainLayout.classList.add("hidden");
    authContainer.classList.remove("hidden");
    renderLogin();
  } else {
    authContainer.classList.add("hidden");
    mainLayout.classList.remove("hidden");
    updateSidebar();
    renderSidebarMenu(); // Render menu based on role

    // Show/Hide Admin Link (This part might become redundant if renderSidebarMenu fully handles navigation)
    // const adminLink = document.getElementById("admin-link");
    // if (currentUser.role === "admin") adminLink.classList.remove("hidden");
    // else adminLink.classList.add("hidden");
  }
}

function updateSidebar() {
  document.getElementById("sidebar-name").textContent = currentUser.name;
  document.getElementById("sidebar-role").textContent =
    currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
  document.getElementById("sidebar-avatar").src = currentUser.avatar;
}

function login(email, password) {
  const user = db.users.find(
    (u) => u.email === email && u.password === password
  );
  if (user) {
    currentUser = user;
    localStorage.setItem("user", JSON.stringify(user));
    checkAuth();
    renderPage("dashboard");
  } else {
    alert("Email atau password salah!");
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem("user");
  checkAuth();
}

// --- Rendering Views ---

function renderLogin() {
  authContainer.innerHTML = `
        <div class="auth-box">
            <div class="brand" style="justify-content: center; margin-bottom: 1rem;">
                <i class="fa-solid fa-graduation-cap"></i>
                <span>CampusConnect</span>
            </div>
            <h2>Selamat Datang</h2>
            <p style="color: var(--text-muted)">Masuk untuk terhubung dengan kampusmu</p>
            
            <form class="auth-form" onsubmit="handleLoginSubmit(event)">
                <div class="form-group">
                    <label>Email Kampus</label>
                    <input type="email" id="login-email" class="form-input" placeholder="nama@kampus.ac.id" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="login-password" class="form-input" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn-primary">Masuk</button>
                <div style="font-size: 0.8rem; margin-top: 0.5rem;">
                    Belum punya akun? <a href="#" style="color: var(--primary)">Daftar sekarang</a>
                </div>
            </form>
        </div>
    `;
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  login(email, password);
}

function renderPage(page) {
  // Determine identifier to check against
  // If navigating to 'admin', check the currentAdminTab to highlight correct sidebar item
  let activeIdentifier = page;
  if (page === 'admin') {
      activeIdentifier = 'admin-' + (window.currentAdminTab || 'users');
      // Special case for dashboard
      if(!window.currentAdminTab) activeIdentifier = 'dashboard'; 
      // Actually admin dashboard main page is just 'dashboard' for admin role? 
      // If user clicks "Admin Dashboard" nav item, data-page is "dashboard".
      // If user clicks "Kelola User", data-page is "admin-users".
      // So let's rely on data-page.
  }

  // Update Active Nav (Re-query as elements are dynamic)
  const currentNavItems = document.querySelectorAll(".nav-item");
  currentNavItems.forEach((item) => {
    item.classList.remove("active");
    // Match based on data-page
    if (item.dataset.page === page) {
        item.classList.add("active");
    }
    // Also handle case where we are on 'admin' page but sidebar item is 'admin-users'
    if (page === 'admin' && item.dataset.page === `admin-${window.currentAdminTab}`) {
        item.classList.add("active");
    }
  });

  // Update Title
  const titles = {
    dashboard: "Dashboard",
    forum: "Forum Diskusi",
    market: "Market Kampus",
    events: "Event Kampus",
    profile: "Profil Saya",
    admin: "Admin Panel",
    search: "Hasil Pencarian"
  };
  pageTitle.textContent = titles[page] || "Dashboard";

  // Render Content
  pageContent.innerHTML = ""; // Clear previous content

  switch (page) {
    case "dashboard":
      renderDashboard();
      break;
    case "forum":
      renderForum();
      break;
    case "market":
      renderMarket();
      break;
    case "events":
      renderEvents();
      break;
    case "profile":
      renderProfile();
      break;
    case "admin":
      renderAdmin();
      break;
    case 'search':
        renderSearch(currentSearchQuery);
        break;
  }
}

// --- Component Injections ---

function renderDashboard() {
    if (currentUser.role === 'admin') {
        renderAdminDashboard();
    } else {
        renderUserDashboard();
    }
}

function renderAdminDashboard() {
    const stats = [
        { icon: 'fa-users', color: '#4F46E5', label: 'Total User', value: db.users.length },
        { icon: 'fa-comments', color: '#06b6d4', label: 'Total Diskusi', value: db.discussions.length },
        { icon: 'fa-triangle-exclamation', color: '#ef4444', label: 'Laporan Baru', value: '5' },
        { icon: 'fa-server', color: '#22c55e', label: 'System Status', value: 'Online' }
    ];

    let html = `
        <div class="admin-header">
            <h2 class="text-2xl font-bold mb-2 flex items-center gap-3">
                <i class="fa-solid fa-gauge-high"></i> Dashboard Administrator
            </h2>
            <p class="opacity-90">Ringkasan aktivitas dan kesehatan sistem kampus.</p>
        </div>

        <div class="stat-grid" style="margin-bottom: 2rem;">
            ${stats.map(s => `
                <div class="stat-card" style="box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
                    <div class="stat-icon" style="background-color: ${s.color}">
                        <i class="fa-solid ${s.icon}"></i>
                    </div>
                    <div>
                        <div style="font-size: 1.5rem; font-weight: bold;">${s.value}</div>
                        <div style="color: var(--text-muted); font-size: 0.875rem;">${s.label}</div>
                    </div>
                </div>
            `).join('')}
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
            <!-- Recent Reports -->
            <div class="admin-card">
                <div class="flex justify-between items-center mb-4 border-b pb-4" style="border-color: var(--border);">
                    <h3 class="font-bold flex items-center gap-2"><i class="fa-solid fa-bell text-warning"></i> Laporan Terbaru</h3>
                    <button class="btn-secondary text-xs" onclick="renderPage('admin'); setTimeout(() => switchAdminTab('reports'), 100);">Lihat Semua</button>
                </div>
                <div class="flex flex-col gap-3">
                    ${db.reports.slice(0, 3).map(r => `
                         <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border-radius: 0.5rem; background: #f8fafc; border: 1px solid transparent; transition: all 0.2s;">
                            <div class="flex items-center gap-3">
                                <div class="text-${r.type === 'Spam' ? 'danger' : 'warning'}"><i class="fa-solid fa-${r.type === 'Spam' ? 'flag' : 'triangle-exclamation'}"></i></div>
                                <div>
                                    <div class="font-bold text-sm text-gray-800">${r.type} <span class="text-muted font-normal text-xs">• ${r.date}</span></div>
                                    <div class="text-xs text-muted truncate w-48">"${r.content}"</div>
                                </div>
                            </div>
                            <span class="status-badge warning" style="font-size: 0.65rem;">Pending</span>
                        </div>
                    `).join('')}
                    ${db.reports.length === 0 ? '<p class="text-muted text-sm italic">Tidak ada laporan baru.</p>' : ''}
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="admin-card">
                <h3 class="font-bold mb-4 border-b pb-4" style="border-color: var(--border);"><i class="fa-solid fa-bolt text-primary"></i> Aksi Cepat</h3>
                <div class="flex flex-col gap-3">
                    <button class="btn-secondary flex items-center gap-3 w-full p-3 hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all" style="justify-content: start;" onclick="renderPage('admin')">
                        <div class="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center"><i class="fa-solid fa-user-gear"></i></div>
                        <div class="text-left">
                            <div class="font-bold text-sm text-gray-700">Kelola Pengguna</div>
                            <div class="text-xs text-muted">Akses database user</div>
                        </div>
                    </button>
                     <button class="btn-secondary flex items-center gap-3 w-full p-3 hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all" style="justify-content: start;" onclick="renderPage('admin'); setTimeout(() => switchAdminTab('content'), 100);">
                        <div class="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center"><i class="fa-solid fa-layer-group"></i></div>
                        <div class="text-left">
                            <div class="font-bold text-sm text-gray-700">Moderasi Konten</div>
                            <div class="text-xs text-muted">Cek diskusi & barang</div>
                        </div>
                    </button>
                    <button class="btn-secondary flex items-center gap-3 w-full p-3 hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all" style="justify-content: start;">
                        <div class="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center"><i class="fa-solid fa-bullhorn"></i></div>
                         <div class="text-left">
                            <div class="font-bold text-sm text-gray-700">Pengumuman</div>
                            <div class="text-xs text-muted">Broadcast pesan</div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    `;
    pageContent.innerHTML = html;
}

function renderUserDashboard() {
    const stats = [
        { icon: 'fa-comments', color: '#4F46E5', label: 'Diskusi', value: '124' },
        { icon: 'fa-bag-shopping', color: '#06b6d4', label: 'Terjual', value: '45' },
        { icon: 'fa-calendar-check', color: '#f59e0b', label: 'Event', value: '8' },
        { icon: 'fa-users', color: '#22c55e', label: 'Online', value: '312' }
    ];

    let html = `
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #0ea5e9, #2563eb); margin-bottom: 2rem; padding: 1.5rem; border-radius: 1rem; color: white;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                     <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.75rem;">
                        <i class="fa-solid fa-hand-sparkles" style="color: #fde047;"></i> 
                        <span>Halo, ${currentUser.name.split(' ')[0]}!</span>
                    </h2>
                    <p style="color: #bfdbfe; font-size: 0.875rem; font-weight: 500;">Selamat datang di CampusConnect v2. Apa yang ingin kamu jelajahi?</p>
                </div>
                <!-- Date Widget -->
                <div style="text-align: right; opacity: 0.9; font-size: 0.75rem;">
                    <div style="font-weight: 700; margin-bottom: 0.25rem;"><i class="fa-solid fa-calendar-day"></i> Selasa, 17 Des</div>
                    <div>Semester Ganjil 2024/2025</div>
                </div>
            </div>
        </div>
        
        <!-- Stats Grid -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
            ${stats.map(s => `
                <div style="background: white; padding: 1rem; border-radius: 0.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 3rem; height: 3rem; border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.125rem; background-color: ${s.color}; box-shadow: 0 4px 6px -1px ${s.color}40;">
                        <i class="fa-solid ${s.icon}"></i>
                    </div>
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: #1f2937; line-height: 1;">${s.value}</div>
                        <div style="font-size: 0.75rem; font-weight: 600; color: #9ca3af; text-transform: uppercase; margin-top: 0.25rem;">${s.label}</div>
                    </div>
                </div>
            `).join('')}
        </div>

        <!-- Main Content Grid -->
        <div class="dashboard-grid">
            <!-- Latest Discussions -->
            <div style="background: white; border-radius: 0.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb; overflow: hidden; display: flex; flex-direction: column; height: 100%;">
                <div style="padding: 1.25rem; border-bottom: 1px solid #f3f4f6; display: flex; justify-content: space-between; align-items: center; background: #f9fafb;">
                    <h3 style="font-weight: 700; color: #1f2937; display: flex; align-items: center; gap: 0.5rem; font-size: 1rem;">
                        <span style="width: 2rem; height: 2rem; border-radius: 0.5rem; background: #ffedd5; color: #ea580c; display: flex; align-items: center; justify-content: center;"><i class="fa-solid fa-fire"></i></span>
                        Diskusi Hangat
                    </h3>
                    <button onclick="renderPage('forum')" style="font-size: 0.875rem; font-weight: 600; color: #2563eb; background: #eff6ff; padding: 0.375rem 0.75rem; border-radius: 0.5rem; border: none; cursor: pointer;">
                        Lihat Semua <i class="fa-solid fa-arrow-right" style="margin-left: 0.25rem;"></i>
                    </button>
                </div>
                
                <div style="padding: 1.25rem; display: flex; flex-direction: column; gap: 1rem;">
                    ${db.discussions.slice(0, 3).map((d, index) => {
                        const author = db.users.find(u => u.id === d.authorId);
                        return `
                        <div style="position: relative; border: 1px solid #f3f4f6; border-radius: 0.75rem; padding: 1rem; background: white; transition: all 0.2s;" onmouseover="this.style.borderColor='#bfdbfe'; this.style.boxShadow='0 4px 6px -1px rgba(0,0,0,0.1)';" onmouseout="this.style.borderColor='#f3f4f6'; this.style.boxShadow='none';">
                             <div style="display: flex; gap: 1rem;">
                                <div style="position: relative; flex-shrink: 0;">
                                    <img src="${author.avatar}" style="width: 3rem; height: 3rem; border-radius: 0.75rem; object-fit: cover; background: #f9fafb;">
                                    ${index === 0 ? '<div style="position: absolute; top: -0.5rem; right: -0.5rem; background: linear-gradient(to right, #f97316, #ef4444); color: white; font-size: 0.6rem; font-weight: 700; padding: 0.125rem 0.5rem; border-radius: 9999px; box-shadow: 0 1px 2px rgba(0,0,0,0.1); border: 2px solid white;">HOT</div>' : ''}
                                </div>
                                <div style="flex: 1; min-width: 0;">
                                    <h4 style="font-weight: 700; color: #1f2937; font-size: 0.875rem; margin-bottom: 0.25rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${d.title}</h4>
                                    <p style="font-size: 0.75rem; color: #6b7280; margin-bottom: 0.75rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.5;">${d.content}</p>
                                    
                                    <div style="display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #f9fafb; padding-top: 0.5rem; margin-top: 0.5rem;">
                                        <span style="padding: 0.125rem 0.5rem; border-radius: 0.375rem; font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.025em; background: ${d.category === 'akademik' ? '#eff6ff' : '#fdf2f8'}; color: ${d.category === 'akademik' ? '#2563eb' : '#db2777'};">
                                            ${d.category}
                                        </span>
                                        <div style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.75rem; color: #9ca3af;">
                                            <span><i class="fa-regular fa-heart"></i> ${d.likes}</span>
                                            <span><i class="fa-regular fa-comment-dots"></i> ${d.comments}</span>
                                            <span style="font-size: 0.625rem;">• ${d.date}</span>
                                        </div>
                                    </div>
                                </div>
                             </div>
                        </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <!-- Market Preview -->
            <div style="background: white; border-radius: 0.75rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb; overflow: hidden; display: flex; flex-direction: column; height: 100%;">
                 <div style="padding: 1.25rem; border-bottom: 1px solid #f3f4f6; display: flex; justify-content: space-between; align-items: center; background: #f9fafb;">
                    <h3 style="font-weight: 700; color: #1f2937; display: flex; align-items: center; gap: 0.5rem; font-size: 1rem;">
                        <span style="width: 2rem; height: 2rem; border-radius: 0.5rem; background: #ecfdf5; color: #059669; display: flex; align-items: center; justify-content: center;"><i class="fa-solid fa-shop"></i></span>
                        Market
                    </h3>
                     <button onclick="renderPage('market')" style="font-size: 0.875rem; font-weight: 600; color: #059669; background: #ecfdf5; padding: 0.375rem 0.75rem; border-radius: 0.5rem; border: none; cursor: pointer;">
                        Cek <i class="fa-solid fa-arrow-right" style="margin-left: 0.25rem;"></i>
                    </button>
                </div>
                <div style="padding: 1.25rem; display: flex; flex-direction: column; gap: 1rem; flex: 1;">
                     ${db.market.slice(0, 3).map(m => `
                        <div style="display: flex; gap: 1rem; align-items: center; padding: 0.5rem; border-radius: 0.75rem; transition: background 0.2s;" onmouseover="this.style.background='#f9fafb';" onmouseout="this.style.background='transparent';">
                            <div style="width: 4rem; height: 4rem; border-radius: 0.75rem; overflow: hidden; flex-shrink: 0; border: 1px solid #f3f4f6; position: relative;">
                                <img src="${m.image}" style="width: 100%; height: 100%; object-fit: cover;">
                            </div>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-weight: 700; font-size: 0.875rem; color: #1f2937; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 0.25rem;">${m.name}</div>
                                <div style="font-weight: 700; font-size: 0.875rem; color: #059669;">${m.price}</div>
                            </div>
                            <button style="width: 2rem; height: 2rem; border-radius: 9999px; background: #f9fafb; color: #9ca3af; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s;" onmouseover="this.style.background='#10b981'; this.style.color='white';" onmouseout="this.style.background='#f9fafb'; this.style.color='#9ca3af';">
                                <i class="fa-solid fa-chevron-right" style="font-size: 0.75rem;"></i>
                            </button>
                        </div>
                     `).join('')}
                     
                     <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid #f3f4f6;">
                        <button onclick="showSellItemModal()" style="width: 100%; padding: 0.75rem; border-radius: 0.75rem; background: #111827; color: white; font-size: 0.875rem; font-weight: 700; border: none; display: flex; align-items: center; justify-content: center; gap: 0.5rem; cursor: pointer; transition: transform 0.1s;" onmousedown="this.style.transform='scale(0.98)'" onmouseup="this.style.transform='scale(1)'">
                            <i class="fa-solid fa-plus"></i> Jual Barang
                        </button>
                     </div>
                </div>
            </div>
        </div>
    `;
    pageContent.innerHTML = html;
}

function renderForum() {
  pageContent.innerHTML = `
        <!-- Forum Header -->
        <div style="background: white; padding: 1.5rem; border-radius: 1rem; border: 1px solid #e5e7eb; margin-bottom: 2rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); display: flex; flex-direction: column; gap: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h2 style="font-size: 1.5rem; font-weight: 800; color: #1f2937; margin-bottom: 0.25rem;">Forum Diskusi</h2>
                    <p style="color: #6b7280; font-size: 0.875rem;">Ruang obrolan mahasiswa & dosen.</p>
                </div>
                <button onclick="showCreateDiscussionModal()" style="background: #2563eb; color: white; padding: 0.75rem 1.25rem; border-radius: 0.75rem; font-weight: 600; border: none; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; box-shadow: 0 1px 2px rgba(0,0,0,0.1); transition: all 0.2s;" onmouseover="this.style.background='#1d4ed8'" onmouseout="this.style.background='#2563eb'">
                    <i class="fa-solid fa-plus"></i> Buat Diskusi Baru
                </button>
            </div>

            <!-- Filters & Search -->
            <div style="display: flex; gap: 1rem; align-items: center; border-top: 1px solid #f3f4f6; padding-top: 1rem;">
                <div style="display: flex; gap: 0.5rem;">
                    <button style="padding: 0.5rem 1rem; border-radius: 9999px; font-weight: 600; font-size: 0.875rem; border: 1px solid #e5e7eb; background: #1f2937; color: white; cursor: pointer;">Semua</button>
                    <button style="padding: 0.5rem 1rem; border-radius: 9999px; font-weight: 600; font-size: 0.875rem; border: 1px solid #e5e7eb; background: white; color: #6b7280; cursor: pointer;" onmouseover="this.style.borderColor='#9ca3af'; this.style.color='#374151'" onmouseout="this.style.borderColor='#e5e7eb'; this.style.color='#6b7280'">Akademik</button>
                    <button style="padding: 0.5rem 1rem; border-radius: 9999px; font-weight: 600; font-size: 0.875rem; border: 1px solid #e5e7eb; background: white; color: #6b7280; cursor: pointer;" onmouseover="this.style.borderColor='#9ca3af'; this.style.color='#374151'" onmouseout="this.style.borderColor='#e5e7eb'; this.style.color='#6b7280'">Karier</button>
                    <button style="padding: 0.5rem 1rem; border-radius: 9999px; font-weight: 600; font-size: 0.875rem; border: 1px solid #e5e7eb; background: white; color: #6b7280; cursor: pointer;" onmouseover="this.style.borderColor='#9ca3af'; this.style.color='#374151'" onmouseout="this.style.borderColor='#e5e7eb'; this.style.color='#6b7280'">Organisasi</button>
                </div>
            </div>
        </div>
        
        <!-- Discussion List -->
        <div style="display: flex; flex-direction: column; gap: 1rem;">
             ${db.discussions
               .map((d) => {
                 const author = db.users.find((u) => u.id === d.authorId);
                 return `
                <div style="background: white; border: 1px solid #e5e7eb; border-radius: 1rem; padding: 1.5rem; transition: all 0.2s; cursor: pointer; display: flex; gap: 1.25rem;" onmouseover="this.style.borderColor='#bfdbfe'; this.style.boxShadow='0 4px 6px -1px rgba(0,0,0,0.05)';" onmouseout="this.style.borderColor='#e5e7eb'; this.style.boxShadow='none';">
                    <!-- Vote Section -->
                    <div style="display: flex; flex-direction: column; align-items: center; gap: 0.25rem; min-width: 3rem;">
                        <button style="border: none; background: none; color: #6b7280; cursor: pointer; padding: 0.25rem;" onmouseover="this.style.color='#2563eb'"><i class="fa-solid fa-chevron-up"></i></button>
                        <span style="font-weight: 700; font-size: 1rem; color: #374151;">${d.likes}</span>
                        <button style="border: none; background: none; color: #6b7280; cursor: pointer; padding: 0.25rem;" onmouseover="this.style.color='#ef4444'"><i class="fa-solid fa-chevron-down"></i></button>
                    </div>
                    
                    <!-- Content Section -->
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
                             <img src="${author.avatar}" style="width: 1.75rem; height: 1.75rem; border-radius: 50%; object-fit: cover;">
                             <span style="font-size: 0.875rem; font-weight: 600; color: #374151;">${author.name}</span>
                             <span style="width: 3px; height: 3px; background: #d1d5db; border-radius: 50%;"></span>
                             <span style="font-size: 0.75rem; color: #9ca3af;">${d.date}</span>
                        </div>
                        
                        <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem; line-height: 1.4;">${d.title}</h3>
                        <p style="color: #4b5563;font-size: 0.95rem; line-height: 1.6; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${d.content}</p>
                        
                        <div style="display: flex; align-items: center; gap: 1rem;">
                              <span style="padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; background: ${d.category === 'akademik' ? '#eff6ff' : '#fdf2f8'}; color: ${d.category === 'akademik' ? '#2563eb' : '#db2777'};">
                                ${d.category}
                            </span>
                             <div style="display: flex; align-items: center; gap: 0.5rem; color: #6b7280; font-size: 0.875rem; cursor: pointer; padding: 0.25rem 0.5rem; border-radius: 0.5rem; transition: background 0.2s;" onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='transparent'">
                                <i class="fa-regular fa-comment-dots"></i>
                                <span style="font-weight: 600;">${d.comments} Komentar</span>
                             </div>
                             <div style="display: flex; align-items: center; gap: 0.5rem; color: #6b7280; font-size: 0.875rem; cursor: pointer; padding: 0.25rem 0.5rem; border-radius: 0.5rem; transition: background 0.2s;" onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='transparent'">
                                <i class="fa-solid fa-share-nodes"></i>
                                <span style="font-weight: 600;">Bagikan</span>
                             </div>
                        </div>
                    </div>
                </div>
                `;
               })
               .join("")}
        </div>
    `;
}

function renderMarket() {
  pageContent.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <input type="text" class="form-input" placeholder="Cari barang..." style="width: 300px;">
            <button class="btn-primary" onclick="showSellItemModal()"><i class="fa-solid fa-camera"></i> Jual Barang</button>
        </div>
        
        <div class="market-grid">
            ${db.market
              .map(
                (m) => `
                <div class="card" style="padding: 1rem; margin: 0;">
                    <div style="position: relative;">
                         <img src="${
                           m.image
                         }" class="market-item img" style="width: 100%; height: 160px; object-fit: cover; border-radius: 0.5rem; margin-bottom: 1rem;">
                         <span class="badge" style="top: 10px; right: 10px; font-size: 0.75rem; background: ${
                           m.status === "Terjual"
                             ? "var(--danger)"
                             : "var(--success)"
                         }">${m.status}</span>
                    </div>
                    <h4 class="font-bold text-md" style="margin-bottom: 0.25rem;">${
                      m.name
                    }</h4>
                    <div class="text-primary font-bold mb-4">${m.price}</div>
                    <div class="flex gap-2">
                        <button class="btn-secondary" style="flex: 1; font-size: 0.8rem;">Detail</button>
                        <button class="btn-primary" style="flex: 1; font-size: 0.8rem;">Chat</button>
                    </div>
                </div>
            `
              )
              .join("")}
        </div>
    `;
}

function renderEvents() {
  pageContent.innerHTML = `
        <div class="mb-4">
             <button class="btn-primary" onclick="showAddEventModal()"><i class="fa-solid fa-plus"></i> Tambah Event</button>
        </div>
        <div style="display: grid; gap: 1rem;">
             ${db.events
               .map(
                 (e) => `
                <div class="event-card">
                    <img src="${e.image}" style="width: 120px; height: 120px; border-radius: 0.5rem; object-fit: cover;">
                    <div style="flex: 1;">
                        <div class="flex justify-between">
                            <h3 class="font-bold text-lg">${e.title}</h3>
                            <span class="tag tag-academic">${e.type}</span>
                        </div>
                        <div class="flex gap-4 mt-4" style="color: var(--text-muted); font-size: 0.9rem;">
                            <span><i class="fa-solid fa-calendar"></i> ${e.date}</span>
                            <span><i class="fa-solid fa-map-pin"></i> ${e.location}</span>
                        </div>
                        <div class="mt-4">
                            <button class="btn-primary" style="padding: 0.5rem 1.5rem;">Daftar</button>
                        </div>
                    </div>
                </div>
             `
               )
               .join("")}
        </div>
    `;
}

function renderProfile() {
    if (currentUser.role === 'admin') {
        renderAdminProfile();
    } else {
        renderUserProfile();
    }
}

function renderAdminProfile() {
    pageContent.innerHTML = `
        <div class="card" style="margin-bottom: 2rem; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: white;">
            <div class="flex items-center gap-6 p-4">
                <div style="position: relative;">
                    <img src="${currentUser.avatar}" style="width: 100px; height: 100px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.3);">
                    <div style="position: absolute; bottom: 0; right: 0; background: #22c55e; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white;"></div>
                </div>
                <div>
                    <h2 class="font-bold text-2xl mb-1">${currentUser.name}</h2>
                    <p class="opacity-90 flex items-center gap-2"><i class="fa-solid fa-shield-halved"></i> Super Administrator</p>
                    <div class="flex gap-4 mt-4">
                         <div class="text-center">
                            <div class="font-bold text-lg">Online</div>
                            <div class="text-xs opacity-75">Status</div>
                        </div>
                        <div class="text-center" style="border-left: 1px solid rgba(255,255,255,0.3); padding-left: 1rem;">
                            <div class="font-bold text-lg">Des 2023</div>
                            <div class="text-xs opacity-75">Joined</div>
                        </div>
                    </div>
                </div>
                <div style="margin-left: auto;">
                    <button class="btn-secondary" style="background: rgba(255,255,255,0.2); color: white; border: none;" onclick="logout()">
                        <i class="fa-solid fa-right-from-bracket"></i> Logout
                    </button>
                </div>
            </div>
        </div>

        <div class="card">
            <h3 class="font-bold text-lg mb-4 border-b pb-4">Informasi Akun</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                <div>
                    <div class="mb-4">
                        <label class="text-xs text-muted uppercase font-bold">Email</label>
                        <div class="font-bold text-gray-800">${currentUser.email}</div>
                    </div>
                    <div class="mb-4">
                        <label class="text-xs text-muted uppercase font-bold">Role Akses</label>
                        <div class="font-bold text-primary flex items-center gap-2">
                             <i class="fa-solid fa-key"></i> Administrator (Full Access)
                        </div>
                    </div>
                </div>
                <div>
                     <div class="mb-4">
                        <label class="text-xs text-muted uppercase font-bold">Departemen</label>
                        <div class="font-bold text-gray-800">IT & Sistem Informasi</div>
                    </div>
                    <div class="mb-4">
                        <label class="text-xs text-muted uppercase font-bold">Terakhir Login</label>
                        <div class="font-bold text-gray-800">Baru saja</div>
                    </div>
                </div>
            </div>
            
            <div class="mt-6 pt-6 border-t flex gap-3">
                <button class="btn-primary" onclick="alert('Fitur Edit Profil Admin akan segera hadir!')"><i class="fa-solid fa-user-pen"></i> Edit Profil</button>
                <button class="btn-secondary" onclick="alert('Fitur Ubah Password akan segera hadir!')"><i class="fa-solid fa-lock"></i> Ubah Password</button>
            </div>
        </div>
    `;
}

function renderUserProfile() {
    // Mock user details if missing
    const prodi = currentUser.role === 'dosen' ? 'Sistem Informasi' : 'Teknik Informatika';
    const sks = currentUser.role === 'dosen' ? '12' : '24';
    const ipk = currentUser.role === 'dosen' ? '-' : '3.85';
    const semester = currentUser.role === 'dosen' ? '-' : '5 (Lima)';

    pageContent.innerHTML = `
        <!-- Profile Header -->
        <div style="background: linear-gradient(135deg, #0ea5e9, #2563eb); margin-bottom: 2rem; border-radius: 1rem; color: white; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);">
            <div style="padding: 2.5rem; display: flex; align-items: center; gap: 2rem;">
                <div style="position: relative; flex-shrink: 0;">
                    <img src="${currentUser.avatar}" style="width: 120px; height: 120px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.3); object-fit: cover; box-shadow: 0 4px 6px rgba(0,0,0,0.1); background: white;">
                    <div style="position: absolute; bottom: 8px; right: 8px; background: #22c55e; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.1);"></div>
                </div>
                <div style="flex: 1;">
                    <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; letter-spacing: -0.025em;">${currentUser.name}</h2>
                    <p style="opacity: 0.9; display: flex; align-items: center; gap: 0.5rem; font-size: 1rem; font-weight: 500;">
                        <i class="fa-solid ${currentUser.role === 'dosen' ? 'fa-chalkboard-user' : 'fa-graduation-cap'}" style="color: #93c5fd;"></i> 
                        ${currentUser.role === 'dosen' ? 'Dosen Tetap' : 'Mahasiswa Aktif'}
                    </p>
                    
                    <div style="display: flex; gap: 2rem; margin-top: 1.5rem;">
                         <div style="text-align: center;">
                            <div style="font-size: 1.25rem; font-weight: 800;">Online</div>
                            <div style="font-size: 0.75rem; opacity: 0.8; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">Status</div>
                        </div>
                        ${currentUser.role === 'mahasiswa' ? `
                            <div style="width: 1px; background: rgba(255,255,255,0.2);"></div>
                            <div style="text-align: center;">
                                <div style="font-size: 1.25rem; font-weight: 800;">${sks}</div>
                                <div style="font-size: 0.75rem; opacity: 0.8; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">SKS Diambil</div>
                            </div>
                            <div style="width: 1px; background: rgba(255,255,255,0.2);"></div>
                             <div style="text-align: center;">
                                <div style="font-size: 1.25rem; font-weight: 800;">${ipk}</div>
                                <div style="font-size: 0.75rem; opacity: 0.8; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 0.25rem;">IPK Total</div>
                            </div>
                        ` : ''}
                    </div>
                </div>
                <div style="align-self: flex-start;">
                    <button onclick="logout()" style="background: rgba(255,255,255,0.1); color: white; border: 1px solid rgba(255,255,255,0.2); padding: 0.75rem 1.25rem; border-radius: 0.75rem; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 0.5rem;" onmouseover="this.style.background='rgba(255,255,255,0.2)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">
                        <i class="fa-solid fa-right-from-bracket"></i> Logout
                    </button>
                </div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
            <!-- Academic Info -->
            <div style="background: white; border-radius: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb; overflow: hidden; padding: 2rem; display: flex; flex-direction: column; height: 100%;">
                 <h3 style="font-size: 1.25rem; font-weight: 800; color: #1f2937; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #f3f4f6; display: flex; align-items: center; gap: 0.75rem;">
                    <span style="width: 2rem; height: 2rem; background: #e0e7ff; color: #4338ca; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1rem;"><i class="fa-solid fa-file-lines"></i></span>
                    Informasi Akademik
                 </h3>
                 
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                    <div>
                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Email Institusi</label>
                            <div style="font-size: 1rem; font-weight: 600; color: #111827;">${currentUser.email}</div>
                        </div>
                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Nomor Induk (NIM/NIDN)</label>
                            <div style="font-size: 1rem; font-weight: 600; color: #2563eb; display: flex; align-items: center; gap: 0.5rem;">
                                 <i class="fa-solid fa-id-card"></i> ${currentUser.nim || currentUser.nidn || '-'}
                            </div>
                        </div>
                    </div>
                    <div>
                         <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Program Studi</label>
                            <div style="font-size: 1rem; font-weight: 600; color: #111827;">${prodi}</div>
                        </div>
                        ${currentUser.role === 'mahasiswa' ? `
                        <div style="margin-bottom: 1.5rem;">
                            <label style="display: block; font-size: 0.75rem; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Semester Saat Ini</label>
                            <div style="font-size: 1rem; font-weight: 600; color: #111827;">${semester}</div>
                        </div>
                        ` : ''}
                    </div>
                </div>
                
                <div style="margin-top: auto; padding-top: 2rem; border-top: 1px solid #f3f4f6; display: flex; gap: 1rem;">
                    <button onclick="alert('Fitur Edit Profil akan segera hadir!')" style="background: #2563eb; color: white; padding: 0.75rem 1.25rem; border-radius: 0.75rem; font-weight: 600; border: none; cursor: pointer; display: flex; align-items: center; gap: 0.5rem; transition: background 0.2s;" onmouseover="this.style.background='#1d4ed8'" onmouseout="this.style.background='#2563eb'">
                        <i class="fa-solid fa-user-pen"></i> Edit Profil
                    </button>
                    <button onclick="alert('Fitur Ubah Password akan segera hadir!')" style="background: white; color: #374151; border: 1px solid #d1d5db; padding: 0.75rem 1.25rem; border-radius: 0.75rem; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 0.5rem; transition: background 0.2s;" onmouseover="this.style.background='#f9fafb'" onmouseout="this.style.background='white'">
                        <i class="fa-solid fa-lock"></i> Ubah Password
                    </button>
                </div>
            </div>
            
            <!-- Activity / Other -->
            <div style="background: white; border-radius: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e5e7eb; overflow: hidden; display: flex; flex-direction: column;">
                <div style="padding: 1.5rem; border-bottom: 1px solid #f3f4f6;">
                    <h3 style="font-size: 1.25rem; font-weight: 800; color: #1f2937; display: flex; align-items: center; gap: 0.75rem;">
                        <span style="width: 2rem; height: 2rem; background: #fef3c7; color: #d97706; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1rem;"><i class="fa-solid fa-clock-rotate-left"></i></span>
                        Aktivitas Saya
                    </h3>
                </div>
                 <div style="padding: 2rem; text-align: center; color: #9ca3af; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: 1; min-height: 200px;">
                    <i class="fa-solid fa-wind  text-4xl mb-3" style="font-size: 3rem; opacity: 0.2;"></i>
                    <p style="font-weight: 500;">Belum ada aktivitas terbaru minggu ini.</p>
                </div>
            </div>
        </div>
    `;
}

function renderAdmin() {
    if (currentUser.role !== 'admin') {
        pageContent.innerHTML = '<div class="admin-card bg-red-50 text-red-600 p-4 border-red-200">Akses Ditolak: Area Terbatas Administrator.</div>';
        return;
    }
    
    const activeTab = window.currentAdminTab || 'users';

    pageContent.innerHTML = `
        <div class="admin-header">
            <h2 class="text-2xl font-bold mb-2 flex items-center gap-3">
                <i class="fa-solid fa-rocket"></i> Admin Control Center
            </h2>
            <p class="opacity-90">Kelola pengguna, konten, dan sistem keamanan kampus.</p>
        </div>

        <div class="admin-nav">
            <button class="admin-nav-btn ${activeTab === 'users' ? 'active' : ''}" onclick="switchAdminTab('users')">
                <i class="fa-solid fa-users-gear"></i> Kelola User
            </button>
            <button class="admin-nav-btn ${activeTab === 'content' ? 'active' : ''}" onclick="switchAdminTab('content')">
                <i class="fa-solid fa-layer-group"></i> Moderasi Konten
            </button>
            <button class="admin-nav-btn ${activeTab === 'reports' ? 'active' : ''}" onclick="switchAdminTab('reports')">
                <i class="fa-solid fa-triangle-exclamation"></i> Laporan
                ${db.reports.length > 0 ? `<span class="badge bg-red-500 text-white ml-2">${db.reports.length}</span>` : ''}
            </button>
        </div>
        
        <div id="admin-panel-content"></div>
    `;

    renderAdminTabContent(activeTab);
}

function renderAdminTabContent(tab) {
    const container = document.getElementById('admin-panel-content');
    
    if (tab === 'users') {
        container.innerHTML = `
            <div class="admin-card">
                <div class="flex justify-between items-center mb-6">
                    <div>
                        <h3 class="font-bold text-lg">Database Pengguna</h3>
                        <p class="text-sm text-muted">Total ${db.users.length} pengguna terdaftar</p>
                    </div>
                    <div class="search-bar w-64 bg-gray-50">
                         <i class="fa-solid fa-search text-muted"></i>
                         <input type="text" placeholder="Cari user..." onkeyup="filterUserTable(this.value)" style="background: transparent;">
                    </div>
                </div>
                <div class="admin-table-wrapper overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                <th>Pengguna</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th style="text-align: right;">Tindakan</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${db.users.map(u => `
                                <tr>
                                    <td>
                                        <div class="flex items-center gap-4">
                                            <img src="${u.avatar}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;">
                                            <div>
                                                <div class="font-bold text-sm">${u.name}</div>
                                                <div class="text-xs text-muted">${u.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span class="tag tag-${u.role === 'admin' ? 'academic' : 'general'}">${u.role.toUpperCase()}</span></td>
                                    <td>
                                        <span class="status-badge ${u.status === 'Banned' ? 'danger' : 'success'}">
                                            <i class="fa-solid fa-circle text-[8px]"></i> ${u.status || 'Active'}
                                        </span>
                                    </td>
                                    <td>
                                        <div class="action-btn-group">
                                            <button class="btn-secondary text-xs" onclick="showEditUserModal(${u.id})"><i class="fa-solid fa-pen"></i></button>
                                            <button class="btn-secondary text-xs" onclick="adminUserAction('reset', ${u.id})"><i class="fa-solid fa-key"></i></button>
                                            <button class="btn-secondary text-xs text-danger hover:bg-red-50" onclick="adminUserAction('ban', ${u.id})"><i class="fa-solid fa-ban"></i></button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    } 
    else if (tab === 'content') {
        container.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
                <!-- Discussion Moderation -->
                <div class="admin-card">
                    <h3 style="font-weight: 800; font-size: 1.125rem; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
                        <i class="fa-solid fa-comments text-primary mr-2"></i> Diskusi Terbaru
                    </h3>
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        ${db.discussions.slice(0,3).map(d => `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border-radius: 0.5rem; background: #f8fafc; border: 1px solid transparent; transition: all 0.2s;">
                                <div style="flex: 1; min-width: 0; padding-right: 1rem;">
                                    <div style="font-weight: 600; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #1e293b;">${d.title}</div>
                                    <div style="font-size: 0.75rem; color: #64748b; margin-top: 2px;">
                                        <span class="tag tag-${d.category}" style="font-size: 0.65rem; padding: 0.1rem 0.4rem;">${d.category}</span> • ${d.date}
                                    </div>
                                </div>
                                <button class="btn-secondary" style="color: #ef4444; border-color: #fee2e2; background: #fef2f2; font-size: 0.75rem; padding: 0.4rem 0.8rem; white-space: nowrap;" onclick="deleteItem('discussion', ${d.id})">
                                    <i class="fa-solid fa-trash"></i> Hapus
                                </button>
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn-secondary w-full mt-4" style="width: 100%; border: 1px dashed var(--border); color: var(--text-muted);">Lihat Semua Diskusi</button>
                </div>
                
                <!-- Market Moderation -->
                <div class="admin-card">
                    <h3 style="font-weight: 800; font-size: 1.125rem; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
                         <i class="fa-solid fa-store text-success mr-2"></i> Market Item
                    </h3>
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        ${db.market.slice(0,3).map(m => `
                             <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border-radius: 0.5rem; background: #f8fafc; border: 1px solid transparent; transition: all 0.2s;">
                                <div style="display: flex; align-items: center; gap: 0.75rem; flex: 1; min-width: 0;">
                                    <img src="${m.image}" style="width: 40px; height: 40px; border-radius: 0.35rem; object-fit: cover; border: 1px solid var(--border);">
                                    <div style="min-width: 0;">
                                        <div style="font-weight: 600; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #1e293b;">${m.name}</div>
                                        <div style="font-size: 0.8rem; font-weight: 700; color: #10b981;">${m.price}</div>
                                    </div>
                                </div>
                                <button class="btn-secondary" style="color: #ef4444; border-color: #fee2e2; background: #fef2f2; font-size: 0.75rem; padding: 0.4rem 0.8rem; white-space: nowrap;" onclick="deleteItem('market', ${m.id})">
                                    <i class="fa-solid fa-ban"></i> Block
                                </button>
                            </div>
                        `).join('')}
                    </div>
                     <button class="btn-secondary w-full mt-4" style="width: 100%; border: 1px dashed var(--border); color: var(--text-muted);">Lihat Semua Barang</button>
                </div>
            </div>
        `;
    }
    else if (tab === 'reports') {
        container.innerHTML = `
            <div class="admin-card">
                 <div class="flex justify-between items-center mb-6">
                    <h3 class="font-bold text-lg">Laporan Masuk</h3>
                    <span class="status-badge warning">${db.reports.length} Pending</span>
                </div>
                
                <div class="flex flex-col gap-4">
                     ${db.reports.length === 0 ? `
                        <div class="text-center py-12 text-muted">
                            <i class="fa-solid fa-check-circle text-4xl mb-4 text-success opacity-50"></i>
                            <p>Bersih! Tidak ada laporan baru.</p>
                        </div>
                     ` : ''}
                     
                     ${db.reports.map(r => `
                     <div style="border: 1px solid var(--border); border-radius: 0.75rem; padding: 1.25rem; margin-bottom: 1rem; background-color: ${r.type === 'Spam' ? '#fef2f2' : '#fffbeb'}; border-color: ${r.type === 'Spam' ? '#fee2e2' : '#fef3c7'};">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <span class="badge" style="background-color: ${r.type === 'Spam' ? '#ef4444' : '#eab308'}; color: white; box-shadow: 0 0 0 2px white;">${r.type}</span>
                                <span style="font-size: 0.75rem; font-weight: 500; color: var(--text-muted);">• ${r.date}</span>
                            </div>
                            <span class="status-badge warning" style="background-color: white; box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05);">Pending Review</span>
                        </div>
                        
                        <div style="background-color: white; padding: 1rem; border-radius: 0.5rem; border: 1px solid #f3f4f6; margin-bottom: 1rem; box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05);">
                            <p style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.25rem;">Konten Terlapor:</p>
                            <p style="font-size: 0.875rem; color: #4b5563;">"${r.content}"</p>
                        </div>
                        
                        <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
                            <button class="btn-secondary" style="font-size: 0.75rem; padding: 0.5rem 1rem;" onclick="adminReportAction('ignore', ${r.id})">
                                <i class="fa-solid fa-check"></i> Abaikan
                            </button>
                             <button class="btn-primary" style="font-size: 0.75rem; padding: 0.5rem 1rem; background-color: #374151; border: none;" onclick="adminReportAction('suspend_user', ${r.id})">
                                <i class="fa-solid fa-user-slash"></i> Suspend User
                            </button>
                            <button class="btn-primary" style="font-size: 0.75rem; padding: 0.5rem 1rem; background-color: #dc2626; border: none;" onclick="adminReportAction('delete_content', ${r.id})">
                                <i class="fa-solid fa-trash"></i> Hapus Konten
                            </button>
                        </div>
                     </div>
                     `).join('')}
                </div>
            </div>
        `;
    }
}

// --- Admin Actions ---

function adminUserAction(action, id) {
    const user = db.users.find(u => u.id === id);
    if (!user) return;

    if (action === 'reset') {
        if(confirm(`Reset password untuk ${user.name} menjadi '123456'?`)) {
            user.password = '123456';
            alert(`Password ${user.name} berhasil direset.`);
        }
    } else if (action === 'ban') {
        if(confirm(`Yakin ingin memblokir akses ${user.name}?`)) {
            user.status = 'Banned';
            renderAdminTabContent('users');
        }
    }
}

function showEditUserModal(id) {
    const user = db.users.find(u => u.id === id);
    const modal = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <h3 class="font-bold text-lg mb-4">Edit User</h3>
        <form onsubmit="handleEditUser(event, ${id})">
            <div class="form-group mb-4">
                <label>Nama</label>
                <input type="text" id="edit-name" class="form-input" value="${user.name}" required>
            </div>
            <div class="form-group mb-4">
                <label>Role</label>
                <select id="edit-role" class="form-input">
                    <option value="mahasiswa" ${user.role === 'mahasiswa' ? 'selected' : ''}>Mahasiswa</option>
                    <option value="dosen" ${user.role === 'dosen' ? 'selected' : ''}>Dosen</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                </select>
            </div>
            <div class="flex justify-end gap-2">
                <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
                <button type="submit" class="btn-primary">Simpan</button>
            </div>
        </form>
    `;
    modal.classList.remove('hidden');
}

function handleEditUser(e, id) {
    e.preventDefault();
    const user = db.users.find(u => u.id === id);
    user.name = document.getElementById('edit-name').value;
    user.role = document.getElementById('edit-role').value;
    closeModal();
    renderAdminTabContent('users');
}

function adminReportAction(action, id) {
    const reportIndex = db.reports.findIndex(r => r.id === id);
    if(reportIndex === -1) return;
    
    if(action === 'ignore') {
        db.reports.splice(reportIndex, 1);
        renderAdminTabContent('reports');
    } else if (action === 'delete_content') {
        alert('Konten terkait telah dihapus.');
        db.reports.splice(reportIndex, 1); // Mock removal
        renderAdminTabContent('reports');
    } else if (action === 'suspend_user') {
        alert('User terkait telah dibanned sementara.');
        db.reports.splice(reportIndex, 1);
        renderAdminTabContent('reports');
    }
}

function deleteItem(type, id) {
    if(confirm('Yakin ingin menghapus konten ini secara permanen?')) {
        if(type === 'discussion') {
            db.discussions = db.discussions.filter(d => d.id !== id);
        } else if (type === 'market') {
            db.market = db.market.filter(m => m.id !== id);
        }
        renderAdminTabContent('content');
    }
}

// --- Modals & Actions ---

function showCreateDiscussionModal() {
    const modal = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-lg">Buat Diskusi Baru</h3>
            <button class="icon-btn" onclick="closeModal()" style="width: 32px; height: 32px;"><i class="fa-solid fa-times"></i></button>
        </div>
        <form onsubmit="handleCreateDiscussion(event)">
            <div class="form-group mb-4">
                <label>Judul Diskusi</label>
                <input type="text" id="disc-title" class="form-input" placeholder="Apa yang ingin didiskusikan?" required>
            </div>
            <div class="form-group mb-4">
                <label>Kategori</label>
                <select id="disc-category" class="form-input" required>
                    <option value="" disabled selected>Pilih Kategori</option>
                    <option value="akademik">Akademik</option>
                    <option value="karier">Karier</option>
                    <option value="organisasi">Organisasi</option>
                    <option value="umum">Umum</option>
                    <option value="senior-dosen">Tanya Senior / Dosen</option>
                </select>
            </div>
            <div class="form-group mb-4">
                <label>Konten</label>
                <textarea id="disc-content" class="form-input" rows="4" placeholder="Jelaskan detail diskusimu..." required></textarea>
            </div>
            <div class="flex justify-end gap-2">
                <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
                <button type="submit" class="btn-primary">Posting</button>
            </div>
        </form>
    `;
    
    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
}

function handleCreateDiscussion(e) {
    e.preventDefault();
    
    const title = document.getElementById('disc-title').value;
    const category = document.getElementById('disc-category').value;
    const content = document.getElementById('disc-content').value;
    
    const newDiscussion = {
        id: db.discussions.length + 1,
        authorId: currentUser.id,
        title: title,
        category: category,
        content: content,
        likes: 0,
        comments: 0,
        date: 'Baru saja'
    };
    
    db.discussions.unshift(newDiscussion); // Add to top
    
    closeModal();
    renderPage('forum'); // Refresh
}

function showSellItemModal() {
    const modal = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-lg">Jual Barang</h3>
            <button class="icon-btn" onclick="closeModal()" style="width: 32px; height: 32px;"><i class="fa-solid fa-times"></i></button>
        </div>
        <form onsubmit="handleSellItem(event)">
            <div class="form-group mb-4">
                <label>Nama Barang</label>
                <input type="text" id="item-name" class="form-input" placeholder="Contoh: Buku Kalkulus" required>
            </div>
            <div class="form-group mb-4">
                <label>Harga (Rp)</label>
                <input type="text" id="item-price" class="form-input" placeholder="Contoh: 150.000" required>
            </div>
             <div class="form-group mb-4">
                <label>Kategori</label>
                <select id="item-category" class="form-input" required>
                    <option value="" disabled selected>Pilih Kategori</option>
                    <option value="buku">Buku</option>
                    <option value="elektronik">Elektronik</option>
                    <option value="jasa">Jasa</option>
                    <option value="alat">Alat Tulis</option>
                    <option value="kos">Info Kost</option>
                </select>
            </div>
            <div class="form-group mb-4">
                <label>URL Foto Barang</label>
                <input type="text" id="item-image" class="form-input" placeholder="https://..." required>
            </div>
            <div class="flex justify-end gap-2">
                <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
                <button type="submit" class="btn-primary">Jual Sekarang</button>
            </div>
        </form>
    `;
    modal.classList.remove('hidden');
}

function handleSellItem(e) {
    e.preventDefault();
    const name = document.getElementById('item-name').value;
    const price = document.getElementById('item-price').value;
    const category = document.getElementById('item-category').value;
    const image = document.getElementById('item-image').value;

    const newItem = {
        id: db.market.length + 1,
        sellerId: currentUser.id,
        name: name,
        price: price.startsWith('Rp') ? price : `Rp ${price}`,
        category: category,
        image: image,
        status: 'Tersedia'
    };

    db.market.unshift(newItem);
    closeModal();
    renderPage('market');
}

function showAddEventModal() {
    const modal = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-lg">Tambah Event Kampus</h3>
            <button class="icon-btn" onclick="closeModal()" style="width: 32px; height: 32px;"><i class="fa-solid fa-times"></i></button>
        </div>
        <form onsubmit="handleAddEvent(event)">
            <div class="form-group mb-4">
                <label>Nama Event</label>
                <input type="text" id="event-title" class="form-input" placeholder="Nama acara..." required>
            </div>
            <div class="flex gap-4 mb-4">
                <div class="form-group" style="flex: 1">
                    <label>Tanggal</label>
                    <input type="date" id="event-date" class="form-input" required>
                </div>
                <div class="form-group" style="flex: 1">
                    <label>Tipe</label>
                     <select id="event-type" class="form-input" required>
                        <option value="akademik">Akademik</option>
                        <option value="non-akademik">Non-Akademik</option>
                        <option value="organisasi">Organisasi</option>
                    </select>
                </div>
            </div>
            <div class="form-group mb-4">
                <label>Lokasi</label>
                <input type="text" id="event-location" class="form-input" placeholder="Gedung/Ruangan..." required>
            </div>
            <div class="form-group mb-4">
                <label>URL Poster Event</label>
                <input type="text" id="event-image" class="form-input" placeholder="https://..." required>
            </div>
            <div class="flex justify-end gap-2">
                <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
                <button type="submit" class="btn-primary">Buat Event</button>
            </div>
        </form>
    `;
    modal.classList.remove('hidden');
}

function handleAddEvent(e) {
    e.preventDefault();
    const title = document.getElementById('event-title').value;
    const date = document.getElementById('event-date').value;
    const type = document.getElementById('event-type').value;
    const location = document.getElementById('event-location').value;
    const image = document.getElementById('event-image').value;

    const newEvent = {
        id: db.events.length + 1,
        title: title,
        date: date,
        location: location,
        image: image,
        type: type
    };

    db.events.unshift(newEvent);
    closeModal();
    renderPage('events');
}



function renderSearch(query) {
    if (!query) {
        pageContent.innerHTML = '<div class="card">Silakan masukkan kata kunci pencarian.</div>';
        return;
    }

    const lowerQuery = query.toLowerCase();
    
    // Filter Data
    const filteredDiscussions = db.discussions.filter(d => 
        d.title.toLowerCase().includes(lowerQuery) || 
        d.content.toLowerCase().includes(lowerQuery) ||
        d.category.toLowerCase().includes(lowerQuery)
    );
    
    const filteredMarket = db.market.filter(m => 
        m.name.toLowerCase().includes(lowerQuery) || 
        m.category.toLowerCase().includes(lowerQuery)
    );
    
    const filteredEvents = db.events.filter(e => 
        e.title.toLowerCase().includes(lowerQuery) || 
        e.location.toLowerCase().includes(lowerQuery)
    );
    
    const totalResults = filteredDiscussions.length + filteredMarket.length + filteredEvents.length;
    
    let html = `
        <div class="mb-4">
            Ditemukan <strong>${totalResults}</strong> hasil untuk "<strong>${query}</strong>"
        </div>
        
        <div class="flex flex-col gap-8">
    `;
    
    // Discussions Results
    if (filteredDiscussions.length > 0) {
        html += `
            <div>
                <h3 class="font-bold text-lg mb-4">Forum Diskusi (${filteredDiscussions.length})</h3>
                <div class="card">
                    ${filteredDiscussions.map(d => {
                        const author = db.users.find(u => u.id === d.authorId);
                        return `
                        <div class="discussion-item">
                            <div class="flex gap-4">
                                <img src="${author.avatar}" style="width: 40px; height: 40px; border-radius: 50%;">
                                <div style="flex: 1;">
                                    <h4 class="font-bold text-md">${d.title}</h4>
                                    <p style="color: var(--text-muted); font-size: 0.9rem;">${d.content.substring(0, 100)}...</p>
                                </div>
                            </div>
                        </div>`;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    // Market Results
    if (filteredMarket.length > 0) {
        html += `
            <div>
                <h3 class="font-bold text-lg mb-4">Market Kampus (${filteredMarket.length})</h3>
                <div class="market-grid">
                    ${filteredMarket.map(m => `
                        <div class="card" style="padding: 1rem; margin: 0;">
                             <img src="${m.image}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 0.5rem; margin-bottom: 0.5rem;">
                             <h4 class="font-bold text-sm">${m.name}</h4>
                             <div class="text-primary font-bold text-sm">${m.price}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Events Results
    if (filteredEvents.length > 0) {
        html += `
            <div>
                 <h3 class="font-bold text-lg mb-4">Event Kampus (${filteredEvents.length})</h3>
                 <div style="display: grid; gap: 1rem;">
                    ${filteredEvents.map(e => `
                        <div class="event-card">
                            <div style="flex: 1;">
                                <h3 class="font-bold text-md">${e.title}</h3>
                                <span class="text-sm text-muted"><i class="fa-solid fa-calendar"></i> ${e.date}</span>
                            </div>
                        </div>
                    `).join('')}
                 </div>
            </div>
        `;
    }
    
    if (totalResults === 0) {
         html += `
            <div class="card" style="text-align: center; padding: 3rem;">
                <i class="fa-solid fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <p>Tidak ada hasil ditemukan.</p>
            </div>
         `;
    }
    
    html += `</div>`;
    pageContent.innerHTML = html;
}

// --- Utils & Events ---
function setupEventListeners() {
    // Nav Navigation (Delegation)
    document.addEventListener('click', (e) => {
        const navItem = e.target.closest('.nav-item');
        if (navItem) {
            e.preventDefault();
            const page = navItem.dataset.page;
            
            // Handle Admin Sub-pages
            if (page.startsWith('admin-')) {
                const tab = page.replace('admin-', '');
                window.currentAdminTab = tab;
                renderPage('admin');
            } else {
                renderPage(page);
            }
        }
    });

    // Search Listener
    if(searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                currentSearchQuery = e.target.value.toLowerCase();
                renderPage('search');
            }
        });
    }

  // Theme Toggle
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.getAttribute("data-theme") === "dark";
    document.body.setAttribute("data-theme", isDark ? "light" : "dark");
    themeToggle.innerHTML = isDark
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
    localStorage.setItem("theme", isDark ? "light" : "dark");
  });

  // Logout
  document.getElementById("logout-btn").addEventListener("click", logout);
}

function applyTheme() {
  const theme = localStorage.getItem("theme") || "light";
  document.body.setAttribute("data-theme", theme);
  themeToggle.innerHTML =
    theme === "dark"
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
}

// Start
init();
