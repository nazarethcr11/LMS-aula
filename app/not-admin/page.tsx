import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Shield, ShieldX } from "lucide-react";
import Link from "next/link";

export default function NotAdminPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="max-w-md w-full">
                <CardHeader className="text-center">
                    <div className="bg-destructive/10 rounded-full p-4 w-fit mx-auto">
                     <ShieldX className="size-10 text-destructive" />
                    </div>
                    <CardTitle className="text-xl font-bold">Acceso restringido</CardTitle>
                    <CardDescription className="max-w-xs mx-auto">
                    No tienes permisos de administrador para acceder a esta página. Por favor, contacta al administrador del sistema si crees que esto es un error.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/" className={buttonVariants({ className: "w-full" })}> 
                    <ArrowLeft className="size-4 mr-2" />
                    Regresar a la página principal</Link>
                </CardContent>

            </Card>
        </div>
    );
} 