import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import type { Affair } from "./types";

export function AffairNode({ data }: NodeProps<Node<Affair>>) {
    return (
        <>
            <div className="p-1 bg-white">
                <Handle
                    type="target"
                    position={Position.Top}
                />
                <div>
                    <p className="font-bold text-2xl">{data.name}</p>
                </div>
                <Handle
                    type="source"
                    position={Position.Bottom}
                    
                />
            </div>
        </>
    );
}
