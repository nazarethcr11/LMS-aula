"use server";

import { requiredAdmin } from "@/app/data/admin/required-admin";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/type";
import { revalidatePath } from "next/cache";
import arcjet, { detectBot, fixedWindow } from "@/lib/arject";
import { request } from "@arcjet/next";

const aj =arcjet.withRule(
    detectBot({
        mode: "LIVE",
        allow: []
    })
).withRule(
    fixedWindow({
        window: "1m", // 1 minute
        mode: "LIVE",
        max: 5, // Max 10 requests per window
    })
)

export async function deleteCourse(courseId: string): Promise<ApiResponse> {
    const session = await requiredAdmin()
    try {
        const req = await request();
        const decision = await aj.protect(req,{
            fingerprint: session.user.id,
        });
        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                return {
                    status: "error",
                    message: "Demasiados intentos. Espera un minuto y vuelve a probar.",
                };
            }else{
                return {
                status: "error",
                message: "Detectamos actividad automática. Si no eres un bot, contacta con soporte.",
            };
            }
        }
        

        await prisma.course.delete({
            where: {
                id: courseId
            }
        });

        revalidatePath("/admin/courses");

        return {
            status: "success",
            message: "Curso eliminado correctamente"
        }

    }catch{
        return {
            status: "error",
            message: "Error al eliminar el curso"
        }
    }
}