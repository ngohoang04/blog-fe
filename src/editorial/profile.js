// Facts shown on the About and Projects pages. Source: the author's
// Experience Portfolio (2026). Keep this file the single place to update
// them. Leave a value empty ('' or null) to hide it.
// Returns the value for the current language from a { en, vi } object.
export const pick = (value, language) => (value && typeof value === 'object' && !Array.isArray(value) ? value[language] ?? value.en : value);

export const profile = {
  name: 'Ngô Thị Cúc',
  altName: 'Camille Ngo',
  initials: 'CN',
  // Portrait served from /public. An image saved in Admin → Homepage Images
  // (profile) takes priority over this file.
  photo: '/images/ngo-thi-cuc-portrait.jpg',
  location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
  role: { en: 'Co-founder & COO, Run By Linh', vi: 'Đồng sáng lập & COO, Run By Linh' },
  disciplines: { en: 'International Business · Marketing & Operations · AI & Digital', vi: 'Kinh doanh quốc tế · Marketing & Vận hành · AI & Số hoá' },
  links: {
    email: '',
    linkedin: '',
    instagram: '',
    facebook: '',
  },
};

export const summary = {
  en: 'I co-founded and run operations at Run By Linh, a marketing training and consulting company, and I write about how Vietnamese brands grow, sell and communicate. My work sits where strategy, operations and people meet: finding what can be improved, then building the systems that make it happen.',
  vi: 'Mình là đồng sáng lập và phụ trách vận hành tại Run By Linh, công ty đào tạo và tư vấn marketing, đồng thời viết về cách các thương hiệu Việt tăng trưởng, bán hàng và truyền thông. Công việc của mình nằm ở điểm giao giữa chiến lược, vận hành và con người: nhìn ra điều có thể làm tốt hơn, rồi xây hệ thống để biến nó thành hiện thực.',
};

export const highlights = [
  { value: '1K+', label: { en: 'Students reached at Run By Linh', vi: 'Học viên tiếp cận tại Run By Linh' } },
  { value: '50+', label: { en: 'Events organised and run', vi: 'Sự kiện tổ chức và vận hành' } },
  { value: '10,000+', label: { en: 'Community members managed', vi: 'Thành viên cộng đồng quản lý' } },
  { value: '#1', label: { en: 'Valedictorian of my major, 2025', vi: 'Thủ khoa chuyên ngành, 2025' } },
];

