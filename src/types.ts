export interface ExerciseStep {
  title: string;
  description: string;
  tip?: string;
}

export interface CreativeExercise {
  id: string;
  emotionId: string;
  name: string;
  objective: string;
  materials: string[];
  estimatedTime: number; // in minutes
  intensity: 'suave' | 'medio' | 'profundo';
  steps: ExerciseStep[];
  reflectionQuestions?: string[];
  closingMessage?: string;
}

export interface EmotionItem {
  id: string;
  name: string;
  description: string;
  colorClass: string; // Tailwind bg color class
  textClass: string;  // Tailwind text color class
  borderClass: string; // Tailwind border class
  hoverClass: string;  // Tailwind hover class
  gradientFrom: string; // Tailwind gradient starting color
  gradientTo: string;   // Tailwind gradient ending color
  iconName: string;   // Lucide icon key
}

export interface JournalEntry {
  id: string;
  emotionId: string;
  emotionName: string;
  exerciseName: string;
  intensityBefore: number;
  intensityAfter: number;
  note: string;
  drawingDataUrl?: string; // Base64 data of digital drawing, if any
  date: string; // ISO String
}

export interface SOSActivity {
  id: string;
  name: string;
  description: string;
  duration: string;
  type: 'colorear' | 'enojo' | 'calma' | 'descarga';
  instructions: string[];
}

export interface FamilyActivity {
  id: string;
  title: string;
  context: 'casa' | 'aula' | 'grupo';
  audience: string;
  target: string;
  materials: string[];
  description: string;
  steps: string[];
  tipForAdults: string;
}
