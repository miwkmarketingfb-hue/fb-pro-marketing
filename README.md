# 🚀 FB PRO Marketing Agency - Web Application & Admin CMS

ระบบเว็บแอปพลิเคชัน FB PRO Marketing Agency พร้อมหน้าแอดมินหลังบ้าน (Admin CMS Panel) สำหรับจัดการเนื้อหา ผลงาน Case Studies, HVO CCTV 4K, และบทความการตลาด 2025

---

## 🛠️ วิธีการรันโปรเจกต์บนเครื่อง local (Local Development)

```bash
# 1. ติดตั้ง Dependencies (ถ้ายังไม่ได้ติดตั้ง)
npm install

# 2. รัน Dev Server
npm run dev

# 3. เปิดเบราว์เซอร์เข้าใช้งาน
# หน้าแรก: http://localhost:3000
# หน้าแอดมินหลังบ้าน: http://localhost:3000/admin.html
```

---

## 📦 วิธีการสร้างไฟล์ Build สำหรับ Production

```bash
npm run build
```
ไฟล์ที่ผ่านการ Build จะถูกส่งไปที่โฟลเดอร์ `dist/` พร้อมสำหรับการนำไปใช้งานบนเซิร์ฟเวอร์ทุกประเภท

---

## 🐙 วิธีอัปโหลดโปรเจกต์ขึ้น GitHub (Upload to GitHub)

1. เปิด Terminal / Command Prompt ในโฟลเดอร์โปรเจกต์
2. รันคำสั่ง Git ตามลำดับ:

```bash
git init
git add .
git commit -m "Initial commit - FB PRO Marketing Agency with Admin CMS"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fb-pro-marketing.git
git push -u origin main
```
*(เปลี่ยน `YOUR_USERNAME` เป็นชื่อผู้ใช้ GitHub ของคุณ)*

---

## ⚡ วิธีอัปโหลดขึ้น Vercel (Deploy to Vercel)

### วิธีที่ 1: Deploy ผ่าน GitHub (แนะนำ - อัปเดตอัตโนมัติ)
1. ไปที่เว็บไซต์ [Vercel.com](https://vercel.com) แล้วลงชื่อเข้าใช้ (Sign in)
2. คลิกปุ่ม **"Add New..."** -> **"Project"**
3. เลือก Repository `fb-pro-marketing` ที่เพิ่งอัปโหลดขึ้น GitHub
4. Vercel จะตรวจจับการตั้งค่า Framework เป็น **Vite** ให้อัตโนมัติ:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. กดปุ่ม **"Deploy"** รอประมาณ 30 วินาที เว็บไซต์จะออนไลน์ทันที!

### วิธีที่ 2: Deploy ผ่าน Vercel CLI (โดยตรงจากเครื่อง)
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 📁 หน้าหลักของระบบ (Page Sitemap)

- 🏠 **หน้าแรก (Home):** [`index.html`](index.html)
- 💰 **แพ็กเกจ & ราคา (Pricing):** [`pricing.html`](pricing.html)
- 🏆 **ผลงาน & Case Studies:** [`case-studies.html`](case-studies.html) *(สปอตไลต์ HVO CCTV)*
- 💻 **ผลงานเว็บไซต์ (Web Portfolio):** [`website-portfolio.html`](website-portfolio.html)
- 📚 **บทความ & สาระน่ารู้ (Articles):** [`articles.html`](articles.html)
- 📞 **ติดต่อเรา (Contact):** [`contact.html`](contact.html)
- ⚙️ **ระบบหลังบ้านแอดมิน (Admin CMS):** [`admin.html`](admin.html)
