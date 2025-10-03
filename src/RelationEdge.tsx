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
import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import ReactDOM from "react-dom";
import { useSmoothCenter } from "./hooks/useSmoothCenter";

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
    selected: boolean,
    pathLength?: number,
    edgeId?: string
) {
    const strokeWidth = (selected ? 2 : 1) + (isHovered ? 1 : 0);

    switch (type) {
        case "dramatic":
            return {
                strokeWidth: `${strokeWidth}px`,
                stroke: `url(#gradient-${edgeId})`,
                strokeDasharray: pathLength ? `${pathLength}` : undefined,
                strokeDashoffset: 0,
            };
        case "causal":
            return {
                strokeWidth: `${strokeWidth}px`,
                stroke: selected ? "black" : "gray",
            };
        case "trivial":
            return {
                strokeWidth: `${strokeWidth}px`,
                stroke: selected ? "black" : "gray",
            };
        default:
            return { strokeWidth: `${strokeWidth}px` };
    }
}

function calculateEdgeOffset(
    edges: Edge<Relation>[],
    currentEdgeId: string,
    sourceNodeId: string,
    targetNodeId: string
) {
    // 获取与源handle相关的所有边（包括作为源或目标的情况）
    const matchSource = (nodeId: string) => {
        return edges.filter((edge) => {
            return edge.source === nodeId;
        });
    };

    const matchTarget = (nodeId: string) => {
        return edges.filter((edge) => {
            return edge.target === nodeId;
        });
    };

    // 计算handle的偏移量
    const calculateOffsetForHandle = (
        relatedEdges: Edge<Relation>[],
        currentEdgeId: string,
        maxOffset: number = 20
    ) => {
        if (relatedEdges.length <= 1) {
            return 0;
        }

        // 按ID排序确保一致的偏移
        relatedEdges.sort((a, b) => a.id.localeCompare(b.id));

        const currentIndex = relatedEdges.findIndex(
            (edge) => edge.id === currentEdgeId
        );

        if (currentIndex === -1) {
            return 0;
        }

        const totalEdges = relatedEdges.length;
        const offsetStep = (2 * maxOffset) / (totalEdges - 1);
        return currentIndex * offsetStep - maxOffset;
    };

    // 分别计算源和目标的偏移量
    const sourceRelatedEdges = matchSource(sourceNodeId);
    const targetRelatedEdges = matchTarget(targetNodeId);

    const sourceOffset = calculateOffsetForHandle(
        sourceRelatedEdges,
        currentEdgeId
    );
    const targetOffset = calculateOffsetForHandle(
        targetRelatedEdges,
        currentEdgeId
    );

    return {
        sourceOffset,
        targetOffset,
    };
}

// 应用偏移到坐标
function applyOffset(x: number, y: number, position: string, offset: number) {
    switch (position) {
        case "top":
        case "bottom":
            return { x: x + offset, y };
        case "left":
        case "right":
            return { x, y: y + offset };
        default:
            return { x, y };
    }
}

export function RelationEdge({
    id,
    source,
    target,
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    data,
    selected,
}: EdgeProps<Edge<Relation>>) {
    const { getEdges, updateEdgeData, deleteElements, screenToFlowPosition } =
        useReactFlow<RFNode<Affair>, Edge<Relation>>();

    const edges = getEdges();
    const relevantEdgeData = edges
        .filter(
            (edge) =>
                edge.source === source ||
                edge.target === target ||
                edge.source === target ||
                edge.target === source
        )
        .map(
            (e) =>
                `${e.id}-${e.source}-${e.target}-${e.sourceHandle}-${e.targetHandle}`
        )
        .join("|");
    const { sourceOffset, targetOffset } = useMemo(() => {
        return calculateEdgeOffset(edges, id, source, target);
        // update when relevant edges change
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [getEdges, id, source, target, relevantEdgeData]);

    // 应用偏移后的坐标
    const adjustedSource = applyOffset(
        sourceX,
        sourceY,
        sourcePosition,
        sourceOffset
    );
    const adjustedTarget = applyOffset(
        targetX,
        targetY,
        targetPosition,
        targetOffset
    );

    const [edgePath] = getSmoothStepPath({
        sourceX: adjustedSource.x,
        sourceY: adjustedSource.y,
        targetX: adjustedTarget.x,
        targetY: adjustedTarget.y,
        sourcePosition,
        targetPosition,
        borderRadius: 10,
        offset: 20,
    });

    const [isHovered, setIsHovered] = useState(false);
    const [menuPosition, setMenuPosition] = useState<XYPosition | null>(null);
    const edgeRef = useRef<SVGGElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const [markerPosition, setMarkerPosition] = useState<{
        x: number;
        y: number;
        angle: number;
    } | null>(null);
    const [pathLength, setPathLength] = useState(0);

    // 计算渐变旋转角度（使用调整后的坐标）
    const gradientAngle =
        (Math.atan2(
            adjustedTarget.y - adjustedSource.y,
            adjustedTarget.x - adjustedSource.x
        ) *
            180) /
        Math.PI;

    // 计算路径长度和中间点
    useEffect(() => {
        if (!pathRef.current) return;

        const path = pathRef.current;
        const length = path.getTotalLength();
        setPathLength(length);

        if (data?.type === "causal") {
            const midPoint = path.getPointAtLength(length * 0.5);
            const tangentPoint = path.getPointAtLength(length * 0.5 + 1);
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
        }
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
                {/* 为每条戏剧性边创建独立的渐变 */}
                {data?.type === "dramatic" && (
                    <linearGradient
                        id={`gradient-${id}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                        gradientUnits="objectBoundingBox"
                        gradientTransform={`rotate(${gradientAngle} 0.5 0.5)`}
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
                )}
            </defs>

            <g
                ref={edgeRef}
                className="relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onContextMenu={handleContextMenu}
            >
                {/* 背景路径（用于点击和悬停） */}
                <path
                    d={edgePath}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={20}
                />

                {/* 主路径 - 用于显示 */}
                <path
                    ref={pathRef}
                    d={edgePath}
                    fill="none"
                    style={getEdgeStyle(
                        data!.type,
                        isHovered,
                        !!selected,
                        pathLength,
                        id
                    )}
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
                        rel={data!}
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
    rel
}: {
    t: Relation["type"];
    handleAction: (action: Relation["type"] | "delete") => void;
    flowPosition: XYPosition;
    rel:Relation;
}) {
    const { flowToScreenPosition, getNode } = useReactFlow<
        RFNode<Affair>,
        Edge<Relation>
    >();
    useViewport();

    const smoothCenter = useSmoothCenter();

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

            <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800"
                onClick={() => {
                    smoothCenter([getNode(rel.source)!], 1);
                }}
            >
                转到上游
            </div>

            <div
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-800"
                onClick={() => {
                    smoothCenter([getNode(rel.target)!], 1);
                }}
            >
                转到下游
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
