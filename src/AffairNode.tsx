import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import type { Affair } from "./types";
import clsx from "clsx";

// TODO: 标记没有编辑详情的
export function AffairNode({ data, selected }: NodeProps<Node<Affair>>) {
    return (
        <>
            <div
                className={clsx(
                    "p-3 border-2 rounded-md",
                    "hover:shadow-lg hover:border-blue-400 hover:bg-blue-50 hover:scale-105",
                    "transition-all duration-200",
                    selected
                        ? "shadow-lg border-blue-600 bg-blue-50 scale-105"
                        : "bg-white"
                )}
                style={{ borderColor: data.color || "#ededed" }}
            >
                <Handle
                    type="target"
                    position={Position.Top}
                    id={`${data.id}-target`}
                />
                <div>
                    <p className="font-bold text-2xl">{data.name}{!data.edited && <span className="font-bold text-red-400">*</span>}</p>
                </div>
                <Handle
                    type="source"
                    position={Position.Bottom}
                    id={`${data.id}-source`}
                />
            </div>
        </>
    );
}
