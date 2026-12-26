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
  // Photo shown under Expertise on About. Set to null to hide it.
  // Certificates collage shown under Certificates & recognition on About.
  certificatesImage: {
    src: '/images/certificates-recognition.jpg',
    caption: { en: 'From my Experience Portfolio (2026). Personal details blurred.', vi: 'Trích Experience Portfolio (2026). Thông tin cá nhân đã làm mờ.' },
  },
  sidePhoto: {
    src: '/images/ngo-thi-cuc-graduation.jpg',
    caption: { en: 'Graduation, International Joint Training Programme, Thuongmai University, November 2025. Photo: personal archive', vi: 'Lễ tốt nghiệp Chương trình đào tạo liên kết quốc tế, Đại học Thương mại, tháng 11/2025. Ảnh: tư liệu cá nhân' },
  },
  location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
  role: { en: 'Co-founder & COO, Run By Linh', vi: 'Đồng sáng lập & COO, Run By Linh' },
  disciplines: { en: 'International Business · Marketing & Operations · AI & Digital', vi: 'Kinh doanh quốc tế · Marketing & Vận hành · AI & Số hoá' },
  links: {
    email: 'ngocuc.mail@gmail.com',
    phone: '0988964235',
    linkedin: '',
    instagram: '',
    facebook: 'https://www.facebook.com/share/183WqknAvd/',
  },
};

export const summary = {
  en: 'I co-founded and run operations at Run By Linh, a marketing training and consulting company, and I write about how Vietnamese brands grow, sell and communicate. My work sits where strategy, operations and people meet: finding what can be improved, then building the systems that make it happen.',
  vi: 'Mình là đồng sáng lập và phụ trách vận hành tại Run By Linh, công ty đào tạo và tư vấn marketing, đồng thời viết về cách các thương hiệu Việt tăng trưởng, bán hàng và truyền thông. Công việc của mình nằm ở điểm giao giữa chiến lược, vận hành và con người: nhìn ra điều có thể làm tốt hơn, rồi xây hệ thống để biến nó thành hiện thực.',
};

export const highlights = [
  { value: '2,000+', label: { en: 'Learners trained at Run By Linh', vi: 'Học viên đã đào tạo tại Run By Linh' } },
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
      en: ['Built and documented SOPs; centralised information and project management', '2,000+ learners trained, 50+ events, 10+ active learning groups', '60% repeat rate from returning students and clients; 4.9/5 community rating'],
      vi: ['Xây dựng và chuẩn hoá SOP; tập trung thông tin và quản lý dự án', 'Đào tạo hơn 2.000 học viên, hơn 50 sự kiện, hơn 10 nhóm học tập', 'Tỷ lệ quay lại 60% từ học viên và khách hàng; đánh giá cộng đồng 4,9/5'],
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
      en: ['Managed and created content for 2 Facebook communities with 10,000+ members'],
      vi: ['Quản lý và lên nội dung cho 2 cộng đồng Facebook với hơn 10.000 thành viên'],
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
    period: { en: '2023', vi: '2023' },
    org: 'MCTimes',
    role: { en: 'Founder · Chief Editor · Content Lead', vi: 'Sáng lập · Tổng biên tập · Trưởng nhóm nội dung' },
    detail: {
      en: 'Founded a student-led media project on current events, social issues and youth perspectives, with a fact-first editorial process from story selection to publishing.',
      vi: 'Sáng lập dự án truyền thông sinh viên về thời sự, vấn đề xã hội và góc nhìn người trẻ, với quy trình biên tập đặt sự chính xác lên đầu, từ chọn chủ đề đến xuất bản.',
    },
    points: {
      en: ['11 videos, 20K+ peak reach, +52% page growth', '~500 club sign-ups, the highest in the club’s history'],
      vi: ['11 video, lượt tiếp cận cao nhất hơn 20.000, trang tăng trưởng 52%', 'Gần 500 lượt đăng ký CLB, cao nhất trong lịch sử CLB'],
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
      en: ['10+ students and young learners mentored', '10+ business coaching and advisory engagements'],
      vi: ['Hơn 10 sinh viên và bạn trẻ được hướng dẫn', 'Hơn 10 dự án coaching và tư vấn cho doanh nghiệp'],
    },
  },
];

