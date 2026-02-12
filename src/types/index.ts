export interface Bilingual {
  kr: string;
  en: string;
}

export interface NavItem {
  label: Bilingual;
  href: string;
}

export interface Statistic {
  value: number;
  prefix?: string;
  suffix: string;
  label: Bilingual;
}

export interface PracticeArea {
  id: string;
  title: Bilingual;
  description: Bilingual;
}

export interface Professional {
  id: string;
  name: Bilingual;
  position: Bilingual;
  specialty: Bilingual;
  image: string;
}

export interface Insight {
  id: string;
  date: string;
  category: "newsletter" | "legal-trend" | "award";
  categoryLabel: Bilingual;
  title: Bilingual;
  featured?: boolean;
}

export interface Award {
  id: string;
  source: string;
  year: number;
  ranking: string;
  area: Bilingual;
  quote: Bilingual;
}
