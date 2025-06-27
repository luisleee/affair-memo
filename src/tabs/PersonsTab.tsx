import { useData } from "../hooks/DataContext";
import type { Person } from "../types";
import { ThingsTab } from "./ThingsTab";

function PersonEdit({
    value,
    onChange,
}: {
    value: Omit<Person, "id">;
    onChange: (newValue: Omit<Person, "id">) => void;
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
                    姓名:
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
                    昵称:
                </label>
                <input
                    type="text"
                    name="nickName"
                    value={value.nickName || ""}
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

export function PersonsTab() {
    const { persons, addPerson, deletePerson, updatePerson } = useData();

    return (
        <ThingsTab
            things={persons}
            addThing={addPerson}
            deleteThing={deletePerson}
            updateThing={updatePerson}
            thingName="人物"
            columns={[
                { header: "姓名", key: "name" },
                { header: "昵称", key: "nickName" },
                { header: "描述", key: "desc" },
            ]}
            EditComponent={PersonEdit}
        />
    );
}
