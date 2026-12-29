import type { CourseStatus } from "@prisma/client";
import { notFound } from "next/navigation";
import { getEnrollmentStatus } from "@/app/data/user/get-enrollment";
import { getSessionUser } from "@/app/data/user/get-session-user";
import { prisma } from "@/lib/db";

export async function getIndividualCourse(slug: string) {
    const course = await prisma.course.findUnique({
        where: {
            slug: slug,
        },
        select: {
            title: true,
            price: true,
            description: true,
            duration: true,
            level: true,
            category: true,
            smallDescription: true,
            fileKey: true,
            previewVideoKey: true,
            id: true,
            status: true,
            chapter:{
                select:{
                    id: true,
                    title: true,
                    lessons:{
                        select:{
                            id: true,
                            title: true,
                        },
                        orderBy:{
                            position: "asc",
                        },
                    },
            },
            orderBy: {
                position: "asc",
            },
        },
        },
    });
    if (!course || !(await canViewCourse(course.id, course.status))) {
        notFound();
    }
    return course;
}

/** Un borrador o un curso archivado solo lo ven los administradores y quienes ya lo compraron. */
async function canViewCourse(courseId: string, status: CourseStatus) {
    if (status === "Published") {
        return true;
    }
    const user = await getSessionUser();
    if (!user) {
        return false;
    }
    return user.role === "admin" || (await getEnrollmentStatus(courseId)) === "Active";
}