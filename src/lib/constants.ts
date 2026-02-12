import type { Bilingual, NavItem, Statistic, PracticeArea, Professional, Insight, Award } from "@/types";

export const FIRM_NAME: Bilingual = { kr: "정앤김 법률사무소", en: "Jung & Kim Law" };
export const FIRM_TAGLINE: Bilingual = { kr: "법의 깊이로, 세상의 넓이로.", en: "With the depth of law, the breadth of the world." };
export const FIRM_LOGO_TEXT: Bilingual = { kr: "정앤김", en: "정앤김" };

// ── UI Strings ────────────────────────────────────────
export const UI = {
  hero: {
    line1: { kr: "법의 깊이로,", en: "With the depth of law," } as Bilingual,
    line2: { kr: "세상의 넓이로.", en: "the breadth of the world." } as Bilingual,
    // Intentionally cross-language: shows opposite language as subtitle beneath the main heading
    subtitleAlt: { kr: "With the depth of law, the breadth of the world.", en: "법의 깊이로, 세상의 넓이로." } as Bilingual,
    ctaPractice: { kr: "전문분야 보기", en: "Our Practice" } as Bilingual,
    ctaContact: { kr: "상담 예약", en: "Book Consultation" } as Bilingual,
    scroll: { kr: "Scroll", en: "Scroll" } as Bilingual,
  },
  about: {
    sectionTitle: { kr: "소개", en: "About" } as Bilingual,
    sectionSub: { kr: "ABOUT THE FIRM", en: "ABOUT THE FIRM" } as Bilingual,
    heading1: { kr: "법률의 새로운 기준,", en: "Setting a new standard" } as Bilingual,
    heading2: { kr: "정앤김이 만들어 갑니다.", en: "in the practice of law." } as Bilingual,
    p1: {
      kr: "1985년 설립 이래 정앤김 법률사무소는 대한민국 법률 서비스의 새로운 기준을 제시해왔습니다. 기업법무, 소송, 금융, 지식재산 등 모든 법률 분야에서 최고의 전문성을 갖춘 150여 명의 전문가가 한 팀으로 일합니다.",
      en: "Since our founding in 1985, Jung & Kim Law has set new standards in Korean legal services. Over 150 professionals with the highest expertise in corporate law, litigation, finance, and intellectual property work together as one team.",
    } as Bilingual,
    p2: {
      kr: "국내는 물론 글로벌 법률 시장에서 인정받는 정앤김은 고객의 비즈니스를 깊이 이해하고, 법률을 넘어 전략적 파트너로서 함께합니다.",
      en: "Recognized both domestically and in the global legal market, Jung & Kim deeply understands our clients' businesses and serves as a strategic partner beyond legal counsel.",
    } as Bilingual,
    imageAlt: { kr: "정앤김 사무실", en: "Jung & Kim Office" } as Bilingual,
  },
  practice: {
    sectionTitle: { kr: "전문분야", en: "Practice Areas" } as Bilingual,
    sectionSub: { kr: "AREAS OF PRACTICE", en: "AREAS OF PRACTICE" } as Bilingual,
  },
  professionals: {
    sectionTitle: { kr: "구성원", en: "Our Team" } as Bilingual,
    sectionSub: { kr: "OUR PROFESSIONALS", en: "OUR PROFESSIONALS" } as Bilingual,
    quote: { kr: "최고의 결과는 최고의 전문가에게서 나옵니다.", en: "The best results come from the best professionals." } as Bilingual,
    viewAll: { kr: "전체 구성원 보기", en: "View All Members" } as Bilingual,
  },
  insights: {
    sectionTitle: { kr: "인사이트", en: "Insights" } as Bilingual,
    sectionSub: { kr: "INSIGHTS", en: "INSIGHTS" } as Bilingual,
    readMore: { kr: "자세히 보기", en: "Read More" } as Bilingual,
    tabAll: { kr: "전체", en: "All" } as Bilingual,
    tabNewsletter: { kr: "뉴스레터", en: "Newsletter" } as Bilingual,
    tabLegalTrend: { kr: "법률동향", en: "Legal Trend" } as Bilingual,
    tabAward: { kr: "수상/선정", en: "Awards" } as Bilingual,
  },
  awards: {
    sectionTitle: { kr: "수상 및 선정", en: "Awards & Rankings" } as Bilingual,
    sectionSub: { kr: "AWARDS & RANKINGS", en: "AWARDS & RANKINGS" } as Bilingual,
  },
  contact: {
    sectionTitle: { kr: "상담 문의", en: "Contact Us" } as Bilingual,
    sectionSub: { kr: "GET IN TOUCH", en: "GET IN TOUCH" } as Bilingual,
    addressLabel: { kr: "주소", en: "Address" } as Bilingual,
    address: {
      kr: ["서울특별시 강남구 테헤란로 152", "강남파이낸스센터 28층"],
      en: ["152 Teheran-ro, Gangnam-gu", "Gangnam Finance Center 28F, Seoul"],
    },
    contactLabel: { kr: "연락처", en: "Contact" } as Bilingual,
    officeHoursLabel: { kr: "업무시간", en: "Office Hours" } as Bilingual,
    hours: { kr: "평일 09:00 – 18:00", en: "Weekdays 09:00 – 18:00" } as Bilingual,
    hoursNote: { kr: "주말 및 공휴일 휴무", en: "Closed on weekends and holidays" } as Bilingual,
    formName: { kr: "성함", en: "Name" } as Bilingual,
    formNamePlaceholder: { kr: "홍길동", en: "John Doe" } as Bilingual,
    formEmail: { kr: "이메일", en: "Email" } as Bilingual,
    formEmailPlaceholder: { kr: "example@email.com", en: "example@email.com" } as Bilingual,
    formPhone: { kr: "연락처", en: "Phone" } as Bilingual,
    formPhonePlaceholder: { kr: "010-0000-0000", en: "+82-10-0000-0000" } as Bilingual,
    formArea: { kr: "문의 분야", en: "Practice Area" } as Bilingual,
    formAreaPlaceholder: { kr: "선택해 주세요", en: "Please select" } as Bilingual,
    formMessage: { kr: "문의 내용", en: "Message" } as Bilingual,
    formMessagePlaceholder: { kr: "문의 내용을 입력해 주세요.", en: "Please describe your inquiry." } as Bilingual,
    formSubmit: { kr: "상담 신청", en: "Submit Inquiry" } as Bilingual,
  },
  header: {
    menuLabel: { kr: "메뉴", en: "Menu" } as Bilingual,
  },
  footer: {
    practiceAreas: { kr: "전문분야", en: "Practice Areas" } as Bilingual,
    quickLinks: { kr: "바로가기", en: "Quick Links" } as Bilingual,
    contactInfo: { kr: "연락처", en: "Contact" } as Bilingual,
    privacy: { kr: "개인정보처리방침", en: "Privacy Policy" } as Bilingual,
    terms: { kr: "이용약관", en: "Terms of Use" } as Bilingual,
    copyright: { kr: "All rights reserved.", en: "All rights reserved." } as Bilingual,
  },
};

