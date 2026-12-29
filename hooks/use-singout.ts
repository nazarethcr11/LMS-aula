"use client"

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useSignOut() {
    const router = useRouter();
    const handleSignOut = async function signOut() {
            await authClient.signOut({
              fetchOptions: {
                onSuccess: () => {
                  router.push("/");
                  router.refresh();
                  toast.success("Sesión cerrada correctamente.");
                },
                onError: () => {
                  toast.error(`Error al cerrar sesión. Por favor, inténtalo de nuevo.`);
                }
              }
            });
          }
    return handleSignOut;
}
    