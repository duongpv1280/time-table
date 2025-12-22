import { Slot } from "@/components/slot";
import { SlotData } from "@/types";

const DAY_LABELS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

interface DayOfWeekProps {
  dayId: number;
  data: SlotData[];
}

export const DayOfWeek = ({ dayId, data }: DayOfWeekProps) => {
  // Hàm helper để tìm slot cụ thể hoặc trả về empty
  const getSlot = (part: number, lesson: number) => 
    data.find(s => s.dayOfWeek === dayId && s.partOfDay === part && s.lessonNo === lesson);

  return (
    <div className="flex flex-col gap-2 w-full min-w-[120px]">
      <div className="border-2 border-black p-2 text-center font-bold bg-gray-50 uppercase">
        {DAY_LABELS[dayId]}
      </div>
      
      {/* Sáng: 5 slots */}
      <div className="flex flex-col gap-1 border-x p-1">
        {[1, 2, 3, 4, 5].map(num => (
          <Slot key={`am-${num}`} slot={getSlot(0, num)} />
        ))}
      </div>

      <div className="h-4 border-x" /> {/* Khoảng cách giữa sáng và chiều */}

      {/* Chiều: 4 slots */}
      <div className="flex flex-col gap-1 border-x border-b p-1 pb-2">
        {[1, 2, 3, 4].map(num => (
          <Slot key={`pm-${num}`} slot={getSlot(1, num)} />
        ))}
      </div>
    </div>
  );
};