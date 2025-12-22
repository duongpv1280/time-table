export interface Subject {
  code: string;
  label: string;
  description?: string | null;
}

export interface SlotData {
  id?: number;
  dayOfWeek: number;
  partOfDay: number;
  lessonNo: number;
  subjectCode?: string | null;
  subject?: Subject | null;
}