import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getPayPalAccessToken, PAYPAL_API } from "@/lib/paypal";

export async function POST(req: Request) {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
        return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const { courseId } = await req.json();

    const enrollment = await prisma.enrollment.findUnique({
        where: {
            userId_courseId: {
                userId: session.user.id,
                courseId,
            },
        },
        include: {
            Course: {
                select: { title: true },
            },
        },
    });

    if (!enrollment || enrollment.status !== "Pending") {
        return Response.json(
            { error: "No hay una inscripción pendiente para este curso" },
            { status: 400 }
        );
    }

    const accessToken = await getPayPalAccessToken();

    const res = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
            intent: "CAPTURE",
            purchase_units: [
                {
                    custom_id: enrollment.id,
                    description: enrollment.Course.title,
                    amount: {
                        currency_code: "USD",
                        value: enrollment.amount.toFixed(2),
                    },
                },
            ],
        }),
    });

    const order = await res.json();

    return Response.json({ orderId: order.id });
}
