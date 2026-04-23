export interface Hole {
  hole: number;
  par: number;
  yardage_championship: number;
  yardage_regular: number;
  name: string | null;
  tee_shot: string;
  approach: string;
  green: string;
  miss_zones: string[];
  safe_zones: string[];
  wind_note: string;
  amateur_mistake: string;
  caddie_secret: string;
  image_prompt: string;
}

export interface Course {
  course: string;
  location: string;
  designer: string;
  par: number;
  holes: Hole[];
}
