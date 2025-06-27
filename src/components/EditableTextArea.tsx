import clsx from "clsx";
import { useRef, useEffect, useState } from "react";

export function EditableTextArea({
    value = "",
    placeholder = "",
    onChange,
    className = "",
}: {
    value?: string;
    placeholder?: string;
    onChange: (value: string) => void;
    className?: string;
}) {
    const [isEditing, setIsEditing] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const displayRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState("auto");

    // 同步高度
    useEffect(() => {
        if (displayRef.current) {
            const displayHeight = displayRef.current.clientHeight;
            setHeight(`${Math.max(displayHeight, 40)}px`);
        }
    }, [value, isEditing]);

    // 进入编辑模式时设置焦点
    useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
            // 初始高度设为显示区域高度
            textareaRef.current.style.height = height;
        }
    }, [isEditing, height]);

    return (
        <div className={`relative ${className}`}>
            {isEditing ? (
                <textarea
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onBlur={() => setIsEditing(false)}
                    className="w-full p-2 rounded-md bg-white border border-gray-300 focus:border-blue-500 outline-none"
                    placeholder={placeholder}
                    style={{
                        height,
                        minHeight: "40px",
                        resize: "vertical", // 允许垂直调整
                    }}
                />
            ) : (
                <div
                    ref={displayRef}
                    onClick={() => setIsEditing(true)}
                    className={clsx(
                        "cursor-text p-2 rounded-md overflow-y-auto",
                        "min-h-[40px]", // 最小高度
                        value
                            ? "bg-zinc-200"
                            : "bg-zinc-100 italic text-zinc-600"
                    )}
                    style={{ height }}
                >
                    <pre className="whitespace-pre-wrap font-sans">
                        {value || placeholder}
                    </pre>
                </div>
            )}
        </div>
    );
}
