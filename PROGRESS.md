# Webportfolio — Progress & Handoff Notes

> **อัปเดตล่าสุด:** 2026-12-23
> **ใช้สำหรับ:** เปิดแชทใหม่แล้วสั่งให้อ่านไฟล์นี้เพื่อเข้าใจสถานะโปรเจกต์ทั้งหมดและทำต่อได้ทันที

---

## 1. Tech Stack & วิธีรัน Local

* **Framework:** Astro `^7.5.3` (Single-Page Static Site, ไม่ได้ใช้ React/Vue)
* **Styling:** Tailwind CSS v4 (`^4.3.5`) ผ่าน `@tailwindcss/vite` + Custom Tokens/Keyframes ใน `src/styles/global.css`
* **Fonts:** `@fontsource-variable/space-grotesk` (Display), `@fontsource-variable/inter` (Body)
* **Client Scripts:** Vanilla TypeScript ใน `src/scripts/motion.ts` และ `src/scripts/lanyard.ts`
* **ศูนย์รวมข้อมูลเว็บ:** `src/data/site.ts`
* **คำสั่งรันเซิร์ฟเวอร์ทดสอบ:** `npm run dev` (เปิดที่ `http://localhost:4321`)
  * *หมายเหตุ:* ถ้าแก้ `src/data/site.ts` แล้วหน้าเว็บไม่เปลี่ยนจาก dev server ตัวเก่า ให้รีสตาร์ทด้วย `npx astro dev --force`

---

## 2. ลำดับ Section ปัจจุบัน (`src/pages/index.astro`)

1. `Splash` (`src/components/Splash.astro`) — หน้า Welcome สีดำ เลื่อนเปิดม่านที่ 3s (จบที่ ~4.05s)
2. `Header` (`src/components/Header.astro`) — แถบนำทางด้านบนแบบ fixed
3. `Hero` (`#home`, `src/components/Hero.astro`)
4. `About` (`#about`, `src/components/About.astro`)
5. `Experience` (`#experience`, `src/components/Experience.astro`) — อยู่ในแถบสี `.tinted`
6. `Projects / Portfolio` (`#projects`, `src/components/Projects.astro`)
7. `Activities / Leadership` (`#activities`, `src/components/Services.astro`) — อยู่ในแถบสี `.tinted`
8. `Contact` (`#contact`, `src/components/Contact.astro`)
9. `Lightbox` (`#lightbox`, `src/layouts/Layout.astro`) — `<dialog>` สำหรับดูรูปเต็มจอใช้ร่วมกันทั้งเว็บ

---

## 3. สิ่งที่ทำเสร็จแล้ว

### Header / Navigation (`Header.astro`, `motion.ts`, `site.ts`)
* เมนูหลัก: `Home` (`#home`), `About` (`#about`), `Portfolio` (`#projects`), `Contact` (`#contact`)
* เลื่อนแถบเมนูไปทางซ้ายพร้อมเส้นคั่นบางๆ และเพิ่มสวิตช์เปลี่ยนภาษาแบบ **Mockup** (`ENG` / `ไทย`) ใช้ `.nav-pill` สีฟ้านีออนเลื่อนสลับเหมือนเมนูหลัก *(ยังไม่ได้ทำระบบแปลภาษาจริง)*

### Home / Hero (`Hero.astro`, `lanyard.ts`, `site.ts`)
* ข้อความแนะนำตัวอัปเดตเป็นเนื้อหา Packet Tracer / VLANs / trunks / inter-VLAN routing / DHCP / routing / CCNA
* ลบ quote เดิมออก และแทนที่ด้วยปุ่มนำทาง 2 ปุ่ม (`gap-6`) พื้นใส + hover สีฟ้านีออนอ่อน พร้อมไอคอนลายเส้นสีขาว:
  * **Contact** (ไอคอนเครื่องบินกระดาษ `send` → `#contact`)
  * **View Portfolio** (ไอคอนกระเป๋าทำงาน `briefcase` → `#projects`)
* **บัตรคล้องคอ (Lanyard):**
  * เพิ่มแอนิเมชันตกจากด้านบนหลังหน้า Welcome เลื่อนออกไป (`START_DELAY = 3900ms`) แล้วกระตุกเด้งนุ่มๆ + แกว่งแบบลูกตุ้มตามฟิสิกส์เดิม
  * ใส่รูปจริง `/images/a985c238-8125-4dcc-9c6a-1d52b8f04771.jpg` และลบฟิลเตอร์ขาว-ดำออกเพื่อแสดงภาพต้นฉบับ

