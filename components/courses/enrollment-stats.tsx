import { BadgeCheck, BookOpen, Clock, ListChecks } from "lucide-react";
import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";
import { isComplete } from "@/lib/enrollment-progress";
import { StatGrid } from "./stat-tile";

export function EnrollmentStats({ enrollments }: { enrollments: UserEnrollmentType[] }) {
    const completed = enrollments.filter(isComplete).length;
    const sum = (pick: (enrollment: UserEnrollmentType) => number) =>
        enrollments.reduce((acc, enrollment) => acc + pick(enrollment), 0);

    return (
        <StatGrid
            stats={[
                { label: "En curso", value: enrollments.length - completed, icon: BookOpen, tone: "info" },
                { label: "Completados", value: completed, icon: BadgeCheck, tone: "success" },
                { label: "Lecciones vistas", value: sum((e) => e.completedLessons), icon: ListChecks, tone: "brand" },
                { label: "Horas de curso", value: sum((e) => e.course.duration), icon: Clock, tone: "neutral" },
            ]}
        />
    );
}
