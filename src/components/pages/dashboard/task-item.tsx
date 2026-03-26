import React from "react";
import { Clock } from "lucide-react";
import { Task } from "../../../types/dashboard";
import { cn } from "../../../lib/utils";
import { Badge } from "../../ui/badge";

interface TaskItemProps {
  task: Task;
  onToggle?: (id: string) => void;
  key?: React.Key;
}

export default function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <div className="p-4 flex gap-3 hover:bg-surface-muted transition-colors group">
      <div
        onClick={() => onToggle?.(task.id)}
        className={cn(
          "w-5 h-5 rounded-full border-2 mt-0.5 cursor-pointer border-[#B4B9C9]",
        )}
      >
        {task.completed && <div className="w-2 h-2 bg-white rounded-full" />}
      </div>
      <div className="flex-1 space-y-1">
        <p
          className={cn(
            "text-sm font-medium",
            task.completed ? "text-content-muted" : "text-content-emphasis",
          )}
        >
          {task.title}
        </p>
        <div className="flex items-center gap-3">
          <div
            className={cn("flex items-center gap-1 text-[10px] text-[#6E7991]")}
          >
            <Clock size={10} />
            {task.dueLabel}
          </div>
          <span
            className={cn(
              "px-1.5 py-0.5 text-[9px] font-bold rounded uppercase",
              task.type === "task"
                ? "bg-[#F7F9FC] text-[#6E7991]"
                : task.type === "email"
                  ? "bg-brand-50 text-brand-700"
                  : "bg-orange-50 text-orange-700",
            )}
          >
            {task.type}
          </span>
        </div>
      </div>
      <div>
        <Badge
          className={cn(
            "font-semibold text-[10px] px-1.5 py-0.5 capitalize",
            task.priority === "low"
              ? "bg-[#F0FDF4] text-[#188540]"
              : task.priority === "high"
                ? "bg-[#FF4D4F]"
                : "bg-[#FAAD14]",
          )}
        >
          {task.priority}
        </Badge>
      </div>
    </div>
  );
}
