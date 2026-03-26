import { TrendingUp } from "lucide-react";

interface TrendProps {
  value: number;
}

export default function Trend({ value }: TrendProps) {
  return (
    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#F0FDF4]">
      <TrendingUp size={10} className="text-[#188540]" />
      <span className="text-[10px] font-semibold text-[#188540]">
        {"+"}
        {value}%
      </span>
    </div>
  );
}
