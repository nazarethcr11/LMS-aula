import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tones = {
    info: "bg-info text-info-foreground",
    success: "bg-success text-success-foreground",
    brand: "bg-secondary text-secondary-foreground",
    neutral: "bg-muted text-muted-foreground",
};

export interface Stat {
    label: string;
    value: number;
    icon: LucideIcon;
    tone: keyof typeof tones;
}

export function StatGrid({ stats }: { stats: Stat[] }) {
    return (
        <dl className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
            {stats.map(({ label, value, icon: Icon, tone }) => (
                <Card key={label} className="gap-3 px-4">
                    <dt className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                        <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-md", tones[tone])}>
                            <Icon className="size-4" aria-hidden="true" />
                        </span>
                        {label}
                    </dt>
                    <dd className="text-3xl font-semibold tracking-tight">{value}</dd>
                </Card>
            ))}
        </dl>
    );
}