// Case studies for the Projects page; the first three also appear on About.
// Photos come from the author's own portfolio.
export const projects = [
  {
    tag: { en: 'Operations · Entrepreneurship', vi: 'Vận hành · Khởi nghiệp' },
    slug: 'run-by-linh',
    heroPosition: 'center 72%',
    image: '/images/projects/run-by-linh.jpg',
    title: { en: 'Building the operating system for Run By Linh', vi: 'Xây nền tảng vận hành cho Run By Linh' },
    meta: { en: 'Co-founder & COO · 2024 – present', vi: 'Đồng sáng lập & COO · 2024 – nay' },
    challenge: { en: 'Operations were manual, information was scattered across tools, and teams lacked clear workflows and ownership.', vi: 'Vận hành thủ công, thông tin rải rác trên nhiều công cụ, đội ngũ thiếu quy trình và phân công rõ ràng.' },
    work: { en: 'Built and documented SOPs, centralised information and project management, and coordinated cross-team workflows.', vi: 'Xây dựng và chuẩn hoá SOP, tập trung thông tin và quản lý dự án, điều phối quy trình giữa các nhóm.' },
    results: [['2,000+', { en: 'learners trained', vi: 'học viên đã đào tạo' }], ['60%', { en: 'repeat rate', vi: 'tỷ lệ quay lại' }], ['4.9/5', { en: 'community rating', vi: 'đánh giá' }]],
  },
  {
    tag: { en: 'Media · Content', vi: 'Truyền thông · Nội dung' },
    slug: 'mctimes',
    heroPosition: 'center 45%',
    image: '/images/projects/mctimes.jpg',
    title: { en: 'MCTimes: from finding a story to telling it well', vi: 'MCTimes: từ tìm câu chuyện đến kể cho hay' },
    meta: { en: 'Founder, Project Leader & Host · Oct 2023 – Feb 2024', vi: 'Sáng lập, trưởng dự án & MC · 10/2023 – 02/2024' },
    challenge: { en: 'Make student media people actually watch, without giving up accuracy.', vi: 'Làm truyền thông sinh viên mà người xem thật sự quan tâm, nhưng vẫn giữ sự chính xác.' },
    work: { en: 'Set up a six-step production framework (story selection, research, script, production, two-person editorial review, publish and track) and led the content team.', vi: 'Thiết lập quy trình sản xuất sáu bước (chọn chủ đề, nghiên cứu, kịch bản, sản xuất, duyệt nội dung hai lớp, đăng và theo dõi) và dẫn dắt nhóm nội dung.' },
    results: [['20K+', { en: 'peak reach', vi: 'tiếp cận cao nhất' }], ['+52%', { en: 'page growth', vi: 'tăng trưởng trang' }], ['~500', { en: 'club sign-ups', vi: 'đăng ký CLB' }]],
  },
  {
    tag: { en: 'Market entry · Strategy', vi: 'Thâm nhập thị trường · Chiến lược' },
    slug: 'langfarm',
    heroPosition: 'center 78%',
    image: '/images/projects/langfarm.jpg',
    title: { en: 'L’Angfarm artichoke tea: a French market-entry strategy', vi: 'Trà atiso L’Angfarm: chiến lược thâm nhập thị trường Pháp' },
    meta: { en: 'Team leader · Academic project with Université de Rouen Normandie · 2024', vi: 'Trưởng nhóm · Dự án học thuật cùng Université de Rouen Normandie · 2024' },
    challenge: { en: 'Develop a hypothetical export strategy for a Vietnamese herbal tea in France.', vi: 'Xây dựng chiến lược xuất khẩu giả định cho một sản phẩm trà thảo mộc Việt sang Pháp.' },
    work: { en: 'Defined the scope and research question, then guided the team from PESTEL and consumer research to TAM/SAM/SOM sizing, competitor analysis, SWOT and a 4P plan.', vi: 'Xác định phạm vi và câu hỏi nghiên cứu, dẫn dắt nhóm từ PESTEL và nghiên cứu người tiêu dùng đến ước tính TAM/SAM/SOM, phân tích đối thủ, SWOT và kế hoạch 4P.' },
    results: [['15.5/20', { en: 'highest score in class', vi: 'điểm cao nhất lớp' }]],
  },
  {
    tag: { en: 'Media · Market research', vi: 'Truyền thông · Nghiên cứu thị trường' },
    slug: 'vtvlive',
    heroPosition: '15% 50%',
    image: '/images/projects/vtvlive.jpg',
    title: { en: 'VTVLive: content and international market research', vi: 'VTVLive: nội dung và nghiên cứu thị trường quốc tế' },
    meta: { en: 'Content Marketing Intern · Mar – Jun 2025', vi: 'Thực tập sinh Content Marketing · 03 – 06/2025' },
    challenge: { en: 'Bring classroom knowledge into a national media organisation with real audiences and expectations.', vi: 'Đưa kiến thức trên lớp vào một tổ chức truyền thông quốc gia với khán giả và kỳ vọng thực tế.' },
    work: { en: 'Content for livestreaming, eSports and interactive programmes; livestream and KOL campaign support; research on user behaviour and potential international markets for interactive TV technology.', vi: 'Nội dung cho livestream, eSports và chương trình tương tác; hỗ trợ livestream và chiến dịch KOL; nghiên cứu hành vi người dùng và thị trường quốc tế tiềm năng cho công nghệ truyền hình tương tác.' },
    results: [['17/20', { en: 'highest in the major', vi: 'cao nhất chuyên ngành' }]],
  },
  {
    tag: { en: 'Marketing · Sales · Community', vi: 'Marketing · Bán hàng · Cộng đồng' },
    slug: 'ec-inspride',
    image: '/images/projects/ec-inspride.jpg',
    title: { en: 'EC Inspride: three years across the full funnel', vi: 'EC Inspride: ba năm đi trọn phễu khách hàng' },
    meta: { en: 'Remote Marketing & Sales Associate · Oct 2022 – Dec 2025', vi: 'Marketing & Sales (làm việc từ xa) · 10/2022 – 12/2025' },
    challenge: { en: 'Help a CEFR-standard English centre reach students and working professionals online, then turn their interest into enrolments.', vi: 'Giúp một trung tâm tiếng Anh chuẩn CEFR tiếp cận học sinh, sinh viên và người đi làm trên mạng, rồi biến sự quan tâm thành đăng ký học.' },
    work: { en: 'Planned seasonal campaigns, created content, managed and wrote for 2 Facebook communities, advised prospective students through enrolment and reported on what worked.', vi: 'Lên kế hoạch chiến dịch theo mùa, sản xuất nội dung, quản lý và lên bài cho 2 cộng đồng Facebook, tư vấn học viên đến khi đăng ký và báo cáo hiệu quả.' },
    results: [['10,000+', { en: 'community members', vi: 'thành viên cộng đồng' }], ['2', { en: 'Facebook communities', vi: 'cộng đồng Facebook' }], ['3+ yrs', { en: 'marketing & sales', vi: 'marketing & bán hàng' }]],
  },
  {
    slug: 'advisory',
    tag: { en: 'Strategic advisory', vi: 'Tư vấn chiến lược' },
    title: { en: 'Business advisory: 10+ engagements', vi: 'Tư vấn doanh nghiệp: hơn 10 dự án' },
    meta: { en: 'Business coaching & strategic advisory · 4 featured cases, anonymised', vi: 'Coaching & tư vấn chiến lược · 4 tình huống tiêu biểu, đã ẩn danh' },
    challenge: { en: 'A multi-location entertainment business with a three-person marketing team; a health and wellness group spanning pharmacy, services, education and franchising; a dating and chat platform with more growth plans than evidence; a fashion brand that could not see where its ads led.', vi: 'Một doanh nghiệp giải trí nhiều địa điểm với đội marketing ba người; một hệ sinh thái sức khoẻ gồm nhà thuốc, dịch vụ, đào tạo và nhượng quyền; một nền tảng hẹn hò, trò chuyện có nhiều kế hoạch tăng trưởng hơn dữ liệu chứng minh; một thương hiệu thời trang không đo được quảng cáo dẫn khách đi đâu.' },
    work: { en: 'Restructured team roles and aligned marketing with sales KPIs; mapped brand roles and customer journeys so limited resources went where they had the most impact.', vi: 'Tái cấu trúc vai trò đội ngũ, gắn marketing với KPI bán hàng; xác định vai trò từng thương hiệu và hành trình khách hàng để nguồn lực hạn chế đặt đúng chỗ.' },
    results: [['10+', { en: 'advisory engagements', vi: 'doanh nghiệp đã tư vấn' }]],
  },
];

