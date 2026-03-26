import { cn } from "../../../lib/utils";
import { Period } from "../../../types/dashboard";

interface DateFilterTabsProps {
  activeTab: Period;
  onTabChange: (tab: Period) => void;
}

const tabs: { label: string; value: Period }[] = [
  { label: "Today", value: "today" },
  { label: "This Week", value: "this_week" },
  { label: "This Month", value: "this_month" },
  { label: "This Quarter", value: "this_quarter" },
  { label: "This Year", value: "this_year" },
  { label: "Custom", value: "custom" },
];

export default function DateFilterTabs({
  activeTab,
  onTabChange,
}: DateFilterTabsProps) {
  return (
    <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="flex bg-bg-subtle p-1 rounded-[10px] w-max sm:w-fit min-w-full sm:min-w-0">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onTabChange(tab.value)}
            className={cn(
              "px-3 sm:px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap",
              activeTab === tab.value
                ? "bg-surface-default text-content-emphasis shadow-tab"
                : "text-gray-400",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
