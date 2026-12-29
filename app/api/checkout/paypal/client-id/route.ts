import { getPayPalClientId } from "@/lib/paypal";

export async function GET() {
    return Response.json({ clientId: getPayPalClientId() });
}
