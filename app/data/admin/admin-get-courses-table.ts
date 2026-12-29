import { prisma } from "@/lib/db";
import { requiredAdmin } from "./required-admin";

export async function adminGetCoursesTable() {
    await requiredAdmin();

    const courses = await prisma.course.findMany({
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            title: true,
            category: true,
            price: true,
            status: true,
            user: { select: { name: true } },
            _count: {
                select: {
                    enrollments: { where: { status: "Active" } },
                },
            },
        },
    });

    return courses.map((course) => ({
        id: course.id,
        title: course.title,
        category: course.category,
        status: course.status,
        students: course._count.enrollments,
        price: course.price,
        instructor: course.user.name,
    }));
}

export type AdminCoursesTableRow = Awaited<ReturnType<typeof adminGetCoursesTable>>[0];
