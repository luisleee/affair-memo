import { v1 } from "uuid";
import type { Affair, AffairID, Relation, RelationID } from "./types";

export function emptyAffair(): Affair {
    return {
        id: v1() as AffairID,
        name: "新事件",
        desc: "",
        places: [],
        persons: [],
        musics: [],
        timeTags: [],
    };
}

export function defaultRelation(source: AffairID, target: AffairID): Relation {
    return {
        id: v1() as RelationID,
        source,
        target,
        type: "trivial"
    }
}