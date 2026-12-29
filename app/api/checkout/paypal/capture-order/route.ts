import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getPayPalAccessToken, PAYPAL_API } from "@/lib/paypal";

export async function POST(req: Request) {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
        return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const { orderId } = await req.json();

    const accessToken = await getPayPalAccessToken();

    const res = await fetch(`${PAYPAL_API}/v2/checkout/orders/${orderId}/capture`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
    });

    const capture = await res.json();
    const captureDetail = capture.purchase_units?.[0]?.payments?.captures?.[0];
    const enrollmentId: string | undefined = captureDetail?.custom_id;

    if (capture.status !== "COMPLETED" || !enrollmentId) {
        return Response.json({ error: "El pago no pudo completarse" }, { status: 400 });
    }

    const updated = await prisma.enrollment.updateMany({
        where: {
            id: enrollmentId,
            userId: session.user.id,
        },
        data: {
            status: "Active",
        },
    });

    if (updated.count === 0) {
        return Response.json({ error: "No se pudo actualizar la inscripción" }, { status: 400 });
    }

    return Response.json({ status: "success" });
}
