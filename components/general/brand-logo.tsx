import { GraduationCap } from "lucide-react";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
    return (
        <span className={cn("flex items-center gap-2.5", className)}>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
                {brand.name}
            </span>
        </span>
    );
}
