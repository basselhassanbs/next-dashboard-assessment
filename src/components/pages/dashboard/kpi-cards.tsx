import { DashboardKPI } from "../../../types/dashboard";
import KPICard from "./kpi-card";

interface KPICardsProps {
  kpis: DashboardKPI[];
  isDarkMode?: boolean;
}

export default function KPICards({ kpis, isDarkMode }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, index) => (
        <KPICard
          key={index}
          label={kpi.label}
          value={kpi.value}
          trend={kpi.trend}
          trendDirection={kpi.trendDirection}
          sparklineData={kpi.sparklineData}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}
