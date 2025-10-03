import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import { TaggedBox } from "./TaggedBox";

// 泛型T需有 id、name 字段
type TagT = { id: string; name: string };

interface TagMultiInputProps<T extends TagT> {
    title: string;
    placeholder?: string;
    selectedTagIds: T["id"][];
    things: Record<T["id"], T>;
    filterSuggestedTags: (input: string) => T[];
    onUpdate: (selectedTagIds: T["id"][]) => void;
    onCreate: (name: string) => T;
}

export function TagMultiInput<T extends TagT>({
    title,
    placeholder,
    selectedTagIds,
    things,
    filterSuggestedTags,
    onUpdate,
    onCreate,
}: TagMultiInputProps<T>) {
    type ID = T["id"];
    const [input, setInput] = useState("");
    const [highlightIdx, setHighlightIdx] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    // 候选仅为未被当前选中的
    const suggestedTags = input
        ? filterSuggestedTags(input).filter(
              (t) => !selectedTagIds.includes(t.id)
          )
        : [];

    // 选或新建
    const handleSelect = (tagOrName: T | string) => {
        let tag: T;
        if (typeof tagOrName === "string") {
            const exist = Object.values<T>(things).find(
                (t) => t.name === tagOrName
            );
            if (exist) tag = exist;
            else tag = onCreate(tagOrName);
        } else {
            tag = tagOrName;
        }
        if (!selectedTagIds.includes(tag.id)) {
            onUpdate([...selectedTagIds, tag.id]);
        }
        setInput("");
        setHighlightIdx(0);
        inputRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (input.trim() === "") return;
            if (suggestedTags.length > 0 && highlightIdx >= 0) {
                handleSelect(suggestedTags[highlightIdx]);
            } else {
                handleSelect(input.trim());
            }
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlightIdx((prev) =>
                prev < suggestedTags.length - 1 ? prev + 1 : 0
            );
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlightIdx((prev) =>
                prev > 0 ? prev - 1 : suggestedTags.length - 1
            );
        }
    };

    useEffect(() => {
        setHighlightIdx(0);
    }, [input]);

    const handleRemove = (id: ID) => {
        onUpdate(selectedTagIds.filter((tid) => tid !== id));
    };

    return (
        <TaggedBox title={title} height="auto">
            <div className="relative">
                <div
                    className={clsx(
                        "gap-2 bg-zinc-200 min-h-10 p-2 rounded-sm flex flex-wrap items-center"
                    )}
                >
                    {selectedTagIds.length === 0 && !!placeholder && (
                        <p className="text-zinc-600 italic">{placeholder}</p>
                    )}
                    {selectedTagIds.map((id) => {
                        const tag = things[id];
                        if (!tag) return null;
                        return (
                            <span
                                key={id}
                                className="flex items-center bg-blue-100 text-blue-800 rounded-full pl-3 pr-2 py-1 h-8 text-sm max-w-50"
                            >
                                <span className="truncate">{tag.name}</span>
                                <button
                                    onClick={() => handleRemove(id)}
                                    className="ml-2 rounded-full bg-blue-200 hover:bg-blue-300 w-6 h-6 flex items-center justify-center shrink-0 focus:outline-none"
                                    aria-label={`移除${tag.name}`}
                                >
                                    <span className="text-blue-800 text-xs">
                                        ×
                                    </span>
                                </button>
                            </span>
                        );
                    })}
                    <div className="w-full">
                        <input
                            ref={inputRef}
                            value={input}
                            className="flex-1 min-w-[80px] h-8 px-2 rounded bg-white border-none outline-none text-base w-full"
                            style={{ minWidth: 80 }}
                            placeholder={
                                placeholder || "添加..."
                            }
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                    </div>
                </div>
                {input && (suggestedTags.length > 0 || input.trim()) && (
                    <div
                        className="absolute left-0 mt-1 min-w-full bg-white border border-zinc-200 rounded shadow-lg z-20"
                        style={{ top: "100%" }}
                    >
                        {suggestedTags.map((tag, idx) => (
                            <div
                                key={tag.id}
                                className={clsx(
                                    "cursor-pointer px-3 py-2 hover:bg-blue-50",
                                    idx === highlightIdx && "bg-blue-100"
                                )}
                                onMouseDown={() => handleSelect(tag)}
                                onMouseEnter={() => setHighlightIdx(idx)}
                            >
                                {tag.name}
                            </div>
                        ))}
                        {suggestedTags.length === 0 && !!input.trim() && (
                            <div
                                className="px-3 py-2 text-zinc-600 cursor-pointer hover:bg-blue-50"
                                onMouseDown={() => handleSelect(input.trim())}
                            >
                                新建标签：
                                <span className="text-blue-700 font-semibold">
                                    {input.trim()}
                                </span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </TaggedBox>
    );
}
