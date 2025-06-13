import { createContext, useContext } from "react";
import type {
    Music,
    MusicID,
    Person,
    PersonID,
    Place,
    PlaceID,
    TimeTag,
    TimeTagID,
} from "../types";

type DataContextType = {
    places: Record<PlaceID, Place>;
    musics: Record<MusicID, Music>;
    persons: Record<PersonID, Person>;
    timeTags: Record<TimeTagID, TimeTag>;

    addPlace: (place: Place) => void;
    deletePlace: (id: PlaceID) => void;
    updatePlace: (id: PlaceID, place: Partial<Place>) => void;
    addMusic: (music: Music) => void;
    deleteMusic: (id: MusicID) => void;
    updateMusic: (id: MusicID, music: Partial<Music>) => void;
    addPerson: (person: Person) => void;
    deletePerson: (id: PersonID) => void;
    updatePerson: (id: PersonID, person: Partial<Person>) => void;
    addTimeTag: (timeTag: TimeTag) => void;
    deleteTimeTag: (id: TimeTagID) => void;
    updateTimeTag: (id: TimeTagID, timeTag: Partial<TimeTag>) => void;
};

export const DataContext = createContext<DataContextType>({
    places: {},
    musics: {},
    persons: {},
    timeTags: {},
    addPlace: () => {},
    deletePlace: () => {},
    updatePlace: () => {},
    addMusic: () => {},
    deleteMusic: () => {},
    updateMusic: () => {},
    addPerson: () => {},
    deletePerson: () => {},
    updatePerson: () => {},
    addTimeTag: () => {},
    deleteTimeTag: () => {},
    updateTimeTag: () => {},
});

export const useData = () => useContext(DataContext);
