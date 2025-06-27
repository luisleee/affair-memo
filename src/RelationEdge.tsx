import {
    type EdgeProps,
    type Edge,
    type Node as RFNode,
    getSmoothStepPath,
    useReactFlow,
    type XYPosition,
    useViewport,
} from "@xyflow/react";
import type { Affair, Relation } from "./types";
import { useState, useCallback, useEffect, useRef } from "react";
import ReactDOM from "react-dom";

function labelForRelationType(type: Relation["type"]) {
    switch (type) {
        case "dramatic":
            return "戏剧性的关联";
        case "causal":
            return "因果关联";
        case "trivial":
            return "一般关联";
        default:
            return "";
    }
}

function getEdgeStyle(
    type: Relation["type"],
    isHovered: boolean,
    selected: boolean
) {
    const baseStyle = {
        strokeWidth: `${(selected ? 2 : 1) + (isHovered ? 1 : 0)}px`,
    };

    switch (type) {
        case "dramatic":
            return { ...baseStyle, stroke: "url(#gradient)" };
        case "causal":
            return { ...baseStyle, stroke: selected ? "black" : "gray" };
        case "trivial":
            return { ...baseStyle, stroke: selected ? "black" : "gray" };
        default:
            return baseStyle;
    }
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
    const [edgePath] = getSmoothStepPath({
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourcePosition,
        targetPosition,
        borderRadius: 10,
        offset: 20,
    });

    const { updateEdgeData, deleteElements, screenToFlowPosition } =
        useReactFlow<RFNode<Affair>, Edge<Relation>>();

    const [isHovered, setIsHovered] = useState(false);
    const [menuPosition, setMenuPosition] = useState<XYPosition | null>(null);
    const edgeRef = useRef<SVGGElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const [markerPosition, setMarkerPosition] = useState<{
        x: number;
        y: number;
        angle: number;
    } | null>(null);

    // 计算路径中间点的位置和角度
    useEffect(() => {
        if (!pathRef.current || data?.type !== "causal") return;

        const path = pathRef.current;
        const pathLength = path.getTotalLength();
        const midPoint = path.getPointAtLength(pathLength * 0.5);

        // 计算切线角度
        const tangentPoint = path.getPointAtLength(pathLength * 0.5 + 1);
        const angle =
            (Math.atan2(
                tangentPoint.y - midPoint.y,
                tangentPoint.x - midPoint.x
            ) *
                180) /
            Math.PI;

        setMarkerPosition({
            x: midPoint.x,
            y: midPoint.y,
            angle,
        });
    }, [edgePath, data?.type]);

    const handleContextMenu = useCallback(
        (event: React.MouseEvent) => {
            event.preventDefault();
            event.stopPropagation();

            const flowPosition = screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });
            setMenuPosition(flowPosition);
        },
        [screenToFlowPosition]
    );

    const closeMenu = useCallback(() => {
        setMenuPosition(null);
    }, []);

    const handleAction = useCallback(
        (action: Relation["type"] | "delete") => {
            if (action === "dramatic") {
                updateEdgeData(id, {
                    type: "dramatic",
                });
            } else if (action === "causal") {
                updateEdgeData(id, {
                    type: "causal",
                });
            } else if (action === "trivial") {
                updateEdgeData(id, {
                    type: "trivial",
                });
            } else if (action === "delete") {
                deleteElements({
                    edges: [{ id }],
                });
            }

            closeMenu();
        },
        [closeMenu, updateEdgeData, id, deleteElements]
    );

    useEffect(() => {
        if (!menuPosition) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (
                edgeRef.current &&
                !edgeRef.current.contains(e.target as Node)
            ) {
                closeMenu();
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, [menuPosition, closeMenu]);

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
                    />
                    <stop
                        offset="16.6%"
                        stopColor="#FF6633"
                    />
                    <stop
                        offset="33.3%"
                        stopColor="#FFCC33"
                    />
                    <stop
                        offset="50%"
                        stopColor="#33CC33"
                    />
                    <stop
                        offset="66.6%"
                        stopColor="#3399FF"
                    />
                    <stop
                        offset="83.3%"
                        stopColor="#9966FF"
                    />
                    <stop
                        offset="100%"
                        stopColor="#CC33FF"
                    />
                </linearGradient>
            </defs>

            <g
                ref={edgeRef}
                className="relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onContextMenu={handleContextMenu}
            >
                {/* 主路径 */}
                <path
                    ref={pathRef}
                    d={edgePath}
                    fill="none"
                    style={getEdgeStyle(data!.type, isHovered, !!selected)}
                />

                {/* 在中间点绘制箭头（仅限因果关联） */}
                {markerPosition && data?.type === "causal" && (
                    <g
                        transform={`translate(${markerPosition.x}, ${markerPosition.y}) rotate(${markerPosition.angle})`}
                    >
                        <path
                            d="M0,-5L10,0L0,5Z"
                            fill="#333"
                            stroke="none"
                        />
                    </g>
                )}
            </g>

            {menuPosition &&
                ReactDOM.createPortal(
                    <Menu
                        handleAction={handleAction}
                        flowPosition={menuPosition}
                        t={data!.type}
                    />,
                    document.body
                )}
        </>
    );
}

function Menu({
    handleAction,
    flowPosition,
    t,
}: {
    t: Relation["type"];
    handleAction: (action: Relation["type"] | "delete") => void;
    flowPosition: XYPosition;
}) {
    const { flowToScreenPosition } = useReactFlow<
        RFNode<Affair>,
        Edge<Relation>
    >();
    useViewport();

    return (
        <div
            className="fixed z-[9999] bg-white shadow-lg rounded-md py-1 min-w-[160px] border border-gray-200"
            style={{
                left: `${flowToScreenPosition(flowPosition).x}px`,
                top: `${flowToScreenPosition(flowPosition).y}px`,
            }}
            onClick={(e) => e.stopPropagation()}
        >
            <div className="px-4 py-2 cursor-pointer text-sm text-gray-800 font-bold">
                {labelForRelationType(t)}
            </div>
            <div className="border-t border-gray-200 my-1"></div>
            <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800"
                onClick={() => handleAction("dramatic")}
            >
                设为戏剧性关联
            </div>
            <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800"
                onClick={() => handleAction("causal")}
            >
                设为因果关联
            </div>
            <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800"
                onClick={() => handleAction("trivial")}
            >
                设为一般关联
            </div>
            <div className="border-t border-gray-200 my-1"></div>
            <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-red-800"
                onClick={() => handleAction("delete")}
            >
                删除关联
            </div>
        </div>
    );
}
