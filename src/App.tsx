import { Graph } from "./Graph";
import { useState } from "react";
import type { AffairID } from "./types";
import { EditAffair } from "./EditAffair";
import { clsx } from "clsx";
import { useReactFlow } from "@xyflow/react";

function App() {
    const [editingAffairID, setEditAffairID] = useState<AffairID | null>(null);
    const editIsActive = !!editingAffairID;
    const { deleteElements } = useReactFlow();

    return (
        <>
            <div className="h-screen flex flex-row">
                <div
                    className={clsx(
                        "flex-shrink-0 transition-all duration-500",
                        editIsActive ? "w-4/5" : "w-full"
                    )}
                >
                    <Graph onNodeSelect={(a) => setEditAffairID(a && a.id)} />
                </div>
                <div
                    className={clsx(
                        "flex-shrink-0 transition-all duration-500",
                        editIsActive ? "w-1/5" : "w-0"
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
        </>
    );
}

export default App;
