"use client";

import { Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { MenuBar } from "./menu-bar";
import TextAlign from "@tiptap/extension-text-align";

export function RichTextEditor({field}:{field:any}) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
        ],
        editorProps: {
            attributes: {
                class: "min-h-[200px] w-full p-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary border border-gray-300 rounded-md prose-sm sm:prose lg:prose-lg xl:prose-xl dark:prose-invert !w-full !max-w-none",
            },
        },

        immediatelyRender: false,

        onUpdate: ({ editor }) => {
            field.onChange(JSON.stringify(editor.getJSON()));
        },
        content: field.value ? JSON.parse(field.value) : "<p></p>",
    });

    return (
        <div>
            <MenuBar editor={editor}></MenuBar>
            <EditorContent editor={editor} />
        </div>
    )
}