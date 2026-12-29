"use client";
import { useCallback, useEffect, useState } from "react";
import { FileRejection, useDropzone } from "react-dropzone";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import { RenderEmptyState, RenderErrorState, RenderUploadedState, RenderUploadingState } from "./render-state";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { file } from "zod";


interface UploaderState {
    id: string | null;
    file : File | null;
    uploading: boolean;
    progress: number;
    key?: string;
    isDeleting: boolean;
    error: boolean;
    objectUrl?: string;
    fileType: "image" | "video";
}

interface iAppProps {
    value?: string;
    onChange?: (value: string) => void;
    fileTypeAccepted: "image" | "video";
}

export function Uploader({value, onChange, fileTypeAccepted}: iAppProps) {

    const fileUrl =useConstructUrl(value|| '');

    const [fileState, setFileState] = useState<UploaderState>({
        id: null,
        file: null,
        uploading: false,
        progress: 0,
        isDeleting: false,
        error: false,
        fileType: fileTypeAccepted,
        key: value,
        objectUrl: value? fileUrl: undefined,
    });

    const uploadFile = useCallback(
        async(file: File)=>{
            setFileState((prev) => ({
            ...prev,
            uploading: true,
            progress: 0,
        }));

        try {
            //1. get presigned url 
            const presignedResponse = await fetch("/api/s3/upload", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    fileName: file.name,
                    contentType: file.type,
                    size: file.size,
                    isImage: fileTypeAccepted === "image"? true : false,
                }),
            });

            if (!presignedResponse.ok) {
                toast.error("Error al obtener la URL pre-firmada");
                setFileState((prev) => ({
                    ...prev,
                    uploading: false,
                    progress: 0,
                    error: true,
                }));
                return;
            }

            const {presignedUrl, key} = await presignedResponse.json();
            
            await new Promise<void>((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                xhr.upload.onprogress = (event) => {
                    if (event.lengthComputable) {
                        const progress = Math.round((event.loaded / event.total) * 100);
                        setFileState((prev) => ({
                            ...prev,
                            progress: progress,
                        }));
                    }
                }
                xhr.onload = () => {
                    if (xhr.status >= 200 || xhr.status === 204) {
                        setFileState((prev) => ({
                            ...prev,
                            progress: 100,
                            uploading: false,
                            key: key,
                        }));

                        onChange?.(key);

                        toast.success("Archivo subido correctamente");
                        resolve();
                    } else {
                        reject(new Error(`Error al subir el archivo`));
                    }
                };
                xhr.onerror = () => {
                    reject(new Error(`Error al subir el archivo`));
                }
                xhr.open("PUT", presignedUrl);
                xhr.setRequestHeader("Content-Type", file.type);
                xhr.send(file);
            });
        } 
        catch {
            toast.error("Error al subir el archivo");
            setFileState((prev) => ({
                ...prev,
                progress: 0,
                error: true,
                uploading: false,
            }));
        }
        },[onChange, fileTypeAccepted]
    )



    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            const file = acceptedFiles[0];

            if(fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
                URL.revokeObjectURL(fileState.objectUrl);
            }

            setFileState({
                file: file,
                uploading: false,
                progress: 0,
                objectUrl: URL.createObjectURL(file),
                error: false,
                id: uuidv4(),
                isDeleting: false,
                fileType: fileTypeAccepted,
            });
            uploadFile(file);
        }
    }, [fileState.objectUrl, uploadFile, fileTypeAccepted]);

    async function handleRemoveFile() {
        if (fileState.isDeleting || !fileState.objectUrl) return;

        try {
            setFileState((prev) => ({
                ...prev,
                isDeleting: true,
            }));

            const response = await fetch("/api/s3/delete", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    key: fileState.key,
                }),
            });

            if (!response.ok) {
               toast.error("Error al eliminar el archivo");
               setFileState((prev) => ({
                    ...prev,
                    isDeleting: true,
                    error: true,
                }));
                return;
            }
            if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
                URL.revokeObjectURL(fileState.objectUrl);
            }

            onChange?.("");

            setFileState(() => ({
                file: null,
                uploading: false,
                progress: 0,
                objectUrl: undefined,
                error: false,
                fileType: fileTypeAccepted,
                id: null,
                isDeleting: false,
            }));
            toast.success("Archivo eliminado correctamente");
        }
        catch {
            toast.error("Error al eliminar el archivo");
            setFileState((prev) => ({
                ...prev,
                isDeleting: false,
                error: true,
            }));
        }
    }

    function rejectFiles(fileRejection: FileRejection[]) {
        if (fileRejection.length) {
            const tooManyFiles = fileRejection.find((rejection) => rejection.errors[0].code === "too-many-files");
            const fileTooLarge = fileRejection.find((rejection) => rejection.errors[0].code === "file-too-large");
            const invalidFileType = fileRejection.find((rejection) => rejection.errors[0].code === "file-invalid-type");
            
            if (tooManyFiles) {
                    toast.error("Solo se permite subir un archivo a la vez");
                }
            if (fileTooLarge) {
                    toast.error("El archivo es demasiado grande. El tamaño máximo es 5MB.");
                }
            if (invalidFileType) {
                    toast.error("El tipo de archivo no es válido. Solo se permiten imágenes.");
                }
        }
    }

    function renderContent() {
        if (fileState.uploading) {
            return (
                <RenderUploadingState progress={fileState.progress} file={fileState.file as File} />
            );
        }
        if (fileState.error) {
            return (
                <RenderErrorState />
            );
        }
        if (fileState.objectUrl) {
            return (
                <RenderUploadedState handleRemoveFile={handleRemoveFile} isDeleting={fileState.isDeleting} previewUrl={fileState.objectUrl} fileType={fileState.fileType} />
            );
        }
        return <RenderEmptyState isDragActive={isDragActive} />;
    }

    useEffect(() => {
        return () => {
            if (fileState.objectUrl && !fileState.objectUrl.startsWith("http")) {
                URL.revokeObjectURL(fileState.objectUrl);
            }
        };
    }, [fileState.objectUrl]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: fileTypeAccepted === "image" ? {
            "image/*": [],
        } : {
            "video/*": [],
        },
        maxFiles: 1,
        multiple: false,
        maxSize: fileTypeAccepted === "image" ? 5 * 1024 * 1024 : 5000 * 1024 * 1024, // 5MB for images, 5Gb for videos
        onDropRejected: rejectFiles,
        disabled: fileState.uploading || fileState.isDeleting || !!fileState.objectUrl,
    });
    return (
        <Card {...getRootProps()} className={cn(
            "relative border-2 border-dashed transition-colors duration-200 ease-in-out w-full h-60",
            isDragActive ? "border-primary bg-primary/10 border-solid" : "border-border hover:border-primary"
            )}>
            <CardContent className="flex items-center justify-center h-full w-full p-4">
                <input {...getInputProps()} />
                {renderContent()}
            </CardContent>
        </Card>
    )
}