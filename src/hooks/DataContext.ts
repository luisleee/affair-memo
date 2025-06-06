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
};

export const DataContext = createContext<DataContextType>({
    places: {},
    musics: {},
    persons: {},
    timeTags: {},
});

export const useData = () => useContext(DataContext);
