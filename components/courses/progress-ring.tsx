interface ProgressRingProps {
    value: number;
    size?: number;
}

export function ProgressRing({ value, size = 44 }: ProgressRingProps) {
    const stroke = 4;
    const radius = (size - stroke) / 2;
    const length = 2 * Math.PI * radius;

    return (
        <span
            role="img"
            aria-label={`${value}% completado`}
            className="relative inline-flex shrink-0 items-center justify-center"
            style={{ width: size, height: size }}
        >
            <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
                <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-muted" />
                {value > 0 && (
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        strokeWidth={stroke}
                        strokeLinecap="round"
                        strokeDasharray={`${(value / 100) * length} ${length}`}
                        className="stroke-chart-1"
                    />
                )}
            </svg>
            <span className="absolute text-[0.6875rem] font-semibold tabular-nums">{value}%</span>
        </span>
    );
}
