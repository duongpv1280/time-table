import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ChangeEventHandler } from "react";

export type ItemCellProps = {
  value: string;
  isEditing?: boolean;
  className?: string;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
}

export default function ItemCell(props: ItemCellProps) {
  const { value, isEditing = false, className, onChange } = props;

  if (!isEditing) {
    return (
      <div className={cn("text-left font-medium", className)} >{value}</div>
    )
  }
  return (
    <Input type="text" className={cn("text-left font-medium", className)} onChangeCapture={onChange} />
  )
}