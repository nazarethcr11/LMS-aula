"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DndContext, DragEndEvent, DraggableSyntheticListeners, KeyboardSensor, PointerSensor, rectIntersection, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { ReactNode, useEffect, useState } from "react";
import {CSS} from '@dnd-kit/utilities';
import { AdminCourseSingularType } from "@/app/data/admin/admin-get-course";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, ChevronRight, FileText, GripVertical, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";
import { reorderChapters, reorderLessons } from "../action";
import { NewChapterModal } from "./new-chapter";
import { NewLessonModal } from "./new-lesson";
import { DeleteLesson } from "./delete-lesson";
import { DeleteChapter } from "./delete-chapter";

interface iAppProps{
    data: AdminCourseSingularType
}
interface sortableItemProps {
    id: string;
    children: (listeners:DraggableSyntheticListeners)=>ReactNode;
    className?: string;
    data?:{
        type: 'chapter' | 'lesson';
        chapterId?: string;
    }
}

export function CourseStructure({data}: iAppProps) {

    const initialItems = data.chapter.map((chapter)=>({
        id: chapter.id,
        title: chapter.title,
        order: chapter.position,
        isOpen: true,
        lessons: chapter.lessons.map((lesson)=>({
            id: lesson.id,
            title: lesson.title,
            order: lesson.position,
        }))
    })) || [];
    const [items, setItems] = useState(initialItems);

    useEffect(()=>{
        setItems((prevItems)=>{
            const updatedItems = data.chapter.map((chapter)=>({
                id: chapter.id,
                title: chapter.title,
                order: chapter.position,
                isOpen: prevItems.find((item)=>item.id === chapter.id)?.isOpen ?? true,
                lessons: chapter.lessons.map((lesson)=>({
                    id: lesson.id,
                    title: lesson.title,
                    order: lesson.position
                })),
            })) || [];
            return updatedItems;
        });
    }, [data]);

    function SortableItem({id, children, className, data}: sortableItemProps) {
        const {
            attributes,
            listeners,
            setNodeRef,
            transform,
            transition,
            isDragging
        } = useSortable({id: id, data: data});

        const style = {
            transform: CSS.Transform.toString(transform),
            transition,
        };

        return (
            <div ref={setNodeRef} style={style} {...attributes} className={cn("touch-none", className, isDragging ? "z-10":"")} >
                {children(listeners)}
            </div>
        );
    }

    function handleDragEnd(event: DragEndEvent) {
        const {active, over} = event;

        if(!over || active.id === over.id) {
            return;
        }
        const activeId = active.id;
        const overId = over.id;
        const activeType = active.data.current?.type as 'chapter' | 'lesson';
        const overType = over.data.current?.type as 'chapter' | 'lesson';
        const courseId = data.id;

        if(activeType === 'chapter') {
            let targetChapterId= null;
            if(overType === 'chapter') {
                targetChapterId = overId;
            }else if(overType === 'lesson') {
                targetChapterId = over.data.current?.chapterId ?? null;
            }
            if (!targetChapterId) {
                toast.error("No se pudo determinar el capítulo de destino");
                return;
            }
            const oldIndex = items.findIndex((item)=>item.id === activeId);
            const newIndex = items.findIndex((item)=>item.id === targetChapterId);

            if(oldIndex === -1 || newIndex === -1) {
                toast.error("No se pudo determinar el índice de los capítulos");
                return;
            }
            const reordedLocalChapter = arrayMove(items, oldIndex, newIndex);
            const updatedChapterForState = reordedLocalChapter.map((chapter, index)=>({
                ...chapter,
                order: index + 1
            }));
            const previusItems =[...items];
            setItems(updatedChapterForState);

            if(courseId){
                const chaptersToUpdate = updatedChapterForState.map((chapter)=>({
                    id: chapter.id,
                    position: chapter.order
                }));
                const reorderChaptersPromise=()=>reorderChapters(courseId, chaptersToUpdate);
                toast.promise(reorderChaptersPromise(), {
                    loading: "Reordenando capítulos...",
                    success: (result)=>{
                        if(result.status === "success") return result.message;
                        throw new Error(result.message || "Error al reordenar capítulos");   
                    },
                    error: ()=>{
                        setItems(previusItems);
                        return "Error al reordenar capítulos";
                    }
                });
            }
            return;
        }

        if(activeType === 'lesson' && overType === 'lesson') {
            const chapterId = active.data.current?.chapterId;
            const overChapterId = over.data.current?.chapterId;
            
            if(!chapterId|| chapterId !== overChapterId) {
                toast.error("No se puede mover la lección a otro capítulo");
                return;
            }
            const chapterIndex = items.findIndex((chapter)=>chapter.id === chapterId);
            if(chapterIndex === -1) {
                toast.error("No se pudo determinar el capítulo de la lección");
                return;
            }
            const chapterToUpdate = items[chapterIndex];
            const oldLessonIndex = chapterToUpdate.lessons.findIndex((lesson)=>lesson.id === activeId);
            const newLessonIndex = chapterToUpdate.lessons.findIndex((lesson)=>lesson.id === overId);

            if(oldLessonIndex === -1 || newLessonIndex === -1) {
                toast.error("No se pudo determinar el índice de las lecciones");
                return;
            }

            const reorderedLessons = arrayMove(chapterToUpdate.lessons, oldLessonIndex, newLessonIndex);
            const updatedLessonsForState = reorderedLessons.map((lesson, index)=>({
                ...lesson,
                order: index + 1
            }));
            const newItems = [...items];
            newItems[chapterIndex] = {
                ...chapterToUpdate,
                lessons: updatedLessonsForState
            };
            const previusItems = [...items];
            setItems(newItems);

            if(courseId){
                const leassonsToUpdate = updatedLessonsForState.map((lesson)=>({
                    id: lesson.id,
                    position: lesson.order
                }));
                
                const reorderLessonsPromise=()=>reorderLessons(chapterId, leassonsToUpdate, courseId);

                toast.promise(reorderLessonsPromise(), {
                    loading: "Reordenando lecciones...",
                    success: (result)=>{
                        if(result.status === "success") return result.message;
                        throw new Error(result.message || "Error al reordenar lecciones");   
                    },
                    error: ()=>{
                        setItems(previusItems);
                        return "Error al reordenar lecciones";
                    }
                });
            }
            return;
        }
    }

    function toggleChapter(chapterId: string) {
        setItems(
            items.map((chapter)=>chapter.id === chapterId ? {...chapter, isOpen: !chapter.isOpen} : chapter)
        );
    }

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
        coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    return(
        <DndContext collisionDetection={rectIntersection} onDragEnd={handleDragEnd} sensors={sensors}>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between border-b borde-border">
                    <CardTitle>Capítulos</CardTitle>
                    <NewChapterModal courseId={data.id}/>
                </CardHeader>
                <CardContent className="p-4 space-y-2">
                    <SortableContext 
                    items={items}
                    strategy={verticalListSortingStrategy}>
                        {items.map((item) => (
                            <SortableItem key={item.id} id={item.id} data={{type: 'chapter'}}>
                                {(listeners)=>(
                                    <Card>
                                        <Collapsible open={item.isOpen} className="w-full" onOpenChange={()=>toggleChapter(item.id)}>
                                        <div className="flex items-center justify-between p-4 border-b border-border">
                                            <div className="flex items-center gap-2">
                                                <Button size="icon" variant="ghost" {...listeners}>
                                                    <GripVertical className="size-4" />
                                                </Button>
                                                <CollapsibleTrigger render={
                                                    <Button size="icon" variant="ghost" className="flex items-center gap-2">
                                                        {item.isOpen?(
                                                            <ChevronDown className="size-4" />
                                                        ):(
                                                            <ChevronRight className="size-4" />
                                                        )}
                                                    </Button>
                                                }>

                                                </CollapsibleTrigger>
                                                <p className="cursor-pointer hover:text-primary pl-2">
                                                    {item.title}
                                                </p>
                                            </div>
                                            <DeleteChapter chapterId={item.id} courseId={data.id} />
                                        </div>
                                        <CollapsibleContent>
                                            <div className="p-1">
                                                <SortableContext 
                                                items={item.lessons.map((lesson)=>lesson.id)}
                                                strategy={verticalListSortingStrategy}
                                                >
                                                    {item.lessons.map((lesson)=>(
                                                        <SortableItem key={lesson.id} id={lesson.id} data={{type: 'lesson', chapterId: item.id}}>
                                                            {(lessonListeners)=>(
                                                                <div className="flex items-center justify-between p-4 hover:bg-accent rounded-md">
                                                                    <div className="flex items-center gap-2">
                                                                        <Button size="icon" variant="ghost" {...lessonListeners}>
                                                                            <GripVertical className="size-4" />
                                                                        </Button>
                                                                        <FileText className="size-4" />
                                                                        <Link href={`/admin/courses/${data.id}/${item.id}/${lesson.id}`}>{lesson.title}</Link>
                                                                    </div>
                                                                    <DeleteLesson chapterId={item.id} courseId={data.id} lessonId={lesson.id}/>
                                                                </div>
                                                            )}
                                                        </SortableItem>
                                                    ))}
                                                </SortableContext>
                                                <div className="p-2">
                                                    <NewLessonModal courseId={data.id} chapterId={item.id}/>
                                                </div>
                                            </div>
                                        </CollapsibleContent>
                                        </Collapsible>
                                    </Card>
                                )}
                            </SortableItem>
                        ))}
                    </SortableContext>
                </CardContent>
            </Card>
        </DndContext>
    )
}
