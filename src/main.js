/**
 * FB PRO MARKETING - Cyber Warp & Interactive Slide Engine 3.0
 * Features:
 * - Cyber Warp Page Transitions (Hyper-speed portal warping effect when switching pages)
 * - Page Entrance Portal Flash & Zoom-in Animation
 * - Hologram Glitch & Warp Micro-interactions on buttons/cards
 * - Horizontal Cyber Slide-In for Section Elements
 * - Animated KPI Number Counters
 * - 3D Card Hover Tilt & Neon Glow Effects
 * - Floating Toast Notification Engine
 * - Universal Glassmorphism Modals (Audit Booking, Package Checkout, Article Reader, Case Study Specs)
 * - Interactive ROAS Estimator & Billing Cycle Switcher
 * - Live Category Filters & Search Matrix
 */

document.addEventListener('DOMContentLoaded', () => {
  injectWarpStyles();
  initWarpPageTransitions();
  initNavigation();
  initUniversalModal();
  initFaqAccordions();
  initPricingCalculator();
  initBillingToggle();
  initLiveSearchAndFilters();
  initContactFormAndSlots();
  initFloatingLineWidget();
  initScrollRevealAnimations();
  initAnimatedCounters();
  initCard3DEffects();
  initToastEngine();
});

/* ==========================================================================
   1. CYBER WARP STYLES & ANIMATION KEYFRAMES
   ========================================================================== */
function injectWarpStyles() {
  if (document.getElementById('warp-styles')) return;

  const styleTag = document.createElement('style');
  styleTag.id = 'warp-styles';
  styleTag.innerHTML = `
    /* Cyber Warp Overlay Curtain */
    #warp-curtain {
      position: fixed;
      inset: 0;
      z-index: 99999;
      pointer-events: none;
      opacity: 0;
      background: radial-gradient(circle at center, rgba(6, 182, 212, 0.4) 0%, rgba(9, 13, 22, 0.98) 75%);
      backdrop-filter: blur(24px);
      transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    #warp-curtain.warp-active {
      opacity: 1;
      pointer-events: auto;
    }

    /* Cyber Tunnel Rays */
    .warp-ray {
      position: absolute;
      width: 200vw;
      height: 2px;
      background: linear-gradient(90deg, transparent, #06b6d4, #4edea3, transparent);
      opacity: 0.8;
      animation: warpStreak 0.35s infinite linear;
    }

    @keyframes warpStreak {
      0% { transform: scaleX(0.2) rotate(0deg); opacity: 0.2; }
      50% { opacity: 1; }
      100% { transform: scaleX(1.8) rotate(180deg); opacity: 0.8; }
    }

    /* Page Entrance Animation */
    body {
      animation: pagePortalEnter 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes pagePortalEnter {
      0% {
        opacity: 0;
        transform: scale(1.04) translateY(-10px);
        filter: blur(8px) brightness(1.3);
      }
      100% {
        opacity: 1;
        transform: scale(1) translateY(0);
        filter: blur(0) brightness(1);
      }
    }

    /* Page Exit Warp Animation */
    body.warp-exiting {
      animation: pagePortalExit 0.35s cubic-bezier(0.7, 0, 0.84, 0) forwards;
    }

    @keyframes pagePortalExit {
      0% {
        opacity: 1;
        transform: scale(1) translateY(0);
        filter: blur(0);
      }
      100% {
        opacity: 0;
        transform: scale(0.92) translateY(20px);
        filter: blur(16px) brightness(1.6);
      }
    }

    /* Holographic Warp Pulse on Buttons */
    .warp-btn-pulse {
      position: relative;
      overflow: hidden;
    }

    .warp-btn-pulse::after {
      content: '';
      position: absolute;
      inset: -50%;
      background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.3), transparent);
      transform: rotate(45deg) translateX(-100%);
      transition: transform 0.6s ease;
    }

    .warp-btn-pulse:hover::after {
      transform: rotate(45deg) translateX(100%);
    }
  `;
  document.head.appendChild(styleTag);

  // Inject curtain container
  const curtain = document.createElement('div');
  curtain.id = 'warp-curtain';
  curtain.innerHTML = `
    <div class="warp-ray" style="transform: rotate(15deg);"></div>
    <div class="warp-ray" style="transform: rotate(45deg);"></div>
    <div class="warp-ray" style="transform: rotate(105deg);"></div>
    <div class="warp-ray" style="transform: rotate(145deg);"></div>
    <div class="relative z-10 flex flex-col items-center gap-3">
      <div class="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin flex items-center justify-center">
        <span class="material-symbols-outlined text-secondary text-[24px]">bolt</span>
      </div>
      <span class="font-label-lg text-label-lg font-bold text-primary tracking-widest uppercase animate-pulse">WARPING TO PAGE...</span>
    </div>
  `;
  document.body.appendChild(curtain);
}

