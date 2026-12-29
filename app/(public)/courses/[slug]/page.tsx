import Image from "next/image";
import { BookOpen, ChartNoAxesColumn, Check, Clock, Layers } from "lucide-react";
import { getIndividualCourse } from "@/app/data/course/get-course";
import { getEnrollmentStatus } from "@/app/data/user/get-enrollment";
import { BackLink } from "@/components/courses/back-link";
import { CourseColumns } from "@/components/courses/course-columns";
import { LessonList } from "@/components/courses/lesson-list";
import { SectionHeading } from "@/components/courses/section-heading";
import { RenderDescription } from "@/components/rich-text-editor/render-description";
import { Card } from "@/components/ui/card";
import { useConstructUrl as constructUrl } from "@/hooks/use-construct-url";
import { categoryLabel, levelLabel, plural, priceLabel } from "@/lib/labels";
import { PurchaseCta } from "./_components/purchase-cta";

type Params = Promise<{ slug: string }>;

export default async function SlugPage({ params }: { params: Params }) {
    const { slug } = await params;
    const course = await getIndividualCourse(slug);
    const isEnrolled = (await getEnrollmentStatus(course.id)) === "Active";

    const totalLessons = course.chapter.reduce((acc, chapter) => acc + chapter.lessons.length, 0);
    const firstChapter = course.chapter[0];
    const firstLesson = firstChapter?.lessons[0];
    const continueHref =
        firstChapter && firstLesson ? `/courses/${slug}/${firstChapter.id}/${firstLesson.id}` : null;

    const facts = [
        { icon: BookOpen, text: plural(totalLessons, "lección", "lecciones") },
        { icon: Clock, text: plural(course.duration, "hora", "horas") },
        { icon: ChartNoAxesColumn, text: levelLabel(course.level) },
        { icon: Layers, text: categoryLabel(course.category) },
    ];
    const cta = (
        <PurchaseCta courseId={course.id} slug={slug} isEnrolled={isEnrolled} continueHref={continueHref} />
    );

    return (
        <>
            <BackLink href="/courses">Todos los cursos</BackLink>
            <CourseColumns
                lessonsLabel={`Lecciones (${totalLessons})`}
                media={
                    <>
                        <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                            {course.previewVideoKey ? (
                                <video
                                    src={constructUrl(course.previewVideoKey)}
                                    poster={constructUrl(course.fileKey)}
                                    controls
                                    controlsList="nodownload"
                                    className="size-full bg-black"
                                />
                            ) : (
                                <Image
                                    src={constructUrl(course.fileKey)}
                                    alt=""
                                    fill
                                    loading="eager"
                                    sizes="(min-width: 1024px) 60vw, 100vw"
                                    className="object-cover"
                                />
                            )}
                        </div>
                        <h1 className="mt-5 text-2xl font-bold tracking-tight text-balance md:text-3xl">{course.title}</h1>
                        <p className="mt-2 text-muted-foreground">{course.smallDescription}</p>
                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                            {facts.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-center gap-2">
                                    <Icon className="size-4 text-secondary-foreground" aria-hidden="true" />
                                    {text}
                                </li>
                            ))}
                        </ul>
                    </>
                }
                about={
                    <>
                        <SectionHeading title="Sobre este curso" />
                        <RenderDescription json={JSON.parse(course.description)} />
                    </>
                }
                lessons={
                    <div className="space-y-6">
                        <Card className="gap-4 px-5 py-5 max-lg:hidden">
                            {!isEnrolled && (
                                <p className="text-3xl font-bold tracking-tight">{priceLabel(course.price)}</p>
                            )}
                            {cta}
                            <ul className="space-y-2 text-muted-foreground">
                                {[
                                    "Acceso de por vida",
                                    plural(course.chapter.length, "capítulo", "capítulos"),
                                    plural(totalLessons, "lección", "lecciones"),
                                ].map((benefit) => (
                                    <li key={benefit} className="flex items-center gap-2">
                                        <Check className="size-4 text-success-foreground" aria-hidden="true" />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                        <div>
                            <SectionHeading title="Contenido del curso" />
                            <LessonList slug={slug} chapters={course.chapter} unlocked={isEnrolled} />
                        </div>
                    </div>
                }
            />

            {/* Acción principal siempre a mano en móvil */}
            <div className="sticky bottom-0 z-20 -mx-4 mt-6 border-t bg-card px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:-mx-6 md:px-6 lg:hidden">
                <div className="flex items-center gap-4">
                    {!isEnrolled && <p className="text-xl font-bold tracking-tight">{priceLabel(course.price)}</p>}
                    <div className="flex-1">{cta}</div>
                </div>
            </div>
        </>
    );
}
