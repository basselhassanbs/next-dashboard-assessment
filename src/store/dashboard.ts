import { atom, PrimitiveAtom } from "jotai";
import { DashboardData, Period } from "../types/dashboard";
import { fetchDashboardData } from "../lib/mock-api";

export const periodAtom = atom<Period>("today");
export const dashboardDataAtom = atom<DashboardData | null>(null);
export const isLoadingAtom = atom<boolean>(false);
export const errorAtom = atom<string | null>(null);

// Async action to fetch data
export const fetchDashboardActionAtom = atom(
  null,
  async (_get, set, period: Period) => {
    set(isLoadingAtom as any, true);
    set(errorAtom as any, null);
    try {
      const data = await fetchDashboardData({ period });
      set(dashboardDataAtom as any, data);
      set(periodAtom as any, period);
    } catch (err: any) {
      set(errorAtom as any, err.message || "Failed to fetch dashboard data");
    } finally {
      set(isLoadingAtom as any, false);
    }
  },
);
