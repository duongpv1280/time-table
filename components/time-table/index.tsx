"use client";
import { useFetch } from "@/services/hooks/useFetch";
import { DayOfWeek } from "@/components/day-of-week"; // Giả sử path trang home
import { Skeleton } from "@/components/ui/skeleton";
import { SlotData } from "@/types";

export const TimeTable = () => {
  const { data, isLoading, error } = useFetch<SlotData[]>({
    endpoint: '/api/v1/time-table'
  });

  if (error) return <div className="text-red-500">Lỗi: {error}</div>;
  if (isLoading) return <Skeleton className="w-full h-[600px]" />;

  const days = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div className="grid grid-cols-7 gap-2 overflow-x-auto p-4 min-w-[800px]">
      {days.map((day) => (
        <DayOfWeek 
          key={day} 
          dayId={day} 
          data={data?.filter(item => item.dayOfWeek === day) || []} 
        />
      ))}
    </div>
  );
};

