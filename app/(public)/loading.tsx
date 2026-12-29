import { Skeleton } from "@/components/ui/skeleton";
import { PublicCourseCardSkeleton } from "./_components/course-card";

export default function Loading() {
    return (
        <div className="space-y-6" role="status" aria-label="Cargando">
            <Skeleton className="h-8 w-56" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                    <PublicCourseCardSkeleton key={index} />
                ))}
            </div>
        </div>
    );
}
