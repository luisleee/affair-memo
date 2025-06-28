import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import type { Affair } from "./types";

// TODO: 标记没有编辑详情的
export function AffairNode({ data }: NodeProps<Node<Affair>>) {
    return (
        <>
            <div className="p-1 bg-white">
                <Handle
                    type="target"
                    position={Position.Top}
                    id={`${data.id}-target`}
                />
                <div>
                    <p className="font-bold text-2xl">{data.name}</p>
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
