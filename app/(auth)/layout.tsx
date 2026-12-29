import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/general/brand-logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid min-h-svh lg:grid-cols-2">
            <div className="flex flex-col px-4 py-5 md:px-8">
                <Link
                    href="/"
                    className="flex w-fit items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Volver al inicio
                </Link>
                <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 py-10">
                    <BrandLogo className="self-center" />
                    {children}
                    <p className="text-center text-xs text-balance text-muted-foreground">
                        Al continuar, aceptas los términos de servicio y la política de privacidad.
                    </p>
                </main>
            </div>
            <aside className="relative isolate hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-end">
                <div className="absolute -top-32 -right-24 -z-10 size-112 rounded-full bg-white/10" aria-hidden="true" />
                <div className="absolute top-1/3 -left-24 -z-10 size-72 rounded-full border-36 border-white/10" aria-hidden="true" />
                <p className="max-w-md text-4xl leading-tight font-bold tracking-tight text-balance">
                    Tu próxima lección te está esperando
                </p>
                <p className="mt-4 max-w-sm text-primary-foreground/90">
                    Guarda tu avance y retoma cada curso donde lo dejaste.
                </p>
            </aside>
        </div>
    );
}
