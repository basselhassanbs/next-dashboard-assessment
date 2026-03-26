import { useAtom, useSetAtom } from "jotai";
import { useEffect } from "react";
import {
  periodAtom,
  dashboardDataAtom,
  isLoadingAtom,
  errorAtom,
  fetchDashboardActionAtom,
} from "../store/dashboard";
import { toast } from "sonner";

export function useDashboard() {
  const [period, setPeriod] = useAtom(periodAtom);
  const [data] = useAtom(dashboardDataAtom);
  const [isLoading] = useAtom(isLoadingAtom);
  const [error] = useAtom(errorAtom);
  const fetchDashboard = useSetAtom(fetchDashboardActionAtom);

  useEffect(() => {
    fetchDashboard(period);
  }, [period, fetchDashboard]);

  useEffect(() => {
    if (error) {
      toast.error(error, {
        action: {
          label: "Retry",
          onClick: () => fetchDashboard(period),
        },
      });
    }
  }, [error, period, fetchDashboard]);

  const changePeriod = (newPeriod: any) => {
    setPeriod(newPeriod);
    toast(`Dashboard updated to ${newPeriod.replace("_", " ")}`);
  };

  return {
    period,
    data,
    isLoading,
    error,
    changePeriod,
    refresh: () => fetchDashboard(period),
  };
}
