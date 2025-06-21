import { ThingsTab } from "./ThingsTab";
import type { TimeTag } from "../types";
import { useData } from "../hooks/DataContext";

// TODO: use timeline components

export function TimeTagEdit({
    value,
    onChange,
}: {
    value: Omit<TimeTag, "id">;
    onChange: (newValue: Omit<TimeTag, "id">) => void;
}) {
    const formatForInput = (date: Date) => {
        if (!(date instanceof Date) || isNaN(date.getTime())) return "";
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value: dateValue } = e.target;
        const date = parseDate(dateValue);

        if (date) {
            onChange({
                ...value,
                [name === "from" ? "rangeFrom" : "rangeTo"]: date,
            });
        }
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange({ ...value, name: e.target.value });
    };

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    时间段名称:
                </label>
                <input
                    type="text"
                    name="name"
                    value={value.name || ""}
                    onChange={handleNameChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        开始时间:
                    </label>
                    <input
                        type="date"
                        name="from"
                        value={formatForInput(value.rangeFrom)}
                        onChange={handleDateChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        结束时间:
                    </label>
                    <input
                        type="date"
                        name="to"
                        value={formatForInput(value.rangeTo)}
                        onChange={handleDateChange}
                        min={formatForInput(value.rangeFrom)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>
            {value.rangeFrom && value.rangeTo && (
                <div className="text-sm text-gray-500">
                    持续时间:{" "}
                    {calculateDateDiff(value.rangeFrom, value.rangeTo)}天
                </div>
            )}
        </div>
    );
}

function calculateDateDiff(start: Date, end: Date): number {
    const diffTime = end.getTime() - start.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function formatDate(date: Date): string {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
        return "-";
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

// 工具函数：解析日期字符串
function parseDate(dateString: string): Date | null {
    if (!dateString) return null;

    // 支持格式：YYYY-MM-DD
    const parts = dateString.split("-");
    if (parts.length !== 3) return null;

    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // 月份是0-based
    const day = parseInt(parts[2], 10);

    // 验证日期有效性
    const date = new Date(year, month, day);
    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}

function TimeTagDetail({ display }: { display: TimeTag }) {
    const formatDate = (date: Date) => {
        return date ? date.toLocaleDateString() : "-";
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">基本信息</h3>
                    <div className="mt-2 space-y-2">
                        <div className="flex items-start">
                            <span className="w-24 text-sm font-medium text-gray-600">名称:</span>
                            <span className="text-sm text-gray-800">{display.name || "-"}</span>
                        </div>
                        <div className="flex items-start">
                            <span className="w-24 text-sm font-medium text-gray-600">开始时间:</span>
                            <span className="text-sm text-gray-800">{formatDate(display.rangeFrom)}</span>
                        </div>
                        <div className="flex items-start">
                            <span className="w-24 text-sm font-medium text-gray-600">结束时间:</span>
                            <span className="text-sm text-gray-800">{formatDate(display.rangeTo)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function TimeTagsTab() {
    const { timeTags, addTimeTag, deleteTimeTag, updateTimeTag } = useData();

    return (
        <ThingsTab<TimeTag>
            things={timeTags}
            addThing={addTimeTag}
            deleteThing={deleteTimeTag}
            updateThing={updateTimeTag}
            thingName="时间段"
            columns={[
                {
                    header: "名称",
                    key: "name",
                    className: "min-w-[120px] max-w-[200px] truncate",
                },
                {
                    header: "开始时间",
                    key: "rangeFrom",
                    render: (timeTag: TimeTag) => formatDate(timeTag.rangeFrom),
                    className: "whitespace-nowrap",
                },
                {
                    header: "结束时间",
                    key: "rangeTo",
                    render: (timeTag: TimeTag) => formatDate(timeTag.rangeTo),
                    className: "whitespace-nowrap",
                }
            ]}
            EditComponent={TimeTagEdit}
            DetailComponent={TimeTagDetail}
        />
    );
}
