import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";
import { EnrollmentStats } from "@/components/courses/enrollment-stats";
import { EmptyState } from "@/components/general/empty-state";
import { EnrolledCourseCard } from "./enrolled-course-card";

export function MyCoursesView({ enrollments }: { enrollments: UserEnrollmentType[] }) {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">Mis cursos</h1>
            {enrollments.length === 0 ? (
                <EmptyState
                    title="Aún no tienes cursos"
                    description="Explora el catálogo y empieza a aprender."
                    buttonText="Ver cursos"
                    href="/courses"
                />
            ) : (
                <>
                    <EnrollmentStats enrollments={enrollments} />
                    <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
                        {enrollments.map((enrollment) => (
                            <li key={enrollment.id}>
                                <EnrolledCourseCard enrollment={enrollment} />
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}