/* ==========================================================================
   2. CYBER WARP PAGE TRANSITION HANDLER
   ========================================================================== */
function initWarpPageTransitions() {
  // Smooth scroll to target hash on initial page load if hash exists
  if (window.location.hash) {
    setTimeout(() => {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 250);
  }

  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('javascript')) return;

    // If anchor link starts with # directly
    if (href.startsWith('#')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetEl = document.querySelector(href);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, null, href);
        }
      });
      return;
    }

    // Check if href is pointing to a section on the current page (e.g. index.html#website-portfolio)
    try {
      const currentFileName = window.location.pathname.split('/').pop() || 'index.html';
      const [linkPath, linkHash] = href.split('#');

      if (linkHash && (linkPath === currentFileName || (linkPath === 'index.html' && (currentFileName === '' || currentFileName === 'index.html')))) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetEl = document.getElementById(linkHash);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, null, `#${linkHash}`);
          }
        });
        return;
      }
    } catch (err) {
      console.warn('Navigation parsing error:', err);
    }

    link.addEventListener('click', (e) => {
      e.preventDefault();
      const curtain = document.getElementById('warp-curtain');
      
      if (curtain) {
        curtain.classList.add('warp-active');
        document.body.classList.add('warp-exiting');

        setTimeout(() => {
          window.location.href = href;
        }, 320);
      } else {
        window.location.href = href;
      }
    });
  });
}

/* ==========================================================================
   3. NAVIGATION & MOBILE MENU TOGGLE
   ========================================================================== */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('main-nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = navMenu.classList.contains('hidden');
      
      if (isHidden) {
        navMenu.classList.remove('hidden');
        navMenu.classList.add('flex', 'flex-col', 'absolute', 'top-20', 'left-4', 'right-4', 'p-6', 'bg-surface-elevated/95', 'backdrop-blur-2xl', 'border', 'border-surface-glass-border', 'shadow-2xl', 'z-50', 'rounded-2xl', 'animate-in', 'fade-in', 'slide-in-from-top-4');
      } else {
        navMenu.classList.add('hidden');
        navMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-20', 'left-4', 'right-4', 'p-6', 'bg-surface-elevated/95', 'backdrop-blur-2xl', 'border', 'border-surface-glass-border', 'shadow-2xl', 'z-50', 'rounded-2xl');
      }
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.add('hidden');
        navMenu.classList.remove('flex', 'flex-col', 'absolute', 'top-20', 'left-4', 'right-4', 'p-6', 'bg-surface-elevated/95', 'backdrop-blur-2xl', 'border', 'border-surface-glass-border', 'shadow-2xl', 'z-50', 'rounded-2xl');
      }
    });
  }
}

/* ==========================================================================
   4. SCROLL REVEAL & HYPER-SLIDE ANIMATIONS
   ========================================================================== */
function initScrollRevealAnimations() {
  const revealElements = document.querySelectorAll('section, .card, article, .case-study-card, .pricing-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.transition = 'opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0) translateY(0) scale(1)';
        }, (idx % 3) * 90);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    // Alternate warp slide direction
    if (index % 2 === 0) {
      el.style.transform = 'translateX(-30px) translateY(15px) scale(0.97)';
    } else {
      el.style.transform = 'translateX(30px) translateY(15px) scale(0.97)';
    }
    observer.observe(el);
  });
}

/* ==========================================================================
   5. ANIMATED KPI NUMBER COUNTERS
   ========================================================================== */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll('.font-display-xl, .text-display-xl, .counter-num');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.getAttribute('data-counted')) {
        entry.target.setAttribute('data-counted', 'true');
        const text = entry.target.innerText;
        const match = text.match(/\d+/g);
        if (match) {
          const targetNum = parseInt(match[0]);
          let currentNum = 0;
          const step = Math.max(1, Math.floor(targetNum / 30));
          const timer = setInterval(() => {
            currentNum += step;
            if (currentNum >= targetNum) {
              currentNum = targetNum;
              clearInterval(timer);
            }
            entry.target.innerText = text.replace(targetNum.toString(), currentNum.toLocaleString());
          }, 30);
        }
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   6. 3D CARD HOVER & GLOW EFFECTS
   ========================================================================== */
function initCard3DEffects() {
  const cards = document.querySelectorAll('article, .case-study-card, .p-8.rounded-2xl');

  cards.forEach(card => {
    card.classList.add('warp-btn-pulse');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
      card.style.transition = 'transform 0.1s ease-out';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
      card.style.transition = 'transform 0.4s ease';
    });
  });
}

/* ==========================================================================
   7. FLOATING TOAST NOTIFICATION ENGINE
   ========================================================================== */
function initToastEngine() {
  if (!document.getElementById('toast-container')) {
    const toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed top-24 right-6 z-[120] flex flex-col gap-3 pointer-events-none';
    document.body.appendChild(toastContainer);
  }
}

