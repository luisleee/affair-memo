export type Affair = {
    id: AffairID;
    name: string;
    desc: string;
    preciseTime?: Date;
    places: PlaceID[];
    persons: PersonID[];
    musics: MusicID[];
    timeTags: TimeTagID[];
};

export type Relation = {
    id: RelationID;
    source: AffairID;
    target: AffairID;
    type: "trivial" | "dramatic" | "causal";
};

export type Place = {
    id: PlaceID;
    name: string;
};

export type Music = {
    id: MusicID;
    name: string;
};

export type TimeTag = {
    id: TimeTagID;
    name: string;
    rangeFrom: Date;
    rangeTo: Date;
};

export type Person = {
    id: PersonID;
    fullName: string;
    nickName: string;
};

export type RelationID = string & { __brand: "relation" };
export type AffairID = string & { __brand: "affair" };
export type PlaceID = string & { __brand: "place" };
export type MusicID = string & { __brand: "music" };
export type TimeTagID = string & { __brand: "time" };
export type PersonID = string & { __brand: "person" };
