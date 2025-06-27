import clsx from "clsx";
import { TaggedBox } from "./TaggedBox";


// TODO：改成输入创建标签
type tagT = { id: string; name: string };

interface TagMultiSelectProps<T extends tagT> {
    title: string;
    placeholder?: string;
    selectedTagIds: T["id"][];
    availableTags: Record<T["id"], T>;
    onUpdate: (selectedTagIds: T["id"][]) => void;
}

const TagMultiSelect = <T extends tagT>({
    title,
    placeholder,
    selectedTagIds,
    availableTags,
    onUpdate,
}: TagMultiSelectProps<T>) => {
    type TagId = T["id"];

    const handleAddTag = (tag: T) => {
        if (!selectedTagIds.some((tagId) => tagId === tag.id)) {
            onUpdate([...selectedTagIds, tag.id]);
        }
    };

    const handleRemoveTag = (tagId: TagId) => {
        onUpdate(selectedTagIds.filter((id) => id !== tagId));
    };

    const unselectedTags = Object.values<T>(availableTags).filter(
        (tag) => !selectedTagIds.includes(tag.id)
    );

    return (
        <TaggedBox title={title}>
            <div
                className={clsx(
                    "gap-2 bg-zinc-200 h-20 p-2 rounded-sm overflow-auto",
                    {
                        "grid grid-cols-2": selectedTagIds.length,
                    }
                )}
            >
                {!selectedTagIds.length && !!placeholder && (
                    <p className="text-zinc-600 italic">{placeholder}</p>
                )}
                {selectedTagIds.map((tagId) => {
                    const tag = availableTags[tagId];
                    if (!tag) return null;

                    return (
                        <div
                            key={tagId}
                            className="flex justify-between items-center rounded-full bg-blue-100 pl-3 pr-1 py-1 h-8"
                        >
                            <span className="text-sm text-blue-800 truncate">
                                {tag.name}
                            </span>
                            <button
                                onClick={() => handleRemoveTag(tagId)}
                                className="ml-2 rounded-full bg-blue-200 hover:bg-blue-300 w-6 h-6 flex items-center justify-center shrink-0"
                                aria-label={`Remove ${tag.name}`}
                            >
                                <span className="text-blue-800 text-xs">×</span>
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="mt-3">
                <select
                    className="w-full border border-gray-300 rounded-md p-2 text-sm"
                    onChange={(e) => {
                        const selectedId = e.target.value as TagId;
                        const tagToAdd = availableTags[selectedId];
                        if (tagToAdd) handleAddTag(tagToAdd);
                        e.target.value = "";
                    }}
                    defaultValue=""
                >
                    <option
                        value=""
                        disabled
                    >
                        添加...
                    </option>
                    {unselectedTags.map((tag) => (
                        <option
                            key={tag.id}
                            value={tag.id}
                        >
                            {tag.name}
                        </option>
                    ))}
                </select>
            </div>
        </TaggedBox>
    );
};

export default TagMultiSelect;
