"use server"

import { requiredUser } from "@/app/data/user/require-user";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/type";
import { revalidatePath } from "next/cache";
import arcjet, { detectBot, fixedWindow } from "@/lib/arject";
import { request } from "@arcjet/next";

const aj = arcjet.withRule(
    detectBot({
        mode: "LIVE",
        allow: []
    })
).withRule(
    fixedWindow({
        window: "1m", // 1 minute
        mode: "LIVE",
        max: 10, // Max 10 requests per window
    })
)

export async function toggleLessonProgress(
    lessonId: string,
    courseSlug: string,
    completed: boolean
): Promise<ApiResponse> {
    const user = await requiredUser();

    try {
        const req = await request();
        const decision = await aj.protect(req, {
            fingerprint: user.id,
        });
        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                return {
                    status: "error",
                    message: "Demasiados intentos. Espera un minuto y vuelve a probar.",
                };
            } else {
                return {
                    status: "error",
                    message: "Detectamos actividad automática. Si no eres un bot, contacta con soporte.",
                };
            }
        }

        const lesson = await prisma.lesson.findUnique({
            where: { id: lessonId },
            select: {
                Chapter: { select: { courseId: true } },
            },
        });

        if (!lesson) {
            return {
                status: "error",
                message: "Lección no encontrada"
            }
        }

        const enrollment = await prisma.enrollment.findUnique({
            where: {
                userId_courseId: {
                    userId: user.id,
                    courseId: lesson.Chapter.courseId,
                },
            },
            select: { status: true },
        });

        if (enrollment?.status !== "Active") {
            return {
                status: "error",
                message: "No estás inscrito en este curso"
            }
        }

        await prisma.lessonProgress.upsert({
            where: {
                userId_lessonId: { userId: user.id, lessonId },
            },
            create: { userId: user.id, lessonId, completed },
            update: { completed },
        });

        revalidatePath(`/courses/${courseSlug}`);

        return {
            status: "success",
            message: completed ? "Lección marcada como completada" : "Lección marcada como pendiente",
        }
    } catch {
        return {
            status: "error",
            message: "Error al actualizar el progreso"
        }
    }
}