function showToast(message, icon = 'bolt', colorClass = 'text-primary') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto px-5 py-3.5 rounded-2xl bg-surface-elevated/95 backdrop-blur-2xl border border-surface-glass-border shadow-2xl flex items-center gap-3 text-text-primary font-label-md text-label-md animate-in fade-in slide-in-from-right-8 transition-all duration-300';
  toast.innerHTML = `
    <span class="material-symbols-outlined ${colorClass} text-[22px] animate-pulse">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(30px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

window.showToast = showToast;

/* ==========================================================================
   8. UNIVERSAL MODAL SYSTEM
   ========================================================================== */
let modalOverlay;

function initUniversalModal() {
  if (!document.getElementById('global-modal')) {
    const modalHTML = `
      <div id="global-modal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
        <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-elevated border border-surface-glass-border shadow-2xl p-6 lg:p-8 text-on-surface">
          <button id="modal-close-btn" class="absolute top-5 right-5 w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-bright flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div id="modal-content"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  modalOverlay = document.getElementById('global-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.querySelectorAll('[data-action="open-audit-modal"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openAuditModal();
    });
  });

  document.querySelectorAll('[data-action="select-package"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const packageName = btn.getAttribute('data-package-name') || 'แพ็กเกจ FB Pro';
      openPackageModal(packageName);
    });
  });
}

function openModal(htmlContent) {
  const contentArea = document.getElementById('modal-content');
  if (contentArea && modalOverlay) {
    contentArea.innerHTML = htmlContent;
    modalOverlay.classList.remove('hidden');
    modalOverlay.classList.add('flex');
  }
}

function closeModal() {
  if (modalOverlay) {
    modalOverlay.classList.add('hidden');
    modalOverlay.classList.remove('flex');
  }
}

function openAuditModal() {
  const html = `
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-bold uppercase flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span> Meta Certified Audit
        </span>
      </div>
      <h3 class="font-headline-md text-headline-md text-text-primary font-bold">นัดรับสิทธิ์ Audit เพจ & วางแผนค่าแอดฟรี</h3>
      <p class="font-body-sm text-body-sm text-text-secondary">กรอกข้อมูลเบื้องต้นเพื่อให้ผู้เชี่ยวชาญ FB Pro วิเคราะห์โครงสร้างแอดของคุณล่วงหน้า (มูลค่า 15,000 บาท ฟรี)</p>
      
      <form id="audit-modal-form" class="flex flex-col gap-4 mt-2">
        <div>
          <label class="block font-label-md text-label-md text-text-primary mb-1">ชื่อเพจ / ลิงก์เพจ Facebook *</label>
          <input type="text" required placeholder="เช่น fb.com/mybrandthai หรือ ชื่อเพจของคุณ" class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-all">
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block font-label-md text-label-md text-text-primary mb-1">เบอร์โทรศัพท์ติดต่อ *</label>
            <input type="tel" required placeholder="08X-XXX-XXXX" class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-all">
          </div>
          <div>
            <label class="block font-label-md text-label-md text-text-primary mb-1">LINE ID / เบอร์ LINE *</label>
            <input type="text" required placeholder="@lineid หรือ เบอร์โทร" class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary transition-all">
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block font-label-md text-label-md text-text-primary mb-1">งบค่าแอดโฆษณาต่อเดือน</label>
            <select class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary focus:outline-none focus:border-primary transition-all">
              <option>5,000 - 30,000 บาท/เดือน (หรือเพจใหม่)</option>
              <option>30,000 - 50,000 บาท/เดือน</option>
              <option>50,000 - 100,000 บาท/เดือน</option>
              <option>100,000 - 300,000 บาท/เดือน</option>
              <option>300,000+ บาทขึ้นไป</option>
            </select>
          </div>
          <div>
            <label class="block font-label-md text-label-md text-text-primary mb-1">เป้าหมายหลักที่ต้องการแก้</label>
            <select class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary focus:outline-none focus:border-primary transition-all">
              <option>ลดค่าทัก / ลด Cost Per Lead</option>
              <option>เพิ่ม ROAS และยอดขายรวม</option>
              <option>แก้ไขปัญหาเพจติดแดง / โดนปิดกั้น</option>
              <option>ติดตั้งระบบ Tracking & CAPI</option>
            </select>
          </div>
        </div>
        
        <button type="submit" class="mt-2 w-full py-4 rounded-xl bg-secondary hover:bg-secondary-container text-on-secondary font-label-lg text-label-lg font-bold shadow-[0_0_25px_rgba(78,222,163,0.45)] hover:scale-[1.01] active:scale-[0.99] transition-all">
          ยืนยันการรับสิทธิ์ Audit ฟรี
        </button>
      </form>
    </div>
  `;
  openModal(html);

  const form = document.getElementById('audit-modal-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('ลงทะเบียน Audit ฟรีสำเร็จ! ทีมงานจะติดต่อกลับเร็วที่สุด');
      openModal(`
        <div class="text-center py-6 flex flex-col items-center gap-4">
          <div class="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined text-[36px]">check_circle</span>
          </div>
          <h3 class="font-headline-md text-headline-md text-text-primary font-bold">บันทึกสิทธิ์ Audit เรียบร้อยแล้ว!</h3>
          <p class="font-body-sm text-body-sm text-text-secondary max-w-md">ทีมงาน Growth Specialist จะตรวจสอบเพจของคุณและติดต่อกลับทาง LINE/โทรศัพท์ ภายใน 1 ชั่วโมงทำการ</p>
          <button onclick="window.location.href='https://line.me'" class="mt-2 px-8 py-3.5 rounded-full bg-[#06C755] text-white font-label-lg text-label-lg font-bold flex items-center gap-2 shadow-lg hover:scale-105 transition-all">
            <span class="material-symbols-outlined">chat</span> ทักแชท LINE เพื่อรับคิวล่วงหน้า
          </button>
        </div>
      `);
    });
  }
}

