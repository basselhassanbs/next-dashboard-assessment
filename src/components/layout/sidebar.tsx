import { Search, ChevronDown, MoonStar, Sun, X } from "lucide-react";
import { cn } from "../../lib/utils";
import DashboardIcon from "../icons/dashboard-icon";
import InboxIcon from "../icons/inbox-icon";
import LeadIcon from "../icons/leads-icon";
import DealIcon from "../icons/deal-icon";
import ContactIcon from "../icons/contact-icon";
import TaskIcon from "../icons/task-icon";
import CalendarIcon from "../icons/calendar-icon";
import PropertiesIcon from "../icons/properties-icon";
import MarketingIcon from "../icons/marketing-icon";
import GraphIcon from "../icons/graph-icon";
import TeamIcon from "../icons/team-icon";
import SettingIcon from "../icons/setting-icon";
import SidebarUserMenu from "./sidebar-user-menu";

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  badge?: string | null;
  hasChevron?: boolean;
  onClick?: () => void;
  iconClassName?: string;
}

const SidebarItem = ({
  icon: Icon,
  label,
  active = false,
  badge = null,
  hasChevron = false,
  onClick,
  iconClassName,
}: SidebarItemProps) => (
  <div
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors",
      active ? "bg-brand-50 text-brand-700" : "text-content-default",
    )}
  >
    <Icon
      size={18}
      className={
        active ? "text-brand-700 dark:text-brand-300" : "text-content-muted"
      }
    />
    <span className="flex-1 text-sm font-medium">{label}</span>
    {badge && (
      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-brand-100 text-brand-900 dark:bg-brand-800 dark:text-brand-100 rounded uppercase">
        {badge}
      </span>
    )}
    {hasChevron && <ChevronDown size={14} className="text-content-muted" />}
  </div>
);

interface SidebarProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onClose?: () => void;
}

export default function Sidebar({
  isDarkMode,
  setIsDarkMode,
  onClose,
}: SidebarProps) {
  return (
    <aside className="w-64 lg:w-56 bg-bg-muted border-r border-border-subtle flex flex-col h-full">
      <div className="p-4 flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <SidebarUserMenu
            userName="Lina Rahman"
            orgName="Atlas Estates"
            avatarSrc="/images/user.png"
            sourceBadge="/images/source-badge.png"
            sourceSrc="/images/source.png"
          />
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg transition-colors text-content-muted"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="px-4 mb-4">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-content-muted"
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-10 py-2 bg-surface-default border border-border-default rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-600/20 text-content-default placeholder:text-content-muted"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="px-1 py-0.5 text-[10px] font-mono text-content-muted bg-surface-muted border border-border-default rounded">
              ⌘
            </kbd>
            <kbd className="px-1 py-0.5 text-[10px] font-mono text-content-muted bg-surface-muted border border-border-default rounded">
              K
            </kbd>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        <SidebarItem icon={DashboardIcon} label="Dashboard" />

        <div className="pt-4 pb-2 px-3">
          <p className="text-[10px] font-semibold text-content-muted uppercase tracking-wider">
            CRM
          </p>
        </div>
        <SidebarItem icon={InboxIcon} label="Inbox" />
        <SidebarItem icon={LeadIcon} label="Leads" active />
        <SidebarItem icon={DealIcon} label="Deals" />
        <SidebarItem icon={ContactIcon} label="Contacts" />
        <SidebarItem icon={TaskIcon} label="Tasks" />
        <SidebarItem icon={CalendarIcon} label="Calendar" />

        <div className="pt-4 pb-2 px-3">
          <p className="text-[10px] font-semibold text-content-muted uppercase tracking-wider">
            Workspace
          </p>
        </div>
        <SidebarItem icon={PropertiesIcon} label="Properties" hasChevron />
        <SidebarItem icon={MarketingIcon} label="Marketing" hasChevron />
        <SidebarItem icon={GraphIcon} label="Reports" hasChevron />
      </nav>

      <div className="p-4 border-t border-border-subtle space-y-1">
        <SidebarItem
          icon={isDarkMode ? MoonStar : Sun}
          label={isDarkMode ? "Light Mode" : "Dark Mode"}
          onClick={() => setIsDarkMode(!isDarkMode)}
        />
        <SidebarItem icon={TeamIcon} label="Team" />
        <SidebarItem icon={SettingIcon} label="Settings" />
      </div>
    </aside>
  );
}
