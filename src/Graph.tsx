import {
    Background,
    ControlButton,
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
import { Save } from "lucide-react";
import SuperJSON from "superjson";
import { useDebounce } from "./hooks/useDebounce";
import { useDoubleClick } from "./hooks/useDoubleClick";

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

const relationToEdge = (relation: Relation): Edge<Relation> => ({
    ...relation,
    data: relation,
    type: "relationEdge",
});

type GraphParam = {
    onNodeSelect: (affair: Affair | null) => void;
};

export function Graph({ onNodeSelect }: GraphParam) {
    const selectedNodeRef = useRef<Node<Affair> | null>(null);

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

            setEdges((eds) => [...eds, relationToEdge(rel)]);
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

    const smoothCenterToFinalPosition = useCallback(
        (targetNode: Node<Affair>, factor: number) => {
            const flowElement = document.querySelector(".react-flow");
            if (!flowElement) return;

            const startRect = flowElement.getBoundingClientRect();

            const startViewport = getViewport();

            // 预计算最终状态
            const finalWidth = startRect.width * factor;
            const finalCenterX = finalWidth / 2;
            const finalCenterY = startRect.height / 2;

            const nodePosition = targetNode.position;
            const targetX = finalCenterX - nodePosition.x * startViewport.zoom;
            const targetY = finalCenterY - nodePosition.y * startViewport.zoom;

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
    const lastSelection = useRef<string | null>(null);
    const onSelectionChange = useCallback(
        (selection: OnSelectionChangeParams<Node<Affair>, Edge<Relation>>) => {
            if (selection.nodes.length) {
                const selected = selection.nodes[0];
                if (selected.data.id === lastSelection.current) return;

                if (selectedNodeRef.current) {
                    smoothCenterToFinalPosition(selected, 1);
                } else {
                    smoothCenterToFinalPosition(selected, 0.8);
                }

                selectedNodeRef.current = selected;
                lastSelection.current = selected.data.id;
                onNodeSelect(selected.data);
            } else {
                selectedNodeRef.current = null;
                lastSelection.current = null;
                onNodeSelect(null);
            }
        },
        [onNodeSelect, smoothCenterToFinalPosition]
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
            // Do smoething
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
            <div
                className="w-full h-full"
            >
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
                    multiSelectionKeyCode={null}
                    selectNodesOnDrag={false}
                >
                    <Background />
                    <Controls>
                        <ControlButton onClick={saveGraphData}>
                            <Save
                                style={{ strokeWidth: "2px", fill: "none" }}
                            />
                        </ControlButton>
                    </Controls>
                </ReactFlow>
            </div>
        </>
    );
}
