"use client";

import { type Editor, useEditorState } from "@tiptap/react";
import {
    Tooltip,
    TooltipTrigger,
    TooltipProvider,
    TooltipContent,
} from "../ui/tooltip";
import { Toggle } from "../ui/toggle";
import {
    AlignCenter,
    AlignLeft,
    AlignRight,
    Bold,
    Heading1,
    Heading2,
    Heading3,
    Italic,
    List,
    ListOrdered,
    Redo,
    Strikethrough,
    Undo,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface iAppProps {
    editor: Editor | null;
}

export function MenuBar({ editor }: iAppProps) {
    const editorState = useEditorState({
        editor,
        selector: ({ editor }) => ({
            isBold: editor?.isActive("bold") ?? false,
            isItalic: editor?.isActive("italic") ?? false,
            isStrike: editor?.isActive("strike") ?? false,

            isHeading1:
                editor?.isActive("heading", { level: 1 }) ?? false,
            isHeading2:
                editor?.isActive("heading", { level: 2 }) ?? false,
            isHeading3:
                editor?.isActive("heading", { level: 3 }) ?? false,

            isBulletList:
                editor?.isActive("bulletList") ?? false,
            isOrderedList:
                editor?.isActive("orderedList") ?? false,

            isAlignLeft:
                editor?.isActive({ textAlign: "left" }) ?? false,
            isAlignCenter:
                editor?.isActive({ textAlign: "center" }) ?? false,
            isAlignRight:
                editor?.isActive({ textAlign: "right" }) ?? false,

            canUndo: editor?.can().undo() ?? false,
            canRedo: editor?.can().redo() ?? false,
        }),
    });

    if (!editor || !editorState) {
        return null;
    }

    return (
        <div className="border border-input rounded-t-lg p-2 bg-card flex flex-wrap gap-1 items-center">
            <TooltipProvider>
                <div className="flex flex-wrap gap-1 items-center">

                    {/* Bold */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isBold}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleBold()
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isBold &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Bold />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Negrita
                        </TooltipContent>
                    </Tooltip>

                    {/* Italic */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isItalic}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleItalic()
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isItalic &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Italic />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Italica
                        </TooltipContent>
                    </Tooltip>

                    {/* Strike */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isStrike}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleStrike()
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isStrike &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Strikethrough />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Tachado
                        </TooltipContent>
                    </Tooltip>

                    {/* Heading 1 */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isHeading1}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({
                                                level: 1,
                                            })
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isHeading1 &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Heading1 />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Título 1
                        </TooltipContent>
                    </Tooltip>

                    {/* Heading 2 */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isHeading2}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({
                                                level: 2,
                                            })
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isHeading2 &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Heading2 />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Título 2
                        </TooltipContent>
                    </Tooltip>

                    {/* Heading 3 */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isHeading3}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({
                                                level: 3,
                                            })
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isHeading3 &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <Heading3 />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Título 3
                        </TooltipContent>
                    </Tooltip>

                    {/* Bullet list */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isBulletList}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleBulletList()
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isBulletList &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <List />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Lista de viñetas
                        </TooltipContent>
                    </Tooltip>

                    {/* Ordered list */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isOrderedList}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleOrderedList()
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isOrderedList &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <ListOrdered />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Lista numerada
                        </TooltipContent>
                    </Tooltip>
                </div>

                <div className="w-px h-6 bg-border mx-2" />

                {/* Alignment */}
                <div className="flex flex-wrap gap-1 items-center">

                    {/* Left */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isAlignLeft}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .setTextAlign("left")
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isAlignLeft &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <AlignLeft />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Alinear a la izquierda
                        </TooltipContent>
                    </Tooltip>

                    {/* Center */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isAlignCenter}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .setTextAlign("center")
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isAlignCenter &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <AlignCenter />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Alinear al centro
                        </TooltipContent>
                    </Tooltip>

                    {/* Right */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Toggle
                                    size="sm"
                                    pressed={editorState.isAlignRight}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .setTextAlign("right")
                                            .run()
                                    }
                                    className={cn(
                                        editorState.isAlignRight &&
                                            "bg-muted text-muted-foreground"
                                    )}
                                >
                                    <AlignRight />
                                </Toggle>
                            }
                        />
                        <TooltipContent>
                            Alinear a la derecha
                        </TooltipContent>
                    </Tooltip>
                </div>

                <div className="w-px h-6 bg-border mx-2" />

                {/* Undo / Redo */}
                <div className="flex flex-wrap gap-1 items-center">

                    {/* Undo */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    type="button"
                                    onClick={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .undo()
                                            .run()
                                    }
                                    disabled={!editorState.canUndo}
                                >
                                    <Undo />
                                </Button>
                            }
                        />
                        <TooltipContent>
                            Deshacer
                        </TooltipContent>
                    </Tooltip>

                    {/* Redo */}
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    type="button"
                                    onClick={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .redo()
                                            .run()
                                    }
                                    disabled={!editorState.canRedo}
                                >
                                    <Redo />
                                </Button>
                            }
                        />
                        <TooltipContent>
                            Rehacer
                        </TooltipContent>
                    </Tooltip>
                </div>
            </TooltipProvider>
        </div>
    );
}