import { getCourseContent } from "@/app/data/user/get-course-content";
import { LessonView } from "@/components/courses/lesson-view";

type Params = Promise<{ slug: string; chapterId: string; lessonId: string }>;

export default async function LessonPage({ params }: { params: Params }) {
    const { slug, lessonId } = await params;
    const content = await getCourseContent(slug, lessonId);

    // La clave reinicia el video y las pestañas al cambiar de lección.
    return <LessonView key={lessonId} {...content} />;
}
