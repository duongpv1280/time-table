export enum PartOfDay {
  Morning = 1,
  Afternoon,
  Evening
};

export enum DayOfWeek {
  Sunday = 1,
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday
};

export type Subject = {
  id: number;
  code: string;
  label: string;
  description?: string;
};

export type TimeTableItem = {
  id: number;
  dayOfWeek: DayOfWeek;
  partOfDay: PartOfDay;
  classNo: number;
  subjectId?: number;
  subject?: Subject;
  version?: string;
};

export type PreSlot = {
  dayOfWeek: DayOfWeek;
  partOfDay: PartOfDay;
  classNo: number;
}
