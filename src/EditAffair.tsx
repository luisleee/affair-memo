import { useNodesData, useReactFlow } from "@xyflow/react";
import type { Edge, Node } from "@xyflow/react";
import type { Affair, AffairID, Relation } from "./types";
import GlowingBarsLoader from "./components/GlowingBarsLoader";
import clsx from "clsx";
import TagMultiSelect from "./components/TagMultiSelect";
import { useData } from "./hooks/DataContext";
import { TaggedBox } from "./components/TaggedBox";
import { EditableTitle } from "./components/EditableTitle";
import { EditableTextArea } from "./components/EditableTextArea";
import { DatePicker } from "./components/DatePicker";
import { useEffect, useState } from "react";

import { SliderPicker } from "react-color";

// 可展开组件
function Expandable({
    title,
    children,
    defaultExpanded = false,
    className = "",
}: {
    title: string;
    children: React.ReactNode;
    defaultExpanded?: boolean;
    className?: string;
}) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <div
            className={clsx(
                "border border-gray-200 rounded-md mb-2",
                className
            )}
        >
            <button
                className="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between rounded-t-md"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <span className="font-medium text-gray-700">{title}</span>
                <svg
                    className={clsx(
                        "w-5 h-5 text-gray-500 transform transition-transform duration-200",
                        isExpanded ? "rotate-180" : "rotate-0"
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>
            <div
                className={clsx(
                    "overflow-y-auto transition-all duration-300 ease-in-out",
                    isExpanded
                        ? "max-h-screen opacity-100"
                        : "max-h-0 opacity-0"
                )}
            >
                <div className="p-4 border-t border-gray-200">{children}</div>
            </div>
        </div>
    );
}

export function EditAffair({
    editingAffairs,
    onDelete,
    isVisible,
}: {
    editingAffairs: AffairID[];
    onDelete: (affairId: AffairID) => void;
    isVisible: boolean;
}) {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [shouldShowLoader, setShouldShowLoader] = useState(false);

    useEffect(() => {
        // 只在侧栏显示/隐藏状态变化时显示loader
        if (isVisible && editingAffairs.length === 0) {
            // 侧栏刚显示但还没有内容
            setShouldShowLoader(true);
            setIsTransitioning(true);
            const timer = setTimeout(() => {
                setIsTransitioning(false);
                setShouldShowLoader(false);
            }, 100);
            return () => clearTimeout(timer);
        } else if (editingAffairs.length > 0) {
            // 有内容时的过渡
            setIsTransitioning(true);
            setShouldShowLoader(false);
            const timer = setTimeout(() => setIsTransitioning(false), 300);
            return () => clearTimeout(timer);
        } else {
            // 侧栏隐藏或其他情况
            setShouldShowLoader(false);
            setIsTransitioning(false);
        }
    }, [editingAffairs.length, isVisible]);

    const showContent = editingAffairs.length > 0 && !isTransitioning;

    return (
        <div
            className={clsx(
                "bg-zinc-100 rounded-md shadow-lg shadow-pink-200 w-full h-full transition-all duration-100",
                showContent ? "pl-3 py-3" : "pl-0 py-3"
            )}
        >
            {showContent ? (
                <EditAffairsList
                    affairIds={editingAffairs}
                    onDelete={onDelete}
                />
            ) : shouldShowLoader ? (
                <GlowingBarsLoader />
            ) : null}
        </div>
    );
}

function EditAffairsList({
    affairIds,
    onDelete,
}: {
    affairIds: AffairID[];
    onDelete: (affairId: AffairID) => void;
}) {
    const nodesData = useNodesData<Node<Affair>>(affairIds);

    return (
        <div className="w-full h-full overflow-auto pr-3">
            {affairIds.map((affairId, index) => {
                const node = nodesData.find((n) => n?.id === affairId);
                if (!node) return null;

                return (
                    <Expandable
                        key={affairId}
                        title={node.data.name || `事件 ${index + 1}`}
                        defaultExpanded={index === 0} // 默认展开第一个
                        className="mb-3"
                    >
                        <EditAffairContent
                            affair={node.data}
                            onDelete={() => onDelete(affairId)}
                        />
                    </Expandable>
                );
            })}
        </div>
    );
}

function EditAffairContent({
    affair,
    onDelete,
}: {
    affair: Affair;
    onDelete: () => void;
}) {
    const { persons, places, musics, timeTags } = useData();
    const { updateNodeData } = useReactFlow<Node<Affair>, Edge<Relation>>();
    const updateCurrent = (dataUpdate: Partial<Affair>) => {
        updateNodeData(affair.id, { ...dataUpdate, edited: true });
    };

    return (
        <div className="space-y-4">
            <EditableTitle
                title={affair.name}
                onChange={(newTitle) => {
                    updateCurrent({ name: newTitle });
                }}
                className="mb-4"
            />

            <TaggedBox
                title="事件详情"
                height="auto"
            >
                <EditableTextArea
                    value={affair.desc}
                    placeholder="事件的梗概"
                    onChange={(newDesc) => {
                        updateCurrent({ desc: newDesc });
                    }}
                    className="h-full"
                />
            </TaggedBox>

            <TaggedBox
                title="事件颜色"
                height="auto"
            >
                <SliderPicker
                    color={affair.color}
                    onChangeComplete={(color) => {
                        updateCurrent({ color: color.hex });
                    }}
                />
            </TaggedBox>

            <TaggedBox
                title="准确时间"
                height="auto"
            >
                <DatePicker
                    value={affair.preciseTime}
                    onChange={(date) => {
                        updateCurrent({
                            preciseTime: date,
                        });
                    }}
                />
            </TaggedBox>

            <TagMultiSelect
                title="时间节点"
                placeholder="事件发生的时间节点"
                selectedTagIds={affair.timeTagIds}
                availableTags={timeTags}
                onUpdate={(timeTagIds) => {
                    updateCurrent({
                        timeTagIds,
                    });
                }}
            />

            <TagMultiSelect
                title="地点"
                placeholder="事件发生的地点"
                selectedTagIds={affair.placeIds}
                availableTags={places}
                onUpdate={(placeIds) => {
                    updateCurrent({
                        placeIds,
                    });
                }}
            />

            <TagMultiSelect
                title="相关人物"
                placeholder="事件相关的风云人物"
                selectedTagIds={affair.personIds}
                availableTags={persons}
                onUpdate={(personIds) => {
                    updateCurrent({
                        personIds,
                    });
                }}
            />

            <TagMultiSelect
                title="相关曲目"
                placeholder="事件相关的精彩曲目"
                selectedTagIds={affair.musicIds}
                availableTags={musics}
                onUpdate={(musicIds) => {
                    updateCurrent({
                        musicIds,
                    });
                }}
            />

            <button
                className={
                    "relative rounded-md px-3 py-2 bg-red-400/20 border border-red-50 text-red-600 font-medium transition-all duration-200 hover:bg-red-500 hover:text-white hover:border-transparent active:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300"
                }
                onClick={onDelete}
            >
                删除事件
            </button>
        </div>
    );
}
