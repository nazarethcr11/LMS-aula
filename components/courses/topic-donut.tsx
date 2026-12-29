import Link from "next/link";
import { Card } from "@/components/ui/card";
import { categoryLabel, plural } from "@/lib/labels";

const SIZE = 168;
const STROKE = 26;
const GAP = 3;
const MAX_TOPICS = 4;

interface TopicDonutProps {
    categories: string[];
}

/** Reparto del catálogo por tema. Cada tema de la leyenda abre el catálogo filtrado. */
export function TopicDonut({ categories }: TopicDonutProps) {
    const counts = new Map<string, number>();
    for (const category of categories) counts.set(category, (counts.get(category) ?? 0) + 1);

    // El orden alfabético mantiene el color de cada tema aunque cambien las cantidades.
    const sorted = [...counts].sort(([a], [b]) => a.localeCompare(b));
    const topics = sorted.slice(0, MAX_TOPICS).map(([key, count]) => ({
        label: categoryLabel(key),
        href: `/courses?category=${encodeURIComponent(key)}`,
        count,
    }));
    const rest = sorted.slice(MAX_TOPICS).reduce((acc, [, count]) => acc + count, 0);
    if (rest > 0) topics.push({ label: "Otros", href: "/courses", count: rest });

    const total = categories.length;
    const radius = (SIZE - STROKE) / 2;
    const length = 2 * Math.PI * radius;
    const gap = topics.length > 1 ? GAP : 0;
    const segments = topics.map((topic, index) => {
        const before = topics.slice(0, index).reduce((acc, { count }) => acc + count, 0);
        return {
            ...topic,
            color: `var(--chart-${index + 1})`,
            dash: Math.max((topic.count / total) * length - gap, 1),
            offset: -(before / total) * length,
        };
    });

    return (
        <Card className="items-center px-5 py-6">
            <div className="relative" style={{ width: SIZE, height: SIZE }}>
                <svg width={SIZE} height={SIZE} className="-rotate-90" aria-hidden="true">
                    {segments.map((segment) => (
                        <circle
                            key={segment.label}
                            cx={SIZE / 2}
                            cy={SIZE / 2}
                            r={radius}
                            fill="none"
                            strokeWidth={STROKE}
                            stroke={segment.color}
                            strokeDasharray={`${segment.dash} ${length}`}
                            strokeDashoffset={segment.offset}
                        >
                            <title>{`${segment.label}: ${plural(segment.count, "curso", "cursos")}`}</title>
                        </circle>
                    ))}
                </svg>
                <p className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-semibold tracking-tight">{total}</span>
                    <span className="text-xs text-muted-foreground">{total === 1 ? "curso" : "cursos"}</span>
                </p>
            </div>
            <ul className="mt-2 w-full space-y-0.5">
                {segments.map((segment) => (
                    <li key={segment.label}>
                        <Link
                            href={segment.href}
                            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-muted"
                        >
                            <span className="size-3 rounded-sm" style={{ background: segment.color }} aria-hidden="true" />
                            <span className="flex-1">{segment.label}</span>
                            <span className="font-semibold tabular-nums">
                                {Math.round((segment.count / total) * 100)}%
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </Card>
    );
}