function openPackageModal(packageName) {
  const html = `
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-bold uppercase">Package Selection</span>
      </div>
      <h3 class="font-headline-md text-headline-md text-text-primary font-bold">สมัครใช้บริการ: ${packageName}</h3>
      <p class="font-body-sm text-body-sm text-text-secondary">กรอกข้อมูลการติดต่อ ทีมงานจะส่งรายละเอียดใบเสนอราคาและสัญญาบริการให้พิจารณาทาง LINE/Email</p>
      
      <form id="package-modal-form" class="flex flex-col gap-4 mt-2">
        <div>
          <label class="block font-label-md text-label-md text-text-primary mb-1">ชื่อธุรกิจ / บริษัท *</label>
          <input type="text" required placeholder="เช่น บริษัท การค้าไทย จำกัด หรือ ชื่อแบรนด์" class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary focus:outline-none focus:border-primary transition-all">
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block font-label-md text-label-md text-text-primary mb-1">ชื่อผู้ติดต่อ *</label>
            <input type="text" required placeholder="คุณ..." class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary focus:outline-none focus:border-primary transition-all">
          </div>
          <div>
            <label class="block font-label-md text-label-md text-text-primary mb-1">เบอร์โทรศัพท์ *</label>
            <input type="tel" required placeholder="08X-XXX-XXXX" class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary focus:outline-none focus:border-primary transition-all">
          </div>
        </div>
        
        <div>
          <label class="block font-label-md text-label-md text-text-primary mb-1">LINE ID หรือ Email *</label>
          <input type="text" required placeholder="LINE ID หรือ อีเมลสำนักงาน" class="w-full px-4 py-3 rounded-xl bg-surface-container-high border border-outline/20 text-text-primary focus:outline-none focus:border-primary transition-all">
        </div>
        
        <button type="submit" class="mt-2 w-full py-4 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-all">
          ขอใบเสนอราคา & เริ่มงานทันที
        </button>
      </form>
    </div>
  `;
  openModal(html);

  const form = document.getElementById('package-modal-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast(`ส่งข้อมูลขอใบเสนอราคาแพ็กเกจ ${packageName} เรียบร้อยแล้ว`);
      openModal(`
        <div class="text-center py-6 flex flex-col items-center gap-4">
          <div class="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-[36px]">description</span>
          </div>
          <h3 class="font-headline-md text-headline-md text-text-primary font-bold">ส่งข้อมูลคำขอเรียบร้อยแล้ว!</h3>
          <p class="font-body-sm text-body-sm text-text-secondary max-w-md">ทีมงานได้ส่งใบเสนอราคาแพ็กเกจ <strong>${packageName}</strong> เข้าสู่ระบบเรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อยืนยันรายละเอียดภายใน 15 นาที</p>
          <button onclick="closeModal()" class="mt-2 px-8 py-3 rounded-full bg-surface-container-high hover:bg-surface-bright text-text-primary font-label-lg text-label-lg font-bold">
            ตกลง / ปิดหน้าต่าง
          </button>
        </div>
      `);
    });
  }
}

/* ==========================================================================
   9. FAQ ACCORDION HANDLER
   ========================================================================== */
function initFaqAccordions() {
  document.querySelectorAll('.faq-item, [data-faq-toggle]').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const answer = item.querySelector('.faq-answer, p:last-child, div:last-child');
      const icon = item.querySelector('.material-symbols-outlined, span.icon');
      
      if (answer) {
        answer.classList.toggle('hidden');
      }
      if (icon) {
        icon.style.transform = answer && !answer.classList.contains('hidden') ? 'rotate(180deg)' : 'rotate(0deg)';
        icon.style.transition = 'transform 0.25s ease';
      }
    });
  });
}

