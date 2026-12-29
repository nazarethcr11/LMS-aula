import { BookOpen, Clock, Layers, ListChecks } from "lucide-react";
import { PublicCourseCard } from "@/app/(public)/_components/course-card";
import type { PublicCourseType } from "@/app/data/course/get-all-courses";
import type { UserEnrollmentType } from "@/app/data/user/get-user-enrollments";
import { ContinueCard } from "@/components/courses/continue-card";
import { EnrollmentStats } from "@/components/courses/enrollment-stats";
import { EnrollmentTable } from "@/components/courses/enrollment-table";
import { SectionHeading } from "@/components/courses/section-heading";
import { StatGrid } from "@/components/courses/stat-tile";
import { TopicDonut } from "@/components/courses/topic-donut";
import { isComplete } from "@/lib/enrollment-progress";
import { FaqSection } from "./faq-section";
import { GuestHero } from "./guest-hero";

interface HomeViewProps {
    /** Nombre del usuario, o null si es un visitante sin sesión. */
    userName: string | null;
    courses: PublicCourseType[];
    enrollments: UserEnrollmentType[];
}

export function HomeView({ userName, courses, enrollments }: HomeViewProps) {
    const isGuest = userName === null;
    const ongoing = enrollments.filter((enrollment) => !isComplete(enrollment)).slice(0, 3);
    const categories = courses.map((course) => course.category);

    return (
        <div className="space-y-6">
            {isGuest ? (
                <GuestHero />
            ) : (
                <h1 className="text-2xl font-bold tracking-tight">Hola, {userName}</h1>
            )}

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
                <div className="min-w-0 space-y-8">
                    {isGuest ? (
                        <StatGrid
                            stats={[
                                { label: "Cursos", value: courses.length, icon: BookOpen, tone: "info" },
                                { label: "Lecciones", value: courses.reduce((acc, c) => acc + c.totalLessons, 0), icon: ListChecks, tone: "success" },
                                { label: "Horas", value: courses.reduce((acc, c) => acc + c.duration, 0), icon: Clock, tone: "brand" },
                                { label: "Temas", value: new Set(categories).size, icon: Layers, tone: "neutral" },
                            ]}
                        />
                    ) : (
                        <EnrollmentStats enrollments={enrollments} />
                    )}

                    {/* En pantallas pequeñas, retomar un curso va antes que descubrir otros. */}
                    {ongoing.length > 0 && <ContinueLearning enrollments={ongoing} className="xl:hidden" />}

                    {courses.length > 0 && (
                        <section>
                            <SectionHeading title="Cursos recientes" href="/courses" />
                            <ul className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
                                {courses.slice(0, 3).map((course) => (
                                    <li key={course.id} className="w-72 shrink-0 snap-start sm:w-auto">
                                        <PublicCourseCard data={course} eager />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {enrollments.length > 0 && (
                        <section className="hidden md:block">
                            <SectionHeading title="Mis cursos" href="/mis-cursos" />
                            <EnrollmentTable enrollments={enrollments.slice(0, 5)} />
                        </section>
                    )}

                    {isGuest && <FaqSection />}
                </div>

                <aside className="min-w-0 space-y-8">
                    {courses.length > 0 && (
                        <section>
                            <SectionHeading title="Temas de los cursos" />
                            <TopicDonut categories={categories} />
                        </section>
                    )}
                    {ongoing.length > 0 && <ContinueLearning enrollments={ongoing} className="max-xl:hidden" />}
                </aside>
            </div>
        </div>
    );
}

function ContinueLearning({ enrollments, className }: { enrollments: UserEnrollmentType[]; className: string }) {
    return (
        <section className={className}>
            <SectionHeading title="Continuar aprendiendo" />
            <div className="space-y-3">
                {enrollments.map((enrollment) => (
                    <ContinueCard key={enrollment.id} enrollment={enrollment} />
                ))}
            </div>
        </section>
    );
}
