(function () {
  // 1. Inject lightweight CSS for Progress Bar, Reveal, Hover Lift & ROI Calculator
  const style = document.createElement('style');
  style.textContent = `
    #page-blue-swipe { display: none !important; }
    @keyframes uxPageEnter {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    main {
      animation: uxPageEnter 0.28s cubic-bezier(.22,1,.36,1) both;
      transition: opacity 0.18s ease, transform 0.18s ease;
    }
    body.ux-page-exit main {
      opacity: 0 !important;
      transform: translateY(-6px) !important;
    }
    #ux-scroll-progress {
      position: fixed; top: 0; left: 0; height: 3px; width: 0%;
      background: linear-gradient(90deg, #1877f2, #3b82f6, #06b6d4);
      z-index: 9999; pointer-events: none; transition: width 0.08s linear;
    }
    .ux-reveal {
      opacity: 0; transform: translateY(22px);
      transition: opacity 0.55s cubic-bezier(.22,1,.36,1), transform 0.55s cubic-bezier(.22,1,.36,1);
      will-change: opacity, transform;
    }
    .ux-reveal.is-visible { opacity: 1; transform: translateY(0); }
    @media (hover: hover) {
      .ux-card-lift {
        transition: transform 0.25s cubic-bezier(.22,1,.36,1), box-shadow 0.25s ease;
      }
      .ux-card-lift:hover {
        transform: translateY(-4px);
        box-shadow: 0 14px 28px -10px rgba(24, 119, 242, 0.22);
      }
    }
    #ux-roi-fab {
      position: fixed; left: 16px; bottom: 20px; z-index: 9990;
      display: inline-flex; align-items: center; gap: 6px;
      padding: 10px 14px; border-radius: 9999px;
      background: linear-gradient(135deg, #1877f2, #2563eb); color: #fff;
      font-size: 13px; font-weight: 700; border: none; cursor: pointer;
      box-shadow: 0 8px 20px rgba(24, 119, 242, 0.35);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #ux-roi-fab:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(24, 119, 242, 0.45); }
    #ux-roi-panel {
      position: fixed; left: 16px; bottom: 72px; z-index: 9991;
      width: min(320px, calc(100vw - 32px));
      background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;
      padding: 16px; box-shadow: 0 20px 40px rgba(15, 23, 42, 0.16);
      font-family: inherit; color: #0f172a;
      display: none;
    }
    #ux-roi-panel.open { display: block; animation: uxPop 0.2s ease; }
    @keyframes uxPop { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    #ux-roi-slider { width: 100%; accent-color: #1877f2; cursor: pointer; }
  `;
  document.head.appendChild(style);

  // 2. Scroll Progress Bar
  const bar = document.createElement('div');
  bar.id = 'ux-scroll-progress';
  document.body.appendChild(bar);
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        bar.style.width = pct + '%';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // 3. Smooth Scroll-Reveal + Hover Lift on Sections & Cards
  const revealTargets = Array.from(document.querySelectorAll('main section, main .rounded-xl, main .rounded-2xl'))
    .filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9);
  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach(el => {
      el.classList.add('ux-reveal');
      if (el.classList.contains('rounded-xl') || el.classList.contains('rounded-2xl')) {
        el.classList.add('ux-card-lift');
      }
      io.observe(el);
    });
  }

  // 4. Interactive Ad Budget ROI Calculator (Floating Widget)
  const fab = document.createElement('button');
  fab.id = 'ux-roi-fab';
  fab.type = 'button';
  fab.innerHTML = '🧮 คำนวณงบแอด';
  document.body.appendChild(fab);

  const panel = document.createElement('div');
  panel.id = 'ux-roi-panel';
  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong style="font-size:14px;color:#0f172a;">คำนวณผลลัพธ์ค่าแอดเบื้องต้น</strong>
      <button type="button" id="ux-roi-close" style="background:none;border:none;font-size:18px;cursor:pointer;color:#64748b;line-height:1;">×</button>
    </div>
    <label style="font-size:12px;color:#475569;display:block;margin-bottom:4px;">
      งบโฆษณาต่อเดือน: <strong id="ux-roi-budget" style="color:#1877f2;">฿50,000</strong>
    </label>
    <input id="ux-roi-slider" type="range" min="10000" max="500000" step="10000" value="50000" />
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;">
      <div style="background:#f0f6ff;padding:8px;border-radius:10px;">
        <div style="font-size:11px;color:#475569;">การเข้าถึง (โดยประมาณ)</div>
        <div id="ux-roi-reach" style="font-size:14px;font-weight:800;color:#1877f2;">~125,000</div>
      </div>
      <div style="background:#f0fdf4;padding:8px;border-radius:10px;">
        <div style="font-size:11px;color:#475569;">ทักแชท/ลีด (ประมาณ)</div>
        <div id="ux-roi-leads" style="font-size:14px;font-weight:800;color:#16a34a;">~420</div>
      </div>
    </div>
    <div style="margin-top:8px;background:#f8fafc;padding:8px;border-radius:10px;border:1px solid #e2e8f0;">
      <div style="font-size:11px;color:#475569;">ยอดขายคาดการณ์ (ROAS 4x–6x)</div>
      <div id="ux-roi-sales" style="font-size:15px;font-weight:800;color:#0f172a;">฿200,000 – ฿300,000</div>
    </div>
    <a href="/contact" style="display:block;text-align:center;margin-top:10px;padding:8px;border-radius:10px;background:#1877f2;color:#fff;font-size:12px;font-weight:700;text-decoration:none;">
      ปรึกษาแผนแอดฟรี →
    </a>
  `;
  document.body.appendChild(panel);

  fab.addEventListener('click', () => panel.classList.toggle('open'));
  panel.querySelector('#ux-roi-close').addEventListener('click', () => panel.classList.remove('open'));
  const slider = panel.querySelector('#ux-roi-slider');
  const fmt = (n) => n.toLocaleString('th-TH');
  const updateRoi = () => {
    const b = Number(slider.value);
    panel.querySelector('#ux-roi-budget').textContent = '฿' + fmt(b);
    panel.querySelector('#ux-roi-reach').textContent = '~' + fmt(Math.round(b * 2.5));
    panel.querySelector('#ux-roi-leads').textContent = '~' + fmt(Math.round(b / 120));
    panel.querySelector('#ux-roi-sales').textContent = '฿' + fmt(b * 4) + ' – ฿' + fmt(b * 6);
  };
  slider.addEventListener('input', updateRoi);
  updateRoi();
})();
