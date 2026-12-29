"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader, Send } from 'lucide-react';
import { FcGoogle } from "react-icons/fc";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
    const router = useRouter();
    const [googlePending, startGoogleTransition] = useTransition();
    const [emailPending, startEmailTransition] = useTransition();
    const [email, setEmail] = useState("");

    async function signInWithGoogle() {
        startGoogleTransition(async () => {
            await authClient.signIn.social({
                provider: "google",
                callbackURL: "/",
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Inicio de sesión iniciado con Google.");
                    },
                    onError: (error) => {
                        toast.error(`Error al iniciar sesión: ${error.error.message}`);
                    }
                }
            })
        });
    }
    function signInWithEmail() {
        startEmailTransition(async () => {
            await authClient.emailOtp.sendVerificationOtp({
                email: email,
                type: "sign-in",
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Se ha enviado un correo electrónico con el código de verificación.");
                        router.push(`/verify-request?email=${email}`);
                    },
                    onError: (error) => {
                        toast.error(`Error al enviar el correo electrónico: ${error.error.message}`);
                    }
                }
            })
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl font-bold">Te damos la bienvenida</CardTitle>
                <CardDescription>
                    Inicia sesión o crea tu cuenta para continuar.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
                <Button onClick={signInWithGoogle} disabled={googlePending} variant="outline" size="lg" className="w-full">
                    {googlePending ? (
                        <>
                            <Loader className="size-4 animate-spin" />
                            <span>Cargando...</span>
                        </>
                    ) : (
                        <>
                            <FcGoogle className="size-5" aria-hidden="true" />
                            <span>Continuar con Google</span>
                        </>
                    )}
                </Button>

                <div className="flex items-center py-2">
                    <div className="grow border-t"></div>
                    <span className="mx-3 text-xs text-muted-foreground">
                        o con tu correo
                    </span>
                    <div className="grow border-t"></div>
                </div>

                <div className="grid gap-3">
                    <div className="grid gap-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="m@ejemplo.com"
                            required
                        />
                    </div>

                    <Button size="lg" className="w-full" onClick={signInWithEmail} disabled={emailPending}>
                        {emailPending ? (
                            <>
                                <Loader className="size-4 animate-spin" />
                                <span>Cargando...</span>
                            </>
                        ) : (
                            <>
                                <Send className="size-4" aria-hidden="true" />
                                <span>Continuar con correo</span>
                            </>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}