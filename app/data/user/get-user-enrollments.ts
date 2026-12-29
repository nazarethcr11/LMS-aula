import { prisma } from "@/lib/db";
import { requiredUser } from "./require-user";

export async function getUserEnrollments() {
    const user = await requiredUser();

    const enrollments = await prisma.enrollment.findMany({
        where: {
            userId: user.id,
            status: "Active",
        },
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            Course: {
                select: {
                    id: true,
                    title: true,
                    slug: true,
                    fileKey: true,
                    smallDescription: true,
                    level: true,
                    duration: true,
                    category: true,
                    chapter: {
                        orderBy: { position: "asc" },
                        select: {
                            id: true,
                            lessons: {
                                orderBy: { position: "asc" },
                                select: {
                                    id: true,
                                    lessonProgress: {
                                        where: { userId: user.id, completed: true },
                                        select: { id: true },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    });

    return enrollments.map((enrollment) => {
        const lessons = enrollment.Course.chapter.flatMap((chapter) => chapter.lessons);
        const totalLessons = lessons.length;
        const completedLessons = lessons.filter((lesson) => lesson.lessonProgress.length > 0).length;

        const firstChapter = enrollment.Course.chapter[0];
        const firstLesson = firstChapter?.lessons[0];
        const continueHref =
            firstChapter && firstLesson
                ? `/courses/${enrollment.Course.slug}/${firstChapter.id}/${firstLesson.id}`
                : `/courses/${enrollment.Course.slug}`;

        return {
            id: enrollment.id,
            course: {
                id: enrollment.Course.id,
                title: enrollment.Course.title,
                slug: enrollment.Course.slug,
                fileKey: enrollment.Course.fileKey,
                smallDescription: enrollment.Course.smallDescription,
                level: enrollment.Course.level,
                duration: enrollment.Course.duration,
                category: enrollment.Course.category,
            },
            totalLessons,
            completedLessons,
            continueHref,
        };
    });
}

export type UserEnrollmentType = Awaited<ReturnType<typeof getUserEnrollments>>[0];
