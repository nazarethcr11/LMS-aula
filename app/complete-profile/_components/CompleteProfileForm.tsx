"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader, UserCheck } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function CompleteProfileForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [pending, startTransition] = useTransition();

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        country: "",
        phone: "",
        specialty: "",
        company: "",
        referralSource: "",
    });

    function updateField(field: keyof typeof form) {
        return (e: React.ChangeEvent<HTMLInputElement>) => {
            setForm((prev) => ({ ...prev, [field]: e.target.value }));
        };
    }

    function handleSubmit() {
        if (!form.firstName || !form.lastName || !form.country || !form.phone) {
            toast.error("Por favor, completa los campos obligatorios.");
            return;
        }

        startTransition(async () => {
            await authClient.updateUser({
                ...form,
                onboardingCompleted: true, // ← esta línea es la que faltaba
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("¡Perfil completado con éxito!");
                        const callbackURL = searchParams.get("callbackURL") || "/";
                        router.push(callbackURL);
                        router.refresh();
                    },
                    onError: (error) => {
                        toast.error(`Error al guardar el perfil: ${error.error.message}`);
                    },
                },
            });
        });
    }
    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle className="text-xl font-bold">Completa tu perfil</CardTitle>
                <CardDescription>
                    Necesitamos algunos datos más antes de que puedas continuar.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
                <div className="grid gap-3">

                    <h3 className="text-sm font-semibold text-muted-foreground">
                        Datos personales
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="grid gap-2">
                            <Label htmlFor="firstName">Nombres</Label>
                            <Input
                                id="firstName"
                                value={form.firstName}
                                onChange={updateField("firstName")}
                                placeholder="Juan"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="lastName">Apellidos</Label>
                            <Input
                                id="lastName"
                                value={form.lastName}
                                onChange={updateField("lastName")}
                                placeholder="Pérez"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="country">País</Label>
                        <Input
                            id="country"
                            value={form.country}
                            onChange={updateField("country")}
                            placeholder="Perú"
                            required
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="phone">Celular</Label>
                        <Input
                            id="phone"
                            value={form.phone}
                            onChange={updateField("phone")}
                            placeholder="+51 999 999 999"
                            required
                        />
                    </div>

                    <h3 className="mt-2 text-sm font-semibold text-muted-foreground">
                        Profesión
                    </h3>

                    <div className="grid gap-2">
                        <Label htmlFor="specialty">Especialidad</Label>
                        <Input
                            id="specialty"
                            value={form.specialty}
                            onChange={updateField("specialty")}
                            placeholder="Ingeniería de software"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="company">Empresa o institución</Label>
                        <Input
                            id="company"
                            value={form.company}
                            onChange={updateField("company")}
                            placeholder="Nombre de tu empresa"
                        />
                    </div>

                    <h3 className="mt-2 text-sm font-semibold text-muted-foreground">
                        Cómo nos contactó
                    </h3>

                    <div className="grid gap-2">
                        <Label htmlFor="referralSource">Medio de contacto</Label>
                        <Input
                            id="referralSource"
                            value={form.referralSource}
                            onChange={updateField("referralSource")}
                            placeholder="Instagram, referido, etc."
                        />
                    </div>
                </div>

                <Button className="w-full" onClick={handleSubmit} disabled={pending}>
                    {pending ? (
                        <>
                            <Loader className="size-4 animate-spin" />
                            <span>Guardando...</span>
                        </>
                    ) : (
                        <>
                            <UserCheck className="size-4" />
                            <span>Guardar y continuar</span>
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    );
}