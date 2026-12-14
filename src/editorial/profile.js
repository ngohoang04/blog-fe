// Facts shown on the About / profile page. Keep this file the single place to
// update the author's details. Leave a value empty ('' or null) to hide it.
export const profile = {
  name: 'Ngô Thị Cúc',
  altName: 'Camille Ngo',
  initials: 'CN',
  // Portrait served from /public. An image saved in Admin → Homepage Images
  // (profile) takes priority over this file.
  photo: '/images/ngo-thi-cuc-portrait.jpg',
  location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
  role: { en: 'Co-founder & COO, Run By Linh Academy', vi: 'Đồng sáng lập & COO, Run By Linh Academy' },
  links: {
    email: '',
    linkedin: '',
    instagram: '',
    facebook: '',
  },
};

export const summary = {
  en: 'I run operations and marketing at an education business, and I write about how Vietnamese brands grow, sell and communicate. My work sits where strategy meets the day-to-day: programmes, teams, channels and customers.',
  vi: 'Mình phụ trách vận hành và marketing tại một doanh nghiệp giáo dục, đồng thời viết về cách các thương hiệu Việt tăng trưởng, bán hàng và truyền thông. Công việc của mình nằm ở điểm giao giữa chiến lược và thực thi hằng ngày: chương trình, đội ngũ, kênh bán và khách hàng.',
};

export const facts = [
  { label: { en: 'Current role', vi: 'Hiện tại' }, value: { en: 'Co-founder & COO', vi: 'Đồng sáng lập & COO' } },
  { label: { en: 'Focus', vi: 'Lĩnh vực' }, value: { en: 'Operations · Marketing · E\u2011commerce', vi: 'Vận hành · Marketing · TMĐT' } },
  { label: { en: 'Education', vi: 'Học vấn' }, value: { en: 'International Business', vi: 'Kinh doanh quốc tế' } },
  { label: { en: 'Based in', vi: 'Nơi làm việc' }, value: { en: 'Hanoi', vi: 'Hà Nội' } },
];

export const experience = [
  {
    period: { en: '2024 – present', vi: '2024 – nay' },
    org: 'Run By Linh Academy',
    role: { en: 'Co-founder & Chief Operating Officer', vi: 'Đồng sáng lập & Giám đốc vận hành (COO)' },
    detail: {
      en: 'Leads programme operations, marketing, learner experience and coordination with trainers for a marketing training and consulting academy serving SMEs and startups.',
      vi: 'Phụ trách vận hành chương trình, marketing, trải nghiệm học viên và phối hợp với giảng viên tại học viện đào tạo và tư vấn marketing cho SME và startup.',
    },
  },
  {
    period: null,
    org: { en: 'SME & fashion brands', vi: 'SME & thương hiệu thời trang' },
    role: { en: 'E-commerce consulting', vi: 'Tư vấn thương mại điện tử' },
    detail: {
      en: 'Advises small businesses and fashion labels on selling through e-commerce channels and working with KOCs and affiliates.',
      vi: 'Tư vấn cho doanh nghiệp nhỏ và thương hiệu thời trang về bán hàng qua kênh thương mại điện tử và hợp tác với KOC/affiliate.',
    },
  },
  {
    period: null,
    org: 'Langfarm',
    role: { en: 'Export project: artichoke tea to France', vi: 'Dự án xuất khẩu trà atiso sang Pháp' },
    detail: {
      en: 'A project to bring Langfarm’s artichoke tea, a Da Lat specialty, to consumers in France.',
      vi: 'Dự án đưa trà atiso Langfarm, đặc sản Đà Lạt, đến người tiêu dùng Pháp.',
    },
  },
  {
    period: { en: '2025', vi: '2025' },
    org: 'VTVLive',
    role: { en: 'Market research & content marketing', vi: 'Nghiên cứu thị trường & content marketing' },
    detail: {
      en: 'Contributed to an Indonesia market-entry study for interactive TV technology, alongside content marketing work.',
      vi: 'Tham gia nghiên cứu thâm nhập thị trường Indonesia cho công nghệ truyền hình tương tác, cùng các công việc content marketing.',
    },
  },
  {
    period: null,
    org: 'MC Times',
    role: { en: 'Student media, editorial', vi: 'Truyền thông sinh viên, biên tập' },
    detail: {
      en: 'Early editorial experience in a student media initiative.',
      vi: 'Trải nghiệm biên tập đầu tiên tại một dự án truyền thông sinh viên.',
    },
  },
];

export const education = {
  degree: { en: 'International Business', vi: 'Kinh doanh quốc tế' },
  school: { en: 'Thuongmai University × Université de Rouen Normandie (joint programme)', vi: 'Chương trình liên kết Đại học Thương mại × Université de Rouen Normandie' },
};

export const expertise = {
  en: ['Business operations', 'Marketing strategy', 'E-commerce & marketplaces', 'KOC & affiliate marketing', 'Market research', 'Editorial writing'],
  vi: ['Vận hành doanh nghiệp', 'Chiến lược marketing', 'TMĐT & sàn bán hàng', 'KOC & affiliate marketing', 'Nghiên cứu thị trường', 'Viết & biên tập'],
};
