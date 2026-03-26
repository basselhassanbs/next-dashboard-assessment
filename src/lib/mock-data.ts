import { DashboardData, Period } from "../types/dashboard";

const today: DashboardData = {
  kpis: [
    {
      label: "Total Leads",
      value: "248",
      trend: 12.4,
      trendDirection: "up",
      sparklineData: [
        { value: 10 },
        { value: 15 },
        { value: 12 },
        { value: 18 },
        { value: 25 },
        { value: 20 },
        { value: 30 },
      ],
    },
    {
      label: "Revenue YTD",
      value: "AED 1.42M",
      trend: 24.6,
      trendDirection: "up",
      sparklineData: [
        { value: 20 },
        { value: 25 },
        { value: 22 },
        { value: 28 },
        { value: 35 },
        { value: 30 },
        { value: 40 },
      ],
    },
    {
      label: "Active Deals",
      value: "43",
      trend: 8.2,
      trendDirection: "up",
      sparklineData: [
        { value: 5 },
        { value: 8 },
        { value: 7 },
        { value: 10 },
        { value: 12 },
        { value: 11 },
        { value: 15 },
      ],
    },
    {
      label: "Completed Tasks",
      value: "156",
      trend: 24.6,
      trendDirection: "up",
      sparklineData: [
        { value: 15 },
        { value: 20 },
        { value: 18 },
        { value: 25 },
        { value: 30 },
        { value: 28 },
        { value: 35 },
      ],
    },
  ],
  revenue: {
    total: "AED 1,621,000",
    trend: 18.4,
    data: [
      { month: "Jan", thisYear: 60, lastYear: 40 },
      { month: "Feb", thisYear: 80, lastYear: 50 },
      { month: "Mar", thisYear: 100, lastYear: 60 },
      { month: "Apr", thisYear: 120, lastYear: 70 },
      { month: "May", thisYear: 130, lastYear: 80 },
      { month: "Jun", thisYear: 140, lastYear: 90 },
      { month: "Jul", thisYear: 150, lastYear: 100 },
      { month: "Aug", thisYear: 160, lastYear: 110 },
      { month: "Sep", thisYear: 180, lastYear: 120 },
      { month: "Oct", thisYear: 200, lastYear: 130 },
      { month: "Nov", thisYear: 220, lastYear: 140 },
      { month: "Dec", thisYear: 240, lastYear: 150 },
    ],
  },
  pipeline: {
    totalDeals: 113,
    totalStages: 6,
    totalValue: "AED 2.76M",
    stages: [
      {
        stage: "New Lead",
        count: 42,
        value: 840000,
        currency: "AED",
        relativeWidth: "100%",
      },
      {
        stage: "Contacted",
        count: 28,
        value: 560000,
        currency: "AED",
        relativeWidth: "62%",
      },
      {
        stage: "Qualified",
        count: 18,
        value: 450000,
        currency: "AED",
        relativeWidth: "35%",
      },
      {
        stage: "Proposal",
        count: 18,
        value: 450000,
        currency: "AED",
        relativeWidth: "20%",
      },
      {
        stage: "Negotiation",
        count: 0,
        value: 0,
        currency: "AED",
        relativeWidth: "17%",
      },
      {
        stage: "Closed Won",
        count: 0,
        value: 0,
        currency: "AED",
        relativeWidth: "12%",
      },
    ],
  },
  activities: {
    groups: [
      {
        label: "JUST NOW",
        entries: [
          {
            id: "1",
            message: "You were assigned a new lead: Ahmed Al-Rashid",
            highlights: [{ text: "You", type: "person" }, { text: "Ahmed Al-Rashid", type: "stage" }],
            timestamp: "2026-03-24T18:11:00Z",
            relativeTime: "10 min ago",
            icon: "lead",
          },
          {
            id: "2",
            message: "System transferred deal to Negotiation stage",
            highlights: [{ text: "System", type: "person" }, { text: "Negotiation stage", type: "stage" }],
            timestamp: "2026-03-24T17:56:00Z",
            relativeTime: "25 min ago",
            icon: "deal",
          },
        ],
      },
      {
        label: "EARLIER TODAY",
        entries: [
          {
            id: "3",
            message: "Nadia K. logged a call with James Chen",
            highlights: [
              { text: "Nadia K.", type: "person" },
              { text: "James Chen", type: "deal" },
            ],
            timestamp: "2026-03-24T17:21:00Z",
            relativeTime: "1h ago",
            icon: "call",
          },
          {
            id: "4",
            message: "You sent an email to Sarah Mitchell",
            highlights: [{ text: "Sarah Mitchell", type: "stage" }, { text: "You", type: "person" }],
            timestamp: "2026-03-24T16:51:00Z",
            relativeTime: "1.5h ago",
            icon: "email",
          },
        ],
      },
    ],
  },
  tasks: {
    completed: 0,
    total: 5,
    items: [
      {
        id: "1",
        title: "Update deal #1024 documents",
        dueLabel: "Due · 4:30 PM",
        isOverdue: false,
        type: "task",
        priority: "low",
        completed: false,
      },
      {
        id: "2",
        title: "Send proposal to Sarah Mitchell",
        dueLabel: "Due · 11:00 AM",
        isOverdue: false,
        type: "email",
        priority: "high",
        completed: false,
      },
      {
        id: "3",
        title: "Schedule viewing - Palm Jumeirah",
        dueLabel: "Due · 2:00 PM",
        isOverdue: false,
        type: "meeting",
        priority: "med",
        completed: false,
      },
      {
        id: "4",
        title: "Weekly team sync",
        dueLabel: "Upcoming · 5:00 PM",
        isOverdue: false,
        type: "meeting",
        priority: "med",
        completed: false,
      },
      {
        id: "5",
        title: "Follow up with Ahmed Al-Rashid",
        dueLabel: "Overdue · 2h ago",
        isOverdue: true,
        type: "call",
        priority: "high",
        completed: false,
      },
    ],
  },
};

export const mockDashboardData: Record<Period, DashboardData> = {
  today,
  this_week: { ...today },
  this_month: { ...today },
  this_quarter: { ...today },
  this_year: { ...today },
  custom: { ...today },
};

["this_week", "this_month", "this_quarter", "this_year", "custom"].forEach(
  (p) => {
    const period = p as Period;
    if (mockDashboardData[period]) {
      mockDashboardData[period].kpis = today.kpis.map((k) => ({
        ...k,
        value:
          (
            parseInt(k.value.replace(/[^0-9]/g, "")) *
            (0.8 + Math.random() * 0.4)
          ).toFixed(0) + (k.value.includes("M") ? "M" : ""),
      }));
    }
  },
);
