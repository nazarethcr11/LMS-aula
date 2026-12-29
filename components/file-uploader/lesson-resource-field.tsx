"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Paperclip, XIcon } from "lucide-react";
import { toast } from "sonner";
import { useConstructUrl } from "@/hooks/use-construct-url";

const MAX_RESOURCE_SIZE = 25 * 1024 * 1024; // 25MB

interface iAppProps {
    name: string;
    fileKey: string;
    onNameChange: (name: string) => void;
    onFileChange: (fileKey: string) => void;
    onRemove: () => void;
}

export function LessonResourceField({
    name,
    fileKey,
    onNameChange,
    onFileChange,
    onRemove,
}: iAppProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const fileUrl = useConstructUrl(fileKey);

    async function uploadFile(file: File) {
        if (file.size > MAX_RESOURCE_SIZE) {
            toast.error("El archivo es demasiado grande. El tamaño máximo es 25MB.");
            return;
        }

        setUploading(true);
        setProgress(0);

        try {
            const presignedResponse = await fetch("/api/s3/upload", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fileName: file.name,
                    contentType: file.type,
                    size: file.size,
                    isImage: false,
                }),
            });

            if (!presignedResponse.ok) {
                toast.error("Error al obtener la URL pre-firmada");
                setUploading(false);
                return;
            }

            const { presignedUrl, key } = await presignedResponse.json();

            await new Promise<void>((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                xhr.upload.onprogress = (event) => {
                    if (event.lengthComputable) {
                        setProgress(Math.round((event.loaded / event.total) * 100));
                    }
                };
                xhr.onload = () => {
                    if (xhr.status >= 200 && xhr.status < 300) {
                        resolve();
                    } else {
                        reject(new Error("Error al subir el archivo"));
                    }
                };
                xhr.onerror = () => reject(new Error("Error al subir el archivo"));
                xhr.open("PUT", presignedUrl);
                xhr.setRequestHeader("Content-Type", file.type);
                xhr.send(file);
            });

            onFileChange(key);
            if (!name) {
                onNameChange(file.name);
            }
            toast.success("Archivo subido correctamente");
        } catch {
            toast.error("Error al subir el archivo");
        } finally {
            setUploading(false);
        }
    }

    async function handleRemoveFile() {
        if (!fileKey) return;
        try {
            await fetch("/api/s3/delete", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key: fileKey }),
            });
        } catch {
            // Best-effort cleanup; no necesita bloquear la UI si falla.
        }
        onFileChange("");
    }

    return (
        <div className="flex items-center gap-2 rounded-md border p-3">
            <Input
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="Nombre del recurso (ej. Archivo JSON del ejercicio)"
                className="flex-1"
            />

            {uploading ? (
                <span className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap">
                    <Loader2 className="size-4 animate-spin" />
                    {progress}%
                </span>
            ) : fileKey ? (
                <a
                    href={fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex max-w-40 items-center gap-1 truncate text-sm text-primary hover:underline"
                >
                    <Paperclip className="size-4 shrink-0" />
                    <span className="truncate">Archivo cargado</span>
                </a>
            ) : (
                <label className="cursor-pointer whitespace-nowrap text-sm text-primary hover:underline">
                    Seleccionar archivo
                    <input
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) uploadFile(file);
                        }}
                    />
                </label>
            )}

            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={async () => {
                    if (fileKey) await handleRemoveFile();
                    onRemove();
                }}
            >
                <XIcon className="size-4" />
            </Button>
        </div>
    );
}