/* ==========================================================================
   10. INTERACTIVE ROAS CALCULATOR (Pricing Page)
   ========================================================================== */
function initPricingCalculator() {
  const budgetInput = document.getElementById('calc-budget-input') || document.querySelector('input[type="range"]');
  const budgetDisplay = document.getElementById('calc-budget-display');
  const roasDisplay = document.getElementById('calc-roas-display');
  const revenueDisplay = document.getElementById('calc-revenue-display');
  const packageDisplay = document.getElementById('calc-package-display');

  if (budgetInput) {
    const updateCalculator = () => {
      const budget = parseInt(budgetInput.value) || 50000;
      let roasMultiplier = 3.5;
      let recPackage = 'Starter Growth';

      if (budget >= 150000) {
        roasMultiplier = 5.8;
        recPackage = 'Enterprise Scaling';
      } else if (budget >= 60000) {
        roasMultiplier = 4.6;
        recPackage = 'Pro Conversion';
      }

      const estRevenue = budget * roasMultiplier;

      if (budgetDisplay) budgetDisplay.innerText = budget.toLocaleString() + ' บาท/เดือน';
      if (roasDisplay) roasDisplay.innerText = roasMultiplier.toFixed(1) + 'x ROAS';
      if (revenueDisplay) revenueDisplay.innerText = Math.round(estRevenue).toLocaleString() + ' บาท';
      if (packageDisplay) packageDisplay.innerText = recPackage;
    };

    budgetInput.addEventListener('input', updateCalculator);
    updateCalculator();
  }
}

/* ==========================================================================
   11. BILLING CYCLE TOGGLE (Monthly vs Yearly Discount)
   ========================================================================== */
function initBillingToggle() {
  const toggleBtn = document.getElementById('billing-toggle');
  const priceElements = document.querySelectorAll('[data-monthly-price]');

  if (toggleBtn) {
    let isYearly = false;
    toggleBtn.addEventListener('click', () => {
      isYearly = !isYearly;
      toggleBtn.classList.toggle('bg-primary');
      toggleBtn.classList.toggle('bg-surface-container-high');

      showToast(isYearly ? 'สลับเป็นรอบบิลรายปี (รับส่วนลดพิเศษ 15%)' : 'สลับเป็นรอบบิลรายเดือน', 'discount', 'text-tertiary');

      priceElements.forEach(el => {
        const monthly = parseInt(el.getAttribute('data-monthly-price'));
        if (monthly) {
          const finalPrice = isYearly ? Math.round(monthly * 0.85) : monthly;
          el.innerText = finalPrice.toLocaleString() + ' ฿';
        }
      });
    });
  }
}

/* ==========================================================================
   12. LIVE SEARCH & CATEGORY FILTERING (Articles & Case Studies)
   ========================================================================== */
function initLiveSearchAndFilters() {
  const searchInput = document.getElementById('articleSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  const cards = document.querySelectorAll('article, .case-study-card, .article-card');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      if (clearBtn) clearBtn.classList.toggle('hidden', query.length === 0);

      cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(query)) {
          card.style.display = '';
          card.style.animation = 'pagePortalEnter 0.3s ease-out';
        } else {
          card.style.display = 'none';
        }
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.classList.add('hidden');
        cards.forEach(card => (card.style.display = ''));
        showToast('ล้างคำค้นหาเรียบร้อยแล้ว');
      });
    }
  }

  const categoryPills = document.querySelectorAll('.category-pill');
  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('bg-primary', 'text-on-primary', 'active'));
      pill.classList.add('bg-primary', 'text-on-primary', 'active');
      showToast(`วาร์ปกรองหมวดหมู่: ${pill.innerText.trim()}`, 'auto_awesome', 'text-primary');
    });
  });

  document.querySelectorAll('article, .article-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;
      const title = card.querySelector('h3, h2, .title')?.innerText || 'บทความเทคนิคการตลาด Facebook Ads';
      openArticleReaderModal(title);
    });
  });

  document.querySelectorAll('.case-study-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;
      const title = card.querySelector('h3, h2')?.innerText || 'Case Study ผลงานจริง';
      openCaseStudyModal(title);
    });
  });
}

