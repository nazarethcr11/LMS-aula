import Image from "next/image";
import Link from "next/link";
import { PublicCourseType } from "@/app/data/course/get-all-courses";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { categoryLabel, levelLabel, plural, priceLabel } from "@/lib/labels";

interface iAppProps {
    data: PublicCourseType;
    /** Carga la imagen de inmediato. Úsalo en las tarjetas visibles al abrir la página. */
    eager?: boolean;
}

export function PublicCourseCard({ data, eager }: iAppProps) {
    const thumbnailUrl = useConstructUrl(data.fileKey);

    return (
        <Card className="group relative h-full gap-3 p-2.5 transition-shadow hover:shadow-lg">
            <div className="relative overflow-hidden rounded-lg">
                <Image
                    width={480}
                    height={300}
                    className="aspect-8/5 w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    src={thumbnailUrl}
                    alt=""
                    loading={eager ? "eager" : "lazy"}
                />
                <span className="absolute right-2.5 bottom-2.5 rounded-full bg-card px-3 py-1 text-sm font-semibold text-secondary-foreground shadow-sm">
                    {priceLabel(data.price)}
                </span>
            </div>
            <div className="flex flex-1 flex-col px-1.5 pb-1.5">
                <p className="text-[0.6875rem] font-semibold tracking-wide text-secondary-foreground uppercase">
                    {categoryLabel(data.category)}
                </p>
                <Link
                    href={`/courses/${data.slug}`}
                    className="mt-1 line-clamp-2 text-base leading-snug font-semibold after:absolute after:inset-0 after:rounded-xl"
                >
                    {data.title}
                </Link>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{data.smallDescription}</p>
                <p className="mt-auto pt-3 text-xs text-muted-foreground">
                    {plural(data.totalLessons, "lección", "lecciones")} • {data.duration} h • {levelLabel(data.level)}
                </p>
            </div>
        </Card>
    );
}

export function PublicCourseCardSkeleton() {
    return (
        <Card className="gap-3 p-2.5">
            <Skeleton className="aspect-8/5 w-full rounded-lg" />
            <div className="space-y-2 px-1.5 pb-1.5">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-1/2" />
            </div>
        </Card>
    );
}
