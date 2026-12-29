import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";

export function progressOf({ completedLessons, totalLessons }: Pick<UserEnrollmentType, "completedLessons" | "totalLessons">) {
    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
}

export const isComplete = (enrollment: UserEnrollmentType) =>
    enrollment.totalLessons > 0 && enrollment.completedLessons === enrollment.totalLessons;
