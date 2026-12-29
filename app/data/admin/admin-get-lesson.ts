import { prisma } from "@/lib/db";
import { requiredAdmin } from "./required-admin";
import { notFound } from "next/navigation";

export async function adminGetLesson(id: string) {
    await requiredAdmin();

    const data = await prisma.lesson.findUnique({
        where: {
            id: id
        },
        select:{
            title: true,
            description: true,
            videoKey: true,
            thumbnailKey: true,
            id: true,
            position: true,
            resources: {
                orderBy: { position: "asc" },
                select: { id: true, name: true, fileKey: true },
            },
        }
    });
    if(!data) {
        return notFound();
    }
    return data;
}

export type AdminGetLessonType = Awaited<ReturnType<typeof adminGetLesson>>;