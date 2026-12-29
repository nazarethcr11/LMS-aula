import Link from "next/link";
import { ChevronLeft, ChevronRight, Download, Paperclip } from "lucide-react";
import { LessonProgressButton } from "@/app/(public)/courses/[slug]/[chapterId]/[lessonId]/_components/lesson-progress-button";
import type { getCourseContent } from "@/app/data/user/get-course-content";
import { RenderDescription } from "@/components/rich-text-editor/render-description";
import { buttonVariants } from "@/components/ui/button";
import { useConstructUrl as constructUrl } from "@/hooks/use-construct-url";
import { BackLink } from "./back-link";
import { CourseColumns } from "./course-columns";
import { LessonList } from "./lesson-list";
import { SectionHeading } from "./section-heading";

type LessonViewProps = Awaited<ReturnType<typeof getCourseContent>>;

export function LessonView({ course, lesson, completedLessonIds }: LessonViewProps) {
    const lessons = course.chapter.flatMap((chapter) =>
        chapter.lessons.map(({ id }) => ({ id, href: `/courses/${course.slug}/${chapter.id}/${id}` }))
    );
    const currentIndex = lessons.findIndex(({ id }) => id === lesson.id);
    const previous = lessons[currentIndex - 1];
    const next = lessons[currentIndex + 1];
    const progress = Math.round((completedLessonIds.size / lessons.length) * 100);

    return (
        <>
            <BackLink href={`/courses/${course.slug}`}>{course.title}</BackLink>
            <CourseColumns
                lessonsLabel={`Lecciones (${lessons.length})`}
                media={
                    <>
                        <div className="aspect-video overflow-hidden rounded-xl bg-black">
                            {lesson.videoKey ? (
                                <video
                                    src={constructUrl(lesson.videoKey)}
                                    controls
                                    controlsList="nodownload"
                                    className="size-full"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-sm text-white/75">
                                    Esta lección no tiene video
                                </div>
                            )}
                        </div>
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                            <h1 className="text-xl font-bold tracking-tight text-balance md:text-2xl">{lesson.title}</h1>
                            <LessonProgressButton
                                lessonId={lesson.id}
                                courseSlug={course.slug}
                                completed={completedLessonIds.has(lesson.id)}
                            />
                        </div>
                        <nav aria-label="Lecciones" className="mt-4 flex justify-between gap-3">
                            {previous ? (
                                <Link href={previous.href} className={buttonVariants({ variant: "outline" })}>
                                    <ChevronLeft className="size-4" aria-hidden="true" />
                                    Anterior
                                </Link>
                            ) : (
                                <span />
                            )}
                            {next && (
                                <Link href={next.href} className={buttonVariants({ variant: "outline" })}>
                                    Siguiente
                                    <ChevronRight className="size-4" aria-hidden="true" />
                                </Link>
                            )}
                        </nav>
                    </>
                }
                about={
                    <div className="space-y-6">
                        <div>
                            <SectionHeading title="Sobre esta lección" />
                            {lesson.description ? (
                                <RenderDescription json={JSON.parse(lesson.description)} />
                            ) : (
                                <p className="text-sm text-muted-foreground">Esta lección no tiene descripción.</p>
                            )}
                        </div>
                        {lesson.resources.length > 0 && (
                            <div>
                                <SectionHeading title="Recursos" />
                                <ul className="space-y-2">
                                    {lesson.resources.map((resource) => (
                                        <li key={resource.id}>
                                            <a
                                                href={constructUrl(resource.fileKey)}
                                                download
                                                className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 text-sm shadow-sm ring-1 ring-border transition-shadow hover:shadow-md"
                                            >
                                                <Paperclip className="size-4 shrink-0 text-secondary-foreground" aria-hidden="true" />
                                                <span className="flex-1 truncate font-medium">{resource.name}</span>
                                                <Download className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                }
                lessons={
                    <>
                        <div className="mb-5">
                            <div className="flex items-center justify-between text-sm">
                                <h2 className="text-base font-semibold tracking-tight">Progreso del curso</h2>
                                <span className="text-muted-foreground tabular-nums">
                                    {completedLessonIds.size}/{lessons.length}
                                </span>
                            </div>
                            <div
                                role="progressbar"
                                aria-label="Progreso del curso"
                                aria-valuenow={progress}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted-foreground/20"
                            >
                                <div className="h-full rounded-full bg-chart-1" style={{ width: `${progress}%` }} />
                            </div>
                        </div>
                        <LessonList
                            slug={course.slug}
                            chapters={course.chapter}
                            unlocked
                            activeLessonId={lesson.id}
                            completedLessonIds={completedLessonIds}
                        />
                    </>
                }
            />
        </>
    );
}
