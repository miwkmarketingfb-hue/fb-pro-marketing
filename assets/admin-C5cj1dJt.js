import{C as ce,I as we,i as ge,s as ye,e as r}from"./cms-engine-DBtI53bt.js";import{createClient as Ie}from"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";function ve(s){if(!s||typeof s!="string"||s.includes("your-project"))return"";try{return new URL(s.trim()).origin}catch{return s.trim().replace(/\/rest\/v1\/?$/,"").replace(/\/auth\/v1\/?$/,"").replace(/\/+$/,"")}}function J(s){if(!s||typeof s!="string")return"";const n=s.trim();if(!n||/[\x00-\x1F\x7F]/.test(n))return"";try{const l=new URL(n),a=l.protocol.toLowerCase();return a!=="http:"&&a!=="https:"||/^https?:\/\/\//i.test(n)||!l.hostname||l.username||l.password||!l.hostname.includes(".")&&l.hostname!=="localhost"?"":l.href}catch{return""}}window.sanitizeAdminExternalUrl=J;const Be="https://rsqjxegaccgsutrfmrbq.supabase.co",ue=ve(Be),me="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzcWp4ZWdhY2Nnc3V0cmZtcmJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3MzU3NTQsImV4cCI6MjEwODMxMTc1NH0.3Gy_dIvfGo0ZyBVIpIgZotC_y06EBh4Efh_slihPsWs";let v,k=[],U="ALL",m,Q={type:null,id:null},D=null,d=null,j=0,y=0,S=null,N=null,Y=!1,L=!1,F=0,P=null,T=null,A=null,K=null,pe=!1;try{m=new ce}catch(s){console.warn("[Admin CMS] CmsStore init fallback:",s),m=new ce(we)}window.cmsStore=m;window.isCmsSanitizerAvailable=ge;window.sanitizeHtml=ye;window.escapeText=r;function Z(){P!==null&&(clearTimeout(P),P=null),A!==null&&(clearTimeout(A),A=null),T=null,K=null}function E(){if(y++,Z(),j++,N){try{N.abort()}catch{}N=null}k=[],d=null,U="ALL",D=null,Q={type:null,id:null};const s=document.getElementById("leads-table-body");s&&(s.innerHTML=`
          <tr>
            <td colspan="9" class="py-12 text-center text-slate-400">
              กรุณาเข้าสู่ระบบด้วยสิทธิ์ผู้ดูแลระบบเพื่อดูข้อมูล Leads
            </td>
          </tr>
        `);const n=document.getElementById("search-input");n&&(n.value=""),document.querySelectorAll(".filter-btn").forEach(B=>{B.getAttribute("data-filter")==="ALL"?B.className="filter-btn px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white cursor-pointer transition-colors":B.className="filter-btn px-3.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer transition-colors"});const l=document.getElementById("metric-total-leads");l&&(l.innerText="0");const a=document.getElementById("metric-new-leads");a&&(a.innerText="0");const e=document.getElementById("metric-contacted-leads");e&&(e.innerText="0");const i=document.getElementById("metric-closed-leads");i&&(i.innerText="0");const t=document.getElementById("badge-leads-count");t&&(t.innerText="0");const o=document.getElementById("overview-total-leads");o&&(o.innerText="0");const c=document.getElementById("cms-editor-modal");c&&c.classList.add("hidden");const u=document.getElementById("modal-dynamic-fields");u&&(u.innerHTML="");const g=document.getElementById("cms-preview-modal");g&&g.classList.add("hidden");const h=document.getElementById("preview-modal-body");h&&(h.innerHTML="");const w=document.getElementById("cms-confirm-modal");w&&w.classList.add("hidden");const I=document.getElementById("admin-user-email");I&&(I.innerText="");const p=document.getElementById("supabase-status-text");p&&(p.innerText="Disconnected")}window.clearSensitiveAdminState=E;function be(s,n){if(!n||!n.user){E();const u=document.getElementById("login-container");u&&u.classList.remove("hidden");return}if(S||L)return;const l=y,a=n.user.id,e=n.user.email||"",i=n.access_token||"",t=`${l}:${a}:${i}`,o=s==="USER_UPDATED";if(T&&T.epoch===l&&T.userId===a){o&&(T.notifyOnRevoke=!0),e&&(T.userEmail=e),T.dedupKey=t;return}if(s==="TOKEN_REFRESHED"&&K===t)return;P!==null&&(clearTimeout(P),P=null);const c={epoch:l,userId:a,userEmail:e,dedupKey:t,notifyOnRevoke:o,inFlight:!1};T=c,P=setTimeout(async()=>{if(P=null,T!==c||c.epoch!==y||S||L)return;c.inFlight=!0;let u;try{u=await X(c.userId)}finally{T===c&&(T=null)}if(!(c.epoch!==y||S||L))if(u&&u.verified){if(K=c.dedupKey,d&&d.id===c.userId){d={id:c.userId,email:c.userEmail||d.email,role:u.role};const g=document.getElementById("admin-user-email");g&&d.email&&(g.innerText=d.email)}}else{E();const g=y;try{await v.auth.signOut()}catch(w){console.warn("[Admin Auth] Deferred signOut error:",w)}if(g!==y||L)return;const h=document.getElementById("login-container");h&&h.classList.remove("hidden"),c.notifyOnRevoke&&b("สิทธิ์การใช้งานแอดมินถูกเปลี่ยนแปลง การเข้าถึงถูกระงับ","error")}},0)}function Se(){pe||!v||!v.auth||(pe=!0,v.auth.onAuthStateChange((s,n)=>{if(console.log("[Admin Auth] onAuthStateChange event:",s),s==="SIGNED_OUT"){E();const l=document.getElementById("login-container");l&&l.classList.remove("hidden");return}if(s==="INITIAL_SESSION"){if(!n){if(d){E();const a=document.getElementById("login-container");a&&a.classList.remove("hidden")}return}if(S||L||!Y||n.user&&d&&d.id===n.user.id)return;const l=y;A!==null&&clearTimeout(A),A=setTimeout(()=>{A=null,!(l!==y||S||L)&&q({force:!0})},0);return}if(s==="SIGNED_IN"){if(!n||!n.user||L||S||d&&d.id===n.user.id)return;const l=y;A!==null&&clearTimeout(A),A=setTimeout(()=>{A=null,!(l!==y||L||S)&&(d&&d.id===n.user.id||q({force:!0}))},0);return}if(s==="TOKEN_REFRESHED"){be("TOKEN_REFRESHED",n);return}s==="USER_UPDATED"&&be("USER_UPDATED",n)}))}function he(){if(!v){if(!ue||!me)return console.error("[ADMIN CMS ERROR] Missing Supabase configuration: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY must be provided via environment variables."),!1;const s=ve(ue);console.log("[ADMIN CMS] Build Version: 2026.10.29-phase6nar-hardened"),console.log("[ADMIN CMS] Initializing Supabase client with endpoint:",s),v=Ie(s,me)}return Se(),!0}function O(){return!!(v&&d&&d.id&&d.id!=="dev-admin-id")}async function M(s,n,l,a=null){if(!O()){const i=m.prepareSupabaseMutation(s,n,l);return console.log("[Admin CMS] Local Demo Mode — Prepared Mutation:",i),{mode:"local",data:null}}const e=await m.executeSupabaseMutation(v,s,n,l,a);return{mode:"remote",data:e.data||e.deleted||null}}async function X(s){try{const{data:n,error:l}=await v.from("profiles").select("role").eq("id",s).single();return l?(console.warn("[Admin RBAC] Profile query error:",l),{verified:!1,error:l}):!n||n.role!=="admin"?{verified:!1,nonAdmin:!0}:{verified:!0,role:n.role}}catch(n){return{verified:!1,networkError:!0,error:n}}}function R(s="ดำเนินการ"){return d?!0:(b(`ไม่สามารถ${s}: จำเป็นต้องมีสิทธิ์ระดับ Admin`,"error"),!1)}async function q(){const s=arguments[0]||{},n=!!(s&&s.force);if(S&&!n)return S;const l=++y;Z();const a=(async()=>{if(!he()){if(l!==y)return;E(),document.getElementById("login-container").classList.remove("hidden");const e=document.getElementById("login-notice");e&&(e.className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2",e.innerHTML='<span class="material-symbols-outlined text-[18px] shrink-0">warning</span><span>ระบบยังไม่ได้ตั้งค่า VITE_SUPABASE_URL หรือ VITE_SUPABASE_ANON_KEY ใน Environment Variables</span>');return}try{const{data:{session:e},error:i}=await v.auth.getSession();if(l!==y)return;if(i){console.warn("[Admin Auth] Session get error:",i),E(),document.getElementById("login-container").classList.remove("hidden"),b("เซสชันไม่ถูกต้องหรือหมดอายุ กรุณาเข้าสู่ระบบใหม่","warning");return}if(e&&e.user){const t=await X(e.user.id);if(l!==y)return;if(t.verified){const o=!!(d&&d.id===e.user.id);d={id:e.user.id,email:e.user.email,role:t.role},document.getElementById("login-container").classList.add("hidden"),document.getElementById("admin-user-email").innerText=e.user.email||"";const c=document.getElementById("supabase-status-text");c&&(c.innerText="Connected (Admin RBAC Verified)"),(!o||n)&&(V(),await te())}else{E();const o=y;if(await v.auth.signOut(),o!==y||L)return;document.getElementById("login-container").classList.remove("hidden"),t.nonAdmin?b("บัญชีนี้ไม่มีสิทธิ์การใช้งานแอดมิน (Access Denied ตาม RLS)","error"):b("ไม่สามารถตรวจสอบสิทธิ์กับเซิร์ฟเวอร์ได้ กรุณาเข้าสู่ระบบใหม่","error")}}else E(),document.getElementById("login-container").classList.remove("hidden")}catch(e){if(l!==y)return;console.error("[Admin Auth] checkAuth unexpected exception:",e),E(),document.getElementById("login-container").classList.remove("hidden")}finally{S===a&&(S=null),Y=!0}})();return S=a,a}document.getElementById("admin-login-form").addEventListener("submit",async s=>{if(s.preventDefault(),!he()){b("ไม่สามารถเข้าสู่ระบบได้: ขาดการตั้งค่า Supabase Credentials","error");return}const n=document.getElementById("login-email").value.trim(),l=document.getElementById("login-password").value.trim(),a=document.getElementById("login-submit-btn"),e=++F;L=!0;const i=++y;Z(),a.disabled=!0,a.innerHTML=`
        <span class="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
        <span>กำลังตรวจสอบสิทธิ์ Admin RBAC...</span>
      `;const t=()=>e===F&&i===y;try{const{data:o,error:c}=await v.auth.signInWithPassword({email:n,password:l});if(!t())return;if(c)E(),b("เข้าสู่ระบบล้มเหลว: "+c.message,"error");else if(o&&o.user){const u=await X(o.user.id);if(!t())return;if(u.verified){d={id:o.user.id,email:o.user.email,role:u.role},b("เข้าสู่ระบบสิทธิ์แอดมินสำเร็จ!","success"),document.getElementById("login-container").classList.add("hidden"),document.getElementById("admin-user-email").innerText=o.user.email||"";const g=document.getElementById("supabase-status-text");if(g&&(g.innerText="Connected (Admin RBAC Verified)"),V(),await te(),!t())return}else{if(E(),await v.auth.signOut(),e!==F)return;u.nonAdmin?b("เข้าสู่ระบบล้มเหลว: บัญชีนี้ไม่มีสิทธิ์ระดับ Admin ใน profiles","error"):b("ไม่สามารถตรวจสอบสิทธิ์กับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง","error")}}else E(),b("ไม่สามารถยืนยันข้อมูลผู้ใช้งานได้ กรุณาลองใหม่อีกครั้ง","error")}catch{if(!t())return;E(),b("เกิดข้อผิดพลาดในการเข้าสู่ระบบ","error")}finally{e===F&&(L=!1,a.disabled=!1,a.innerHTML=`
            <span>เข้าสู่ระบบหลังบ้าน</span>
            <span class="material-symbols-outlined text-[18px]">login</span>
          `)}});document.getElementById("logout-btn").addEventListener("click",async()=>{E(),document.getElementById("login-container").classList.remove("hidden");let s=!1,n=null;try{if(v&&v.auth){const{error:l}=await v.auth.signOut();l?n=l:s=!0}else s=!0}catch(l){n=l}s?b("ออกจากระบบเรียบร้อยแล้ว","info"):(console.warn("[Admin Security] Server sign-out error:",n),b("ล้างข้อมูลในเครื่องเรียบร้อยแล้ว (แต่การแจ้งเซิร์ฟเวอร์ขัดข้อง: "+((n==null?void 0:n.message)||"ข้อผิดพลาดเครือข่าย")+")","warning"))});async function V(){if(!d){E();return}if(N){try{N.abort()}catch{}N=null}const s=y,n=++j,l=new AbortController;N=l;const a=document.getElementById("leads-table-body");a&&(a.innerHTML=`
          <tr>
            <td colspan="9" class="py-12 text-center text-slate-400">
              <div class="flex flex-col items-center gap-2">
                <div class="w-8 h-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></div>
                <span>กำลังดึงข้อมูล Leads จาก Supabase...</span>
              </div>
            </td>
          </tr>
        `);try{let e=v.from("leads").select("*").order("created_at",{ascending:!1});typeof e.abortSignal=="function"&&(e=e.abortSignal(l.signal));const{data:i,error:t}=await e;if(n!==j||!d){console.warn("[Admin Security] Discarding late leads fetch response (auth state changed or cancelled).");return}if(s!==y||l.signal.aborted){console.warn("[Admin Security] Discarding late leads fetch response (auth state changed or cancelled).");return}if(t){if(l.signal.aborted||t.name==="AbortError"||String(t.message||"").toLowerCase().includes("abort"))return;console.error("Supabase fetch error:",t),a&&(a.innerHTML=`
              <tr>
                <td colspan="9" class="py-8 text-center text-red-500 font-bold">
                  เกิดข้อผิดพลาดในการโหลดข้อมูล: ${$(t.message)}
                </td>
              </tr>
            `);return}k=i||[],Ee(),z()}catch(e){if(n!==j||!d||s!==y||l.signal.aborted||(e==null?void 0:e.name)==="AbortError"||String((e==null?void 0:e.message)||"").toLowerCase().includes("abort"))return;console.error("Fetch exception:",e)}finally{N===l&&(N=null)}}function Ee(){const s=k.length,n=new Date().toISOString().split("T")[0],l=k.filter(o=>(o.created_at||"").startsWith(n)||o.status==="NEW").length,a=k.filter(o=>o.status==="CONTACTED").length,e=k.filter(o=>o.status==="CLOSED_WON").length;document.getElementById("metric-total-leads").innerText=s,document.getElementById("metric-new-leads").innerText=l,document.getElementById("metric-contacted-leads").innerText=a,document.getElementById("metric-closed-leads").innerText=e;const i=document.getElementById("badge-leads-count");i&&(i.innerText=s);const t=document.getElementById("overview-total-leads");t&&(t.innerText=s)}function z(){const s=document.getElementById("leads-table-body"),n=document.getElementById("search-input").value.toLowerCase().trim();let l=k.filter(a=>{if(U!=="ALL"&&a.status!==U)return!1;if(n){const e=(a.business_name||"").toLowerCase().includes(n),i=(a.contact_name||"").toLowerCase().includes(n),t=(a.phone||"").includes(n),o=(a.line_id||"").toLowerCase().includes(n),c=(a.notes||"").toLowerCase().includes(n);return e||i||t||o||c}return!0});if(l.length===0){s.innerHTML=`
            <tr>
              <td colspan="9" class="py-12 text-center text-slate-400">
                ไม่พบข้อมูล Leads ในหมวดหมู่นี้
              </td>
            </tr>
          `;return}s.innerHTML=l.map(a=>{const e=a.created_at?new Date(a.created_at).toLocaleString("th-TH",{dateStyle:"short",timeStyle:"short"}):"-";let i="",t=a.notes||"";if(t.includes("คิวนัดตรวจสด:")){const o=t.split("|"),c=o.find(u=>u.trim().startsWith("คิวนัดตรวจสด:"));c&&(i=c.replace("คิวนัดตรวจสด:","").trim(),t=o.filter(u=>!u.trim().startsWith("คิวนัดตรวจสด:")).join(" | ").trim())}return`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="py-3 px-4 font-mono text-slate-500 whitespace-nowrap">${e}</td>
            <td class="py-3 px-4 font-bold text-slate-900">${$(a.business_name)}</td>
            <td class="py-3 px-4 text-slate-700 whitespace-nowrap">${$(a.contact_name)}</td>
            <td class="py-3 px-4 font-mono whitespace-nowrap">
              <a href="tel:${$(a.phone)}" class="text-blue-600 font-bold hover:underline">${$(a.phone)}</a>
            </td>
            <td class="py-3 px-4 text-emerald-600 font-mono font-medium whitespace-nowrap">
              ${a.line_id?`@${$(a.line_id.replace("@",""))}`:"-"}
            </td>
            <td class="py-3 px-4 text-slate-600 whitespace-nowrap">${$(a.monthly_budget||"-")}</td>
            <td class="py-3 px-4 min-w-[220px]">
              ${i?`
                <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold text-[11px] mb-1 border border-blue-200">
                  <span class="material-symbols-outlined text-[15px] text-blue-600">event_available</span>
                  <span>${$(i)}</span>
                </div>
              `:""}
              ${t?`
                <div class="text-slate-600 text-[11px] leading-relaxed line-clamp-2" title="${$(t)}">
                  ${$(t)}
                </div>
              `:i?"":'<span class="text-slate-300">-</span>'}
            </td>
            <td class="py-3 px-4 text-slate-400 text-[11px] whitespace-nowrap">${$(a.source_page||"index.html")}</td>
            <td class="py-3 px-4 text-center whitespace-nowrap">
              <select data-id="${a.id}" class="status-select px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${Le(a.status)}">
                <option value="NEW" ${a.status==="NEW"?"selected":""}>NEW (ใหม่)</option>
                <option value="CONTACTED" ${a.status==="CONTACTED"?"selected":""}>CONTACTED (ติดต่อแล้ว)</option>
                <option value="QUALIFIED" ${a.status==="QUALIFIED"?"selected":""}>QUALIFIED (เสนอราคา)</option>
                <option value="CLOSED_WON" ${a.status==="CLOSED_WON"?"selected":""}>CLOSED (ปิดการขาย)</option>
                <option value="CLOSED_LOST" ${a.status==="CLOSED_LOST"?"selected":""}>LOST (ยกเลิก)</option>
              </select>
            </td>
          </tr>
        `}).join(""),document.querySelectorAll(".status-select").forEach(a=>{a.addEventListener("change",async e=>{if(!R("อัปเดตสถานะ Lead"))return;const i=e.target.getAttribute("data-id"),t=e.target.value;try{const{error:o}=await v.from("leads").update({status:t,updated_at:new Date().toISOString()}).eq("id",i);if(o)b("อัปเดตสถานะไม่สำเร็จ: "+o.message,"error");else{b("อัปเดตสถานะ Lead เรียบร้อยแล้ว","success");const c=k.find(u=>u.id===i);c&&(c.status=t),Ee(),z()}}catch{b("เกิดข้อผิดพลาดในการอัปเดตสถานะ","error")}})})}function Le(s){switch(s){case"NEW":return"bg-amber-50 text-amber-700 border-amber-200";case"CONTACTED":return"bg-indigo-50 text-indigo-700 border-indigo-200";case"QUALIFIED":return"bg-purple-50 text-purple-700 border-purple-200";case"CLOSED_WON":return"bg-emerald-50 text-emerald-700 border-emerald-200";case"CLOSED_LOST":return"bg-slate-100 text-slate-500 border-slate-200";default:return"bg-slate-50 text-slate-700 border-slate-200"}}function $(s){return s?String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"):""}document.querySelectorAll(".filter-btn").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(n=>{n.className="filter-btn px-3.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer transition-colors"}),s.className="filter-btn px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white cursor-pointer transition-colors",U=s.getAttribute("data-filter"),z()})});document.getElementById("search-input").addEventListener("input",z);document.getElementById("refresh-leads-btn").addEventListener("click",()=>{R("รีเฟรชข้อมูล Leads")&&(V(),b("รีเฟรชข้อมูลเรียบร้อยแล้ว","info"))});document.getElementById("overview-refresh-btn").addEventListener("click",async()=>{R("รีเฟรชข้อมูล")&&(V(),await te(),b("รีเฟรชข้อมูลเรียบร้อยแล้ว","info"))});document.getElementById("export-csv-btn").addEventListener("click",()=>{if(!R("ส่งออก CSV"))return;if(k.length===0){b("ไม่มีข้อมูลสำหรับส่งออก CSV","error");return}let s="data:text/csv;charset=utf-8,\uFEFF";s+=`ID,Created At,Business Name,Contact Name,Phone,LINE ID,Budget,Booking & Notes,Source Page,Status
`,k.forEach(a=>{const e=(a.notes||"").replace(/"/g,'""');s+=`"${a.id}","${a.created_at}","${a.business_name}","${a.contact_name}","${a.phone}","${a.line_id||""}","${a.monthly_budget||""}","${e}","${a.source_page||""}","${a.status}"
`});const n=encodeURI(s),l=document.createElement("a");l.setAttribute("href",n),l.setAttribute("download",`leads_export_${new Date().toISOString().split("T")[0]}.csv`),document.body.appendChild(l),l.click(),l.remove(),b("ส่งออกไฟล์ CSV เรียบร้อยแล้ว (UTF-8 BOM)","success")});const ee=document.getElementById("admin-sidebar"),W=document.getElementById("sidebar-backdrop"),_e=document.getElementById("mobile-menu-btn");_e.addEventListener("click",()=>{ee.classList.toggle("-translate-x-full"),W.classList.toggle("hidden")});W.addEventListener("click",()=>{ee.classList.add("-translate-x-full"),W.classList.add("hidden")});document.querySelectorAll(".nav-item").forEach(s=>{s.addEventListener("click",()=>{const n=s.getAttribute("data-tab");if(!n)return;document.querySelectorAll(".nav-item").forEach(a=>a.classList.remove("active")),s.classList.add("active"),document.querySelectorAll(".tab-content").forEach(a=>a.classList.remove("active"));const l=document.getElementById(n);l&&l.classList.add("active"),ee.classList.add("-translate-x-full"),W.classList.add("hidden")})});function H(s){const n=document.getElementById("sidebar-cms-header"),l=document.getElementById("sidebar-status-text"),a=document.getElementById("sidebar-status-desc"),e=document.getElementById("sidebar-status-dot"),i=document.querySelectorAll(".cms-sync-banner");s==="connected"?(n&&(n.innerText="WEBSITE CMS (SUPABASE CONNECTED)"),l&&(l.innerText="Cloud Database Connected"),a&&(a.innerText="เชื่อมต่อฐานข้อมูล Supabase และบันทึกข้อมูลบน Cloud โดยตรง"),e&&(e.className="w-1.5 h-1.5 rounded-full bg-emerald-500"),i.forEach(t=>{t.className="cms-sync-banner p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between transition-colors";const o=t.querySelector(".material-symbols-outlined");o&&(o.className="material-symbols-outlined text-[18px] text-emerald-600 shrink-0",o.innerText="cloud_done");const c=t.querySelector(".cms-status-desc");c&&(c.innerHTML="<strong>เชื่อมต่อฐานข้อมูล Supabase สำเร็จ:</strong> บันทึกข้อมูลและซิงค์ข้อมูลบน Supabase Cloud");const u=t.querySelector(".cms-status-badge");u&&(u.className="cms-status-badge px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-bold text-[10px]",u.innerText="Connected")})):s==="loading"?(n&&(n.innerText="WEBSITE CMS (กำลังเชื่อมต่อ...)"),l&&(l.innerText="Connecting to Supabase..."),a&&(a.innerText="กำลังตรวจสอบการเชื่อมต่อ..."),e&&(e.className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"),i.forEach(t=>{t.className="cms-sync-banner p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs flex items-center justify-between transition-colors";const o=t.querySelector(".material-symbols-outlined");o&&(o.className="material-symbols-outlined text-[18px] text-blue-600 shrink-0",o.innerText="cloud_sync");const c=t.querySelector(".cms-status-desc");c&&(c.innerHTML="<strong>กำลังเชื่อมต่อฐานข้อมูล:</strong> กำลังโหลดและตรวจสอบข้อมูลกับ Supabase...");const u=t.querySelector(".cms-status-badge");u&&(u.className="cms-status-badge px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 font-bold text-[10px]",u.innerText="Loading...")})):s==="demo"?(n&&(n.innerText="WEBSITE CMS (LOCAL DEMO)"),l&&(l.innerText="Local Demo Mode"),a&&(a.innerText="จำลองในเบราว์เซอร์: ไม่เขียนทับ Supabase"),e&&(e.className="w-1.5 h-1.5 rounded-full bg-amber-500"),i.forEach(t=>{t.className="cms-sync-banner p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center justify-between transition-colors";const o=t.querySelector(".material-symbols-outlined");o&&(o.className="material-symbols-outlined text-[18px] text-amber-600 shrink-0",o.innerText="info");const c=t.querySelector(".cms-status-desc");c&&(c.innerHTML="<strong>โหมดทดสอบ UI (Local Demo Mode):</strong> ข้อมูลจำลองในเบราว์เซอร์เพื่อการตรวจสอบ UI");const u=t.querySelector(".cms-status-badge");u&&(u.className="cms-status-badge px-2 py-0.5 rounded-md bg-amber-200/60 text-amber-800 font-bold text-[10px]",u.innerText="Local Demo")})):(n&&(n.innerText="WEBSITE CMS (OFFLINE / ERROR)"),l&&(l.innerText="Offline / Connection Error"),a&&(a.innerText="ไม่สามารถเชื่อมต่อ Supabase ได้ (ใช้ข้อมูลแคช)"),e&&(e.className="w-1.5 h-1.5 rounded-full bg-red-500"),i.forEach(t=>{t.className="cms-sync-banner p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center justify-between transition-colors";const o=t.querySelector(".material-symbols-outlined");o&&(o.className="material-symbols-outlined text-[18px] text-red-600 shrink-0",o.innerText="cloud_off");const c=t.querySelector(".cms-status-desc");c&&(c.innerHTML="<strong>การเชื่อมต่อขัดข้อง:</strong> ไม่สามารถซิงค์ข้อมูลกับ Supabase ได้ กำลังใช้งานข้อมูลแคชในเบราว์เซอร์");const u=t.querySelector(".cms-status-badge");u&&(u.className="cms-status-badge px-2 py-0.5 rounded-md bg-red-100 text-red-700 font-bold text-[10px]",u.innerText="Offline / Error")}))}window.updateCmsConnectionUI=H;async function te(){H("loading");let s=!1;if(v&&O())try{const n=await m.loadFromSupabase(v);n&&n.success&&(console.log("[Admin CMS] Loaded real records from Supabase:",n.counts),s=!0)}catch(n){console.warn("[Admin CMS] Remote Supabase load notice (using fallback):",n),s=!1}s?H("connected"):(d==null?void 0:d.id)==="dev-admin-id"?H("demo"):H("error"),Te(),se(),le(),ne(),ae(),$e(),oe(),G()}function G(){const s=m.getPackages(),n=m.getCaseStudies(),l=m.getPortfolio(),a=m.getArticles(),e=document.getElementById("overview-packages-count");e&&(e.innerText=s.length);const i=document.getElementById("overview-case-count");i&&(i.innerText=n.length);const t=document.getElementById("overview-portfolio-count");t&&(t.innerText=l.length);const o=document.getElementById("overview-articles-count");o&&(o.innerText=a.length)}function Te(){var n,l,a,e,i,t;const s=m.getHomepage();s&&(document.getElementById("hp-upper-badge").value=s.upper_badge||"",document.getElementById("hp-partner-badge").value=s.partner_badge||"ผู้เชี่ยวชาญด้าน Facebook Ads และการตลาดออนไลน์",document.getElementById("hp-headline").value=s.headline||"",document.getElementById("hp-description").value=s.description||"",document.getElementById("hp-cta-primary-text").value=s.cta_primary_text||"ปรึกษาฟรี / ประเมินเพจ",document.getElementById("hp-cta-primary-url").value=s.cta_primary_url||"#audit-form",document.getElementById("hp-cta-secondary-text").value=s.cta_secondary_text||"ดูผลงานจริง & เคสศึกษา",document.getElementById("hp-cta-secondary-url").value=s.cta_secondary_url||"case-studies.html",Array.isArray(s.stats)&&s.stats.length>=3&&(document.getElementById("hp-stat-1-val").value=((n=s.stats[0])==null?void 0:n.value)||"Data-Driven",document.getElementById("hp-stat-1-lbl").value=((l=s.stats[0])==null?void 0:l.label)||"วางกลยุทธ์ตามข้อมูลจริง",document.getElementById("hp-stat-2-val").value=((a=s.stats[1])==null?void 0:a.value)||"Quality Leads",document.getElementById("hp-stat-2-lbl").value=((e=s.stats[1])==null?void 0:e.label)||"คัดกรองผู้ซื้อตัวจริง",document.getElementById("hp-stat-3-val").value=((i=s.stats[2])==null?void 0:i.value)||"Full-Funnel",document.getElementById("hp-stat-3-lbl").value=((t=s.stats[2])==null?void 0:t.label)||"ดูแลโครงสร้างครบวงจร"))}const fe=document.getElementById("preview-homepage-btn");fe&&fe.addEventListener("click",()=>{window.cmsPreviewEntity("homepage")});document.getElementById("save-homepage-btn").addEventListener("click",async()=>{if(!R("บันทึกเนื้อหาหน้าแรก"))return;const s=document.getElementById("save-homepage-btn"),n=s.innerHTML;s.disabled=!0,s.innerHTML=`
        <span class="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
        <span>กำลังบันทึก...</span>
      `;try{const l={upper_badge:document.getElementById("hp-upper-badge").value.trim(),partner_badge:document.getElementById("hp-partner-badge").value.trim(),headline:document.getElementById("hp-headline").value.trim(),description:document.getElementById("hp-description").value.trim(),cta_primary_text:document.getElementById("hp-cta-primary-text").value.trim(),cta_primary_url:document.getElementById("hp-cta-primary-url").value.trim(),cta_secondary_text:document.getElementById("hp-cta-secondary-text").value.trim(),cta_secondary_url:document.getElementById("hp-cta-secondary-url").value.trim(),status:"published",stats:[{id:"stat-1",value:document.getElementById("hp-stat-1-val").value.trim(),label:document.getElementById("hp-stat-1-lbl").value.trim()},{id:"stat-2",value:document.getElementById("hp-stat-2-val").value.trim(),label:document.getElementById("hp-stat-2-lbl").value.trim()},{id:"stat-3",value:document.getElementById("hp-stat-3-val").value.trim(),label:document.getElementById("hp-stat-3-lbl").value.trim()}]},a=await M("cms_global_settings","UPSERT",{key:"homepage_content",value:l,description:"ข้อมูลเนื้อหาหน้าแรก (Hero & Stats)"});m.saveHomepage(l,(d==null?void 0:d.email)||"admin@fbpromarketing.co"),b(a.mode==="remote"?"บันทึกข้อมูลหน้าแรกลงฐานข้อมูลออนไลน์เรียบร้อยแล้ว":"บันทึกข้อมูลหน้าแรกเรียบร้อยแล้ว (Local Sync Mode)","success")}catch(l){b("เกิดข้อผิดพลาดในการบันทึก: "+l.message,"error")}finally{s.disabled=!1,s.innerHTML=n}});function se(){const s=document.getElementById("packages-cards-container"),n=m.getPackages();s.innerHTML=n.map(l=>{var e;const a=l.status==="published";return`
          <div class="p-5 rounded-2xl bg-white border ${l.is_recommended?"border-blue-500 shadow-md ring-1 ring-blue-500/20":"border-slate-200 shadow-sm"} flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${a?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700 border border-amber-200"}">
                  ${a?"เผยแพร่อยู่ (Published)":"แบบร่าง (Draft)"}
                </span>
                ${l.is_recommended?'<span class="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-bold">แนะนำ (Popular)</span>':""}
              </div>
              <h3 class="font-bold text-base text-slate-900">${r(l.name)}</h3>
              <p class="text-xs text-slate-500 line-clamp-2">${r(l.tagline||"")}</p>
              
              <div class="flex items-baseline gap-2 mt-2">
                <span class="text-2xl font-extrabold text-blue-600">฿${Number(l.price).toLocaleString()}</span>
                <span class="text-xs text-slate-400">/ เดือน</span>
                ${l.original_price?`<span class="text-xs text-slate-400 line-through">฿${Number(l.original_price).toLocaleString()}</span>`:""}
              </div>
              ${l.discount_text?`<span class="text-[11px] font-bold text-emerald-600">${r(l.discount_text)}</span>`:""}

              <div class="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-1.5 text-xs text-slate-600">
                <span class="font-bold text-[11px] text-slate-400 uppercase">ฟีเจอร์หลัก (${((e=l.features)==null?void 0:e.length)||0} รายการ):</span>
                ${(l.features||[]).slice(0,3).map(i=>`<div class="flex items-center gap-1.5"><span class="material-symbols-outlined text-blue-500 text-[14px]">check</span><span class="truncate">${r(i)}</span></div>`).join("")}
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
              <button type="button" data-action="preview" data-type="package" data-id="${r(l.id)}" class="py-2 px-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-[15px]">visibility</span>
                <span>พรีวิว</span>
              </button>
              <button type="button" data-action="edit" data-type="package" data-id="${r(l.id)}" class="py-2 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-[15px]">edit</span>
                <span>แก้ไข</span>
              </button>
              <button type="button" data-action="delete" data-type="package" data-id="${r(l.id)}" class="py-2 px-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-[15px]">delete</span>
                <span>ลบ</span>
              </button>
            </div>
          </div>
        `}).join(""),G()}function le(){const s=document.getElementById("case-studies-cards-container"),n=m.getCaseStudies();s.innerHTML=n.map(l=>{const a=l.status==="published";return`
          <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${a?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700 border border-amber-200"}">
                  ${a?"Published":"Draft (แบบร่าง)"}
                </span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/30">เคสศึกษาจำลอง (Demo)</span>
              </div>
              <span class="text-[11px] font-bold text-blue-600 uppercase">${r(l.industry||"Business")}</span>
              <h3 class="font-bold text-sm text-slate-900">${r(l.title)}</h3>
              <p class="text-xs text-slate-500 font-medium">ลูกค้า: ${r(l.client_name||"-")}</p>
              
              <div class="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-100 flex flex-col gap-1 text-xs">
                <span class="font-bold text-slate-700">โจทย์ความท้าทาย:</span>
                <p class="text-slate-500 line-clamp-2">${r(l.challenge||"-")}</p>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
              <button type="button" data-action="preview" data-type="case_study" data-id="${r(l.id)}" class="py-2 px-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-[15px]">visibility</span>
                <span>พรีวิว</span>
              </button>
              <button type="button" data-action="edit" data-type="case_study" data-id="${r(l.id)}" class="py-2 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-[15px]">edit</span>
                <span>แก้ไข</span>
              </button>
              <button type="button" data-action="delete" data-type="case_study" data-id="${r(l.id)}" class="py-2 px-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-[15px]">delete</span>
                <span>ลบ</span>
              </button>
            </div>
          </div>
        `}).join(""),G()}function ne(){const s=document.getElementById("portfolio-cards-container"),n=m.getPortfolio();s.innerHTML=n.map(l=>{const a=l.status==="published",e=J(l.live_url);return`
          <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between gap-3">
            <div class="flex flex-col gap-2">
              <div class="w-full h-32 rounded-xl bg-slate-100 overflow-hidden relative border border-slate-100">
                <img src="${r(l.thumbnail_url||"/logo.png")}" alt="${r(l.title)}" class="w-full h-full object-cover" onerror="this.src='/logo.png'">
                <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-slate-700 shadow-sm">
                  ${r(l.category||"Website")}
                </span>
                <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${a?"bg-emerald-600 text-white":"bg-amber-600 text-white"}">
                  ${a?"Published":"Draft"}
                </span>
              </div>
              <h4 class="font-bold text-xs text-slate-900 line-clamp-1">${r(l.title)}</h4>
              <p class="text-[11px] text-slate-500 line-clamp-2">${r(l.description||"-")}</p>
            </div>

            <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
              ${e?`
                <a href="${r(e)}" target="_blank" rel="noopener noreferrer" class="py-1.5 px-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 text-[11px] font-bold flex items-center gap-1">
                  <span class="material-symbols-outlined text-[13px]">open_in_new</span>
                  <span>ทดสอบลิงก์</span>
                </a>
              `:`
                <span class="py-1.5 px-2.5 rounded-lg bg-slate-50 text-slate-400 text-[11px] font-medium flex items-center gap-1 cursor-not-allowed" title="ไม่มีลิงก์หรือ URL ไม่ปลอดภัย">
                  <span class="material-symbols-outlined text-[13px]">link_off</span>
                  <span>ไม่มีลิงก์</span>
                </span>
              `}
              <div class="flex items-center gap-1">
                <button type="button" data-action="preview" data-type="portfolio" data-id="${r(l.id)}" class="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs cursor-pointer" title="พรีวิว">
                  <span class="material-symbols-outlined text-[15px]">visibility</span>
                </button>
                <button type="button" data-action="edit" data-type="portfolio" data-id="${r(l.id)}" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs cursor-pointer" title="แก้ไข">
                  <span class="material-symbols-outlined text-[15px]">edit</span>
                </button>
                <button type="button" data-action="delete" data-type="portfolio" data-id="${r(l.id)}" class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs cursor-pointer" title="ลบ">
                  <span class="material-symbols-outlined text-[15px]">delete</span>
                </button>
              </div>
            </div>
          </div>
        `}).join(""),G()}function ae(){const s=document.getElementById("articles-table-body"),n=m.getArticles();if(n.length===0){s.innerHTML='<tr><td colspan="5" class="py-8 text-center text-slate-400">ยังไม่มีบทความในระบบ</td></tr>';return}s.innerHTML=n.map(l=>{const a=l.status==="published";return`
          <tr class="hover:bg-slate-50/80 transition-colors">
            <td class="py-3 px-4 font-bold text-slate-900 max-w-xs truncate">${r(l.title)}</td>
            <td class="py-3 px-4 text-slate-600 whitespace-nowrap">${r(l.category||"General")}</td>
            <td class="py-3 px-4 text-slate-500 whitespace-nowrap">${l.reading_time_minutes||5} นาที</td>
            <td class="py-3 px-4 whitespace-nowrap">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${a?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700 border border-amber-200"}">
                ${a?"เผยแพร่แล้ว (Published)":"แบบร่าง (Draft)"}
              </span>
            </td>
            <td class="py-3 px-4 text-center whitespace-nowrap">
              <div class="flex items-center justify-center gap-1.5">
                <button type="button" data-action="preview" data-type="article" data-id="${r(l.id)}" class="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer" title="พรีวิว">
                  <span class="material-symbols-outlined text-[15px]">visibility</span>
                </button>
                <button type="button" data-action="edit" data-type="article" data-id="${r(l.id)}" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer" title="แก้ไข">
                  <span class="material-symbols-outlined text-[15px]">edit</span>
                </button>
                <button type="button" data-action="delete" data-type="article" data-id="${r(l.id)}" class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer" title="ลบ">
                  <span class="material-symbols-outlined text-[15px]">delete</span>
                </button>
              </div>
            </td>
          </tr>
        `}).join("")}function $e(){const s=m.getSettings();if(!s)return;document.getElementById("contact-phone").value=s.phone||"096-731-2723",document.getElementById("contact-phone-subtitle").value=s.phone_subtitle||"ฝ่ายวางแผนโฆษณา & บริหารแคมเปญ",document.getElementById("contact-line-id").value=s.line_id||"LINE Official",document.getElementById("contact-line-url").value=s.line_url||"https://lin.ee/n4v024w",document.getElementById("contact-email").value=s.email||"gm.online.marketingforyou@gmail.com",document.getElementById("contact-facebook").value=s.facebook_url||"https://www.facebook.com/GMDigitalMarketingTH/",document.getElementById("contact-line-qr").value=s.line_qr_url||"https://qr-official.line.me/gs/M_003zyhkt_GW.png?oat_content=qr";const n=document.getElementById("contact-qr-preview-img");n&&s.line_qr_url&&(n.src=s.line_qr_url),document.getElementById("contact-line-qr").addEventListener("input",l=>{n&&(n.src=l.target.value.trim()||"/logo.png")})}document.getElementById("save-contact-btn").addEventListener("click",async()=>{if(!R("บันทึกข้อมูลติดต่อ"))return;const s=document.getElementById("save-contact-btn"),n=s.innerHTML;s.disabled=!0,s.innerHTML=`
        <span class="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
        <span>กำลังบันทึก...</span>
      `;try{const l={phone:document.getElementById("contact-phone").value.trim(),phone_subtitle:document.getElementById("contact-phone-subtitle").value.trim(),line_id:document.getElementById("contact-line-id").value.trim(),line_url:document.getElementById("contact-line-url").value.trim(),email:document.getElementById("contact-email").value.trim(),facebook_url:document.getElementById("contact-facebook").value.trim(),line_qr_url:document.getElementById("contact-line-qr").value.trim()};if(!O()){if((d==null?void 0:d.id)==="dev-admin-id"){m.saveSettings(l,d.email),b("[โหมดทดสอบ Demo] จำลองการบันทึกในเบราว์เซอร์เท่านั้น (ไม่ได้เขียนลง Supabase จริง)","info");return}throw new Error("จำเป็นต้องเข้าสู่ระบบด้วยสิทธิ์ผู้ดูแลระบบ (Admin) เพื่อบันทึกข้อมูลลง Supabase Cloud")}const a=await M("cms_global_settings","UPSERT",l);if(!a||a.mode!=="remote")throw new Error("Supabase ไม่ได้ยืนยันการบันทึกข้อมูล กรุณาตรวจสอบการเชื่อมต่อ");m.saveSettings(l,(d==null?void 0:d.email)||"admin@fbpromarketing.co"),b("บันทึกข้อมูลติดต่อลงฐานข้อมูล Supabase Cloud เรียบร้อยแล้ว","success")}catch(l){b("เกิดข้อผิดพลาดในการบันทึก: "+l.message,"error")}finally{s.disabled=!1,s.innerHTML=n}});function Ae(s,n){Q={type:s,id:n};const l=document.getElementById("cms-editor-modal"),a=document.getElementById("modal-editor-title"),e=document.getElementById("modal-dynamic-fields"),i=document.getElementById("modal-status-select");let t=null;if(n&&(s==="package"?t=m.getPackages().find(o=>o.id===n):s==="case_study"?t=m.getCaseStudies().find(o=>o.id===n):s==="portfolio"?t=m.getPortfolio().find(o=>o.id===n):s==="article"&&(t=m.getArticles().find(o=>o.id===n))),i.value=(t==null?void 0:t.status)||"published",s==="package")a.innerText=n?"แก้ไขแพ็กเกจราคา":"เพิ่มแพ็กเกจราคาใหม่",e.innerHTML=`
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">ชื่อแพ็กเกจ (Package Name) *</label>
            <input type="text" id="f-name" required value="${r((t==null?void 0:t.name)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Slug URL (เว้นว่างไว้เพื่อสร้างอัตโนมัติ)</label>
            <input type="text" id="f-slug" value="${r((t==null?void 0:t.slug)||"")}" placeholder="เช่น starter-growth หรือ เว้นว่าง" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">ราคารายเดือน (฿) *</label>
              <input type="number" id="f-price" required value="${(t==null?void 0:t.price)||""}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">ราคาเดิม (฿ ขีดฆ่า)</label>
              <input type="number" id="f-orig-price" value="${(t==null?void 0:t.original_price)||""}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">ส่วนลด / โปรโมชั่น (Discount Text)</label>
            <input type="text" id="f-discount" value="${r((t==null?void 0:t.discount_text)||"")}" placeholder="เช่น ประหยัด ฿3,000 หรือ แพ็กเกจรายเดือน" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">คำบรรยายแพ็กเกจ (Tagline)</label>
            <input type="text" id="f-tagline" value="${r((t==null?void 0:t.tagline)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">รายการฟีเจอร์ (1 บรรทัด = 1 ข้อความ)</label>
            <textarea id="f-features" rows="4" class="w-full p-3 rounded-xl border border-slate-200 text-xs">${((t==null?void 0:t.features)||[]).join(`
`)}</textarea>
          </div>
          <div class="flex items-center gap-2">
            <input type="checkbox" id="f-recommended" ${t!=null&&t.is_recommended?"checked":""} class="rounded text-blue-600">
            <label for="f-recommended" class="text-xs font-bold text-slate-700">ตั้งเป็นแพ็กเกจแนะนำยอดนิยม (Popular)</label>
          </div>
        `;else if(s==="case_study"){a.innerText=n?"แก้ไขกรณีศึกษา":"เพิ่มกรณีศึกษาใหม่";const o=Array.isArray(t==null?void 0:t.kpi_metrics)?t.kpi_metrics.map(c=>`${c.label||""}: ${c.value||""}`).join(`
`):"";e.innerHTML=`
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">หัวข้อผลงานกรณีศึกษา *</label>
            <input type="text" id="f-title" required value="${r((t==null?void 0:t.title)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Slug URL (เว้นว่างไว้เพื่อสร้างอัตโนมัติ)</label>
            <input type="text" id="f-slug" value="${r((t==null?void 0:t.slug)||"")}" placeholder="เช่น beauty-clinic หรือ เว้นว่าง" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">ชื่อลูกค้า / แบรนด์</label>
              <input type="text" id="f-client" value="${r((t==null?void 0:t.client_name)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">หมวดหมู่อุตสาหกรรม</label>
              <input type="text" id="f-industry" value="${r((t==null?void 0:t.industry)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">กลยุทธ์ที่ใช้ (Strategy)</label>
            <input type="text" id="f-strategy" value="${r((t==null?void 0:t.strategy)||"")}" placeholder="เช่น Full-Funnel Meta Ads + Server-Side CAPI" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">โจทย์ความท้าทาย (Challenge)</label>
            <textarea id="f-challenge" rows="2" class="w-full p-3 rounded-xl border border-slate-200 text-xs">${r((t==null?void 0:t.challenge)||"")}</textarea>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">แนวทางแก้ปัญหา (Solution)</label>
            <textarea id="f-solution" rows="2" class="w-full p-3 rounded-xl border border-slate-200 text-xs">${r((t==null?void 0:t.solution)||"")}</textarea>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">KPI & ตัวชี้วัดคุณภาพ (1 บรรทัด = หัวข้อ: ค่า)</label>
            <textarea id="f-kpi" rows="3" placeholder="Full-Funnel: วางระบบครบวงจร
CAPI: วัดผลแม่นยำ" class="w-full p-3 rounded-xl border border-slate-200 text-xs">${r(o)}</textarea>
          </div>
          <div class="flex items-center gap-2">
            <input type="checkbox" id="f-featured" ${t!=null&&t.is_featured?"checked":""} class="rounded text-blue-600">
            <label for="f-featured" class="text-xs font-bold text-slate-700">แสดงในหน้าแรก (Featured Case Study)</label>
          </div>
        `}else s==="portfolio"?(a.innerText=n?"แก้ไขตัวอย่างเว็บไซต์":"เพิ่มตัวอย่างเว็บไซต์ใหม่",e.innerHTML=`
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">ชื่อผลงานเว็บไซต์ *</label>
            <input type="text" id="f-title" required value="${r((t==null?void 0:t.title)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Slug URL (เว้นว่างไว้เพื่อสร้างอัตโนมัติ)</label>
            <input type="text" id="f-slug" value="${r((t==null?void 0:t.slug)||"")}" placeholder="เช่น tarot-online หรือ เว้นว่าง" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">หมวดหมู่ (Category)</label>
              <input type="text" id="f-category" value="${r((t==null?void 0:t.category)||"Web Application")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">ลิงก์ตัวอย่าง (Live / Demo URL)</label>
              <input type="text" id="f-live-url" value="${r((t==null?void 0:t.live_url)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">URL รูปภาพตัวอย่าง (Thumbnail URL)</label>
            <input type="text" id="f-thumb-url" value="${r((t==null?void 0:t.thumbnail_url)||"/logo.png")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">คำอธิบายผลงาน</label>
            <textarea id="f-desc" rows="2" class="w-full p-3 rounded-xl border border-slate-200 text-xs">${r((t==null?void 0:t.description)||"")}</textarea>
          </div>
        `):s==="article"&&(a.innerText=n?"แก้ไขบทความ":"เขียนบทความใหม่",e.innerHTML=`
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">หัวข้อบทความ *</label>
            <input type="text" id="f-title" required value="${r((t==null?void 0:t.title)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Slug URL</label>
              <input type="text" id="f-slug" value="${r((t==null?void 0:t.slug)||"")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">หมวดหมู่</label>
              <input type="text" id="f-category" value="${r((t==null?void 0:t.category)||"Meta Ads Strategy")}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">เวลาอ่าน (นาที)</label>
              <input type="number" id="f-reading-time" value="${(t==null?void 0:t.reading_time_minutes)||5}" class="w-full h-10 px-3.5 rounded-xl border border-slate-200 text-xs">
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">บทคัดย่อ (Excerpt)</label>
            <textarea id="f-excerpt" rows="2" class="w-full p-3 rounded-xl border border-slate-200 text-xs">${r((t==null?void 0:t.excerpt)||"")}</textarea>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">เนื้อหาบทความ (HTML / Rich Text) *</label>
            <textarea id="f-content" rows="5" required class="w-full p-3 rounded-xl border border-slate-200 text-xs font-mono">${r((t==null?void 0:t.content_html)||(t==null?void 0:t.content)||"")}</textarea>
          </div>
        `);l.classList.remove("hidden")}document.getElementById("modal-close-btn").addEventListener("click",()=>{document.getElementById("cms-editor-modal").classList.add("hidden")});document.getElementById("modal-cancel-btn").addEventListener("click",()=>{document.getElementById("cms-editor-modal").classList.add("hidden")});document.getElementById("dynamic-editor-form").addEventListener("submit",async s=>{var c,u,g,h,w,I;if(s.preventDefault(),!R("บันทึกข้อมูล CMS"))return;const n=document.getElementById("modal-save-btn"),l=n.innerHTML;n.disabled=!0,n.innerHTML=`
        <span class="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
        <span>กำลังบันทึก...</span>
      `;const{type:a,id:e}=Q,i=document.getElementById("modal-status-select").value,t=/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(e||""));let o="local";try{if(a==="package"){const p=e?m.getPackages().find(C=>C.id===e):null,B=document.getElementById("f-features").value.split(`
`).map(C=>C.trim()).filter(Boolean),x={id:e,slug:((u=(c=document.getElementById("f-slug"))==null?void 0:c.value)==null?void 0:u.trim())||(p==null?void 0:p.slug)||void 0,display_order:(p==null?void 0:p.display_order)||m.getPackages().length+1,version:(p==null?void 0:p.version)||1,name:document.getElementById("f-name").value.trim(),price:Number(document.getElementById("f-price").value),original_price:document.getElementById("f-orig-price").value?Number(document.getElementById("f-orig-price").value):null,discount_text:document.getElementById("f-discount").value.trim()||null,tagline:document.getElementById("f-tagline").value.trim(),features:B,is_recommended:document.getElementById("f-recommended").checked,status:i},f=await M("cms_packages",e&&t?"UPDATE":"INSERT",x,(p==null?void 0:p.version)??null);o=f.mode;const _=m.savePackage(x,(d==null?void 0:d.email)||"admin@fbpromarketing.co");f.data&&f.data.id&&(_.id=f.data.id,f.data.version&&(_.version=f.data.version),f.data.slug&&(_.slug=f.data.slug),m.saveLocal()),se()}else if(a==="case_study"){const p=e?m.getCaseStudies().find(C=>C.id===e):null,B=document.getElementById("f-kpi").value.split(`
`).map(C=>C.trim()).filter(Boolean).map(C=>{var ie,de;const re=C.split(":");return{label:((ie=re[0])==null?void 0:ie.trim())||"KPI",value:((de=re[1])==null?void 0:de.trim())||C}}),x={id:e,slug:((h=(g=document.getElementById("f-slug"))==null?void 0:g.value)==null?void 0:h.trim())||(p==null?void 0:p.slug)||void 0,display_order:(p==null?void 0:p.display_order)||m.getCaseStudies().length+1,version:(p==null?void 0:p.version)||1,title:document.getElementById("f-title").value.trim(),client_name:document.getElementById("f-client").value.trim(),industry:document.getElementById("f-industry").value.trim(),strategy:document.getElementById("f-strategy").value.trim(),challenge:document.getElementById("f-challenge").value.trim(),solution:document.getElementById("f-solution").value.trim(),kpi_metrics:B,is_featured:document.getElementById("f-featured").checked,status:i},f=await M("cms_case_studies",e&&t?"UPDATE":"INSERT",x,(p==null?void 0:p.version)??null);o=f.mode;const _=m.saveCaseStudy(x,(d==null?void 0:d.email)||"admin@fbpromarketing.co");f.data&&f.data.id&&(_.id=f.data.id,f.data.version&&(_.version=f.data.version),f.data.slug&&(_.slug=f.data.slug),m.saveLocal()),le()}else if(a==="portfolio"){const p=e?m.getPortfolio().find(_=>_.id===e):null,B={id:e,slug:((I=(w=document.getElementById("f-slug"))==null?void 0:w.value)==null?void 0:I.trim())||(p==null?void 0:p.slug)||void 0,display_order:(p==null?void 0:p.display_order)||m.getPortfolio().length+1,version:(p==null?void 0:p.version)||1,title:document.getElementById("f-title").value.trim(),category:document.getElementById("f-category").value.trim(),live_url:document.getElementById("f-live-url").value.trim(),thumbnail_url:document.getElementById("f-thumb-url").value.trim()||"/logo.png",description:document.getElementById("f-desc").value.trim(),status:i},x=await M("cms_portfolio",e&&t?"UPDATE":"INSERT",B,(p==null?void 0:p.version)??null);o=x.mode;const f=m.savePortfolio(B,(d==null?void 0:d.email)||"admin@fbpromarketing.co");x.data&&x.data.id&&(f.id=x.data.id,x.data.version&&(f.version=x.data.version),x.data.slug&&(f.slug=x.data.slug),m.saveLocal()),ne()}else if(a==="article"){const p=e?m.getArticles().find(_=>_.id===e):null,B={id:e,version:(p==null?void 0:p.version)||1,title:document.getElementById("f-title").value.trim(),slug:document.getElementById("f-slug").value.trim(),category:document.getElementById("f-category").value.trim(),reading_time_minutes:Number(document.getElementById("f-reading-time").value||5),excerpt:document.getElementById("f-excerpt").value.trim(),content_html:document.getElementById("f-content").value,status:i},x=await M("cms_articles",e&&t?"UPDATE":"INSERT",B,(p==null?void 0:p.version)??null);o=x.mode;const f=m.saveArticle(B,(d==null?void 0:d.email)||"admin@fbpromarketing.co");x.data&&x.data.id&&(f.id=x.data.id,x.data.version&&(f.version=x.data.version),x.data.slug&&(f.slug=x.data.slug),m.saveLocal()),ae()}document.getElementById("cms-editor-modal").classList.add("hidden"),b(o==="remote"?"บันทึกข้อมูลลงฐานข้อมูลออนไลน์เรียบร้อยแล้ว":"บันทึกข้อมูลเรียบร้อยแล้ว (Local Sync & Prepared Mutation)","success")}catch(p){b("เกิดข้อผิดพลาด: "+p.message,"error")}finally{n.disabled=!1,n.innerHTML=l}});window.cmsEditEntity=function(s,n){Ae(s,n)};window.cmsPreviewEntity=function(s,n){const l=document.getElementById("cms-preview-modal"),a=document.getElementById("preview-modal-body");if(s==="homepage"){const e=m.getHomepage();a.innerHTML=`
          <div class="flex flex-col gap-4">
            <div class="p-6 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col gap-3">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold tracking-wider uppercase border border-blue-500/30">
                  ${r(e.upper_badge||"HERO BADGE")}
                </span>
                <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/30">
                  <span class="material-symbols-outlined text-[13px]">verified</span>
                  ${r(e.partner_badge||"Facebook Ads Specialist")}
                </span>
              </div>
              <h2 class="text-xl sm:text-2xl font-bold leading-tight text-white">${r(e.headline)}</h2>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${r(e.description)}</p>
              <div class="flex items-center gap-2 pt-2">
                <span class="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">${r(e.cta_primary_text||"CTA Primary")}</span>
                <span class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">${r(e.cta_secondary_text||"CTA Secondary")}</span>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-3">
              ${(e.stats||[]).map(i=>`
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span class="block text-base font-extrabold text-blue-600">${r(i.value)}</span>
                  <span class="block text-[11px] text-slate-500 mt-0.5">${r(i.label)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `}else if(s==="package"){const e=m.getPackages().find(t=>t.id===n),i=(e==null?void 0:e.status)==="published";a.innerHTML=`
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-full text-xs font-bold ${i?"bg-emerald-50 text-emerald-700 border border-emerald-200":"bg-amber-50 text-amber-700 border border-amber-200"}">
                ${i?"เผยแพร่อยู่ (Published)":"แบบร่าง (Draft — ไม่แสดงต่อผู้เยี่ยมชมภายนอก)"}
              </span>
              ${e!=null&&e.is_recommended?'<span class="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">แนะนำ (Popular)</span>':""}
            </div>
            <h3 class="text-xl font-bold text-slate-900">${r((e==null?void 0:e.name)||"")}</h3>
            <p class="text-xs text-slate-500">${r((e==null?void 0:e.tagline)||"")}</p>
            <div class="flex items-baseline gap-2 py-2">
              <span class="text-3xl font-extrabold text-blue-600">฿${Number((e==null?void 0:e.price)||0).toLocaleString()}</span>
              <span class="text-xs text-slate-400">/ เดือน</span>
              ${e!=null&&e.original_price?`<span class="text-sm text-slate-400 line-through">฿${Number(e==null?void 0:e.original_price).toLocaleString()}</span>`:""}
            </div>
            ${e!=null&&e.discount_text?`<div class="p-2 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">${r(e==null?void 0:e.discount_text)}</div>`:""}
            <div class="mt-2 pt-2 border-t border-slate-100 flex flex-col gap-1.5 text-xs">
              <span class="font-bold text-slate-700">ฟีเจอร์ในแพ็กเกจ:</span>
              ${((e==null?void 0:e.features)||[]).map(t=>`<div class="flex items-center gap-1.5 text-slate-600"><span class="material-symbols-outlined text-blue-600 text-[15px]">check_circle</span><span>${r(t)}</span></div>`).join("")}
            </div>
          </div>
        `}else if(s==="case_study"){const e=m.getCaseStudies().find(t=>t.id===n),i=(e==null?void 0:e.status)==="published";a.innerHTML=`
          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="text-[10px] uppercase font-bold text-blue-600">${r((e==null?void 0:e.industry)||"")}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${i?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700 border border-amber-200"}">
                ${i?"Published":"Draft (แบบร่าง — ไม่แสดงต่อผู้เยี่ยมชม)"}
              </span>
            </div>
            <h4 class="font-bold text-base text-slate-900">${r((e==null?void 0:e.title)||"")}</h4>
            <span class="text-xs text-slate-500 font-medium">ลูกค้า: ${r((e==null?void 0:e.client_name)||"")}</span>
            ${e!=null&&e.strategy?`<div class="text-xs text-slate-600"><strong>กลยุทธ์:</strong> ${r(e.strategy)}</div>`:""}
            <div class="mt-2 p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-2">
              <div>
                <span class="font-bold text-slate-800 text-xs">โจทย์ความท้าทาย:</span>
                <p class="text-slate-600 text-xs mt-0.5">${r((e==null?void 0:e.challenge)||"")}</p>
              </div>
              <div>
                <span class="font-bold text-slate-800 text-xs">แนวทางแก้ไขปัญหา:</span>
                <p class="text-slate-600 text-xs mt-0.5">${r((e==null?void 0:e.solution)||"")}</p>
              </div>
            </div>
            ${Array.isArray(e==null?void 0:e.kpi_metrics)&&e.kpi_metrics.length>0?`
              <div class="flex flex-wrap gap-2 pt-2">
                ${e.kpi_metrics.map(t=>`<span class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-100">${r(t.label)}: ${r(t.value)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `}else if(s==="portfolio"){const e=m.getPortfolio().find(o=>o.id===n),i=(e==null?void 0:e.status)==="published",t=J(e==null?void 0:e.live_url);a.innerHTML=`
          <div class="flex flex-col gap-3">
            <div class="w-full h-48 rounded-xl bg-slate-100 overflow-hidden relative border border-slate-200">
              <img src="${r((e==null?void 0:e.thumbnail_url)||"/logo.png")}" alt="${r((e==null?void 0:e.title)||"")}" class="w-full h-full object-cover" onerror="this.src='/logo.png'">
              <span class="absolute top-2 left-2 px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 text-slate-800 shadow-sm">
                ${r((e==null?void 0:e.category)||"Website")}
              </span>
              <span class="absolute top-2 right-2 px-2.5 py-1 rounded-full text-xs font-bold ${i?"bg-emerald-600 text-white":"bg-amber-600 text-white"}">
                ${i?"Published":"Draft"}
              </span>
            </div>
            <h3 class="text-base font-bold text-slate-900">${r((e==null?void 0:e.title)||"")}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${r((e==null?void 0:e.description)||"-")}</p>
            <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span class="text-xs text-slate-400 font-mono truncate max-w-xs">${r(t||(e==null?void 0:e.live_url)||"ไม่ได้ระบุ URL")}</span>
              ${t?`
                <a href="${r(t)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 transition-colors">
                  <span>เปิดเว็บตัวอย่างจริง</span>
                  <span class="material-symbols-outlined text-[14px]">open_in_new</span>
                </a>
              `:`
                <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-400 text-xs font-medium flex items-center gap-1 cursor-not-allowed" title="ไม่มีลิงก์หรือ URL ไม่ปลอดภัย">
                  <span>ไม่มีลิงก์ที่ปลอดภัย</span>
                  <span class="material-symbols-outlined text-[14px]">link_off</span>
                </span>
              `}
            </div>
          </div>
        `}else if(s==="article"){const e=m.getArticles().find(u=>u.id===n),i=(e==null?void 0:e.status)==="published",t=(e==null?void 0:e.content_html)||(e==null?void 0:e.content)||"",o=ge();a.innerHTML=`
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <span class="text-[10px] uppercase font-bold text-blue-600">${r((e==null?void 0:e.category)||"")}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${i?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700 border border-amber-200"}">
                ${i?"Published":"Draft"}
              </span>
            </div>
            <h3 class="font-bold text-base text-slate-900">${r((e==null?void 0:e.title)||"")}</h3>
            <span class="text-xs text-slate-400">อ่าน ${(e==null?void 0:e.reading_time_minutes)||5} นาที</span>
            <hr class="border-slate-200 my-2">
            ${o?"":`
              <div class="mb-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
                <span class="material-symbols-outlined text-[16px]">warning</span>
                <span>⚠️ แสดงผลแบบข้อความธรรมดา (ระบบความปลอดภัย HTML Sanitizer ไม่พร้อมใช้งาน)</span>
              </div>
            `}
            <div id="admin-preview-article-body"></div>
          </div>
        `;const c=a.querySelector("#admin-preview-article-body");c&&(o?(c.className="text-slate-700 leading-relaxed",c.innerHTML=ye(t)):(c.className="text-slate-700 leading-relaxed whitespace-pre-wrap font-mono text-xs bg-slate-50 p-3 rounded-lg border border-slate-200",c.textContent=t))}l.classList.remove("hidden")};document.getElementById("preview-close-btn").addEventListener("click",()=>{document.getElementById("cms-preview-modal").classList.add("hidden")});window.cmsDeleteEntity=function(s,n,l){var i,t,o,c;if(!R("ลบข้อมูล CMS"))return;l||(s==="package"?l=(i=m.getPackages().find(u=>u.id===n))==null?void 0:i.name:s==="case_study"?l=(t=m.getCaseStudies().find(u=>u.id===n))==null?void 0:t.title:s==="portfolio"?l=(o=m.getPortfolio().find(u=>u.id===n))==null?void 0:o.title:s==="article"&&(l=(c=m.getArticles().find(u=>u.id===n))==null?void 0:c.title));const a=String(l||n||"รายการนี้"),e=document.getElementById("cms-confirm-modal");document.getElementById("confirm-modal-desc").innerText=`คุณแน่ใจหรือไม่ว่าต้องการลบ "${a}"?`,e.classList.remove("hidden"),D=async()=>{const u=/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(String(n||""));let g="local";try{s==="package"?((u||!O())&&(g=(await M("cms_packages","DELETE",{id:n})).mode),m.deletePackage(n,(d==null?void 0:d.email)||"admin@fbpromarketing.co"),se()):s==="case_study"?((u||!O())&&(g=(await M("cms_case_studies","DELETE",{id:n})).mode),m.deleteCaseStudy(n,(d==null?void 0:d.email)||"admin@fbpromarketing.co"),le()):s==="portfolio"?((u||!O())&&(g=(await M("cms_portfolio","DELETE",{id:n})).mode),m.deletePortfolio(n,(d==null?void 0:d.email)||"admin@fbpromarketing.co"),ne()):s==="article"&&((u||!O())&&(g=(await M("cms_articles","DELETE",{id:n})).mode),m.deleteArticle(n,(d==null?void 0:d.email)||"admin@fbpromarketing.co"),ae()),b(g==="remote"?"ลบรายการออกจากฐานข้อมูลออนไลน์เรียบร้อยแล้ว":"ลบรายการเรียบร้อยแล้ว (Local Sync Mode)","info")}catch(h){b("เกิดข้อผิดพลาดในการลบ: "+h.message,"error")}e.classList.add("hidden")}};document.getElementById("confirm-cancel-btn").addEventListener("click",()=>{document.getElementById("cms-confirm-modal").classList.add("hidden")});document.getElementById("confirm-ok-btn").addEventListener("click",()=>{D&&D()});let xe=!1;function oe(){if(xe)return;const s=document.getElementById("admin-main-container")||document.querySelector("main");if(!s)return;const n=["preview","edit","delete","create"],l=["package","case_study","portfolio","article","homepage"];s.addEventListener("click",a=>{var c,u,g,h;const e=a.target.closest("[data-action]");if(!e||!s.contains(e))return;const i=e.getAttribute("data-action"),t=e.getAttribute("data-type"),o=e.getAttribute("data-id")||null;if(!n.includes(i)||!l.includes(t)){console.warn("[SEC-03] Blocked unauthorized CMS action or type:",{action:i,type:t,id:o});return}if(a.preventDefault(),i==="create")window.cmsEditEntity(t,null);else if(i==="edit")window.cmsEditEntity(t,o);else if(i==="preview")window.cmsPreviewEntity(t,o);else if(i==="delete"){let w="";t==="package"?w=((c=m.getPackages().find(I=>I.id===o))==null?void 0:c.name)||o||"แพ็กเกจ":t==="case_study"?w=((u=m.getCaseStudies().find(I=>I.id===o))==null?void 0:u.title)||o||"กรณีศึกษา":t==="portfolio"?w=((g=m.getPortfolio().find(I=>I.id===o))==null?void 0:g.title)||o||"ตัวอย่างเว็บไซต์":t==="article"&&(w=((h=m.getArticles().find(I=>I.id===o))==null?void 0:h.title)||o||"บทความ"),window.cmsDeleteEntity(t,o,w)}}),xe=!0}function b(s,n="info"){const l=document.getElementById("toast-container"),a=document.createElement("div"),e=n==="success"?"bg-emerald-600":n==="error"?"bg-red-600":"bg-slate-900";a.className=`pointer-events-auto px-4 py-3 rounded-xl ${e} text-white text-xs font-bold shadow-xl flex items-center gap-2 animate-bounce`,a.innerHTML=`<span class="material-symbols-outlined text-[18px]">info</span> ${s}`,l.appendChild(a),setTimeout(()=>a.remove(),3500)}window.showToast=b;document.addEventListener("DOMContentLoaded",()=>{oe(),q()});window.addEventListener("pageshow",async s=>{oe(),s.persisted?await q({force:!0}):Y&&!d&&!S&&!L&&await q()});