### About Me (`About.astro`, `motion.ts`, `site.ts`)
* ใส่รูปโปรไฟล์ `/images/about%20me.jpg` (สัดส่วน `3:4`, `object-top`, มี `.portrait` เฟดด้านล่าง 40%)
* ด้านขวาหัวข้อ `ABOUT ME.` เพิ่มข้อความ **`Problem Solver.`** พร้อมเส้นสีฟ้านีออนด้านใต้ความยาวครึ่งหนึ่ง (`w-1/2`, `mt-1.5`) และแอนิเมชันวนลูป: แสดงค้าง `2s` → หายไป `350ms` → พิมพ์กลับทีละตัวอักษร (`145ms/ตัว`)
* ข้อความใต้หัวข้ออัปเดตเป็น Computer Engineering student at KMITL / Network Engineer / cloud & security
* ลบ 4 การ์ดเดิม (`Web Dev`, `Technical SEO`, `AI Automation`, `UI/UX`) และลบแถวสถิติ (`Projects`, `Years Experience` ฯลฯ) ออก
* ย้ายช่อง `“Build networks that connect people, not just devices.”` ขึ้นมาและจัดข้อความกึ่งกลาง
* เพิ่มปุ่ม 2 ปุ่มใต้ quote (พื้นใส + hover ฟ้านีออนอ่อน):
  * **Download CV** (ยังไม่ได้ผูกไฟล์ PDF — `href: ''`)
  * **Education** (กดแล้วเลื่อนไป `#experience`)
* ส่วน **LANGUAGES** จัดให้อยู่บรรทัดเดียวกัน 2 คอลัมน์: **`Thai`** (`Native`, `100%`) และ **`English`** (`A2`, `35%`)

### Experience & Education (`Experience.astro`, `site.ts`)
* ย้ายมาอยู่ด้านบนของ Portfolio (ใต้ About Me)
* ลบการ์ดประสบการณ์ทำงานออก เหลือ 2 การ์ด:
  1. **Education:** `King Mongkut's Institute of Technology Ladkrabang (KMITL)` / `Prince of Chumphon Campus` / `2024 - Present · GPAX 3.67` / `Bachelor of Engineering in Computer Engineering`
  2. **Soft skills:** `Teamwork • Leadership • Problem Solving • Self-learning • Time Management`

### Portfolio (`Projects.astro`, `motion.ts`, `global.css`, `site.ts`)
* ป้ายด้านบนเปลี่ยนเป็น `// PORTFOLIO` แบ่งเป็น **3 หมวด** (Accordion แต่ละหมวดทำงานแยกอิสระกัน):
  1. **Awards & Competitions (`#awards`)** — เหลือเฉพาะรายการจริง 1 การ์ด จัดวางกึ่งกลาง (`md:justify-center`, `md:max-w-2xl`):
     * **TESA Top Gun Rally #20: Gold Level Award**
     * ใส่รูปหน้าปก `/images/TESA%20top%20gun.jpg` พร้อมเงาไล่เฉดเฉพาะครึ่งล่าง (`overlay: 'bottom'`) เพื่อไม่บังภาพด้านบนแต่ยังอ่านข้อความชัด
     * จัดขนาดหัวข้อและคำอธิบายให้แต่ละประโยคอยู่บรรทัดเดียวกัน
     * ปุ่ม **`View details ↗`** เปิดป๊อปอัป `<dialog>` แสดงรูป 3 รูปเรียงแนวนอน (`TESA view details image 1–3.jpg`) และรายละเอียดทีม `"กาแฟอยู่นี่"`, `My role`, bullet 2 ข้อ (`YOLO26n`, `Raspberry Pi`), `What I learned` และข้อความขอบคุณ
     * **ฟีเจอร์ขยายรูปเต็มจอ (Lightbox):** เอาเมาส์ชี้รูปใน View details (และรูปใน Activities) จะขึ้นสัญลักษณ์ขยายรูป (`expand`) กดแล้วเปิดดูรูปเต็มจอซ้อนบนสุด ปิดได้ด้วยปุ่ม `✕` / คลิกนอกภาพ / ปุ่ม `Esc`
  2. **Hands-on Labs (`#hands-on-labs`)** — รวม Lab Projects + Course Projects ไว้ด้วยกัน รองรับแท็ก `Self-study` (สีฟ้านีออน) และ `Coursework` (สีส้มอำพัน) *(ยังเป็น placeholder 6 การ์ด)*
  3. **Online Courses (`#online-courses`)** — *(ยังเป็น placeholder 6 การ์ด)*

