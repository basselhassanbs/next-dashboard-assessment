import { ArrowUpRight } from "lucide-react";
import { Card } from "../../ui/card";
import { ActivityEntry as ActivityEntryType } from "../../../types/dashboard";
import ActivityEntry from "./activity-entry";

interface ActivityFeedProps {
  groups: { label: string; entries: ActivityEntryType[] }[];
}

export default function ActivityFeed({ groups }: ActivityFeedProps) {
  return (
    <Card className="flex flex-col">
      <div className="px-5">
        <h3 className="text-[16px] font-medium text-content-emphasis">
          Activity Feed
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto max-h-[300px]">
        {groups.map((group) => (
          <div key={group.label}>
            <div className="bg-[#F1F3F7] px-5 py-2">
              <span className="text-[10px] font-bold text-[#A0A9BD] uppercase">
                {group.label}
              </span>
            </div>
            <div className="relative">
              <div className="absolute left-[30px] top-0 bottom-0 w-[1px] bg-[#E1E4ED] z-0" />
              {group.entries.map((activity) => (
                <ActivityEntry key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="text-[12px] font-semibold text-[#476CDC] flex items-center justify-center">
        View full activity log <ArrowUpRight className="ml-1" size={14} />
      </button>
    </Card>
  );
}
