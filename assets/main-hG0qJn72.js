(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))n(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(l){if(l.ep)return;l.ep=!0;const o=a(l);fetch(l.href,o)}})();document.addEventListener("DOMContentLoaded",()=>{g(),y(),h(),k(),I(),A(),S(),B(),C(),q(),v(),w(),E(),L()});function g(){if(document.getElementById("warp-styles"))return;const t=document.createElement("style");t.id="warp-styles",t.innerHTML=`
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
  `,document.head.appendChild(t);const e=document.createElement("div");e.id="warp-curtain",e.innerHTML=`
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
  `,document.body.appendChild(e)}function y(){window.location.hash&&setTimeout(()=>{const t=document.querySelector(window.location.hash);t&&t.scrollIntoView({behavior:"smooth",block:"start"})},250),document.querySelectorAll("a[href]").forEach(t=>{const e=t.getAttribute("href");if(!(!e||e.startsWith("http")||e.startsWith("javascript"))){if(e.startsWith("#")){t.addEventListener("click",a=>{a.preventDefault();const n=document.querySelector(e);n&&(n.scrollIntoView({behavior:"smooth",block:"start"}),history.pushState(null,null,e))});return}try{const a=window.location.pathname.split("/").pop()||"index.html",[n,l]=e.split("#");if(l&&(n===a||n==="index.html"&&(a===""||a==="index.html"))){t.addEventListener("click",o=>{o.preventDefault();const r=document.getElementById(l);r&&(r.scrollIntoView({behavior:"smooth",block:"start"}),history.pushState(null,null,`#${l}`))});return}}catch(a){console.warn("Navigation parsing error:",a)}t.addEventListener("click",a=>{a.preventDefault();const n=document.getElementById("warp-curtain");n?(n.classList.add("warp-active"),document.body.classList.add("warp-exiting"),setTimeout(()=>{window.location.href=e},320)):window.location.href=e})}})}function h(){const t=document.getElementById("mobile-menu-toggle"),e=document.getElementById("main-nav-menu");t&&e&&(t.addEventListener("click",a=>{a.stopPropagation(),e.classList.contains("hidden")?(e.classList.remove("hidden"),e.classList.add("flex","flex-col","absolute","top-20","left-4","right-4","p-6","bg-surface-elevated/95","backdrop-blur-2xl","border","border-surface-glass-border","shadow-2xl","z-50","rounded-2xl","animate-in","fade-in","slide-in-from-top-4")):(e.classList.add("hidden"),e.classList.remove("flex","flex-col","absolute","top-20","left-4","right-4","p-6","bg-surface-elevated/95","backdrop-blur-2xl","border","border-surface-glass-border","shadow-2xl","z-50","rounded-2xl"))}),document.addEventListener("click",a=>{!e.contains(a.target)&&!t.contains(a.target)&&(e.classList.add("hidden"),e.classList.remove("flex","flex-col","absolute","top-20","left-4","right-4","p-6","bg-surface-elevated/95","backdrop-blur-2xl","border","border-surface-glass-border","shadow-2xl","z-50","rounded-2xl"))}))}function v(){const t=document.querySelectorAll("section, .card, article, .case-study-card, .pricing-card"),e=new IntersectionObserver(a=>{a.forEach((n,l)=>{n.isIntersecting&&setTimeout(()=>{n.target.style.transition="opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)",n.target.style.opacity="1",n.target.style.transform="translateX(0) translateY(0) scale(1)"},l%3*90)})},{threshold:.1});t.forEach((a,n)=>{a.style.opacity="0",n%2===0?a.style.transform="translateX(-30px) translateY(15px) scale(0.97)":a.style.transform="translateX(30px) translateY(15px) scale(0.97)",e.observe(a)})}function w(){const t=document.querySelectorAll(".font-display-xl, .text-display-xl, .counter-num"),e=new IntersectionObserver(a=>{a.forEach(n=>{if(n.isIntersecting&&!n.target.getAttribute("data-counted")){n.target.setAttribute("data-counted","true");const l=n.target.innerText,o=l.match(/\d+/g);if(o){const r=parseInt(o[0]);let s=0;const c=Math.max(1,Math.floor(r/30)),m=setInterval(()=>{s+=c,s>=r&&(s=r,clearInterval(m)),n.target.innerText=l.replace(r.toString(),s.toLocaleString())},30)}}})},{threshold:.5});t.forEach(a=>e.observe(a))}function E(){document.querySelectorAll("article, .case-study-card, .p-8.rounded-2xl").forEach(e=>{e.classList.add("warp-btn-pulse"),e.addEventListener("mousemove",a=>{const n=e.getBoundingClientRect(),l=a.clientX-n.left,o=a.clientY-n.top,r=n.width/2,s=n.height/2,c=(o-s)/s*-5,m=(l-r)/r*5;e.style.transform=`perspective(1000px) rotateX(${c}deg) rotateY(${m}deg) translateY(-6px) scale(1.01)`,e.style.transition="transform 0.1s ease-out"}),e.addEventListener("mouseleave",()=>{e.style.transform="perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)",e.style.transition="transform 0.4s ease"})})}function L(){if(!document.getElementById("toast-container")){const t=document.createElement("div");t.id="toast-container",t.className="fixed top-24 right-6 z-[120] flex flex-col gap-3 pointer-events-none",document.body.appendChild(t)}}function i(t,e="bolt",a="text-primary"){const n=document.getElementById("toast-container");if(!n)return;const l=document.createElement("div");l.className="pointer-events-auto px-5 py-3.5 rounded-2xl bg-surface-elevated/95 backdrop-blur-2xl border border-surface-glass-border shadow-2xl flex items-center gap-3 text-text-primary font-label-md text-label-md animate-in fade-in slide-in-from-right-8 transition-all duration-300",l.innerHTML=`
    <span class="material-symbols-outlined ${a} text-[22px] animate-pulse">${e}</span>
    <span>${t}</span>
  `,n.appendChild(l),setTimeout(()=>{l.style.opacity="0",l.style.transform="translateX(30px)",setTimeout(()=>l.remove(),300)},3200)}window.showToast=i;let d;function k(){document.getElementById("global-modal")||document.body.insertAdjacentHTML("beforeend",`
      <div id="global-modal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
        <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface-elevated border border-surface-glass-border shadow-2xl p-6 lg:p-8 text-on-surface">
          <button id="modal-close-btn" class="absolute top-5 right-5 w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-bright flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div id="modal-content"></div>
        </div>
      </div>
    `),d=document.getElementById("global-modal");const t=document.getElementById("modal-close-btn");t&&t.addEventListener("click",u),d&&d.addEventListener("click",e=>{e.target===d&&u()}),document.querySelectorAll('[data-action="open-audit-modal"]').forEach(e=>{e.addEventListener("click",a=>{a.preventDefault(),f()})}),document.querySelectorAll('[data-action="select-package"]').forEach(e=>{e.addEventListener("click",a=>{a.preventDefault();const n=e.getAttribute("data-package-name")||"แพ็กเกจ FB Pro";b(n)})})}function p(t){const e=document.getElementById("modal-content");e&&d&&(e.innerHTML=t,d.classList.remove("hidden"),d.classList.add("flex"))}function u(){d&&(d.classList.add("hidden"),d.classList.remove("flex"))}function f(){p(`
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
  `);const e=document.getElementById("audit-modal-form");e&&e.addEventListener("submit",a=>{a.preventDefault(),i("ลงทะเบียน Audit ฟรีสำเร็จ! ทีมงานจะติดต่อกลับเร็วที่สุด"),p(`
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
      `)})}function b(t){const e=`
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-bold uppercase">Package Selection</span>
      </div>
      <h3 class="font-headline-md text-headline-md text-text-primary font-bold">สมัครใช้บริการ: ${t}</h3>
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
  `;p(e);const a=document.getElementById("package-modal-form");a&&a.addEventListener("submit",n=>{n.preventDefault(),i(`ส่งข้อมูลขอใบเสนอราคาแพ็กเกจ ${t} เรียบร้อยแล้ว`),p(`
        <div class="text-center py-6 flex flex-col items-center gap-4">
          <div class="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-[36px]">description</span>
          </div>
          <h3 class="font-headline-md text-headline-md text-text-primary font-bold">ส่งข้อมูลคำขอเรียบร้อยแล้ว!</h3>
          <p class="font-body-sm text-body-sm text-text-secondary max-w-md">ทีมงานได้ส่งใบเสนอราคาแพ็กเกจ <strong>${t}</strong> เข้าสู่ระบบเรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อยืนยันรายละเอียดภายใน 15 นาที</p>
          <button onclick="closeModal()" class="mt-2 px-8 py-3 rounded-full bg-surface-container-high hover:bg-surface-bright text-text-primary font-label-lg text-label-lg font-bold">
            ตกลง / ปิดหน้าต่าง
          </button>
        </div>
      `)})}function I(){document.querySelectorAll(".faq-item, [data-faq-toggle]").forEach(t=>{t.style.cursor="pointer",t.addEventListener("click",()=>{const e=t.querySelector(".faq-answer, p:last-child, div:last-child"),a=t.querySelector(".material-symbols-outlined, span.icon");e&&e.classList.toggle("hidden"),a&&(a.style.transform=e&&!e.classList.contains("hidden")?"rotate(180deg)":"rotate(0deg)",a.style.transition="transform 0.25s ease")})})}function A(){const t=document.getElementById("calc-budget-input")||document.querySelector('input[type="range"]'),e=document.getElementById("calc-budget-display"),a=document.getElementById("calc-roas-display"),n=document.getElementById("calc-revenue-display"),l=document.getElementById("calc-package-display");if(t){const o=()=>{const r=parseInt(t.value)||5e4;let s=3.5,c="Starter Growth";r>=15e4?(s=5.8,c="Enterprise Scaling"):r>=6e4&&(s=4.6,c="Pro Conversion");const m=r*s;e&&(e.innerText=r.toLocaleString()+" บาท/เดือน"),a&&(a.innerText=s.toFixed(1)+"x ROAS"),n&&(n.innerText=Math.round(m).toLocaleString()+" บาท"),l&&(l.innerText=c)};t.addEventListener("input",o),o()}}function S(){const t=document.getElementById("billing-toggle"),e=document.querySelectorAll("[data-monthly-price]");if(t){let a=!1;t.addEventListener("click",()=>{a=!a,t.classList.toggle("bg-primary"),t.classList.toggle("bg-surface-container-high"),i(a?"สลับเป็นรอบบิลรายปี (รับส่วนลดพิเศษ 15%)":"สลับเป็นรอบบิลรายเดือน","discount","text-tertiary"),e.forEach(n=>{const l=parseInt(n.getAttribute("data-monthly-price"));if(l){const o=a?Math.round(l*.85):l;n.innerText=o.toLocaleString()+" ฿"}})})}}function B(){const t=document.getElementById("articleSearchInput"),e=document.getElementById("clearSearchBtn"),a=document.querySelectorAll("article, .case-study-card, .article-card");t&&(t.addEventListener("input",()=>{const l=t.value.toLowerCase().trim();e&&e.classList.toggle("hidden",l.length===0),a.forEach(o=>{o.innerText.toLowerCase().includes(l)?(o.style.display="",o.style.animation="pagePortalEnter 0.3s ease-out"):o.style.display="none"})}),e&&e.addEventListener("click",()=>{t.value="",e.classList.add("hidden"),a.forEach(l=>l.style.display=""),i("ล้างคำค้นหาเรียบร้อยแล้ว")}));const n=document.querySelectorAll(".category-pill");n.forEach(l=>{l.addEventListener("click",()=>{n.forEach(o=>o.classList.remove("bg-primary","text-on-primary","active")),l.classList.add("bg-primary","text-on-primary","active"),i(`วาร์ปกรองหมวดหมู่: ${l.innerText.trim()}`,"auto_awesome","text-primary")})}),document.querySelectorAll("article, .article-card").forEach(l=>{l.style.cursor="pointer",l.addEventListener("click",o=>{var s;if(o.target.tagName==="BUTTON"||o.target.tagName==="A")return;const r=((s=l.querySelector("h3, h2, .title"))==null?void 0:s.innerText)||"บทความเทคนิคการตลาด Facebook Ads";T(r)})}),document.querySelectorAll(".case-study-card").forEach(l=>{l.style.cursor="pointer",l.addEventListener("click",o=>{var s;if(o.target.tagName==="BUTTON"||o.target.tagName==="A")return;const r=((s=l.querySelector("h3, h2"))==null?void 0:s.innerText)||"Case Study ผลงานจริง";P(r)})})}function T(t){const e=`
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm font-bold uppercase flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span> FB Pro Knowledge Hub
        </span>
        <span class="font-label-sm text-label-sm text-text-muted">• อ่าน 5 นาที</span>
      </div>
      <h2 class="font-headline-md text-headline-md text-text-primary font-bold">${t}</h2>
      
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
  `;p(e)}function P(t){const e=`
    <div class="flex flex-col gap-4 text-left">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-label-sm text-label-sm font-bold uppercase flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span> Verified Performance Case Study
        </span>
      </div>
      <h2 class="font-headline-md text-headline-md text-text-primary font-bold">${t}</h2>
      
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
  `;p(e)}function C(){const t=document.querySelectorAll("[data-slot-time]");t.forEach(a=>{a.addEventListener("click",()=>{t.forEach(l=>l.classList.remove("bg-primary","text-on-primary","border-primary","shadow-lg")),a.classList.add("bg-primary","text-on-primary","border-primary","shadow-lg");const n=a.getAttribute("data-slot-time")||a.innerText;i(`เลือกเวลานัดหมาย: ${n.trim()}`)})});const e=document.getElementById("contact-main-form")||document.querySelector("form");e&&!e.getAttribute("data-custom-handled")&&(e.setAttribute("data-custom-handled","true"),e.addEventListener("submit",a=>{a.preventDefault(),i("บันทึกเวลานัดหมายเรียบร้อยแล้ว!"),p(`
        <div class="text-center py-6 flex flex-col items-center gap-4">
          <div class="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined text-[36px]">event_available</span>
          </div>
          <h3 class="font-headline-md text-headline-md text-text-primary font-bold">จองคิวรับปรึกษาสำเร็จ!</h3>
          <p class="font-body-sm text-body-sm text-text-secondary max-w-md">
            ระบบได้บันทึกเวลานัดหมายของคุณเรียบร้อยแล้ว ทีมงาน Growth Specialist จะติดต่อยืนยันทาง LINE/เบอร์โทรศัพท์ ตามช่วงเวลาที่คุณเลือก
          </p>
          <div class="p-3 rounded-xl bg-surface-container-high font-label-md text-label-md text-primary">
            รหัสคิวนัดหมาย: #FBP-${Math.floor(1e3+Math.random()*9e3)}
          </div>
          <button onclick="closeModal()" class="px-8 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold">
            ตกลง
          </button>
        </div>
      `),e.reset()}))}function M(t="@fbpromarketing"){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>{i(`คัดลอก LINE ID: ${t} สำเร็จแล้ว!`,"content_copy","text-secondary")}).catch(()=>{i(`LINE ID: ${t}`,"chat","text-primary")}):i(`LINE ID: ${t}`,"chat","text-primary")}function x(){const t=document.getElementById("modal-overlay"),e=document.getElementById("modal-body");!t||!e||(e.innerHTML=`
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
  `,t.classList.remove("hidden"),t.classList.add("flex"))}function q(){document.querySelectorAll('a[href*="line.me"], [data-action="open-line-modal"]').forEach(e=>{e.addEventListener("click",a=>{(e.getAttribute("href")==="#"||e.hasAttribute("data-action"))&&(a.preventDefault(),x())})})}window.openAuditModal=f;window.openPackageModal=b;window.openLineModal=x;window.copyLineId=M;window.closeModal=u;window.filterByTag=t=>{const e=document.getElementById("articleSearchInput");e&&(e.value=t,e.dispatchEvent(new Event("input")),i(`วาร์ปกรองแท็ก: #${t}`,"auto_awesome","text-primary"))};window.switchCategory=(t,e)=>{document.querySelectorAll(".category-pill").forEach(n=>n.classList.remove("bg-primary","text-on-primary","active")),e&&(e.classList.add("bg-primary","text-on-primary","active"),i(`หมวดหมู่: ${e.innerText.trim()}`))};window.filterWebPortfolio=function(t,e){document.querySelectorAll("#web-portfolio-filters button").forEach(l=>{l.classList.remove("active","bg-cyan-500","text-slate-950"),l.classList.add("bg-surface-container-high","text-slate-300")}),e&&(e.classList.remove("bg-surface-container-high","text-slate-300"),e.classList.add("active","bg-cyan-500","text-slate-950")),document.querySelectorAll("#web-portfolio-grid .web-card").forEach(l=>{t==="all"||l.classList.contains(t)?(l.style.display="flex",l.style.animation="pagePortalEnter 0.4s cubic-bezier(0.16, 1, 0.3, 1)"):l.style.display="none"})};window.openWebPreviewModal=function(t,e,a,n,l){let o=document.getElementById("web-preview-modal");o&&o.remove(),o=document.createElement("div"),o.id="web-preview-modal",o.className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md",o.onclick=r=>{r.target===o&&o.remove()},o.innerHTML=`
    <div class="relative max-w-4xl w-full bg-slate-900 rounded-2xl border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden flex flex-col">
      <!-- Browser Top Bar -->
      <div class="bg-slate-950 px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
          <span class="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
          <span class="ml-2 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-white/10 flex items-center gap-1.5 truncate max-w-xs sm:max-w-md">
            <span class="material-symbols-outlined text-[14px] text-emerald-400">lock</span>
            https://portfolio.fbpromarketing.com/${encodeURIComponent(t.toLowerCase().replace(/ /g,"-"))}
          </span>
        </div>
        <button onclick="document.getElementById('web-preview-modal').remove()" class="w-8 h-8 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-red-500 transition-colors flex items-center justify-center cursor-pointer">
          <span class="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      <!-- Preview Image Body -->
      <div class="p-4 bg-slate-950 overflow-y-auto max-h-[70vh]">
        <img src="${e}" alt="${t}" class="w-full h-auto rounded-xl border border-white/10 shadow-2xl">
      </div>

      <!-- Footer Info Bar -->
      <div class="p-4 bg-slate-900 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs border border-cyan-500/30">${a}</span>
          <span class="font-bold text-white text-sm sm:text-base">${t}</span>
          <span class="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-500/30">${n}</span>
        </div>
        
        <div class="flex items-center gap-3 w-full sm:w-auto">
          <a href="contact.html" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-primary to-emerald-400 text-slate-950 font-extrabold text-xs shadow-md hover:scale-105 transition-all text-center">
            อยากได้เว็บไซต์แบบนี้ ➔
          </a>
        </div>
      </div>
    </div>
  `,document.body.appendChild(o)};
