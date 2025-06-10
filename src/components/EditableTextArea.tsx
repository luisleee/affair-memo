import { useState, useRef, useEffect } from "react";

export function EditableTextArea({
    initialValue = "",
    placeholder = "",
    onSave,
    className = "",
}: {
    initialValue?: string;
    placeholder?: string;
    onSave: (value: string) => void;
    className?: string;
}) {
    const [value, setValue] = useState(initialValue);
    const [isEditing, setIsEditing] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
        }
    }, [isEditing]);

    const handleSave = () => {
        onSave(value);
        setIsEditing(false);
    };

    return (
        <div className={`relative ${className}`}>
            {isEditing ? (
                <>
                    <textarea
                        ref={textareaRef}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        onBlur={handleSave}
                        className="w-full h-full p-2 rounded-md bg-white border border-gray-300 focus:border-blue-500 outline-none"
                        placeholder={placeholder}
                    />
                    <div className="absolute right-2 bottom-2 flex gap-1">
                        <button
                            onClick={handleSave}
                            className="px-2 py-1 bg-blue-500 text-white rounded text-sm"
                        >
                            保存
                        </button>
                    </div>
                </>
            ) : (
                <div
                    onClick={() => setIsEditing(true)}
                    className={`cursor-text h-full p-2 rounded-md ${
                        value
                            ? "bg-zinc-200"
                            : "bg-zinc-100 italic text-zinc-600"
                    }`}
                >
                    {value || placeholder}
                </div>
            )}
        </div>
    );
}
