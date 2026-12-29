import Image from "next/image";
import Link from "next/link";
import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";
import { ProgressRing } from "@/components/courses/progress-ring";
import { Card } from "@/components/ui/card";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { progressOf } from "@/lib/enrollment-progress";
import { categoryLabel, levelLabel } from "@/lib/labels";

export function EnrolledCourseCard({ enrollment }: { enrollment: UserEnrollmentType }) {
    const { course, totalLessons, completedLessons, continueHref } = enrollment;
    const thumbnailUrl = useConstructUrl(course.fileKey);

    return (
        <Card className="group relative h-full gap-3 p-2.5 transition-shadow hover:shadow-lg">
            <div className="overflow-hidden rounded-lg">
                <Image
                    width={480}
                    height={300}
                    className="aspect-8/5 w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    src={thumbnailUrl}
                    alt=""
                />
            </div>
            <div className="flex items-center gap-3 px-1.5 pb-1.5">
                <div className="min-w-0 flex-1">
                    <p className="text-[0.6875rem] font-semibold tracking-wide text-secondary-foreground uppercase">
                        {categoryLabel(course.category)}
                    </p>
                    <Link
                        href={continueHref}
                        className="mt-1 line-clamp-2 text-base leading-snug font-semibold after:absolute after:inset-0 after:rounded-xl"
                    >
                        {course.title}
                    </Link>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        {completedLessons}/{totalLessons} lecciones • {levelLabel(course.level)}
                    </p>
                </div>
                <ProgressRing value={progressOf(enrollment)} size={48} />
            </div>
        </Card>
    );
}