// ── Data ──────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { label: { kr: "전문분야", en: "Practice" }, href: "#practice" },
  { label: { kr: "구성원", en: "Team" }, href: "#professionals" },
  { label: { kr: "인사이트", en: "Insights" }, href: "#insights" },
  { label: { kr: "소개", en: "About" }, href: "#about" },
  { label: { kr: "문의", en: "Contact" }, href: "#contact" },
];

export const STATISTICS: Statistic[] = [
  { value: 40, suffix: "+", label: { kr: "년 전통", en: "Years of Legacy" } },
  { value: 150, suffix: "+", label: { kr: "전문가", en: "Professionals" } },
  { value: 98, suffix: "%", label: { kr: "승소율", en: "Success Rate" } },
  { value: 1, prefix: "#", suffix: "", label: { kr: "시장 평가", en: "Market Rank" } },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "corporate",
    title: { kr: "기업자문", en: "Corporate Advisory" },
    description: { kr: "기업 운영 전반에 관한 법률 자문과 지배구조, 컴플라이언스 전략을 제공합니다.", en: "Comprehensive legal advisory on corporate operations, governance, and compliance strategy." },
  },
  {
    id: "ma",
    title: { kr: "인수합병", en: "Mergers & Acquisitions" },
    description: { kr: "국내외 M&A 거래의 전 과정을 자문하며, 최적의 딜 구조를 설계합니다.", en: "End-to-end advisory on domestic and cross-border M&A transactions." },
  },
  {
    id: "litigation",
    title: { kr: "소송 · 중재", en: "Litigation & Arbitration" },
    description: { kr: "민사, 형사, 행정 소송 및 국제중재에서 탁월한 전략과 결과를 제공합니다.", en: "Superior strategy and outcomes in civil, criminal, administrative litigation and international arbitration." },
  },
  {
    id: "ip",
    title: { kr: "지식재산권", en: "Intellectual Property" },
    description: { kr: "특허, 상표, 저작권의 출원부터 분쟁 해결까지 지식재산 전반을 보호합니다.", en: "Full-spectrum IP protection from prosecution to dispute resolution." },
  },
  {
    id: "realestate",
    title: { kr: "부동산 · 건설", en: "Real Estate & Construction" },
    description: { kr: "대규모 부동산 개발 프로젝트와 건설 관련 법률 자문을 수행합니다.", en: "Legal advisory on large-scale real estate development and construction projects." },
  },
  {
    id: "tax",
    title: { kr: "조세", en: "Tax" },
    description: { kr: "조세 자문, 세무조사 대응, 조세 쟁송에서 최적의 솔루션을 제공합니다.", en: "Optimal solutions in tax advisory, audit defense, and tax litigation." },
  },
  {
    id: "finance",
    title: { kr: "금융 · 자본시장", en: "Finance & Capital Markets" },
    description: { kr: "금융규제 자문, 자본시장 거래, 구조화 금융 전반을 아우릅니다.", en: "Financial regulation, capital markets transactions, and structured finance." },
  },
  {
    id: "labor",
    title: { kr: "노동 · 고용", en: "Labor & Employment" },
    description: { kr: "노동법 자문, 인사 관련 분쟁 해결, 고용 계약 전반을 지원합니다.", en: "Labor law advisory, HR dispute resolution, and employment contract support." },
  },
];