export const experience = [
  {
    period: { en: 'Sep 2024 – present', vi: '09/2024 – nay' },
    org: 'Run By Linh',
    role: { en: 'Co-founder · COO · Account Manager', vi: 'Đồng sáng lập · COO · Account Manager' },
    detail: {
      en: 'Joined as one of the earliest students, then was invited to become Co-founder, COO and shareholder. Responsible for business development, operations and client relationships at a marketing training and consulting company serving students, professionals and business owners.',
      vi: 'Từ một trong những học viên đầu tiên, mình được mời trở thành đồng sáng lập, COO và cổ đông. Phụ trách phát triển kinh doanh, vận hành và quan hệ khách hàng tại công ty đào tạo và tư vấn marketing cho sinh viên, người đi làm và chủ doanh nghiệp.',
    },
    points: {
      en: ['Built and documented SOPs; centralised information and project management', '1K+ students reached, 50+ events, 10+ active learning groups', '60% repeat rate from returning students and clients; 4.9/5 community rating'],
      vi: ['Xây dựng và chuẩn hoá SOP; tập trung thông tin và quản lý dự án', 'Tiếp cận hơn 1.000 học viên, hơn 50 sự kiện, hơn 10 nhóm học tập', 'Tỷ lệ quay lại 60% từ học viên và khách hàng; đánh giá cộng đồng 4,9/5'],
    },
  },
  {
    period: { en: 'Mar – Jun 2025', vi: '03 – 06/2025' },
    org: { en: 'VTVLive · Vietnam Television', vi: 'VTVLive · Đài Truyền hình Việt Nam' },
    role: { en: 'Content Marketing Intern, Digital Service Center', vi: 'Thực tập sinh Content Marketing, Trung tâm Dịch vụ Số' },
    detail: {
      en: 'Created content for Facebook, TikTok and YouTube across livestreaming, eSports and interactive programmes; supported livestreams, media campaigns and KOL collaborations; researched international markets and contributed to market-entry strategies for interactive TV technology.',
      vi: 'Sản xuất nội dung Facebook, TikTok, YouTube cho các chương trình livestream, eSports và truyền hình tương tác; hỗ trợ livestream, chiến dịch truyền thông và hợp tác KOL; nghiên cứu thị trường quốc tế và đóng góp chiến lược thâm nhập thị trường cho công nghệ truyền hình tương tác.',
    },
    points: {
      en: ['Internship evaluation 17/20, the highest in the major'],
      vi: ['Điểm đánh giá thực tập 17/20, cao nhất chuyên ngành'],
    },
  },
  {
    period: { en: 'Oct 2022 – Dec 2025', vi: '10/2022 – 12/2025' },
    org: 'EC Inspride',
    role: { en: 'Remote Marketing & Sales Associate', vi: 'Marketing & Sales (làm việc từ xa)' },
    detail: {
      en: 'Planned and ran seasonal campaigns for a CEFR-standard English centre, created content, advised prospective students through enrolment and reported on campaign performance.',
      vi: 'Lập kế hoạch và triển khai các chiến dịch theo mùa cho trung tâm tiếng Anh chuẩn CEFR, sản xuất nội dung, tư vấn học viên đến khi đăng ký và báo cáo hiệu quả chiến dịch.',
    },
    points: {
      en: ['Managed and grew two Facebook communities with 10,000+ members'],
      vi: ['Quản lý và phát triển hai cộng đồng Facebook với hơn 10.000 thành viên'],
    },
  },
  {
    period: { en: '2023', vi: '2023' },
    org: 'MCTimes',
    role: { en: 'Founder · Chief Editor · Content Lead', vi: 'Sáng lập · Tổng biên tập · Trưởng nhóm nội dung' },
    detail: {
      en: 'Founded a student-led media project on current events, social issues and youth perspectives, with a fact-first editorial process from story selection to publishing.',
      vi: 'Sáng lập dự án truyền thông sinh viên về thời sự, vấn đề xã hội và góc nhìn người trẻ, với quy trình biên tập đặt sự chính xác lên đầu, từ chọn chủ đề đến xuất bản.',
    },
    points: {
      en: ['12 videos, 20K+ peak reach, +52% page growth', '~500 club sign-ups, the highest in the club’s history'],
      vi: ['12 video, lượt tiếp cận cao nhất hơn 20.000, trang tăng trưởng 52%', 'Gần 500 lượt đăng ký CLB, cao nhất trong lịch sử CLB'],
    },
  },
  {
    period: null,
    org: { en: 'Students & small businesses', vi: 'Sinh viên & doanh nghiệp nhỏ' },
    role: { en: 'Mentoring & strategic advisory', vi: 'Mentoring & tư vấn chiến lược' },
    detail: {
      en: 'Mentors students on career direction, university pathways (including linked programmes with France) and interviews, and advises entrepreneurs on marketing, business development, customer strategy and AI-assisted workflows.',
      vi: 'Đồng hành cùng sinh viên về định hướng nghề nghiệp, lộ trình đại học (gồm chương trình liên kết với Pháp) và phỏng vấn; tư vấn cho chủ doanh nghiệp về marketing, phát triển kinh doanh, chiến lược khách hàng và quy trình làm việc với AI.',
    },
    points: {
      en: ['10+ students and young learners mentored'],
      vi: ['Hơn 10 sinh viên và bạn trẻ được hướng dẫn'],
    },
  },
];

