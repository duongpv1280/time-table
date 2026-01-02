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

export type PreSlot = {
  dayOfWeek: DayOfWeek;
  partOfDay: PartOfDay;
  classNo: number;
}
