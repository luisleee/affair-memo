import clsx from "clsx";
import { useState } from "react";
import { v1 } from "uuid";

type Column<T extends { id: string }> = {
    header: string;
    key: keyof T;
    render?: (row: T) => React.ReactNode;
    className?: string;
};


type ThingsTabProps<T extends { id: string }> = {
    things: Record<string, T>;
    addThing: (thing: T) => void;
    deleteThing: (id: T["id"]) => void;
    updateThing: (id: T["id"], thing: T) => void;
    thingName: string;
    columns: Column<T>[];
    EditComponent: React.FC<{
        value: Omit<T, "id">;
        onChange: (newValue: Omit<T, "id">) => void;
    }>;
};

export function ThingsTab<T extends { id: string }>({
    things,
    addThing,
    deleteThing,
    updateThing,
    thingName,
    columns,
    EditComponent,
}: ThingsTabProps<T>) {
    const [editingId, setEditingId] = useState<string | null>(null);
    const [newThing, setNewThing] = useState<Omit<T, "id">>(
        {} as Omit<T, "id">
    );
    const [isAdding, setIsAdding] = useState(false);

    const handleEdit = (thing: T) => {
        setIsAdding(false);
        setEditingId(thing.id);
        const { id: _, ...rest } = thing;
        setNewThing(rest as Omit<T, "id">);
    };

    const handleSave = () => {
        if (isAdding) {
            addThing({
                id: v1() as T["id"],
                ...newThing,
            } as T);
            setIsAdding(false);
        } else if (editingId) {
            updateThing(editingId, {
                id: editingId,
                ...newThing,
            } as T);
            setEditingId(null);
        }
        setNewThing({} as Omit<T, "id">);
    };

    const handleCancel = () => {
        setEditingId(null);
        setIsAdding(false);
        setNewThing({} as Omit<T, "id">);
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {thingName}信息管理
            </h2>

            <button
                onClick={() => setIsAdding(true)}
                className="mb-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
                添加新{thingName}
            </button>

            {(isAdding || editingId) && (
                <div className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700">
                        {isAdding ? `添加${thingName}` : `编辑${thingName}`}
                    </h3>
                    <div className="space-y-4">
                        <EditComponent
                            value={newThing}
                            onChange={setNewThing}
                        />
                        <div className="flex space-x-2">
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                            >
                                保存
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors"
                            >
                                取消
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto">
                <h3 className="text-xl font-semibold mb-4 text-gray-700">
                    {thingName}列表
                </h3>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.key as string}
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    {column.header}
                                </th>
                            ))}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                操作
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {Object.values(things).map((thing) => (
                            <tr
                                key={thing.id}
                                className="hover:bg-gray-50"
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key as string}
                                        className="px-6 py-4 text-sm text-gray-500"
                                    >
                                        <div
                                            className={clsx("max-w-xs truncate",
                                                column.className
                                            )}
                                        >
                                            {column.render
                                                ? column.render(
                                                      thing
                                                  )
                                                : thing[
                                                      column.key
                                                  ]?.toString() || "-"}
                                        </div>
                                    </td>
                                ))}
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {editingId === thing.id ? (
                                        <span className="text-blue-500">
                                            编辑中...
                                        </span>
                                    ) : (
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() =>
                                                    handleEdit(thing)
                                                }
                                                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors text-xs"
                                            >
                                                编辑
                                            </button>
                                            <button
                                                onClick={() =>
                                                    deleteThing(thing.id)
                                                }
                                                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-xs"
                                            >
                                                删除
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
