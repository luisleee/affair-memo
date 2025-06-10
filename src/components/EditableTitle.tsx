import { useState, useRef, useEffect } from "react";
import { SquarePen } from "lucide-react";

export function EditableTitle({
    title,
    onSave,
    className = "",
}: {
    title: string;
    onSave: (newTitle: string) => void;
    className?: string;
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(title);
    const inputRef = useRef<HTMLInputElement>(null);

    // 点击编辑时自动聚焦输入框
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleSave = () => {
        if (editedTitle.trim() !== title) {
            onSave(editedTitle.trim());
        }
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSave();
        } else if (e.key === "Escape") {
            setEditedTitle(title);
            setIsEditing(false);
        }
    };

    return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="font-bold text-2xl border-b-2 border-blue-500 outline-none bg-transparent w-full pr-1"
                />
            ) : (
                <>
                    <h1 className="font-bold text-2xl my-2">{title}</h1>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-gray-500 hover:text-blue-500 transition-colors"
                        aria-label="Edit title"
                    >
                        <SquarePen />
                    </button>
                </>
            )}
        </div>
    );
}
