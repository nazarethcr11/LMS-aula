import "server-only";
import { env } from "./env";

const isLive = env.PAYPAL_ENV === "live";

export const PAYPAL_API = isLive
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";

const CLIENT_ID = isLive ? env.PAYPAL_CLIENT_ID_LIVE : env.PAYPAL_CLIENT_ID_SANDBOX;
const SECRET = isLive ? env.PAYPAL_SECRET_LIVE : env.PAYPAL_SECRET_SANDBOX;

export async function getPayPalAccessToken() {
    const auth = Buffer.from(`${CLIENT_ID}:${SECRET}`).toString("base64");

    const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
        method: "POST",
        headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: "grant_type=client_credentials",
    });

    const data = await res.json();
    return data.access_token as string;
}

export function getPayPalClientId() {
    return CLIENT_ID;
}
