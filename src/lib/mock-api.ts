import { mockDashboardData } from "./mock-data";
import { DashboardData } from "@/types/dashboard";

export async function fetchDashboardData(params: {
  period:
    | "today"
    | "this_week"
    | "this_month"
    | "this_quarter"
    | "this_year"
    | "custom";
}): Promise<DashboardData> {
  await new Promise((resolve) =>
    setTimeout(resolve, 300 + Math.random() * 500),
  );
  // Return mock data matching the Figma design values

  return mockDashboardData[params.period] || mockDashboardData.today;
}
