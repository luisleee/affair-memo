import {
    BaseEdge,
    getSimpleBezierPath,
    type EdgeProps,
    MarkerType,
    type Edge
} from "@xyflow/react";
import type { Relation } from "./types";

export function RelationEdge({
    id,
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    data,
    style,
    markerEnd,
}: EdgeProps<Edge<Relation>>) {
    const [edgePath, labelX, labelY] = getSimpleBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    return (
        <>
            <BaseEdge
                id={id}
                path={edgePath}
                labelX={labelX}
                labelY={labelY}
                label={data?.type || ""}
                labelShowBg={false}
                style={style}
                markerEnd={markerEnd || MarkerType.ArrowClosed}
            />
        </>
    );
}