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

export function EditAffair({
    editingAffair,
    onDelete,
}: {
    editingAffair: AffairID | null;
    onDelete: () => void;
}) {
    const node = useNodesData<Node<Affair>>(editingAffair || "donotexist");
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        if (editingAffair) {
            setIsTransitioning(true);
            const timer = setTimeout(() => setIsTransitioning(false), 300);
            return () => clearTimeout(timer);
        }
    }, [editingAffair]);

    return (
        <div
            className={clsx(
                "bg-zinc-100 rounded-md shadow-lg shadow-pink-200 w-full h-full transition-all duration-300",
                (node && !isTransitioning) ? "pl-3 py-3" : "pl-0 py-3"
            )}
        >
            {(node && !isTransitioning) ? (
                <EditAffairNotNull
                    affair={node.data}
                    onDelete={onDelete}
                />
            ) : (
                <GlowingBarsLoader />
            )}
        </div>
    );
}

// ... 保持 EditAffairNotNull 组件不变 ...

function EditAffairNotNull({
    affair,
    onDelete,
}: {
    affair: Affair;
    onDelete: () => void;
}) {
    const { persons, places, musics, timeTags } = useData();
    const { updateNodeData } = useReactFlow<Node<Affair>, Edge<Relation>>();

    return (
        <>
            <div className="w-full h-full overflow-auto pr-3">
                <EditableTitle
                    title={affair.name}
                    onChange={(newTitle) => {
                        updateNodeData(affair.id, { name: newTitle });
                    }}
                    className="my-2"
                />

                <div className="m-1">
                    <TaggedBox
                        title="事件详情"
                        height="auto"
                    >
                        <EditableTextArea
                            value={affair.desc}
                            placeholder="事件的梗概"
                            onChange={(newDesc) => {
                                updateNodeData(affair.id, { desc: newDesc });
                            }}
                            className="h-full"
                        />
                    </TaggedBox>
                </div>

                <div className="m-1">
                    <TaggedBox
                        title="准确时间"
                        height="auto"
                    >
                        <DatePicker
                            value={affair.preciseTime}
                            onChange={(date) => {
                                updateNodeData(affair.id, {
                                    preciseTime: date,
                                });
                            }}
                        />
                    </TaggedBox>
                </div>

                <div className="m-1">
                    <TagMultiSelect
                        title="时间节点"
                        placeholder="事件发生的时间节点"
                        selectedTagIds={affair.timeTagIds}
                        availableTags={timeTags}
                        onUpdate={(timeTagIds) => {
                            updateNodeData(affair.id, {
                                timeTagIds,
                            });
                        }}
                    />
                </div>

                <div className="m-1">
                    <TagMultiSelect
                        title="地点"
                        placeholder="事件发生的地点"
                        selectedTagIds={affair.placeIds}
                        availableTags={places}
                        onUpdate={(placeIds) => {
                            updateNodeData(affair.id, {
                                placeIds,
                            });
                        }}
                    />
                </div>

                <div className="m-1">
                    <TagMultiSelect
                        title="相关人物"
                        placeholder="事件相关的风云人物"
                        selectedTagIds={affair.personIds}
                        availableTags={persons}
                        onUpdate={(personIds) => {
                            updateNodeData(affair.id, {
                                personIds,
                            });
                        }}
                    />
                </div>

                <div className="m-1">
                    <TagMultiSelect
                        title="相关曲目"
                        placeholder="事件相关的精彩曲目"
                        selectedTagIds={affair.musicIds}
                        availableTags={musics}
                        onUpdate={(musicIds) => {
                            updateNodeData(affair.id, {
                                musicIds,
                            });
                        }}
                    />
                </div>

                <div className="m-1 mt-2">
                    <button
                        className={
                            "relative rounded-md px-3 py-2 bg-red-400/20 border border-red-50 text-red-600 font-medium transition-all duration-200 hover:bg-red-500 hover:text-white hover:border-transparent active:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300"
                        }
                        onClick={onDelete}
                    >
                        删除事件
                    </button>
                </div>
            </div>
        </>
    );
}