// Case studies for the Projects page; the first three also appear on About.
// Photos come from the author's own portfolio.
export const projects = [
  {
    tag: { en: 'Operations · Entrepreneurship', vi: 'Vận hành · Khởi nghiệp' },
    image: '/images/projects/run-by-linh.jpg',
    title: { en: 'Building the operating system for Run By Linh', vi: 'Xây nền tảng vận hành cho Run By Linh' },
    meta: { en: 'Co-founder & COO · 2024 – present', vi: 'Đồng sáng lập & COO · 2024 – nay' },
    challenge: { en: 'Operations were manual, information was scattered across tools, and teams lacked clear workflows and ownership.', vi: 'Vận hành thủ công, thông tin rải rác trên nhiều công cụ, đội ngũ thiếu quy trình và phân công rõ ràng.' },
    work: { en: 'Built and documented SOPs, centralised information and project management, and coordinated cross-team workflows.', vi: 'Xây dựng và chuẩn hoá SOP, tập trung thông tin và quản lý dự án, điều phối quy trình giữa các nhóm.' },
    results: [['1K+', { en: 'students', vi: 'học viên' }], ['60%', { en: 'repeat rate', vi: 'tỷ lệ quay lại' }], ['4.9/5', { en: 'community rating', vi: 'đánh giá' }]],
  },
  {
    tag: { en: 'Media · Content', vi: 'Truyền thông · Nội dung' },
    image: '/images/projects/mctimes.jpg',
    title: { en: 'MCTimes: from finding a story to telling it well', vi: 'MCTimes: từ tìm câu chuyện đến kể cho hay' },
    meta: { en: 'Founder & Chief Editor · 2023', vi: 'Sáng lập & Tổng biên tập · 2023' },
    challenge: { en: 'Make student media people actually watch, without giving up accuracy.', vi: 'Làm truyền thông sinh viên mà người xem thật sự quan tâm, nhưng vẫn giữ sự chính xác.' },
    work: { en: 'Set up a six-step production framework (story selection, research, script, production, two-person editorial review, publish and track) and led the content team.', vi: 'Thiết lập quy trình sản xuất sáu bước (chọn chủ đề, nghiên cứu, kịch bản, sản xuất, duyệt nội dung hai lớp, đăng và theo dõi) và dẫn dắt nhóm nội dung.' },
    results: [['20K+', { en: 'peak reach', vi: 'tiếp cận cao nhất' }], ['+52%', { en: 'page growth', vi: 'tăng trưởng trang' }], ['~500', { en: 'club sign-ups', vi: 'đăng ký CLB' }]],
  },
  {
    tag: { en: 'Market entry · Strategy', vi: 'Thâm nhập thị trường · Chiến lược' },
    image: '/images/projects/langfarm.jpg',
    title: { en: 'L’Angfarm artichoke tea: a French market-entry strategy', vi: 'Trà atiso L’Angfarm: chiến lược thâm nhập thị trường Pháp' },
    meta: { en: 'Team leader · Academic project with Université de Rouen Normandie · 2024', vi: 'Trưởng nhóm · Dự án học thuật cùng Université de Rouen Normandie · 2024' },
    challenge: { en: 'Develop a hypothetical export strategy for a Vietnamese herbal tea in France.', vi: 'Xây dựng chiến lược xuất khẩu giả định cho một sản phẩm trà thảo mộc Việt sang Pháp.' },
    work: { en: 'Defined the scope and research question, then guided the team from PESTEL and consumer research to TAM/SAM/SOM sizing, competitor analysis, SWOT and a 4P plan.', vi: 'Xác định phạm vi và câu hỏi nghiên cứu, dẫn dắt nhóm từ PESTEL và nghiên cứu người tiêu dùng đến ước tính TAM/SAM/SOM, phân tích đối thủ, SWOT và kế hoạch 4P.' },
    results: [['15.5/20', { en: 'highest score in class', vi: 'điểm cao nhất lớp' }]],
  },
  {
    tag: { en: 'Media · Market research', vi: 'Truyền thông · Nghiên cứu thị trường' },
    image: '/images/projects/vtvlive.jpg',
    title: { en: 'VTVLive: content and international market research', vi: 'VTVLive: nội dung và nghiên cứu thị trường quốc tế' },
    meta: { en: 'Content Marketing Intern · Mar – Jun 2025', vi: 'Thực tập sinh Content Marketing · 03 – 06/2025' },
    challenge: { en: 'Bring classroom knowledge into a national media organisation with real audiences and expectations.', vi: 'Đưa kiến thức trên lớp vào một tổ chức truyền thông quốc gia với khán giả và kỳ vọng thực tế.' },
    work: { en: 'Content for livestreaming, eSports and interactive programmes; livestream and KOL campaign support; research on user behaviour and potential international markets for interactive TV technology.', vi: 'Nội dung cho livestream, eSports và chương trình tương tác; hỗ trợ livestream và chiến dịch KOL; nghiên cứu hành vi người dùng và thị trường quốc tế tiềm năng cho công nghệ truyền hình tương tác.' },
    results: [['17/20', { en: 'highest in the major', vi: 'cao nhất chuyên ngành' }]],
  },
  {
    tag: { en: 'Strategic advisory', vi: 'Tư vấn chiến lược' },
    title: { en: 'Two business cases (anonymised)', vi: 'Hai tình huống tư vấn (ẩn danh)' },
    meta: { en: 'Business coaching · Selected cases', vi: 'Coaching doanh nghiệp · Tình huống tiêu biểu' },
    challenge: { en: 'A multi-location entertainment business with a three-person marketing team; a health and wellness group spanning pharmacy, services, education and franchising.', vi: 'Một doanh nghiệp giải trí nhiều địa điểm với đội marketing ba người; một hệ sinh thái sức khoẻ gồm nhà thuốc, dịch vụ, đào tạo và nhượng quyền.' },
    work: { en: 'Restructured team roles and aligned marketing with sales KPIs; mapped brand roles and customer journeys so limited resources went where they had the most impact.', vi: 'Tái cấu trúc vai trò đội ngũ, gắn marketing với KPI bán hàng; xác định vai trò từng thương hiệu và hành trình khách hàng để nguồn lực hạn chế đặt đúng chỗ.' },
    results: [],
  },
  {
    tag: { en: 'Academic', vi: 'Học thuật' },
    image: '/images/projects/class-projects.jpg',
    title: { en: 'Class projects, usually as team leader', vi: 'Dự án trên lớp, thường ở vai trò trưởng nhóm' },
    meta: { en: 'Thuongmai University × Université de Rouen Normandie', vi: 'Đại học Thương mại × Université de Rouen Normandie' },
    challenge: { en: 'Economic and import–export analysis (Vietnam–China), a zero-waste candle brand, new product development, market entry and local marketing, a consumer behaviour survey, and HR management at Samsung.', vi: 'Phân tích kinh tế và xuất nhập khẩu (Việt Nam – Trung Quốc), thương hiệu nến zero-waste, phát triển sản phẩm mới, thâm nhập và marketing địa phương, khảo sát hành vi người tiêu dùng, quản trị nhân sự tại Samsung.' },
    work: null,
    results: [['6', { en: 'highlighted projects', vi: 'dự án tiêu biểu' }], ['10+', { en: 'more across subjects', vi: 'dự án khác' }]],
  },
];

