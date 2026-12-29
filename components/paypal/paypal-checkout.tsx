"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { toast } from "sonner";

interface PayPalCheckoutProps {
    courseId: string;
}

export default function PayPalCheckout({ courseId }: PayPalCheckoutProps) {
    const [clientId, setClientId] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        fetch("/api/checkout/paypal/client-id")
            .then((res) => res.json())
            .then((data) => setClientId(data.clientId));
    }, []);

    if (!clientId) {
        return <p className="text-center text-sm text-muted-foreground">Cargando...</p>;
    }

    return (
        <PayPalScriptProvider options={{ clientId, currency: "USD" }}>
            <PayPalButtons
                style={{ layout: "vertical", color: "gold", shape: "rect" }}
                createOrder={async () => {
                    const res = await fetch("/api/checkout/paypal/create-order", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ courseId }),
                    });
                    const data = await res.json();
                    if (!res.ok) {
                        toast.error(data.error ?? "No se pudo iniciar el pago");
                        throw new Error(data.error ?? "No se pudo iniciar el pago");
                    }
                    return data.orderId;
                }}
                onApprove={async (data) => {
                    const res = await fetch("/api/checkout/paypal/capture-order", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ orderId: data.orderID }),
                    });
                    const result = await res.json();

                    if (!res.ok) {
                        toast.error(result.error ?? "No se pudo confirmar el pago");
                        return;
                    }

                    toast.success("Pago exitoso. Ya tienes acceso al curso.");
                    router.refresh();
                }}
                onError={(err) => {
                    console.error("Error de PayPal:", err);
                    toast.error("Hubo un error con el pago");
                }}
            />
        </PayPalScriptProvider>
    );
}
