import { useNodesData } from "@xyflow/react";
import type { Node } from "@xyflow/react";
import type { Affair, AffairID } from "./types";
import GlowingBarsLoader from "./GlowingBarsLoader";
import clsx from "clsx";
import TagMultiSelect from "./TagMultiSelect";
import { useData } from "./hooks/DataContext";

export function EditAffair({
    editingAffair,
}: {
    editingAffair: AffairID | null;
}) {
    // TODO: updateNode updateNodeData from useReactFlow
    const node = useNodesData<Node<Affair>>(editingAffair || "donotexist");

    return (
        <>
            <div
                className={clsx(
                    "bg-zinc-100 rounded-md w-full h-full transition-all",
                    node ? "p-3" : "p-0 py-3"
                )}
            >
                {node ? (
                    <EditAffairNotNull affair={node.data} />
                ) : (
                    <GlowingBarsLoader />
                )}
            </div>
        </>
    );
}

function EditAffairNotNull({ affair }: { affair: Affair }) {
    const { persons } = useData();

    return (
        <>
            <h1 className="font-bold text-2xl my-2">{affair.name}</h1>

            <div>
                <h2>详情</h2>
                <div>{affair.desc}</div>
            </div>

            <div>
                <h2>准确时间</h2>
                <div>{affair.preciseTime?.toLocaleDateString()}</div>
                <div></div>
            </div>

            <div>
                <h2>时间段</h2>
            </div>

            <div>
                <h2>地点</h2>
            </div>

            <div className="m-1">
                <TagMultiSelect
                    title="相关人物"
                    selectedTags={Object.values(persons).slice(1)}
                    availableTags={Object.values(persons)}
                    onUpdate={(f) => f}
                />
            </div>

            <div>
                <h2>相关曲目</h2>
            </div>
        </>
    );
}
