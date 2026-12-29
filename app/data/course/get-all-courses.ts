import { prisma } from "@/lib/db";

export async function getAllCourses() {
    const data = await prisma.course.findMany({
        where: {
            status: "Published",
        },
        orderBy: {
            createdAt: "desc",
        },
        select: {
            title: true,
            price: true,
            smallDescription: true,
            slug: true,
            fileKey: true,
            id: true,
            level: true,
            duration: true,
            category: true,
            chapter: {
                select: { _count: { select: { lessons: true } } },
            },
        },

    });
    return data.map(({ chapter, ...course }) => ({
        ...course,
        totalLessons: chapter.reduce((acc, { _count }) => acc + _count.lessons, 0),
    }));
}

export type PublicCourseType = Awaited<ReturnType<typeof getAllCourses>>[0];