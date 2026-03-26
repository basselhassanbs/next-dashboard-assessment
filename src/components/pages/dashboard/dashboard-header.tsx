import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardHeader() {
    return (
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold text-content-emphasis font-display tracking-tight">Dashboard</h1>
                <p className="text-sm text-content-subtle mt-1">Here's your pipeline health and sales activity at a glance.</p>
            </div>
            <Button className="flex items-center gap-2 bg-brand-600">
                <Plus size={18} />
                Create
            </Button>
        </div>

    )
}