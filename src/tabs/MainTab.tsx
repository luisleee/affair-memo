import { Graph } from "../Graph";
import { useState } from "react";
import type { AffairID } from "../types";
import { EditAffair } from "../EditAffair";
import { clsx } from "clsx";
import { useReactFlow } from "@xyflow/react";

export function MainTab() {
    const [editingAffairID, setEditAffairID] = useState<AffairID | null>(null);
    const editIsActive = !!editingAffairID;
    const { deleteElements } = useReactFlow();

    return (
        <div className="h-full w-full flex flex-row">
            <div
                className={clsx(
                    "flex-shrink-0 transition-all duration-500 h-full",
                    editIsActive ? "w-3/4" : "w-full"
                )}
            >
                <Graph onNodeSelect={(a) => setEditAffairID(a && a.id)} />
            </div>
            <div
                className={clsx(
                    "flex-shrink-0 transition-all duration-500 h-full",
                    editIsActive ? "w-1/4" : "w-0"
                )}
            >
                <EditAffair
                    editingAffair={editingAffairID}
                    onDelete={() => {
                        if (!editingAffairID) return;

                        deleteElements({
                            nodes: [{ id: editingAffairID }],
                        });
                        setEditAffairID(null);
                    }}
                />
            </div>
        </div>
    );
}
