import { useData } from "../hooks/DataContext";
import type { Place } from "../types";
import { ThingsTab } from "./ThingsTab";

function PlaceEdit({
    value,
    onChange,
}: {
    value: Omit<Place, "id">;
    onChange: (newValue: Omit<Place, "id">) => void;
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
                    地点名称:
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
        </>
    );
}

export function PlacesTab() {
    const { places, addPlace, deletePlace, updatePlace } = useData();

    return (
        <ThingsTab
            things={places}
            addThing={addPlace}
            deleteThing={deletePlace}
            updateThing={updatePlace}
            thingName="地点"
            columns={[
                { header: "地点名称", key: "name" },
                { header: "描述", key: "desc" },
            ]}
            EditComponent={PlaceEdit}
        />
    );
}
