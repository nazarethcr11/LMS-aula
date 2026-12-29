import { prisma } from "@/lib/db";
import { env } from "@/lib/env";
import { getPayPalAccessToken, PAYPAL_API } from "@/lib/paypal";

export async function POST(req: Request) {
    const body = await req.json();

    const verificationPayload = {
        auth_algo: req.headers.get("paypal-auth-algo"),
        cert_url: req.headers.get("paypal-cert-url"),
        transmission_id: req.headers.get("paypal-transmission-id"),
        transmission_sig: req.headers.get("paypal-transmission-sig"),
        transmission_time: req.headers.get("paypal-transmission-time"),
        webhook_id: env.PAYPAL_WEBHOOK_ID,
        webhook_event: body,
    };

    const accessToken = await getPayPalAccessToken();

    const verifyRes = await fetch(`${PAYPAL_API}/v1/notifications/verify-webhook-signature`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(verificationPayload),
    });

    const verification = await verifyRes.json();

    if (verification.verification_status !== "SUCCESS") {
        console.error("Firma de webhook invalida");
        return new Response("Firma invalida", { status: 400 });
    }

    const resource = body.resource;
    const enrollmentId: string | undefined = resource?.custom_id;

    if (!enrollmentId) {
        console.log("Evento sin custom_id, se ignora:", body.event_type);
        return new Response("ok", { status: 200 });
    }

    switch (body.event_type) {
        case "PAYMENT.CAPTURE.COMPLETED": {
            await prisma.enrollment.updateMany({
                where: { id: enrollmentId },
                data: { status: "Active" },
            });
            break;
        }
        case "PAYMENT.CAPTURE.DENIED":
        case "PAYMENT.CAPTURE.REFUNDED": {
            await prisma.enrollment.updateMany({
                where: { id: enrollmentId },
                data: { status: "Cancelled" },
            });
            break;
        }
        default:
            console.log("Evento no manejado:", body.event_type);
    }

    return new Response("ok", { status: 200 });
}