export const education = {
  degree: { en: 'Bachelor’s in International Business, 2025', vi: 'Cử nhân Kinh doanh quốc tế, 2025' },
  school: { en: 'Thuongmai University × Université de Rouen Normandie (France), joint programme · Major: International Trade Negotiation', vi: 'Chương trình liên kết Đại học Thương mại × Université de Rouen Normandie (Pháp) · Chuyên ngành: Đàm phán thương mại quốc tế' },
  honours: {
    en: ['Valedictorian: highest graduating result in the major, 16.395/20 (GPA 3.809/4.00)', 'The only graduate in the major that year awarded the French “Très Bien” classification', 'Internship thesis defence 17/20, highest in the cohort', 'Administrative class representative'],
    vi: ['Thủ khoa: kết quả tốt nghiệp cao nhất chuyên ngành, 16,395/20 (GPA 3,809/4,00)', 'Sinh viên duy nhất của chuyên ngành năm đó đạt xếp loại “Très Bien” của Pháp', 'Bảo vệ khoá luận thực tập 17/20, cao nhất khoá', 'Lớp trưởng'],
  },
};

export const research = {
  en: ['Digital transformation in Hanoi SMEs, a survey of 742 firms · Co-author · Tạp chí Kinh tế - Tài chính, August 2026', 'Why out-of-province students switch to electric motorbikes, a survey of 245 students · First author · Tạp chí Kinh tế - Tài chính, September 2026', 'Digital communication and creative goods exports in ASEAN+3, 13 countries, 2005–2024 · Co-author · Tạp chí Kinh tế - Tài chính, November 2026'],
  vi: ['Chuyển đổi số ở doanh nghiệp nhỏ và vừa tại Hà Nội, khảo sát 742 doanh nghiệp · Đồng tác giả · Tạp chí Kinh tế - Tài chính, 8/2026', 'Vì sao sinh viên ngoại tỉnh chuyển sang xe máy điện, khảo sát 245 sinh viên · Tác giả chính · Tạp chí Kinh tế - Tài chính, 9/2026', 'Truyền thông số và xuất khẩu hàng hoá sáng tạo ở ASEAN+3, 13 quốc gia, 2005–2024 · Đồng tác giả · Tạp chí Kinh tế - Tài chính, 11/2026'],
};

