import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

type ExpandableProps = {
    defaultExpanded?: boolean;
    header: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    onToggle?: (isExpanded: boolean) => void;
};

export function Expandable({
    defaultExpanded = false,
    header,
    children,
    className,
    onToggle,
}: ExpandableProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    const handleToggle = () => {
        const newState = !isExpanded;
        setIsExpanded(newState);
        onToggle?.(newState);
    };

    return (
        <div className={className}>
            <div className="flex items-center">
                <button
                    onClick={handleToggle}
                    className="text-gray-500 hover:text-gray-700 transition-colors mr-2"
                    aria-label={isExpanded ? "收起详情" : "展开详情"}
                >
                    {isExpanded ? (
                        <ChevronDown className="w-5 h-5" />
                    ) : (
                        <ChevronRight className="w-5 h-5" />
                    )}
                </button>
                {header}
            </div>
            {isExpanded && <div className="mt-2">{children}</div>}
        </div>
    );
}
