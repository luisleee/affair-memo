import {
    Background,
    Controls,
    ReactFlow,
    useEdgesState,
    useNodesState,
    useReactFlow,
    type Connection,
    type Edge,
    type Node,
    type OnSelectionChangeParams,
    type ReactFlowJsonObject,
    type XYPosition,
} from "@xyflow/react";
import type { AffairID, Affair, Relation } from "./types";
import { useCallback, useEffect, useRef } from "react";
import { defaultRelation, emptyAffair } from "./utils";
import { AffairNode } from "./AffairNode";
import { RelationEdge } from "./RelationEdge";
import SuperJSON from "superjson";
import { useDebounce } from "./hooks/useDebounce";
import { useDoubleClick } from "./hooks/useDoubleClick";
import { SmoothCenterContext } from "./hooks/SmoothCenterContext";

const nodeTypes = {
    affairNode: AffairNode,
};

const edgeTypes = {
    relationEdge: RelationEdge,
};

const affairToNode = (affair: Affair, position: XYPosition): Node<Affair> => ({
    id: affair.id,
    data: affair,
    type: "affairNode",
    position,
});

const relationToEdge = (
    relation: Relation,
    sourceHandle: string | null,
    targetHandle: string | null
): Edge<Relation> => ({
    ...relation,
    sourceHandle,
    targetHandle,
    data: relation,
    type: "relationEdge",
});

type GraphParam = {
    onNodeSelect: (affairs: Affair[]) => void;
};

export function Graph({ onNodeSelect }: GraphParam) {
    const selectedNodesRef = useRef<Node<Affair>[]>([]);

    const { screenToFlowPosition, getViewport, toObject, setViewport } =
        useReactFlow();

    const [nodes, setNodes, onNodesChange] = useNodesState<Node<Affair>>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge<Relation>>([]);

    const onConnect = useCallback(
        (conn: Connection) => {
            const rel = defaultRelation(
                conn.source as AffairID,
                conn.target as AffairID
            );

            const edgeWithHandles = relationToEdge(
                {
                    ...rel,
                },
                conn.sourceHandle,
                conn.targetHandle
            );

            setEdges((eds) => [...eds, edgeWithHandles]);
        },
        [setEdges]
    );

    const handleRightClick = useDoubleClick(
        (evt: MouseEvent | React.MouseEvent) => {
            const position = screenToFlowPosition({
                x: evt.clientX,
                y: evt.clientY,
            });
            const newAffair = emptyAffair();

            setNodes((nodes) => [...nodes, affairToNode(newAffair, position)]);
        }
    );

    const smoothCenterToNodes = useCallback(
        (targetNodes: Node<Affair>[], factor: number) => {
            if (targetNodes.length === 0) return;

            const flowElement = document.querySelector(".react-flow");
            if (!flowElement) return;

            const startRect = flowElement.getBoundingClientRect();
            const startViewport = getViewport();

            // 计算所有选中节点的中心点
            const centerX =
                targetNodes.reduce((sum, node) => sum + node.position.x, 0) /
                targetNodes.length;
            const centerY =
                targetNodes.reduce((sum, node) => sum + node.position.y, 0) /
                targetNodes.length;

            // 预计算最终状态
            const finalWidth = startRect.width * factor;
            const finalCenterX = finalWidth / 2;
            const finalCenterY = startRect.height / 2;

            const targetX = finalCenterX - centerX * startViewport.zoom;
            const targetY = finalCenterY - centerY * startViewport.zoom;

            // 使用自定义动画确保与CSS动画同步
            const startTime = performance.now();
            const duration = 500;

            const animate = (currentTime: number) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // 使用缓动函数
                const easeProgress = 1 - Math.pow(1 - progress, 3);

                const currentX =
                    startViewport.x +
                    (targetX - startViewport.x) * easeProgress;
                const currentY =
                    startViewport.y +
                    (targetY - startViewport.y) * easeProgress;

                setViewport({
                    x: currentX,
                    y: currentY,
                    zoom: startViewport.zoom,
                });

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };

            requestAnimationFrame(animate);
        },
        [getViewport, setViewport]
    );

    const lastSelectionIds = useRef<Set<string>>(new Set());
    const onSelectionChange = useCallback(
        (selection: OnSelectionChangeParams<Node<Affair>, Edge<Relation>>) => {
            const currentSelectionIds = new Set(
                selection.nodes.map((node) => node.id)
            );

            // 检查选择是否发生变化
            const hasChanged =
                currentSelectionIds.size !== lastSelectionIds.current.size ||
                Array.from(currentSelectionIds).some(
                    (id) => !lastSelectionIds.current.has(id)
                );

            if (!hasChanged) return;

            if (selection.nodes.length > 0) {
                const hadPreviousSelection =
                    selectedNodesRef.current.length > 0;

                if (hadPreviousSelection) {
                    smoothCenterToNodes(selection.nodes, 1);
                } else {
                    smoothCenterToNodes(selection.nodes, 0.75);
                }

                selectedNodesRef.current = selection.nodes;
                lastSelectionIds.current = currentSelectionIds;
                onNodeSelect(selection.nodes.map((node) => node.data));
            } else {
                selectedNodesRef.current = [];
                lastSelectionIds.current = new Set();
                onNodeSelect([]);
            }
        },
        [onNodeSelect, smoothCenterToNodes]
    );

    const onEdgeDoubleClick = useCallback(
        (_evt: React.MouseEvent, edge: Edge<Relation>) => {
            const types: Relation["type"][] = ["trivial", "causal", "dramatic"];
            const oldType = edge.data!.type;
            const newType = types[(types.indexOf(oldType) + 1) % types.length];
            setEdges((edges) =>
                edges.map((e) => {
                    return e.id === edge.id
                        ? { ...e, data: { ...e.data!, type: newType } }
                        : e;
                })
            );
        },
        [setEdges]
    );

    const graphSaved = useRef(false);

    useEffect(() => {
        graphSaved.current = false;
    }, [nodes, edges]);

    const saveGraphData = useCallback(() => {
        const reactflow = toObject();
        localStorage.setItem("reactflow", SuperJSON.stringify(reactflow));
        graphSaved.current = true;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [nodes, edges, toObject]);

    const debouncedSave = useDebounce(saveGraphData, 1000);

    const loadGraphData = useCallback(() => {
        const dataStr = localStorage.getItem("reactflow");
        if (!dataStr) return;

        try {
            const reactflow = SuperJSON.parse(dataStr) as ReactFlowJsonObject<
                Node<Affair>,
                Edge<Relation>
            >;
            if (reactflow) {
                setViewport(reactflow.viewport);
                setNodes(reactflow.nodes);
                setEdges(reactflow.edges);
                graphSaved.current = true;
            }
        } catch (e) {
            console.log(e);
        } finally {
            // Do something
        }
    }, [setEdges, setNodes, setViewport]);

    useEffect(() => {
        loadGraphData();
    }, [loadGraphData]);

    useEffect(() => {
        debouncedSave();
    }, [debouncedSave]);

    return (
        <>
            <SmoothCenterContext.Provider value={{ smoothCenterToNodes }}>
                <div className="w-full h-full">
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        nodeTypes={nodeTypes}
                        edgeTypes={edgeTypes}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onSelectionChange={onSelectionChange}
                        onEdgeDoubleClick={onEdgeDoubleClick}
                        onPaneContextMenu={handleRightClick}
                        selectNodesOnDrag={false}
                    >
                        <Background />
                        <Controls></Controls>
                    </ReactFlow>
                </div>
            </SmoothCenterContext.Provider>
        </>
    );
}
