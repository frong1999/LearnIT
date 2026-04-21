# 🚀 ITLearn Platform
> แพลตฟอร์มการเรียนรู้ IT สมัยใหม่ สำหรับนักพัฒนาเว็บมือโปร

![ITLearn Banner](https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2000&auto=format&fit=crop)

## ✨ ฟีเจอร์หลัก
- 📚 **Learning Notes**: สรุปบทเรียน HTML, CSS, JavaScript แบบเข้าใจง่าย
- 🧪 **Interactive Quizzes**: แบบทดสอบวัดความรู้พร้อมเฉลยละเอียด
- 💻 **Code Playground**: คลังโค้ดตัวอย่างที่นำไปใช้ได้จริง
- 📈 **Progress Tracking**: ระบบบันทึกการอ่านและคะแนนทดสอบอัตโนมัติ (LocalStorage)
- 🌓 **Premium UI**: การออกแบบสไตล์ Glassmorphism พร้อม Dark Mode พรีเมียม

## 🛠 Tech Stack
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: [Google Fonts (Kanit & Inter)](https://fonts.google.com/)

## 🚀 การเริ่มต้นใช้งาน (Local Development)

1. **ติดตั้ง Dependencies:**
```bash
npm install
```

2. **รัน Development Server:**
```bash
npm run dev
```
เปิด [http://localhost:3000](http://localhost:3000) ในเบราว์เซอร์ของคุณ

## 📦 การสร้างไฟล์สำหรับการ Deployment (Static Export)
หากต้องการไฟล์ `index.html` และไฟล์ Static ทั้งหมดสำหรับขึ้นเซิร์ฟเวอร์:

```bash
npm run build
```
ไฟล์ทั้งหมดจะถูกสร้างขึ้นในโฟลเดอร์ `/out`

## 🐳 Docker Support
คุณสามารถรันโปรเจกต์นี้ด้วย Docker:

```bash
docker build -t it-learning .
docker run -p 8080:80 it-learning
```

---
พัฒนาด้วย ❤️ โดย AI Team
