// All site content lives here. Text in [brackets] is a placeholder to replace.
// Images: put files in /public/images and set e.g. src: '/images/profile.jpg'.

export interface Picture {
  src?: string;
  alt: string;
  /** Background shown until src is set. */
  tone: string;
}

export const site = {
  brand: 'Webportfolio',
  domain: '[www.your-domain.com]',
  title: '[your-name] | Portfolio',
  description: 'Portfolio website.',
  email: 'you@example.com',
  phone: '[0XX-XXX-XXXX]',
  location: '[จังหวัด / ประเทศ]',
  socials: [
    { label: 'Facebook', href: '#' },
    { label: 'TikTok', href: '#' },
    { label: 'GitHub', href: 'https://github.com/Pasut-ptpd' },
    { label: 'LinkedIn', href: '#' },
  ],
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Project', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  status: 'AVAILABLE FOR WORK',
  heading: ['Network', 'Engineer'],
  words: ['Happy Config!', 'Internship', 'Junior Network'],
  text: 'Computer Engineering student at KMITL passionate about networking, from lab configs to real servers. My plan is to grow into a Network Engineer, then expand into cloud infrastructure and security, with a focus on identity and secure access.',
  quote: 'Build networks that connect people, not just devices.',
  picture: { alt: 'Profile photo', tone: '#000000' } as Picture,
};

export const about = {
  role: ['[Web Developer]', '[Problem Solver]'],
  text: '[ย่อหน้าแนะนำตัว 3-4 บรรทัด: พื้นฐาน เครื่องมือที่ใช้ และปัญหาที่ชอบแก้]',
  picture: { alt: 'Portrait', tone: '#3f3f46' } as Picture,
  highlights: [
    { icon: 'code', title: 'Web Dev', text: '[คำอธิบายสั้น]' },
    { icon: 'search', title: 'Technical SEO', text: '[คำอธิบายสั้น]' },
    { icon: 'bolt', title: 'AI Automation', text: '[คำอธิบายสั้น]' },
    { icon: 'layout', title: 'UI/UX', text: '[คำอธิบายสั้น]' },
  ],
  style: '[สรุปสไตล์การทำงานของคุณหนึ่งประโยค]',
  stats: [
    { value: 100, suffix: '+', label: 'Projects' },
    { value: 4, suffix: '', label: 'Years Experience' },
    { value: 8, suffix: '', label: 'Clients / Awards' },
    { value: 99, suffix: '', label: 'Score' },
  ],
  languages: [
    { name: 'ภาษาไทย', level: 100 },
    { name: 'ภาษาอังกฤษ', level: 60 },
  ],
};

export const experience = {
  work: {
    title: '[ชื่อบริษัท] - [ตำแหน่งงาน]',
    period: '[ปีเริ่มต้น – ปัจจุบัน]',
    points: ['[หน้าที่หรือผลงานข้อ 1]', '[หน้าที่หรือผลงานข้อ 2]', '[หน้าที่หรือผลงานข้อ 3]', '[หน้าที่หรือผลงานข้อ 4]'],
  },
  education: { title: 'KMITL', period: '[ปีเริ่มต้น – ปีจบ]', major: 'Computer Engineering' },
  softSkills: ['การวิเคราะห์และแก้ปัญหา', 'การทำงานเป็นทีม', 'การบริหารเวลา', 'การเรียนรู้ด้วยตนเอง'],
};

export const services = [
  { icon: 'code', title: 'Website Development', text: 'ออกแบบและพัฒนาเว็บไซต์ที่เร็ว ตอบสนองทุกหน้าจอ และปรับแต่งโครงสร้างได้ตามต้องการ' },
  { icon: 'search', title: 'Technical SEO', text: 'ตรวจสอบและปรับปรุงประสิทธิภาพ โครงสร้างเว็บ ความเร็ว และการทำดัชนีให้ค้นหาเจอได้ง่าย' },
  { icon: 'cpu', title: 'AI Agent & Skills', text: 'สร้างและปรับแต่งผู้ช่วย AI ออกแบบ Prompt และเวิร์กโฟลว์อัตโนมัติเชื่อมต่อผ่าน API' },
  { icon: 'bolt', title: 'Workflow Automation', text: 'เชื่อมต่อระบบงานอัตโนมัติ เช่น API, Sheets และ Webhook เพื่อลดงานซ้ำซ้อน' },
  { icon: 'server', title: 'Server & Migration', text: 'ติดตั้งเซิร์ฟเวอร์ โฮสติ้ง ฐานข้อมูล และดูแลการย้ายระบบขึ้นใช้งานจริงอย่างปลอดภัย' },
  { icon: 'message', title: 'Consulting & Handover', text: 'วิเคราะห์โจทย์ ให้คำปรึกษาเชิงเทคนิค ทดสอบ และส่งมอบงานพร้อมการดูแลหลังส่งมอบ' },
];

export const projects = ['#1e3a3a', '#3b2f1e', '#26233f', '#1f3347', '#3a2030', '#24361f'].map((tone, i) => ({
  title: `[ชื่อโปรเจกต์ ${i + 1}]`,
  text: '[คำอธิบายโปรเจกต์สั้น 2-3 บรรทัด]',
  tags: ['Web App', 'E-commerce'],
  link: { label: 'visit-project.com', href: '#' },
  picture: { alt: `Project ${i + 1}`, tone } as Picture,
}));
