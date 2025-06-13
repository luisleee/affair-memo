import React, { useState } from "react";
import type { TabItemProps } from "./TabItem";

interface TabsProps {
    children:
        | React.ReactElement<TabItemProps>[]
        | React.ReactElement<TabItemProps>;
    defaultActiveTab?: number;
}

export const Tabs: React.FC<TabsProps> = ({
    children,
    defaultActiveTab = 0,
}) => {
    const [activeTab, setActiveTab] = useState(defaultActiveTab);

    const handleTabClick = (index: number) => {
        setActiveTab(index);
    };

    const tabs = Array.isArray(children) ? children : [children];

    return (
        <div className="font-sans w-full h-full flex flex-col">
            <div className="flex border-b border-gray-200 pl-0 h-[3em] shrink-0">
                {tabs.map((tab, index) => (
                    <button
                        key={index}
                        className={`
              px-4 py-2 bg-transparent border-none cursor-pointer text-sm
              transition-all duration-300 ease-in-out
              ${
                  index === activeTab
                      ? "text-blue-600 border-b-2 border-blue-600 font-bold"
                      : "text-gray-600 hover:text-gray-900"
              }
            `}
                        onClick={() => handleTabClick(index)}
                    >
                        {tab.props.label}
                    </button>
                ))}
            </div>

            <div className="flex-1 min-h-0">{tabs[activeTab]}</div>
        </div>
    );
};
