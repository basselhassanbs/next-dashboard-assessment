import { Card } from "../../ui/card";
import SparklineChart from "./sparkline-chart";
import Trend from "./trend";

interface KPICardProps {
  label: string;
  value: string;
  trend: number;
  trendDirection: "up" | "down";
  sparklineData: { value: number }[];
  isDarkMode?: boolean;
}

export default function KPICard({
  label,
  value,
  trend,
  sparklineData,
}: KPICardProps) {
  return (
    <Card className="p-4 flex-1 min-w-[200px] shadow-card">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium leading-4 text-[#5F5F5F] mb-1">
            {label}
          </p>
          <p className="text-xl font-semibold text-content-emphasis">{value}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <SparklineChart data={sparklineData} color="#188540" />
          <Trend value={trend} />
        </div>
      </div>
    </Card>
  );
}
