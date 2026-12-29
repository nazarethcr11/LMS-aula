import { env } from "@/lib/env";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import {z} from "zod";
import {v4 as uuidv4} from "uuid";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { S3 } from "@/lib/s3-client";
import arcjet, { detectBot, fixedWindow } from "@/lib/arject";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { requiredAdmin } from "@/app/data/admin/required-admin";

export const fileUploadSchema = z.object({
    fileName: z.string().min(1, { message: "El nombre del archivo es obligatorio" }),
    contentType: z.string().min(1, { message: "El tipo de contenido es obligatorio" }),
    size: z.number().min(1, { message: "El tamaño del archivo es obligatorio" }),
    isImage: z.boolean(),
});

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

export async function POST(request: Request) {

    const session = await requiredAdmin();
    try{

        const decision = await aj.protect(
            request,{
                fingerprint: session?.user?.id as string,
            }
        );

        if (decision.isDenied()) {
            return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
        }

        const body = await request.json();

        const validation = fileUploadSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json({ error: 'Invalid Request Body' }, { status: 400 });
        }

        const{fileName,contentType,size}=validation.data;

        const uniqueFileName = `${uuidv4()}-${fileName}`;

        const command = new PutObjectCommand({
            Bucket: env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES,
            Key: uniqueFileName,
            ContentType: contentType,
            ContentLength: size,
        });

        const presignedUrl  = await getSignedUrl(
            S3,command,{expiresIn: 3600}
        );


        const response ={
            presignedUrl ,
            key: uniqueFileName,
        }
        return NextResponse.json(response);
    }
    catch {
        return NextResponse.json({ error: 'Failed to generate presigned URL' }, { status: 500 });
    }
}