export const education = {
  degree: { en: 'Bachelor’s in International Business, 2025', vi: 'Cử nhân Kinh doanh quốc tế, 2025' },
  school: { en: 'Thuongmai University × Université de Rouen Normandie (France), joint programme · Major: International Trade Negotiation', vi: 'Chương trình liên kết Đại học Thương mại × Université de Rouen Normandie (Pháp) · Chuyên ngành: Đàm phán thương mại quốc tế' },
  honours: {
    en: ['Valedictorian: highest graduating result in the major, 16.395/20', 'The only graduate in the major that year awarded the French “Très Bien” classification', 'Internship thesis defence 17/20, highest in the cohort', 'Administrative class representative'],
    vi: ['Thủ khoa: kết quả tốt nghiệp cao nhất chuyên ngành, 16,395/20', 'Sinh viên duy nhất của chuyên ngành năm đó đạt xếp loại “Très Bien” của Pháp', 'Bảo vệ khoá luận thực tập 17/20, cao nhất khoá', 'Lớp trưởng'],
  },
};

export const certificates = {
  en: ['AI & Digital Transformation in Government · University of Oxford · UNESCO', 'Project Management Fundamentals · 2026', 'Recognition for Outstanding Project Quality · MCTimes', '2nd Prize, Provincial Science & Engineering Competition · Thai Binh, 2018', 'Reading Culture Ambassador · Consolation Prize, Thai Binh, 2022'],
  vi: ['AI & Digital Transformation in Government · Đại học Oxford · UNESCO', 'Project Management Fundamentals · 2026', 'Ghi nhận chất lượng dự án xuất sắc · MCTimes', 'Giải Nhì Cuộc thi Khoa học kỹ thuật cấp tỉnh · Thái Bình, 2018', 'Đại sứ Văn hoá đọc · Giải Khuyến khích tỉnh Thái Bình, 2022'],
};

export const expertise = {
  en: ['Business operations & SOPs', 'Marketing strategy & campaigns', 'Community building', 'Content & video production', 'Market research & market entry', 'Mentoring & business advisory', 'AI tools & workflows'],
  vi: ['Vận hành & SOP', 'Chiến lược marketing & chiến dịch', 'Xây dựng cộng đồng', 'Sản xuất nội dung & video', 'Nghiên cứu & thâm nhập thị trường', 'Mentoring & tư vấn doanh nghiệp', 'Công cụ AI & quy trình'],
};
