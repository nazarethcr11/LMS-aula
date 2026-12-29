"use server"

import { requiredUser } from "@/app/data/user/require-user"
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/type"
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
        max: 5, // Max 5 requests per window
    })
)

export async function enrollInCourse(courseId: string): Promise<ApiResponse> {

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

        const course = await prisma.course.findUnique({
            where: {
                id: courseId,
                status: "Published",
            },
            select: {
                id: true,
                price: true,
            }
        });
        if (!course) {
            return {
                status: "error",
                message: "Curso no encontrado"
            }
        }

        const existingEnrollment = await prisma.enrollment.findUnique({
            where: {
                userId_courseId: {
                    userId: user.id,
                    courseId: course.id,
                },
            },
        });

        if (existingEnrollment?.status === "Active") {
            return {
                status: "error",
                message: "Ya estás inscrito en este curso"
            }
        }

        await prisma.enrollment.upsert({
            where: {
                userId_courseId: {
                    userId: user.id,
                    courseId: course.id,
                },
            },
            create: {
                userId: user.id,
                courseId: course.id,
                amount: course.price,
                status: "Pending",
            },
            update: {
                amount: course.price,
                status: "Pending",
            },
        });

        return {
            status: "success",
            message: "Inscripción iniciada"
        }
    } catch {
        return {
            status: "error",
            message: "Error al inscribirse en el curso"
        }
    }
}
