import { useState, useRef, useEffect } from "react";
import { SquarePen } from "lucide-react";

export function EditableTitle({
    title,
    onChange,
    className = "",
}: {
    title: string;
    onChange: (newTitle: string) => void;
    className?: string;
}) {
    const [isEditing, setIsEditing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // 点击编辑时自动聚焦输入框
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            setIsEditing(false);
        } else if (e.key === "Escape") {
            setIsEditing(false);
        }
    };

    return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    value={title}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={() => setIsEditing(false)}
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