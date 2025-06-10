import { useState } from "react";
import { Calendar } from "lucide-react";

export function DatePicker({
    value,
    onChange,
    className = "",
}: {
    value?: Date;
    onChange: (date: Date | undefined) => void;
    className?: string;
}) {
    const [showCalendar, setShowCalendar] = useState(false);

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const date = e.target.valueAsDate;
        onChange(date || undefined);
    };

    return (
        <div className={`relative ${className}`}>
            <div
                onClick={() => setShowCalendar(!showCalendar)}
                className="flex items-center gap-2 cursor-pointer p-2 rounded-md hover:bg-zinc-100"
            >
                <span className={value ? "" : "text-zinc-500 italic"}>
                    {value ? value.toLocaleDateString() : "选择日期..."}
                </span>
                <Calendar className="w-4 h-4 text-zinc-500" />
            </div>

            {showCalendar && (
                <div className="absolute z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-2">
                    <input
                        type="date"
                        value={value?.toISOString().split("T")[0] || ""}
                        onChange={handleDateChange}
                        className="outline-none"
                        onBlur={() =>
                            setTimeout(() => setShowCalendar(false), 200)
                        }
                    />
                </div>
            )}
        </div>
    );
}