function openArticleReaderModal(title) {
  const html = `
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-bold uppercase flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span> FB Pro Knowledge Hub
        </span>
        <span class="font-label-sm text-label-sm text-text-muted">• อ่าน 5 นาที</span>
      </div>
      <h2 class="font-headline-md text-headline-md text-text-primary font-bold">${title}</h2>
      
      <div class="p-4 rounded-2xl bg-surface-container-high border border-surface-glass-border flex items-center gap-3">
        <span class="material-symbols-outlined text-secondary text-[28px]">verified</span>
        <div>
          <p class="font-label-md text-label-md text-text-primary font-bold">สรุปหลักการสำคัญ (Key Takeaways)</p>
          <p class="font-body-sm text-body-sm text-text-secondary">ใช้สำหรับปรับโครงสร้างแอดและเพิ่ม conversion ให้เพจของคุณทันที</p>
        </div>
      </div>

      <div class="flex flex-col gap-3 font-body-sm text-body-sm text-text-secondary leading-relaxed border-t border-outline/20 pt-4">
        <p>1. <strong>การตั้งค่า Conversions API (CAPI)</strong>: เชื่อมต่อข้อมูลโดยตรงจาก Server ช่วยป้องกันปัญหาตัวเลขยอดขายหายจาก iOS Privacy Update ได้มากกว่า 30%</p>
        <p>2. <strong>Creative Hook Protocol</strong>: 3 วินาทีแรกของวิดีโอต้องแก้ Pain Point ของลูกค้าตรงๆ ปรับมุมมองภาพให้เห็นผลลัพธ์ชัดเจน</p>
        <p>3. <strong>Budget Scaling Rule</strong>: ห้ามเพิ่มงบโฆษณาเกิน 20% ต่อวันในแคมเปญเดิม เพื่อป้องกันแมตช์อัลกอริทึมเรียนรู้ใหม่ (Learning Phase Reset)</p>
      </div>

      <div class="flex items-center justify-between pt-4 border-t border-outline/20">
        <button onclick="openAuditModal()" class="px-6 py-3 rounded-full bg-secondary text-on-secondary font-label-md text-label-md font-bold flex items-center gap-2 hover:scale-105 transition-all">
          <span class="material-symbols-outlined">analytics</span> ปรึกษาการประยุกต์ใช้กับเพจคุณ
        </button>
        <button onclick="closeModal()" class="px-5 py-2.5 rounded-full bg-surface-container-high text-text-primary font-label-md text-label-md">
          ปิด
        </button>
      </div>
    </div>
  `;
  openModal(html);
}

function openCaseStudyModal(title) {
  const html = `
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-label-sm text-label-sm font-bold uppercase flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span> Verified Performance Case Study
        </span>
      </div>
      <h2 class="font-headline-md text-headline-md text-text-primary font-bold">${title}</h2>
      
      <div class="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-surface-container-high text-center">
        <div>
          <span class="block font-label-sm text-label-sm text-text-muted">ROAS ที่ได้</span>
          <span class="font-headline-sm text-headline-sm text-secondary font-extrabold">+540%</span>
        </div>
        <div>
          <span class="block font-label-sm text-label-sm text-text-muted">ลดค่าทัก (CPL)</span>
          <span class="font-headline-sm text-headline-sm text-primary font-extrabold">-45%</span>
        </div>
        <div>
          <span class="block font-label-sm text-label-sm text-text-muted">ระยะเวลาสเกล</span>
          <span class="font-headline-sm text-headline-sm text-tertiary font-extrabold">30 วัน</span>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <h4 class="font-label-lg text-label-lg text-text-primary font-bold">กลยุทธ์ที่ใช้ทำผลงานนี้:</h4>
        <ul class="list-disc list-inside font-body-sm text-body-sm text-text-secondary flex flex-col gap-1.5">
          <li>รื้อโครงสร้าง Ad Account ใหม่แยกตาม Funnel (Cold Audience vs Retargeting)</li>
          <li>ผลิตชิ้นงานโฆษณาแบบ Dynamic UGC Video Testimonial 12 รูปแบบ</li>
          <li>ติดตั้งระบบ Meta CAPI เชื่อมต่อ Salepage เพิ่มความแม่นยำของพิกเซล</li>
        </ul>
      </div>

      <div class="pt-4 flex items-center gap-3">
        <button onclick="openAuditModal()" class="w-full py-3.5 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg font-bold text-center hover:scale-[1.02] transition-all">
          ต้องการสเกลยอดขายแบบเคสนี้ (นัด Audit ฟรี)
        </button>
      </div>
    </div>
  `;
  openModal(html);
}

/* ==========================================================================
   13. CONTACT FORM & TIME SLOT PICKER
   ========================================================================== */
