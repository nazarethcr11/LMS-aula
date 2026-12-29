import Link from "next/link";
import { CircleCheck, Lock, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface LessonListProps {
    slug: string;
    chapters: { id: string; title: string; lessons: { id: string; title: string }[] }[];
    /** Sin acceso, las lecciones se muestran bloqueadas y no enlazan. */
    unlocked: boolean;
    activeLessonId?: string;
    completedLessonIds?: Set<string>;
}

export function LessonList({ slug, chapters, unlocked, activeLessonId, completedLessonIds }: LessonListProps) {
    return (
        <ol className="space-y-5">
            {chapters.map((chapter, chapterIndex) => (
                <li key={chapter.id}>
                    <h3 className="mb-2 text-xs font-medium text-muted-foreground">
                        Capítulo {chapterIndex + 1}: {chapter.title}
                    </h3>
                    <ol className="space-y-2">
                        {chapter.lessons.map((lesson, lessonIndex) => {
                            const active = lesson.id === activeLessonId;
                            const done = completedLessonIds?.has(lesson.id);
                            const Icon = unlocked ? Play : Lock;
                            const rowClass = cn(
                                "flex items-center gap-3 rounded-xl px-3 py-2.5 shadow-sm ring-1",
                                active ? "bg-primary text-primary-foreground ring-primary" : "bg-card ring-border"
                            );
                            const content = (
                                <>
                                    <span
                                        className={cn(
                                            "flex size-8 shrink-0 items-center justify-center rounded-full",
                                            active ? "bg-white text-[#5a43d3]" : "bg-secondary text-secondary-foreground"
                                        )}
                                    >
                                        <Icon className={cn("size-3.5", unlocked && "fill-current")} aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-sm font-semibold">{lesson.title}</span>
                                        <span className={cn("block text-xs", active ? "text-primary-foreground/90" : "text-muted-foreground")}>
                                            Lección {lessonIndex + 1}
                                        </span>
                                    </span>
                                    {done && (
                                        <CircleCheck
                                            className={cn("size-5 shrink-0", !active && "text-success-foreground")}
                                            aria-label="Completada"
                                        />
                                    )}
                                </>
                            );

                            return (
                                <li key={lesson.id}>
                                    {unlocked ? (
                                        <Link
                                            href={`/courses/${slug}/${chapter.id}/${lesson.id}`}
                                            aria-current={active ? "page" : undefined}
                                            className={cn(rowClass, "transition-shadow hover:shadow-md")}
                                        >
                                            {content}
                                        </Link>
                                    ) : (
                                        <div className={rowClass}>{content}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </li>
            ))}
        </ol>
    );
}
