import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { SlotData } from "@/types";

interface SlotProps {
  slot?: SlotData;
  isEditMode?: boolean;
}

export const Slot = ({ slot, isEditMode = false }: SlotProps) => {
  const hasSubject = !!slot?.subjectCode;
  const content = (
    <div className={cn(
      "h-12 w-full border rounded flex items-center justify-center text-sm transition-colors",
      hasSubject ? "bg-white border-blue-200" : "bg-gray-100 border-gray-200 text-gray-400"
    )}>
      {slot?.subject?.label || ""}
    </div>
  );

  if (!hasSubject || !slot?.subject?.description) {
    return content;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{content}</TooltipTrigger>
        <TooltipContent>
          <p>{slot.subject.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};