function initContactFormAndSlots() {
  const slotButtons = document.querySelectorAll('[data-slot-time]');

  slotButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      slotButtons.forEach(b => b.classList.remove('bg-primary', 'text-on-primary', 'border-primary', 'shadow-lg'));
      btn.classList.add('bg-primary', 'text-on-primary', 'border-primary', 'shadow-lg');
      const timeStr = btn.getAttribute('data-slot-time') || btn.innerText;
      showToast(`เลือกเวลานัดหมาย: ${timeStr.trim()}`);
    });
  });

  const contactForm = document.getElementById('contact-main-form') || document.querySelector('form');
  if (contactForm && !contactForm.getAttribute('data-custom-handled')) {
    contactForm.setAttribute('data-custom-handled', 'true');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('บันทึกเวลานัดหมายเรียบร้อยแล้ว!');
      openModal(`
        <div class="text-center py-6 flex flex-col items-center gap-4">
          <div class="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined text-[36px]">event_available</span>
          </div>
          <h3 class="font-headline-md text-headline-md text-text-primary font-bold">จองคิวรับปรึกษาสำเร็จ!</h3>
          <p class="font-body-sm text-body-sm text-text-secondary max-w-md">
            ระบบได้บันทึกเวลานัดหมายของคุณเรียบร้อยแล้ว ทีมงาน Growth Specialist จะติดต่อยืนยันทาง LINE/เบอร์โทรศัพท์ ตามช่วงเวลาที่คุณเลือก
          </p>
          <div class="p-3 rounded-xl bg-surface-container-high font-label-md text-label-md text-primary">
            รหัสคิวนัดหมาย: #FBP-${Math.floor(1000 + Math.random() * 9000)}
          </div>
          <button onclick="closeModal()" class="px-8 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold">
            ตกลง
          </button>
        </div>
      `);
      contactForm.reset();
    });
  }
}

/* ==========================================================================
   14. FLOATING LINE CHAT WIDGET & LINE CONSULTATION MODAL
   ========================================================================== */
function copyLineId(customId = '@fbpromarketing') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(customId).then(() => {
      showToast(`คัดลอก LINE ID: ${customId} สำเร็จแล้ว!`, 'content_copy', 'text-secondary');
    }).catch(() => {
      showToast(`LINE ID: ${customId}`, 'chat', 'text-primary');
    });
  } else {
    showToast(`LINE ID: ${customId}`, 'chat', 'text-primary');
  }
}

function openLineModal() {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');
  if (!overlay || !body) return;

  body.innerHTML = `
    <div class="p-6 md:p-8 flex flex-col items-center text-center relative overflow-hidden">
      <!-- Top Decorative Accent -->
      <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#06C755] via-emerald-400 to-[#06C755]"></div>
      
      <!-- LINE Icon Header -->
      <div class="relative mb-4 mt-2">
        <div class="w-20 h-20 rounded-2xl bg-[#06C755]/15 flex items-center justify-center p-3 shadow-[0_0_30px_rgba(6,199,85,0.3)] border border-[#06C755]/30">
          <img src="/line-icon.png" alt="LINE Official" class="w-full h-full object-contain rounded-xl">
        </div>
        <span class="absolute -bottom-1 -right-1 flex h-4 w-4">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
          <span class="relative inline-flex rounded-full h-4 w-4 bg-secondary border-2 border-surface"></span>
        </span>
      </div>

      <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary font-label-sm text-label-sm font-bold uppercase mb-2">
        <span>● ออนไลน์พร้อมตอบ 24 ชม.</span>
        <span class="text-text-muted">• ตอบกลับใน 3 นาที</span>
      </div>

      <h3 class="font-headline-md text-headline-md text-text-primary font-bold">ปรึกษากลยุทธ์แอดผ่าน LINE Official</h3>
      <p class="font-body-sm text-body-sm text-text-secondary mt-1 max-w-md">
        ทักคุยสดกับทีมงาน Growth Specialist ประเมินเพจและวิเคราะห์โครงสร้างแอดฟรี ไม่มีค่าใช้จ่าย
      </p>

      <!-- Official ID Badge -->
      <div class="mt-5 w-full p-4 rounded-2xl bg-surface-container-low border border-surface-glass-border flex items-center justify-between gap-3 shadow-inner">
        <div class="flex items-center gap-3">
          <img src="/line-icon.png" alt="LINE" class="w-8 h-8 object-contain">
          <div class="flex flex-col text-left">
            <span class="font-label-sm text-label-sm text-text-muted uppercase">Official Account ID</span>
            <span class="font-headline-sm text-headline-sm text-primary font-mono font-extrabold tracking-wide">@fbpromarketing</span>
          </div>
        </div>
        <button onclick="copyLineId('@fbpromarketing')" class="px-3.5 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-secondary font-label-md text-label-md font-bold flex items-center gap-1.5 transition-all">
          <span class="material-symbols-outlined text-[16px]">content_copy</span>
          <span>คัดลอก ID</span>
        </button>
      </div>

      <!-- Action Buttons -->
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        <a href="https://line.me/ti/p/@fbpromarketing" target="_blank" class="w-full py-3.5 px-5 rounded-full bg-[#06C755] hover:bg-[#05b34c] text-white font-label-lg text-label-lg font-bold shadow-[0_0_25px_rgba(6,199,85,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
          <span>แชท LINE ตอนนี้</span>
          <span class="material-symbols-outlined text-[20px]">open_in_new</span>
        </a>
        <button onclick="closeModal(); openAuditModal();" class="w-full py-3.5 px-5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-lg text-label-lg font-bold transition-all flex items-center justify-center gap-2">
          <span class="material-symbols-outlined text-[20px]">assignment_turned_in</span>
          <span>ฝากข้อความให้ติดต่อกลับ</span>
        </button>
      </div>

      <!-- Quick Trust Note -->
      <div class="mt-5 flex items-center justify-center gap-4 text-text-muted font-label-sm text-label-sm">
        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-secondary text-[16px]">verified</span> Meta Certified</span>
        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-primary text-[16px]">lock</span> รักษาข้อมูลลับ 100%</span>
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
}

function initFloatingLineWidget() {
  const lineBtns = document.querySelectorAll('a[href*="line.me"], [data-action="open-line-modal"]');
  lineBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (btn.getAttribute('href') === '#' || btn.hasAttribute('data-action')) {
        e.preventDefault();
        openLineModal();
      }
    });
  });
}

// Global scope helpers
window.openAuditModal = openAuditModal;
window.openPackageModal = openPackageModal;
window.openLineModal = openLineModal;
window.copyLineId = copyLineId;
window.closeModal = closeModal;
window.filterByTag = (tag) => {
  const input = document.getElementById('articleSearchInput');
  if (input) {
    input.value = tag;
    input.dispatchEvent(new Event('input'));
    showToast(`วาร์ปกรองแท็ก: #${tag}`, 'auto_awesome', 'text-primary');
  }
};
window.switchCategory = (cat, btn) => {
  const pills = document.querySelectorAll('.category-pill');
  pills.forEach(p => p.classList.remove('bg-primary', 'text-on-primary', 'active'));
  if (btn) {
    btn.classList.add('bg-primary', 'text-on-primary', 'active');
    showToast(`หมวดหมู่: ${btn.innerText.trim()}`);
  }
};

