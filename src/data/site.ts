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
  email: 'pasutpd@gmail.com',
  phone: '+66 93-XXX-XXX',
  location: 'Surat thani, Thailand',
  socials: [
    { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/share/1GxGErdpSg/?mibextid=wwXIfr' },
    { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/pasxtt_' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/Pasut-ptpd' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/pasut-phetrod' },
  ],
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  status: 'AVAILABLE FOR WORK',
  heading: ['Network', 'Engineer'],
  words: ['Happy Config!', 'Internship', 'Junior Network'],
  text: "I started by breaking things in Packet Tracer and fixing them again. Along the way I've configured VLANs, trunks, inter-VLAN routing, DHCP, and static and dynamic routing, then carried that hands-on habit over to real servers. I'm now working toward CCNA.",
  actions: [
    { label: 'Contact', href: '#contact', icon: 'send' },
    { label: 'View Portfolio', href: '#projects', icon: 'briefcase' },
  ],
  picture: { src: '/images/a985c238-8125-4dcc-9c6a-1d52b8f04771.jpg', alt: 'Profile photo', tone: '#000000' } as Picture,
};

export const about = {
  tagline: 'Problem Solver.',
  text: 'Computer Engineering student at KMITL passionate about networking, from lab configs to real servers. My plan is to grow into a Network Engineer, then expand into cloud infrastructure and security, with a focus on identity and secure access.',
  picture: { src: '/images/about%20me.jpg', alt: 'Portrait', tone: '#3f3f46' } as Picture,
  style: '“Build networks that connect people, not just devices.”',
  actions: [
    { label: 'Download CV', href: '', icon: 'download' },
    { label: 'Education', href: '#experience', icon: 'cap' },
  ],
  languages: [
    { name: 'Thai', label: 'Native', level: 100 },
    { name: 'English', label: 'A2', level: 35 },
  ],
};

export const experience = {
  education: {
    title: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
    campus: 'Prince of Chumphon Campus',
    degree: 'Bachelor of Engineering in Computer Engineering',
    period: '2024 - Present · GPAX 3.67',
  },
  softSkills: ['Teamwork', 'Leadership', 'Problem Solving', 'Self-learning', 'Time Management'],
};

export const activities = {
  eyebrow: 'ACTIVITIES',
  heading: 'Leadership',
  photos: [
    { alt: 'Activity photo 1', tone: '#1e3a3a' } as Picture,
    { alt: 'Activity photo 2', tone: '#1f3347' } as Picture,
    { alt: 'Activity photo 3', tone: '#26233f' } as Picture,
  ],
  title: 'Student Council Member · KMITL, Prince of Chumphon Campus (2025 - 2026)',
  text: 'Organized 10+ university events with 50+ attendees, coordinating a team of 20 members. I managed schedules and responsibilities across the team to deliver each event on time. It taught me how to plan, delegate, and communicate under deadlines, skills I now bring to team projects and competitions.',
};

export interface PortfolioDetails {
  photos: Picture[];
  intro: string;
  role?: string;
  points?: string[];
  learned?: string;
  closing?: string;
}

export interface PortfolioItem {
  title: string;
  text: string;
  category?: 'Self-study' | 'Coursework';
  tags: string[];
  link: { label: string; href: string };
  picture: Picture;
  overlay?: 'side' | 'bottom';
  details?: PortfolioDetails;
}

export interface PortfolioGroup {
  id: string;
  heading: string;
  items: PortfolioItem[];
}

const tones = ['#1e3a3a', '#3b2f1e', '#26233f', '#1f3347', '#3a2030', '#24361f'];
const placeholderItems = (prefix: string, tags: string[]): PortfolioItem[] =>
  tones.map((tone, i) => ({
    title: `[${prefix} ${i + 1}]`,
    text: '[คำอธิบายสั้น 2-3 บรรทัด]',
    tags,
    link: { label: 'View details', href: '#' },
    picture: { alt: `${prefix} ${i + 1}`, tone },
  }));

const awardItems: PortfolioItem[] = [
  {
    title: 'TESA Top Gun Rally #20: Gold Level Award',
    text: 'Ranked 12th of 56 teams in a national embedded systems competition.\nI built the Edge AI that inspects Robusta coffee beans, a YOLO model running on Raspberry Pi.',
    tags: ['Competition', 'Award', 'Edge AI', 'Raspberry Pi'],
    link: { label: 'View details', href: '#' },
    picture: { src: '/images/TESA%20top%20gun.jpg', alt: 'TESA Top Gun Rally #20: Gold Level Award', tone: tones[0] },
    overlay: 'bottom',
    details: {
      photos: [
        { src: '/images/TESA%20view%20details%20image%201.jpg', alt: 'TESA Top Gun Rally #20 photo 1', tone: '#1e3a3a' },
        { src: '/images/TESA%20view%20details%20image%202.jpg', alt: 'TESA Top Gun Rally #20 photo 2', tone: '#1f3347' },
        { src: '/images/TESA%20view%20details%20image%203.jpg', alt: 'TESA Top Gun Rally #20 photo 3', tone: '#26233f' },
      ],
      intro: 'Our team "กาแฟอยู่นี่" from KMITL ranked 12th out of 56 teams in the "Chumphon Robusta AIoT Platform toward the Next-Gen Market" challenge.',
      role: 'Edge AI for Robusta coffee bean quality inspection',
      points: [
        'Trained a YOLO26n model for a 7-class task (good beans and 6 defect types)',
        'Deployed the model on a Raspberry Pi for edge inference',
      ],
      learned: 'Edge AI is a balance between accuracy, speed, and hardware constraints.',
      closing: 'Thank you to my teammates, mentors, TESA, and all the sponsors.',
    },
  },
];

const handsOnLabItems: PortfolioItem[] = tones.map((tone, i) => {
  const category = i % 2 === 0 ? 'Self-study' : 'Coursework';
  return {
    title: `[Hands-on Lab ${i + 1}]`,
    text: '[คำอธิบายสั้น 2-3 บรรทัด]',
    category,
    tags: category === 'Self-study' ? ['Packet Tracer', 'Networking'] : ['KMITL', 'Computer Eng'],
    link: { label: 'View details', href: '#' },
    picture: { alt: `Hands-on Lab ${i + 1}`, tone },
  };
});

export const portfolioGroups: PortfolioGroup[] = [
  { id: 'awards', heading: 'Awards & Competitions', items: awardItems },
  { id: 'hands-on-labs', heading: 'Hands-on Labs', items: handsOnLabItems },
  { id: 'online-courses', heading: 'Online Courses', items: placeholderItems('Online Course', ['Certificate', 'Self-Learning']) },
];
