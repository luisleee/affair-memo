import {
    BaseEdge,
    getSimpleBezierPath,
    type EdgeProps,
    type Edge,
    EdgeLabelRenderer,
} from "@xyflow/react";
import type { Relation } from "./types";
import { useState, type CSSProperties } from "react";
import clsx from "clsx";

function labelForRelationType(type: Relation["type"]) {
    if (type === "dramatic") {
        return "戏剧性的关联！双击改变关联类型";
    }
    if (type === "causal") {
        return "因果关联。双击改变关联类型";
    }
    if (type === "trivial") {
        return "一般关联。双击改变关联类型";
    }
}

function styleForRelationType(
    type: Relation["type"],
    isHovered: boolean,
    selected: boolean
): CSSProperties {
    if (type === "dramatic") {
        return {
            stroke: "url(#gradient)",
            strokeWidth: (selected ? 2 : 1) + (isHovered ? 1 : 0),
        };
    }
    if (type === "causal") {
        return {
            stroke: selected ? "black" : "gray",
            strokeWidth: (selected ? 2 : 1) + (isHovered ? 1 : 0),
        };
    }
    if (type === "trivial") {
        return {
            stroke: selected ? "black" : "gray",
            strokeWidth: (selected ? 2 : 1) + (isHovered ? 1 : 0),
        };
    }
    return {};
}

export function RelationEdge({
    id,
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    data,
    selected,
}: EdgeProps<Edge<Relation>>) {
    const [edgePath, labelX, labelY] = getSimpleBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    const [isHovered, setIsHovered] = useState(false);

    return (
        <>
            <defs>
                <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                >
                    <stop
                        offset="0%"
                        stopColor="#FF3366"
                    />{" "}
                    <stop
                        offset="16.6%"
                        stopColor="#FF6633"
                    />{" "}
                    <stop
                        offset="33.3%"
                        stopColor="#FFCC33"
                    />{" "}
                    <stop
                        offset="50%"
                        stopColor="#33CC33"
                    />{" "}
                    <stop
                        offset="66.6%"
                        stopColor="#3399FF"
                    />{" "}
                    <stop
                        offset="83.3%"
                        stopColor="#9966FF"
                    />{" "}
                    <stop
                        offset="100%"
                        stopColor="#CC33FF"
                    />{" "}
                </linearGradient>

                <marker
                    id="arrowclosed"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                >
                    <path
                        d="M 0 0 L 10 5 L 0 10 z"
                        fill="#333"
                    />
                </marker>
            </defs>

            <g
                className="relative"
                onMouseLeave={() => setIsHovered(false)}
                onMouseEnter={() => setIsHovered(true)}
            >
                <BaseEdge
                    id={id}
                    path={edgePath}
                    style={styleForRelationType(
                        data!.type,
                        isHovered,
                        !!selected
                    )}
                    markerEnd={
                        data?.type === "causal"
                            ? "url(#arrowclosed)"
                            : undefined
                    }
                />
            </g>

            <EdgeLabelRenderer>
                <div
                    className={clsx(
                        "absolute bg-white py-2 px-3 rounded-md border border-gray-200",
                        "shadow-sm text-xs font-medium pointer-events-none",
                        "transition-opacity duration-200",
                        {
                            "opacity-100": isHovered,
                            "opacity-0": !isHovered,
                        }
                    )}
                    style={{
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                    }}
                >
                    {labelForRelationType(data!.type)}
                </div>
            </EdgeLabelRenderer>
        </>
    );
}