export const certificates = {
  en: ['AI & Digital Transformation in Government · University of Oxford · UNESCO', 'Project Management Fundamentals · 2026', 'Award for excellence in project execution and quality of the MCTimes project · MCT Club (MC Club, Thuongmai University)', '2nd Prize, Provincial Science & Engineering Competition · Thai Binh, 2018', 'Reading Culture Ambassador · Consolation Prize, Thai Binh, 2022'],
  vi: ['AI & Digital Transformation in Government · Đại học Oxford · UNESCO', 'Project Management Fundamentals · 2026', 'Ghi nhận xuất sắc về triển khai và chất lượng dự án MCTimes · CLB MCT (CLB MC, Đại học Thương mại)', 'Giải Nhì Cuộc thi Khoa học kỹ thuật cấp tỉnh · Thái Bình, 2018', 'Đại sứ Văn hoá đọc · Giải Khuyến khích tỉnh Thái Bình, 2022'],
};

export const expertise = {
  en: ['Business operations & SOPs', 'Marketing strategy & campaigns', 'Community building', 'Content & video production', 'Market research & market entry', 'Mentoring & business advisory', 'AI tools & workflows'],
  vi: ['Vận hành & SOP', 'Chiến lược marketing & chiến dịch', 'Xây dựng cộng đồng', 'Sản xuất nội dung & video', 'Nghiên cứu & thâm nhập thị trường', 'Mentoring & tư vấn doanh nghiệp', 'Công cụ AI & quy trình'],
};

