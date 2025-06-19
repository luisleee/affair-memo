import { useData } from "../hooks/DataContext";
import type { Music } from "../types";
import { ThingsTab } from "./ThingsTab";

function MusicEdit({
    value,
    onChange,
}: {
    value: Omit<Music, "id">;
    onChange: (newValue: Omit<Music, "id">) => void;
}) {
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value: val } = e.target;
        onChange({ ...value, [name]: val });
    };

    return (
        <>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    乐曲名称:
                </label>
                <input
                    type="text"
                    name="name"
                    value={value.name || ""}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    描述:
                </label>
                <textarea
                    name="desc"
                    value={value.desc || ""}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    歌词:
                </label>
                <textarea
                    name="lyrics"
                    value={value.lyrics || ""}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
        </>
    );
}

export function MusicsTab() {
    const { musics, addMusic, deleteMusic, updateMusic } = useData();

    return (
        <ThingsTab
            things={musics}
            addThing={addMusic}
            deleteThing={deleteMusic}
            updateThing={updateMusic}
            thingName="音乐"
            columns={[
                { header: "乐曲名称", key: "name" },
                { header: "描述", key: "desc" },
                { header: "歌词", key: "lyrics" },
            ]}
            EditComponent={MusicEdit}
        />
    );
}
