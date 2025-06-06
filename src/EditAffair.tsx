import { useNodesData } from "@xyflow/react";
import type { Node } from "@xyflow/react";
import type { Affair, AffairID } from "./types";
import GlowingBarsLoader from "./GlowingBarsLoader";
import clsx from "clsx";

export function EditAffair({
    editingAffair,
}: {
    editingAffair: AffairID | null;
}) {
    // TODO: updateNode updateNodeData from useReactFlow
    const node = useNodesData<Node<Affair>>(editingAffair || "donotexist");

    // TODO: tag selector component
    return (
        <>
            <div
                className={clsx(
                    "bg-zinc-100 rounded-md w-full h-full transition-all",
                    node ? "p-3" : "p-0 py-3"
                )}
            >
                {node ? (
                    <_EditAffair affair={node.data} />
                ) : (
                    <GlowingBarsLoader />
                )}
            </div>
        </>
    );
}

function _EditAffair({ affair }: { affair: Affair }) {
    return (
        <>
            <h1>编辑事件</h1>

            <div>
                <h2 className="font-bold">{affair.name}</h2>
            </div>

            <div>
                <h2>详情</h2>
                <div>{affair.desc}</div>
            </div>

            <div>
                <h2>时间</h2>
                <div>{affair.preciseTime?.toLocaleDateString()}</div>
                <div></div>
            </div>

            <div>
                <h2>地点</h2>
            </div>

            <div>
                <h2>相关人物</h2>
            </div>

            <div>
                <h2>相关曲目</h2>
            </div>
        </>
    );
}
