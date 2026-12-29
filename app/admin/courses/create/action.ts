"use server";
import { requiredAdmin } from "@/app/data/admin/required-admin";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/type";
import { courseSchema, CourseSchemaType } from "@/lib/zodSchemas";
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

export async function CreateCourse(values: CourseSchemaType): Promise<ApiResponse> {
  
    const session = await requiredAdmin();
  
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

    const validation = courseSchema.safeParse(values);
    if (!validation.success) {
        return {
            status: "error",
            message: "Revisa los datos del formulario",
        }
    }
    await prisma.course.create({
        data: {
            ...validation.data,
            userId: session?.user?.id as string,
        },
    });
    return {
        status: "success",
        message: "Curso creado correctamente",
    };
  } catch {
    return {
        status: "error",
        message: "Error al crear el curso",
    };
  }
}