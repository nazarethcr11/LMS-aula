import { AdminGetCoursesType } from "@/app/data/admin/admin-get-courses";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { levelLabel } from "@/lib/labels";
import { ArrowRight, EyeIcon, MoreVerticalIcon, PencilIcon, School, TimerIcon, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface iAppProps {
    data: AdminGetCoursesType;
}

export function AdminCourseCard({ data }: iAppProps) {
    const thumbnailUrl = useConstructUrl(data.fileKey);
  return (
    <Card className="group relative py-0 gap-0">
        <div className="absolute top-4 right-4 z-10">
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <button
                            type="button"
                            className={buttonVariants({
                                variant: "secondary",
                                size: "icon",
                            })}
                        >
                            <MoreVerticalIcon className="size-4" />
                        </button>
                    }
                />

                <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem
                    render={(
                        <Link href={`/admin/courses/${data.id}/edit`} >
                            <PencilIcon className="size-4 mr-2" />
                            Editar curso
                        </Link>
                    )}
                    >
                    </DropdownMenuItem>
                    <DropdownMenuItem
                    render={(
                        <Link href={`/courses/${data.slug}`} >
                            <EyeIcon className="size-4 mr-2" />
                            Previsualizar
                        </Link>
                    )}
                    >
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                    render={(
                        <Link href={`/admin/courses/${data.id}/delete`} >
                            <Trash2 className="size-4 mr-2 text-destructive" />
                            Eliminar curso
                        </Link>
                    )}
                    >
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <Image src={thumbnailUrl} alt="" width={100} height={70} 
        className="w-full rounded-t-lg aspect-video h-full object-cover" />

        <CardContent className="p-4">
            <Link href={`/admin/courses/${data.id}/edit`} 
            className="font-medium text-lg line-clamp-1 hover:underline group-hover:text-primary transition-colors">
                {data.title}
            </Link>

            <p className="line-clamp-2 text-sm text-muted-foreground leading-tight mt-1">
                {data.smallDescription}
            </p>
            <div className="mt-4 flex items-center gap-x-5">
                <div className="flex items-center gap-x-2">
                    <TimerIcon className="size-4 rounded-md text-primary bg-primary/10" />
                    <p className="text-sm text-muted-foreground">
                        {data.duration} h
                    </p>
                </div>
                <div className="flex items-center gap-x-2">
                    <School className="size-4 rounded-md text-primary bg-primary/10" />
                    <p className="text-sm text-muted-foreground">
                        {levelLabel(data.level)}
                    </p>
                </div>
            </div>
            <Link className={buttonVariants({
                className: "mt-4 w-full justify-center",
            })} href={`/admin/courses/${data.id}/edit`}>
            Editar curso <ArrowRight className="ml-2 size-4" />
            </Link>
        </CardContent>
    
    </Card>
  )
}


export function AdminCourseCardSkeleton() {
    return (
        <Card className="animate-pulse">
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="size-8 rounded-md" />
            </div>
            <div className="w-full relative h-fit">
                <Skeleton className="w-full rounded-t-lg aspect-video h-[250px] object-cover" />
            </div>
        </Card>
    )
}