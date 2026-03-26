import { Plus } from "lucide-react";
import { Card } from "../../ui/card";
import { Progress } from "../../ui/progress";
import { Task } from "../../../types/dashboard";
import { toast } from "sonner";
import TaskItem from "./task-item";

interface TasksPanelProps {
  tasks: Task[];
  completed: number;
  total: number;
}

export default function TasksPanel({
  tasks,
  completed,
  total,
}: TasksPanelProps) {
  const handleToggleTask = (id: string) => {
    toast.success("Task completed", {
      action: {
        label: "Undo",
        onClick: () => toast("Action undone"),
      },
    });
  };

  return (
    <Card className="flex flex-col overflow-hidden max-h-[420px]">
      <div className="p-5 space-y-4 border-b-2 border-border-muted">
        <div className="flex justify-between items-center">
          <h3 className="text-[16px] font-bold text-content-emphasis">
            Tasks & Reminders
          </h3>
          <button className="flex items-center gap-1 text-xs font-semibold text-brand-500">
            <Plus size={14} /> Quick add
          </button>
        </div>
        <div className="flex items-center gap-3">
          <Progress
            value={10}
            className="h-1.5 bg-[#F1F3F7]"
            indicatorColor="bg-green-700"
          />
          <p className="text-[10px] font-semibold text-[#A0A9BD] whitespace-nowrap">
            {completed}/{total} done
          </p>
        </div>
      </div>

      <div className="flex-1 divide-y divide-border-muted overflow-y-auto max-h-full">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={handleToggleTask} />
        ))}
      </div>
    </Card>
  );
}
