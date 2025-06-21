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

function PersonDetail({ display }: { display: Person }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">基本信息</h3>
                    <div className="mt-2 space-y-2">
                        <div className="flex items-start">
                            <span className="w-24 text-sm font-medium text-gray-600">姓名:</span>
                            <span className="text-sm text-gray-800">{display.name || "-"}</span>
                        </div>
                        <div className="flex items-start">
                            <span className="w-24 text-sm font-medium text-gray-600">昵称:</span>
                            <span className="text-sm text-gray-800">{display.nickName || "-"}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">详细描述</h3>
                    <div className="mt-2 p-3 bg-gray-100 rounded-md">
                        <p className="text-sm text-gray-800 whitespace-pre-line">
                            {display.desc || "暂无描述"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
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
            DetailComponent={PersonDetail}
        />
    );
}
