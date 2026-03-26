import { ArrowUpRight } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "../../ui/card";
import { cn } from "../../../lib/utils";
import { RevenueDataPoint } from "../../../types/dashboard";
import Trend from "./trend";

interface RevenueForecastProps {
  total: string;
  trend: number;
  data: RevenueDataPoint[];
}

export default function RevenueForecast({
  total,
  trend,
  data,
}: RevenueForecastProps) {
  return (
    <Card className="p-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm  text-[#686868]">Revenue Forecast</h3>
        <button className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
          Report <ArrowUpRight size={14} />
        </button>
      </div>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-content-emphasis font-display tracking-tight">
          {total}
        </span>
        <Trend value={trend} />
        <span className="text-xs text-[#A0A9BD]">vs last year</span>
      </div>

      <div className="flex gap-6 text-[11px] font-medium text-[#6E7991]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-[#338DF9] rounded-full" />
          This year
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-[#E1E4ED] rounded-full" />
          Last year
        </div>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorThisYear" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#338DF9" stopOpacity={0.072} />
                <stop offset="95%" stopColor="#338DF9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f1f3f7"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#a0a9bd" }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#a0a9bd" }}
              tickFormatter={(value) => `$${value}K`}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                backgroundColor: "#ffffff",
                color: "#000000",
              }}
            />
            <Area
              type="monotone"
              dataKey="thisYear"
              stroke="#338DF9"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorThisYear)"
            />
            <Area
              type="monotone"
              dataKey="lastYear"
              stroke="#E1E4ED"
              strokeWidth={2}
              fill="transparent"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
