"use client";

import DashboardHeader from "@/components/pages/dashboard/dashboard-header";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useDashboard } from "@/hooks/use-dashboard";
import { Menu } from "lucide-react";
import {
  ActivityFeed,
  DashboardSkeleton,
  DateFilterTabs,
  KpiCards,
  PipelineSummary,
  RevenueForecast,
  TasksPanel,
} from "@/components/pages/dashboard";
import Sidebar from "@/components/layout/sidebar";

export default function DashboardPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data, isLoading, period, changePeriod } = useDashboard();

  if (!data) return <DashboardSkeleton />;

  return (
    <div
      className={cn(
        "flex h-screen bg-bg-muted overflow-hidden",
        isDarkMode && "dark",
      )}
    >
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 transition-transform duration-300 lg:relative lg:translate-x-0 lg:z-auto",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <Sidebar
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      </div>

      <main className="flex-1 flex flex-col overflow-hidden bg-surface-default lg:m-3 lg:rounded-[20px] border border-border-subtle shadow-sm min-w-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle lg:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-bg-muted transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="space-y-6 lg:space-y-8">
            {isLoading || !data ? (
              <DashboardSkeleton />
            ) : (
              <>
                <DashboardHeader />

                <DateFilterTabs activeTab={period} onTabChange={changePeriod} />

                <KpiCards kpis={data.kpis} isDarkMode={isDarkMode} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                  <div className="lg:col-span-2">
                    <RevenueForecast
                      total={data.revenue.total}
                      trend={data.revenue.trend}
                      data={data.revenue.data}
                    />
                  </div>
                  <ActivityFeed groups={data.activities.groups} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                  <div className="lg:col-span-2">
                    <PipelineSummary
                      totalDeals={data.pipeline.totalDeals}
                      totalStages={data.pipeline.totalStages}
                      totalValue={data.pipeline.totalValue}
                      stages={data.pipeline.stages}
                    />
                  </div>
                  <TasksPanel
                    tasks={data.tasks.items}
                    completed={data.tasks.completed}
                    total={data.tasks.total}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <Toaster />
    </div>
  );
}
