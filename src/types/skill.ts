
export interface Skill {
  id: number;
  name: string;
  category: SkillCategory;
  icon?: string;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Tools"
  | "AI";
