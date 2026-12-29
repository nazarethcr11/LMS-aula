import Image from "next/image";
import Link from "next/link";
import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { progressOf } from "@/lib/enrollment-progress";
import { categoryLabel } from "@/lib/labels";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "./progress-ring";

export function ContinueCard({ enrollment }: { enrollment: UserEnrollmentType }) {
    const { course, completedLessons, totalLessons, continueHref } = enrollment;
    const thumbnailUrl = useConstructUrl(course.fileKey);

    return (
        <Card className="relative flex-row items-center gap-3 px-3 py-3 transition-shadow hover:shadow-md">
            <div className="size-14 shrink-0 overflow-hidden rounded-lg">
                <Image src={thumbnailUrl} alt="" width={96} height={96} className="size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
                <p className="text-[0.6875rem] font-semibold tracking-wide text-secondary-foreground uppercase">
                    {categoryLabel(course.category)}
                </p>
                <Link href={continueHref} className="block truncate font-semibold after:absolute after:inset-0 after:rounded-xl">
                    {course.title}
                </Link>
                <p className="text-xs text-muted-foreground">
                    {completedLessons}/{totalLessons} lecciones
                </p>
            </div>
            <ProgressRing value={progressOf(enrollment)} />
        </Card>
    );
}
