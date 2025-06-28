import { Graph } from "../Graph";
import { useState } from "react";
import type { AffairID, Affair } from "../types";
import { EditAffair } from "../EditAffair";
import { clsx } from "clsx";
import { useReactFlow } from "@xyflow/react";

export function MainTab() {
    const [editingAffairs, setEditingAffairs] = useState<Affair[]>([]);
    const editIsActive = editingAffairs.length > 0;
    const { deleteElements } = useReactFlow();

    const handleNodeSelect = (affairs: Affair[]) => {
        setEditingAffairs(affairs);
    };

    const handleDelete = (affairId: AffairID) => {
        setEditingAffairs(prev => prev.filter(affair => affair.id !== affairId));
        
        deleteElements({
            nodes: [{ id: affairId }],
        });
    };

    const editingAffairIds = editingAffairs.map(affair => affair.id);

    return (
        <div className="h-full w-full flex flex-row">
            <div
                className={clsx(
                    "flex-shrink-0 transition-all duration-500 h-full",
                    editIsActive ? "w-3/4" : "w-full"
                )}
            >
                <Graph onNodeSelect={handleNodeSelect} />
            </div>
            <div
                className={clsx(
                    "flex-shrink-0 transition-all duration-500 h-full",
                    editIsActive ? "w-1/4" : "w-0"
                )}
            >
                <EditAffair
                    editingAffairs={editingAffairIds}
                    onDelete={handleDelete}
                    isVisible={editIsActive}
                />
            </div>
        </div>
    );
}