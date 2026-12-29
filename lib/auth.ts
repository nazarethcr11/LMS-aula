import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db";
import { env } from "./env";
import { emailOTP } from "better-auth/plugins"
import { resend } from "./resend";
import { admin } from "better-auth/plugins"
import { brand } from "./brand";

/** Duración del código de acceso; el correo muestra este mismo valor. */
const OTP_MINUTES = 10;

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    socialProviders: {
        google: { 
            clientId: env.GOOGLE_CLIENT_ID, 
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        }, 
    },

    user: {
        additionalFields: {
            firstName: { type: "string", required: false, input: true },
            lastName: { type: "string", required: false, input: true },
            country: { type: "string", required: false, input: true },
            phone: { type: "string", required: false, input: true },
            specialty: { type: "string", required: false, input: true },
            company: { type: "string", required: false, input: true },
            referralSource: { type: "string", required: false, input: true },
            onboardingCompleted: { type: "boolean", required: false, defaultValue: false, input: true },
        },
    },

    plugins: [
        emailOTP({
            expiresIn: OTP_MINUTES * 60,
            async sendVerificationOTP({email, otp}) {
                await resend.emails.send({
                from: `${brand.name} <onboarding@resend.dev>`,
                to: [email],
                subject: `${brand.name} - Verificación de correo electrónico`,
                html: `<html><body>
                        <h1>Verificación de correo electrónico</h1>
                        <p>Su código de verificación es: <strong>${otp}</strong></p>
                        <p>Este código es válido por ${OTP_MINUTES} minutos.</p>
                        <p>Si no solicitó este código, puede ignorar este correo electrónico.</p>
                    </body></html>`,
                });
            }       
        }),
        admin()
    ]
});