// Smaller academic projects, shown at the end of the Projects page. Slide
// covers come from the author's own decks.
export const smallProjects = [
  {
    image: '/images/projects/international-economy.jpg',
    course: { en: 'International Business · 2024–25', vi: 'Kinh doanh quốc tế · 2024–25' },
    title: { en: 'International Economy: Vietnam vs China', vi: 'Kinh tế quốc tế: Việt Nam và Trung Quốc' },
    lead: true,
    question: { en: 'How do Vietnam and China compare as trading economies?', vi: 'Việt Nam và Trung Quốc khác nhau thế nào khi là hai nền kinh tế thương mại?' },
    approach: { en: 'Compared GDP and PPP, openness by sector since 2000, terms of trade, and the make-up and concentration of exports and imports, using WITS data.', vi: 'So sánh GDP, PPP, độ mở theo ngành từ năm 2000, tỷ lệ trao đổi thương mại, cơ cấu và mức tập trung xuất nhập khẩu, dựa trên dữ liệu WITS.' },
    finding: { en: 'Vietnam’s exports lean on a few partners (three take half of export value); China’s are more diversified, which cushions it against shocks.', vi: 'Xuất khẩu của Việt Nam phụ thuộc vào ít đối tác (ba đối tác chiếm một nửa giá trị); Trung Quốc đa dạng hơn nên chống chịu cú sốc tốt hơn.' },
  },
  {
    image: '/images/projects/relight-candles.jpg',
    course: { en: 'Sustainable product · International Business', vi: 'Sản phẩm bền vững · Kinh doanh quốc tế' },
    title: { en: 'ReLight Candles: the zero-waste shop', vi: 'ReLight Candles: cửa hàng zero-waste' },
    lead: true,
    question: { en: 'Can used cooking oil, a costly waste in Europe, become a product people want?', vi: 'Dầu ăn đã qua sử dụng, một loại rác thải tốn kém ở châu Âu, có thể thành sản phẩm người ta muốn mua không?' },
    approach: { en: 'Built a pitch for scented candles made from recycled oil: collection bins with a points incentive, France as the first market, then the UK and Spain.', vi: 'Xây dựng bài pitch cho nến thơm làm từ dầu tái chế: thùng thu gom kèm tích điểm, Pháp là thị trường đầu tiên, sau đó Anh và Tây Ban Nha.' },
    finding: { en: 'A full investor pitch with business model, fundraising plan and four-phase scaling timeline.', vi: 'Bộ pitch hoàn chỉnh cho nhà đầu tư: mô hình kinh doanh, kế hoạch gọi vốn và lộ trình mở rộng bốn giai đoạn.' },
  },
  {
    image: '/images/projects/gluex.jpg',
    course: { en: 'New product development · Marketing Strategy · 2024', vi: 'Phát triển sản phẩm mới · Chiến lược marketing · 2024' },
    title: { en: 'Glue X: launching a luxury men’s fragrance', vi: 'Glue X: ra mắt nước hoa nam cao cấp' },
    question: { en: 'Where and how should a new luxury men’s fragrance launch?', vi: 'Một dòng nước hoa nam cao cấp mới nên ra mắt ở đâu và như thế nào?' },
    approach: { en: 'Compared luxury fragrance use among men in the Philippines, Singapore and Taiwan, then wrote the creative brief and integrated campaign for men aged 25–45.', vi: 'So sánh mức dùng nước hoa cao cấp của nam giới ở Philippines, Singapore và Đài Loan, rồi viết creative brief và chiến dịch tích hợp cho nam 25–45 tuổi.' },
    finding: { en: 'A launch plan around “Ignite Your Presence”: events, direct marketing, PR, viral video and an influencer partnership.', vi: 'Kế hoạch ra mắt quanh thông điệp “Ignite Your Presence”: sự kiện, marketing trực tiếp, PR, video viral và hợp tác influencer.' },
  },
  {
    image: '/images/projects/gaming-market-entry.jpg',
    course: { en: 'Market entry · Marketing Management', vi: 'Thâm nhập thị trường · Quản trị marketing' },
    title: { en: 'Gaming accessories: Vietnam or Thailand first?', vi: 'Phụ kiện gaming: Việt Nam hay Thái Lan trước?' },
    question: { en: 'Which market should a gaming-accessory brand enter first, and how should it sell there?', vi: 'Thương hiệu phụ kiện gaming nên vào thị trường nào trước, và bán ở đó ra sao?' },
    approach: { en: 'Compared ad channels, payment habits (e-wallets lead in Vietnam, bank transfer in Thailand), delivery expectations and competition in each market.', vi: 'So sánh kênh quảng cáo, thói quen thanh toán (ví điện tử dẫn đầu ở Việt Nam, chuyển khoản ở Thái Lan), kỳ vọng giao hàng và mức cạnh tranh ở mỗi nước.' },
    finding: { en: 'Recommended Thailand first for game controllers: fewer competitors as the console segment shrinks, while gaming overall keeps growing.', vi: 'Đề xuất vào Thái Lan trước với tay cầm chơi game: ít đối thủ hơn khi mảng console thu hẹp, trong khi gaming nói chung vẫn tăng.' },
  },
  {
    image: '/images/projects/survey-report.jpg',
    course: { en: 'Data & consumer behaviour · 2024', vi: 'Dữ liệu & hành vi người tiêu dùng · 2024' },
    title: { en: 'School bus service: a parent satisfaction survey', vi: 'Dịch vụ xe đưa đón: khảo sát mức hài lòng của phụ huynh' },
    question: { en: 'What do parents think of a school bus service, and where should it improve first?', vi: 'Phụ huynh đánh giá dịch vụ xe đưa đón ra sao, và nên cải thiện điểm nào trước?' },
    approach: { en: 'Surveyed 41 parents on safety, punctuality, communication, routes and the no-eating rule, then broke results down by family size.', vi: 'Khảo sát 41 phụ huynh về an toàn, đúng giờ, giao tiếp, lộ trình và quy định không ăn trên xe, rồi phân tích theo số con trong gia đình.' },
    finding: { en: '41.5% of parents reported problems with staff communication and the same share with routes. Recommended real-time GPS updates, staff training and route changes.', vi: '41,5% phụ huynh gặp vấn đề về giao tiếp của nhân viên và cũng chừng ấy về lộ trình. Đề xuất cập nhật GPS theo thời gian thực, đào tạo nhân viên và điều chỉnh tuyến.' },
  },
  {
    image: '/images/projects/samsung-hr.jpg',
    course: { en: 'Human resource management · Strategic Management', vi: 'Quản trị nhân lực · Quản trị chiến lược' },
    title: { en: 'How Samsung Vietnam recruits', vi: 'Samsung Việt Nam tuyển dụng như thế nào' },
    question: { en: 'What makes Samsung’s recruitment work at scale, and where does it fall short?', vi: 'Điều gì giúp Samsung tuyển dụng hiệu quả ở quy mô lớn, và họ còn hạn chế ở đâu?' },
    approach: { en: 'Mapped the process from application and the GSAT aptitude test to interviews, health checks and training, then weighed its strengths and limits.', vi: 'Mô tả quy trình từ nộp hồ sơ, bài thi năng lực GSAT đến phỏng vấn, khám sức khoẻ và đào tạo, rồi đánh giá điểm mạnh và hạn chế.' },
    finding: { en: 'A strong employer brand and transparent process, held back by a long, rigid screening; proposed vocational partnerships and deeper training.', vi: 'Thương hiệu nhà tuyển dụng mạnh, quy trình minh bạch, nhưng sàng lọc dài và cứng nhắc; đề xuất liên kết đào tạo nghề và chương trình đào tạo sâu hơn.' },
  },
];
