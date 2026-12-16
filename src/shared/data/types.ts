export interface SocialLink { label: string; href: string; }
export interface ExperienceItem {
  period: string; role: string; company: string; location: string;
  summary: string; highlights: string[]; stack: string[];
}
export interface Project {
  title: string; period: string; context: string;
  description: string; stack: string[]; featured: boolean;
}
export interface SkillGroup { title: string; items: string[]; }
