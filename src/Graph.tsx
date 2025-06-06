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
    type XYPosition,
} from "@xyflow/react";
// import { useData } from "./hooks/DataContext";
import type { AffairID, Affair, Relation } from "./types";
import { useCallback } from "react";
import { defaultRelation, emptyAffair } from "./utils";
import { AffairNode } from "./AffairNode";
import { RelationEdge } from "./RelationEdge";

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
    const { screenToFlowPosition, fitView } = useReactFlow();
    // const { affairs, relations, addAffair, addRelation } = useData();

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

    const handleRightClick = useCallback(
        (evt: MouseEvent | React.MouseEvent) => {
            evt.preventDefault();
            const position = screenToFlowPosition({
                x: evt.clientX,
                y: evt.clientY,
            });
            const newAffair = emptyAffair();

            setNodes((nodes) => [...nodes, affairToNode(newAffair, position)]);
        },
        [screenToFlowPosition, setNodes]
    );

    const onSelectionChange = useCallback(
        (selection: OnSelectionChangeParams<Node<Affair>, Edge<Relation>>) => {
            if (selection.nodes.length) {
                const selected = selection.nodes[0];
                onNodeSelect(selected.data);

                fitView({
                    nodes: [selected],
                    duration: 500,
                    padding: {
                        left: 0.4,
                        right: 0.6,
                        top: 0.5,
                        bottom: 0.5,
                    },
                });
            } else {
                onNodeSelect(null);
            }
        },
        [fitView, onNodeSelect]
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

    return (
        <>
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
                <Controls />
            </ReactFlow>
        </>
    );
}
