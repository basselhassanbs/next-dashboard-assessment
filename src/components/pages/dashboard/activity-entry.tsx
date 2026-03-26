import {
  Users,
  Phone,
  Mail,
  FileText,
  CheckSquare,
  DollarSign,
  ArrowLeftRight,
} from "lucide-react";
import { ActivityEntry as ActivityEntryType } from "../../../types/dashboard";
import { cn } from "../../../lib/utils";

interface ActivityEntryProps {
  activity: ActivityEntryType;
  key?: React.Key;
}

const iconMap: Record<string, any> = {
  lead: Users,
  deal: ArrowLeftRight,
  call: Phone,
  email: Mail,
  note: FileText,
  task: CheckSquare,
  commission: DollarSign,
};

export default function ActivityEntry({ activity }: ActivityEntryProps) {
  const Icon = iconMap[activity.icon] || FileText;

  return (
    <div className="p-4 flex gap-3">
      <div className="w-8 h-8 rounded-full bg-[#FAFAFA] flex items-center justify-center relative">
        <Icon size={14} className="text-[#686868]" />
      </div>
      <div className="space-y-1">
        <p className="text-sm leading-relaxed">
          {activity.message.split(" ").map((word, i) => {
            const highlight = activity.highlights.find((h) =>
              h.text.split(" ").includes(word),
            );
            if (highlight) {
              return (
                <span
                  key={i}
                  className={cn(
                    "font-semibold",
                    highlight.type === "person"
                      ? "text-content-emphasis"
                      : "text-brand-600",
                  )}
                >
                  {word}{" "}
                </span>
              );
            }
            return (
              <span key={i} className="text-content-subtle">
                {word}{" "}
              </span>
            );
          })}
        </p>
        <p className="text-[10px] text-content-muted">
          {activity.relativeTime}
        </p>
      </div>
    </div>
  );
}
