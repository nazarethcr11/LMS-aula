"use server";

import { requiredAdmin } from "@/app/data/admin/required-admin";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/type";
import { lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";

export async function updateLesson(values : LessonSchemaType, lessonId: string): Promise<ApiResponse>{
    await requiredAdmin()

    try{
        const result = lessonSchema.safeParse(values);

        if (!result.success) {
            return {
                status: "error",
                message: "Error de validación de datos"
            }
        }

        const resources = result.data.resources ?? [];

        await prisma.$transaction(async (tx) => {
            await tx.lesson.update({
                where: {
                    id: lessonId
                },
                data: {
                    title: result.data.name,
                    description: result.data.description,
                    thumbnailKey: result.data.thumbnailKey,
                    videoKey: result.data.videoKey,
                }
            });

            const existingResources = await tx.lessonResource.findMany({
                where: { lessonId },
                select: { id: true },
            });

            const submittedIds = new Set(
                resources.filter((r) => r.id).map((r) => r.id as string)
            );

            const idsToDelete = existingResources
                .map((r) => r.id)
                .filter((id) => !submittedIds.has(id));

            if (idsToDelete.length > 0) {
                await tx.lessonResource.deleteMany({
                    where: { id: { in: idsToDelete } },
                });
            }

            for (const [index, resource] of resources.entries()) {
                if (resource.id) {
                    await tx.lessonResource.update({
                        where: { id: resource.id },
                        data: {
                            name: resource.name,
                            fileKey: resource.fileKey,
                            position: index,
                        },
                    });
                } else {
                    await tx.lessonResource.create({
                        data: {
                            name: resource.name,
                            fileKey: resource.fileKey,
                            position: index,
                            lessonId,
                        },
                    });
                }
            }
        });

        return {
            status: "success",
            message: "Lección actualizada correctamente"
        }
    }catch{
        return {
            status: "error",
            message: "Error al actualizar la lección"
        }
    }
}