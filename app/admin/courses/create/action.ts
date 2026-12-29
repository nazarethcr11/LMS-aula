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
                message: "Too many requests. Please try again later.",
            };
        }else{
            return {
            status: "error",
            message: "Looks like you are a bot. If you are not, please contact support.",
        };
        }
    }

    const validation = courseSchema.safeParse(values);
    if (!validation.success) {
        return {
            status: "error",
            message: "Invalid form data",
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
        message: "Course created successfully",
    };
  } catch {
    return {
        status: "error",
        message: "Failed to create course",
    };
  }
}