export const PROFESSIONALS: Professional[] = [
  { id: "jung-minho", name: { kr: "정민호", en: "Minho Jung" }, position: { kr: "대표변호사", en: "Managing Partner" }, specialty: { kr: "기업/M&A", en: "Corporate / M&A" }, image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=533&fit=crop&crop=face" },
  { id: "kim-sooyeon", name: { kr: "김수연", en: "Sooyeon Kim" }, position: { kr: "수석파트너", en: "Senior Partner" }, specialty: { kr: "소송·중재", en: "Litigation" }, image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=533&fit=crop&crop=face" },
  { id: "park-jiwon", name: { kr: "박지원", en: "Jiwon Park" }, position: { kr: "파트너", en: "Partner" }, specialty: { kr: "지식재산", en: "Intellectual Property" }, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=533&fit=crop&crop=face" },
  { id: "lee-donghyun", name: { kr: "이동현", en: "Donghyun Lee" }, position: { kr: "파트너", en: "Partner" }, specialty: { kr: "금융", en: "Finance" }, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=533&fit=crop&crop=face" },
  { id: "choi-yerim", name: { kr: "최예림", en: "Yerim Choi" }, position: { kr: "파트너", en: "Partner" }, specialty: { kr: "조세", en: "Tax" }, image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=533&fit=crop&crop=face" },
  { id: "han-seojun", name: { kr: "한서준", en: "Seojun Han" }, position: { kr: "시니어 어소시에이트", en: "Senior Associate" }, specialty: { kr: "부동산", en: "Real Estate" }, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=533&fit=crop&crop=face" },
];

export const INSIGHTS: Insight[] = [
  { id: "insight-1", date: "2026.02.01", category: "legal-trend", categoryLabel: { kr: "법률동향", en: "Legal Trend" }, title: { kr: "AI 시대의 지식재산권 보호: 새로운 법적 프레임워크", en: "IP Protection in the AI Era: A New Legal Framework" }, featured: true },
  { id: "insight-2", date: "2026.01.15", category: "newsletter", categoryLabel: { kr: "뉴스레터", en: "Newsletter" }, title: { kr: "2026년 개정 상법의 주요 내용과 실무 영향", en: "Key Amendments to the 2026 Commercial Act" } },
  { id: "insight-3", date: "2026.01.08", category: "award", categoryLabel: { kr: "수상/선정", en: "Award" }, title: { kr: "Chambers Asia-Pacific 2026 최고 등급 획득", en: "Top-Tier Ranking in Chambers Asia-Pacific 2026" } },
  { id: "insight-4", date: "2025.12.20", category: "newsletter", categoryLabel: { kr: "뉴스레터", en: "Newsletter" }, title: { kr: "ESG 공시 의무화에 따른 기업 대응 전략", en: "Corporate ESG Disclosure Compliance Strategy" } },
];

export const AWARDS: Award[] = [
  { id: "award-1", source: "Chambers Asia-Pacific", year: 2026, ranking: "Band 1", area: { kr: "기업/M&A", en: "Corporate / M&A" }, quote: { kr: "한국 M&A 시장을 선도하는 탁월한 전문성과 실행력", en: "Outstanding expertise and execution leading Korea's M&A market" } },
  { id: "award-2", source: "The Legal 500 Asia Pacific", year: 2026, ranking: "Tier 1", area: { kr: "지식재산", en: "Intellectual Property" }, quote: { kr: "IP 분쟁 해결에서 독보적 위치를 차지하는 최고의 팀", en: "Top team holding an unrivaled position in IP dispute resolution" } },
  { id: "award-3", source: "IFLR1000", year: 2026, ranking: "Tier 1", area: { kr: "금융", en: "Banking & Finance" }, quote: { kr: "복잡한 금융 거래에서 비할 데 없는 전문성 보유", en: "Unparalleled expertise in complex financial transactions" } },
  { id: "award-4", source: "AsiaLaw Profiles", year: 2026, ranking: "Outstanding", area: { kr: "소송", en: "Litigation" }, quote: { kr: "복잡한 소송에서 뛰어난 전략과 결과를 보여주는 팀", en: "A team demonstrating superior strategy and results in complex litigation" } },
];

export const AWARD_LOGOS = [
  "Chambers & Partners",
  "The Legal 500",
  "IFLR1000",
  "AsiaLaw Profiles",
  "ALB (Asian Legal Business)",
  "Benchmark Litigation",
];
