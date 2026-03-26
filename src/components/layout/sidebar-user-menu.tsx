import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  UserIcon,
  Bell,
  HelpCircle,
  LogOutIcon,
  ChevronsUpDown,
} from "lucide-react";
import Image from "next/image";

interface SidebarUserMenuProps {
  userName: string;
  orgName: string;
  avatarSrc: string;
  sourceBadge: string;
  sourceSrc: string;
}

export default function SidebarUserMenu({
  userName,
  orgName,
  avatarSrc,
  sourceBadge,
  sourceSrc,
}: SidebarUserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-3 p-2 hover:bg-surface-emphasis rounded-lg cursor-pointer transition-colors">
          <div className="relative w-fit">
            <Avatar>
              <AvatarImage alt={userName} src={avatarSrc} />
              <AvatarFallback>LR</AvatarFallback>
            </Avatar>
            <span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-white bg-[#188540]" />
            <span className="absolute -bottom-2 -right-2 flex size-5 items-center justify-center rounded-full bg-white">
              <Image src={sourceBadge} alt="source" width={16} height={16} />
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-content-default">
              {userName}
            </p>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-[#687287]">{orgName}</span>
              <span className="px-1 py-0.5 text-[9px] font-bold bg-bg-info-muted text-brand-900  dark:text-brand-100 rounded">
                Pro
              </span>
            </div>
          </div>
          <ChevronsUpDown className="ml-auto text-content-muted" size={18} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="bg-surface-default py-2 space-y-1 z-50 opacity-100 "
        side="bottom"
      >
        <DropdownMenuItem>
          <div className="flex gap-2 items-center">
            <div>
              <Image src={sourceSrc} alt="source" width={29} height={28} />
            </div>
            <div className="flex flex-col gap-1.5 leading-none">
              <h4 className="text-[10px] font-bold text-content-emphasis">
                {orgName}
              </h4>
              <span className="text-[10px] text-[#A0A9BD]">
                Business · 12 members
              </span>
            </div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <span className="size-2 rounded-full bg-[#188540] text-[12px]" />
          Online
          <DropdownMenuShortcut>
            <Badge className="bg-[#F0FDF4] text-[#188540] font-bold text-[9px]">
              ACTIVE
            </Badge>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-[#5A6478]">
          <UserIcon size={16} className="text-[#909BB2]" />
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem className="text-[#5A6478]">
          <Bell size={16} className="text-[#909BB2]" />
          Notifications
          <DropdownMenuShortcut>
            <Badge className="flex size-4 items-center justify-center rounded-full bg-[#F9E3E2] text-[#73321B] font-medium">
              2
            </Badge>
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem className="text-[#5A6478]">
          <HelpCircle size={16} className="text-[#909BB2]" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-[#5A6478]">
          <LogOutIcon size={16} className="text-[#909BB2]" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
