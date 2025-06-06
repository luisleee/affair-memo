import { ReactFlowProvider } from "@xyflow/react";
import { Graph } from "./Graph";
import { useState } from "react";
import type { AffairID } from "./types";
import { EditAffair } from "./EditAffair";
import { clsx } from "clsx";

function App() {
    const [editingAffairID, setEditAffairID] = useState<AffairID | null>(null);
    const editIsActive = !!editingAffairID;

    return (
        <>
            <ReactFlowProvider>
                <div className="h-screen flex flex-row">
                    <div
                        className={clsx(
                            "flex-shrink-0 transition-all duration-500",
                            editIsActive ? "w-4/5" : "w-full"
                        )}
                    >
                        <Graph
                            onNodeSelect={(a) => setEditAffairID(a && a.id)}
                        />
                    </div>
                    <div
                        className={clsx(
                            "flex-shrink-0 transition-all duration-500",
                            editIsActive ? "w-1/5" : "w-0"
                        )}
                    >
                        <EditAffair editingAffair={editingAffairID} />
                    </div>
                </div>
            </ReactFlowProvider>
        </>
    );
}

export default App;
