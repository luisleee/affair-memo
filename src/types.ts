export type Affair = {
    id: AffairID;
    name: string;
    desc: string;

    preciseTime?: Date;
    placeIds: PlaceID[];
    personIds: PersonID[];
    musicIds: MusicID[];
    timeTagIds: TimeTagID[];

    color?: string;
    edited: boolean;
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
    desc: string;
};

export type Music = {
    id: MusicID;
    name: string;
    desc: string;
    lyrics: string;
};

export type TimeTag = {
    id: TimeTagID;
    name: string;
    rangeFrom: Date;
    rangeTo: Date;
};

export type Person = {
    id: PersonID;
    name: string;
    nickName: string;
    desc: string;
};

export type FullData = {
    musics: Record<MusicID, Music>;
    persons: Record<PersonID, Person>;
    places: Record<PlaceID, Place>;
    timeTags: Record<TimeTagID, TimeTag>;
}

export type RelationID = string & { __brand: "relation" };
export type AffairID = string & { __brand: "affair" };
export type PlaceID = string & { __brand: "place" };
export type MusicID = string & { __brand: "music" };
export type TimeTagID = string & { __brand: "time" };
export type PersonID = string & { __brand: "person" };
