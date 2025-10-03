import { v1 } from "uuid";
import type { Affair, AffairID, Relation, RelationID } from "./types";

export function emptyAffair(): Affair {
    return {
        id: v1() as AffairID,
        name: `事件#${Math.random().toString().slice(2, 6)}`,
        desc: "",
        placeIds: [],
        personIds: [],
        musicIds: [],
        timeTagIds: [],
        edited: false,
    };
}

export function defaultRelation(source: AffairID, target: AffairID): Relation {
    return {
        id: v1() as RelationID,
        source,
        target,
        type: "trivial",
    };
}
