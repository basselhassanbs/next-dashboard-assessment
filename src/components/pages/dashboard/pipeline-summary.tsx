import { ArrowUpRight } from "lucide-react";
import { Card } from "../../ui/card";
import { PipelineStage } from "../../../types/dashboard";

interface PipelineSummaryProps {
  totalDeals: number;
  totalStages: number;
  totalValue: string;
  stages: PipelineStage[];
}

export default function PipelineSummary({
  totalDeals,
  totalStages,
  totalValue,
  stages,
}: PipelineSummaryProps) {
  return (
    <Card className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-content-emphasis">
            Pipeline Summary
          </h3>
          <p className="text-sm text-[#6E7991] mt-1">
            {totalDeals} deals across {totalStages} stages · {totalValue} total
            value
          </p>
        </div>
        <button className="flex items-center gap-1 text-xs font-semibold text-[#3567FF]">
          Details <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {stages.map((stage, i) => (
          <div key={i} className="flex items-center gap-4">
            <span className="w-24 text-right text-xs font-medium text-content-emphasis">
              {stage.stage}
            </span>
            <div className="flex-1 h-8 bg-default rounded-lg overflow-hidden relative group">
              <div
                className="h-full rounded-lg bg-brand-800 p-1"
                style={{ width: stage.relativeWidth }}
              >
                <div className=" flex items-center max-w-fit gap-1 h-full bg-[#FFFFFF33] rounded-lg px-2 py-1">
                  <span className="text-[10px] font-bold text-white">
                    {stage.count}
                  </span>
                  <span className="text-[10px] font-medium opacity-70 text-white">
                    {stage.value > 0
                      ? `${stage.currency} ${(stage.value / 1000).toFixed(0)}K`
                      : "—"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
