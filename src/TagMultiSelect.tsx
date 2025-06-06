type tagT = { id: string; name: string };

interface TagMultiSelectProps<T extends tagT> {
    title: string;
    selectedTags: T[];
    availableTags: T[];
    onUpdate: (selectedTags: T[]) => void;
}

const TagMultiSelect = <T extends tagT>({
    title,
    selectedTags,
    availableTags,
    onUpdate,
}: TagMultiSelectProps<T>) => {
    type TagID = T["id"];

    const handleAddTag = (tag: T) => {
        if (!selectedTags.some((t) => t.id === tag.id)) {
            onUpdate([...selectedTags, tag]);
        }
    };

    const handleRemoveTag = (tagId: TagID) => {
        onUpdate(selectedTags.filter((tag) => tag.id !== tagId));
    };

    const unselectedTags = availableTags.filter(
        (tag) => !selectedTags.some((t) => t.id === tag.id)
    );

    return (
        <div className="relative border-2 border-gray-300 rounded-lg p-4 mt-6 w-full max-w-md">
            <span className="absolute -top-3 left-4 bg-white px-2 text-gray-600 text-sm font-medium">
                {title}
            </span>

            <div className="flex flex-wrap gap-2">
                {selectedTags.map((tag) => (
                    <div
                        key={tag.id}
                        className="flex items-center rounded-full bg-blue-100 pl-3 pr-1 py-1"
                    >
                        <span className="text-sm text-blue-800">
                            {tag.name}
                        </span>
                        <button
                            onClick={() => handleRemoveTag(tag.id)}
                            className="ml-2 rounded-full bg-blue-200 hover:bg-blue-300 w-6 h-6 flex items-center justify-center"
                            aria-label={`Remove ${tag.name}`}
                        >
                            <span className="text-blue-800 text-xs">×</span>
                        </button>
                    </div>
                ))}
            </div>

            {unselectedTags.length > 0 && (
                <div className="mt-3">
                    <select
                        className="w-full border border-gray-300 rounded-md p-2 text-sm"
                        onChange={(e) => {
                            const selectedId = e.target.value as TagID;
                            const tagToAdd = availableTags.find(
                                (t) => t.id === selectedId
                            );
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
            )}
        </div>
    );
};

export default TagMultiSelect;
