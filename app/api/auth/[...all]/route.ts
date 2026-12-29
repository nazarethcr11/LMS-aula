import arject from "@/lib/arject";
import { auth } from "@/lib/auth";
import ip from "@arcjet/ip";
import arcjet, { type ArcjetDecision, type BotOptions, type EmailOptions, type ProtectSignupOptions, type SlidingWindowRateLimitOptions, detectBot, protectSignup, shield, slidingWindow } from "@arcjet/next";
import {toNextJsHandler} from "better-auth/next-js";
import {NextRequest} from "next/server";
import { email } from "zod";

const emailOptions = {
    mode: "LIVE",
    deny: ["DISPOSABLE", "INVALID", "NO_MX_RECORDS"],
}satisfies EmailOptions;

const botOptions = {
    mode: "LIVE",
    allow: [],
}satisfies BotOptions;

const rateLimitOptions = {
    mode: "LIVE",
    max: 5,
    interval: "2m",
}satisfies SlidingWindowRateLimitOptions<[]>;

const signupOptions = {
    email: emailOptions,
    bots: botOptions,
    rateLimit: rateLimitOptions,
}satisfies ProtectSignupOptions<[]>;

async function protect(req: NextRequest): Promise<ArcjetDecision> {
    const session= await auth.api.getSession({
        headers: req.headers,
    });
    let userId: string;
    if (session?.user.id) {
        userId = session.user.id;
    } else {
        userId = ip(req) || "127.0.0.1";
    }

    if (req.nextUrl.pathname.startsWith("/api/auth/signup")) {
        const body = await req.clone().json();
        if (typeof body.email === "string" ) {
            return arject
            .withRule(protectSignup(signupOptions))
            .protect(req, {email: body.email, fingerprint: userId});
        }else {
            return arject
            .withRule(detectBot(botOptions))
            .withRule(slidingWindow(rateLimitOptions))
            .protect(req, {fingerprint: userId});
        }
    }else {
        return arject
        .withRule(detectBot(botOptions))
        .protect(req, {fingerprint: userId});
    }
}

const authHandlers = toNextJsHandler(auth.handler);

export const {GET}=authHandlers;

export const POST= async (req: NextRequest) => {
    const decision = await protect(req);
    console.log("Arcjet Decision:", decision);
    if (decision.isDenied()){
        if (decision.reason.isRateLimit()){
            return new Response(null,{status: 429})
        }else if (decision.reason.isEmail()){
            let message: string;
            if (decision.reason.emailTypes.includes("INVALID")){
                message = "Email address format is invalid.Is there a typo?";
            } else if (decision.reason.emailTypes.includes("DISPOSABLE")){
                message = "Disposable email addresses are not allowed.";
            } else if (decision.reason.emailTypes.includes("NO_MX_RECORDS")){
                message = "Email address domain has no MX records.";
            } else {
                message = "An error occurred while validating the email address.";
            }
            return Response.json({error: message},{status: 400});
        } else {
            return new Response(null,{status: 403});
        }
    }
    return authHandlers.POST(req);
}