### Activities / Leadership (`Services.astro`, `site.ts`)
* เปลี่ยนจาก `IT SERVICES` / `How I can help` เป็น **`ACTIVITIES`** / **`Leadership`**
* ลบการ์ดบริการ 6 ใบออก แทนที่ด้วยพื้นที่ใส่รูปแนวนอน 3 รูป (`aspect-[16/10]`, รองรับ Lightbox อัตโนมัติเมื่อใส่รูป) + กล่องคำอธิบายด้านล่าง
* ใส่เนื้อหาจริงแล้ว: `Student Council Member · KMITL, Prince of Chumphon Campus (2025 - 2026)` และคำอธิบายการจัดกิจกรรม 10+ งาน ทีม 20 คน

### Contact (`Contact.astro`, `Icon.astro`, `site.ts`)
* หัวข้อ: `Open to internships and entry-level roles`
* คำอธิบาย (บรรทัดเดียว): `Want to work together or ask about my work? Send me a message.`
* ข้อมูลติดต่อจริง:
  * **Email:** `pasutpd@gmail.com` (ผูกกับฟอร์ม `mailto:` แล้ว)
  * **Phone:** `+66 93-XXX-XXX`
  * **Location:** `Surat thani, Thailand`
* **FOLLOW ME:** เปลี่ยนเป็นปุ่มไอคอน SVG ของแต่ละแอพ พร้อมลิงก์จริงครบทั้ง 4 แอพ (`Facebook`, `Instagram`, `GitHub`, `LinkedIn`)

---

## 4. ไฟล์รูปภาพที่มีอยู่แล้วใน `public/images/`

| ไฟล์ | ใช้ที่ |
| :--- | :--- |
| `a985c238-8125-4dcc-9c6a-1d52b8f04771.jpg` | บัตรคล้องคอในหน้า Home (`hero.picture`) |
| `about me.jpg` | รูปโปรไฟล์ในหน้า About Me (`about.picture`) |
| `TESA top gun.jpg` | รูปหน้าปกการ์ด TESA (`awardItems[0].picture`) |
| `TESA view details image 1.jpg` | ป๊อปอัป View details ของ TESA รูปที่ 1 |
| `TESA view details image 2.jpg` | ป๊อปอัป View details ของ TESA รูปที่ 2 |
| `TESA view details image 3.jpg` | ป๊อปอัป View details ของ TESA รูปที่ 3 |

---

## 5. สิ่งที่ยังเหลือ / ทำต่อรอบหน้า (TODO)

* [ ] **Activities / Leadership:** ใส่รูปกิจกรรมแนวนอน 3 รูปลงใน `public/images/` แล้วผูกที่ `activities.photos` ใน `src/data/site.ts`
* [ ] **Hands-on Labs:** เติมข้อมูลจริง รูปภาพ แท็ก `Self-study` / `Coursework` และป๊อปอัป `details` (ลบสล็อตที่ไม่ได้ใช้ออก)
* [ ] **Online Courses:** เติมข้อมูลคอร์สเรียน / ใบประกาศนียบัตรจริง และรูปภาพ
* [ ] **Download CV:** นำไฟล์ CV `.pdf` มาวางใน `public/` แล้วใส่ path ที่ `about.actions[0].href` ใน `src/data/site.ts`
* [ ] **ข้อมูลเว็บทั่วไป (`site` ใน `src/data/site.ts`):** เปลี่ยน placeholder `site.domain` (`[www.your-domain.com]`) และ `site.title` (`[your-name] | Portfolio`) รวมถึง `site.brand` ถ้าต้องการ
* [ ] **ระบบเปลี่ยนภาษา ENG / ไทย (ถ้าต้องการทำจริง):** ตอนนี้ปุ่มสวิตช์บน Header เป็น mockup UI อย่างเดียว
* [ ] **Git Commit:** การแก้ไขทั้งหมดยังไม่ได้ `git commit` (ไฟล์ที่แก้ดูได้จาก `git status`)
