import "server-only";
import { requiredAdmin } from "./required-admin";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export async function adminGetCourse(id: string) {
    await requiredAdmin();

    const data = await prisma.course.findUnique({
        where: {
            id:id,
        },
        select: {
            id: true,
            title: true,
            description: true,
            smallDescription: true,
            duration: true,
            level: true,
            fileKey: true,
            previewVideoKey: true,
            price: true,
            slug: true,
            status: true,
            category: true,
            chapter: {
                select:{
                    id: true,
                    title: true,
                    position: true,
                    lessons:{
                        select:{
                            id: true,
                            title: true,
                            description: true,
                            thumbnailKey: true,
                            position: true,
                            videoKey: true,
                        }
                    }
                }
            }
        }
    })

    if (!data) {
        return notFound();
    }
    return data;
}

export type AdminCourseSingularType = Awaited<ReturnType<typeof adminGetCourse>>;