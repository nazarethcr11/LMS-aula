import "server-only";
import { prisma } from "@/lib/db";
import { requiredUser } from "./require-user";
import { notFound, redirect } from "next/navigation";

export async function getCourseContent(slug: string, lessonId: string) {
    const user = await requiredUser();

    const course = await prisma.course.findUnique({
        where: { slug },
        select: {
            id: true,
            title: true,
            slug: true,
            chapter: {
                orderBy: { position: "asc" },
                select: {
                    id: true,
                    title: true,
                    lessons: {
                        orderBy: { position: "asc" },
                        select: { id: true, title: true },
                    },
                },
            },
        },
    });

    if (!course) {
        return notFound();
    }

    const enrollment = await prisma.enrollment.findUnique({
        where: {
            userId_courseId: { userId: user.id, courseId: course.id },
        },
        select: { status: true },
    });

    if (enrollment?.status !== "Active") {
        redirect(`/courses/${slug}`);
    }

    const lesson = await prisma.lesson.findUnique({
        where: { id: lessonId },
        select: {
            id: true,
            title: true,
            description: true,
            videoKey: true,
            chapterId: true,
            resources: {
                orderBy: { position: "asc" },
                select: { id: true, name: true, fileKey: true },
            },
        },
    });

    if (!lesson || !course.chapter.some((chapter) => chapter.id === lesson.chapterId)) {
        return notFound();
    }

    const completedLessons = await prisma.lessonProgress.findMany({
        where: {
            userId: user.id,
            completed: true,
            Lesson: { Chapter: { courseId: course.id } },
        },
        select: { lessonId: true },
    });

    const completedLessonIds = new Set(completedLessons.map((row) => row.lessonId));

    return { course, lesson, completedLessonIds };
}