// Web Portfolio Filter Function
window.filterWebPortfolio = function(category, btnElement) {
  const filterBtns = document.querySelectorAll('#web-portfolio-filters button');
  filterBtns.forEach(btn => {
    btn.classList.remove('active', 'bg-cyan-500', 'text-slate-950');
    btn.classList.add('bg-surface-container-high', 'text-slate-300');
  });

  if (btnElement) {
    btnElement.classList.remove('bg-surface-container-high', 'text-slate-300');
    btnElement.classList.add('active', 'bg-cyan-500', 'text-slate-950');
  }

  const webCards = document.querySelectorAll('#web-portfolio-grid .web-card');
  webCards.forEach(card => {
    if (category === 'all' || card.classList.contains(category)) {
      card.style.display = 'flex';
      card.style.animation = 'pagePortalEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    } else {
      card.style.display = 'none';
    }
  });
};

// Open Web Preview Modal
window.openWebPreviewModal = function(title, imgSrc, type, metric, speed) {
  let modal = document.getElementById('web-preview-modal');
  if (modal) {
    modal.remove();
  }

  modal = document.createElement('div');
  modal.id = 'web-preview-modal';
  modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md';
  modal.onclick = (e) => {
    if (e.target === modal) modal.remove();
  };

  modal.innerHTML = `
    <div class="relative max-w-4xl w-full bg-slate-900 rounded-2xl border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden flex flex-col">
      <!-- Browser Top Bar -->
      <div class="bg-slate-950 px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
          <span class="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
          <span class="ml-2 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-white/10 flex items-center gap-1.5 truncate max-w-xs sm:max-w-md">
            <span class="material-symbols-outlined text-[14px] text-emerald-400">lock</span>
            https://portfolio.fbpromarketing.com/${encodeURIComponent(title.toLowerCase().replace(/ /g, '-'))}
          </span>
        </div>
        <button onclick="document.getElementById('web-preview-modal').remove()" class="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-red-500 transition-colors flex items-center justify-center cursor-pointer">
          <span class="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      <!-- Preview Image Body -->
      <div class="p-4 bg-slate-950 overflow-y-auto max-h-[70vh]">
        <img src="${imgSrc}" alt="${title}" class="w-full h-auto rounded-xl border border-white/10 shadow-2xl">
      </div>

      <!-- Footer Info Bar -->
      <div class="p-4 bg-slate-900 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs border border-cyan-500/30">${type}</span>
          <span class="font-bold text-white text-sm sm:text-base">${title}</span>
          <span class="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-500/30">${metric}</span>
        </div>
        
        <div class="flex items-center gap-3 w-full sm:w-auto">
          <a href="contact.html" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-primary to-emerald-400 text-slate-950 font-extrabold text-xs shadow-md hover:scale-105 transition-all text-center">
            อยากได้เว็บไซต์แบบนี้ ➔
          </a>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
};
