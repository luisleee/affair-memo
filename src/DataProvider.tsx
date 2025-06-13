import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { DataContext } from "./hooks/DataContext";
import { usePlace } from "./hooks/usePlace";
import { useMusic } from "./hooks/useMusic";
import { usePerson } from "./hooks/usePerson";
import { useTimeTag } from "./hooks/useTimeTag";
import type { FullData } from "./types";
import SuperJSON from "superjson";
import { useDebounce } from "./hooks/useDebounce";

export function DataProvider({ children }: { children: ReactNode }) {
    const [places, setPlaces, addPlace, deletePlace, updatePlace] = usePlace();
    const [musics, setMusics, addMusic, deleteMusic, updateMusic] = useMusic();
    const [persons, setPersons, addPerson, deletePerson, updatePerson] =
        usePerson();
    const [timeTags, setTimeTags, addTimeTag, deleteTimeTag, updateTimeTag] =
        useTimeTag();
    const hasUnsavedChange = useRef(false);

    const loadData = useCallback(() => {
        const dataStr = localStorage.getItem("data");
        if (!dataStr) return;
        try {
            const data = SuperJSON.parse(dataStr) as FullData | null;
            if (data) {
                setPersons(data.persons);
                setPlaces(data.places);
                setMusics(data.musics);
                setTimeTags(data.timeTags);
                hasUnsavedChange.current = false;
            }
        } catch (e) {
            console.log(e);
        } finally {
            // do stuff
        }
    }, [setMusics, setPersons, setPlaces, setTimeTags]);

    const saveData = useCallback(() => {
        const data: FullData = {
            places,
            persons,
            musics,
            timeTags,
        };
        localStorage.setItem("data", SuperJSON.stringify(data));
        hasUnsavedChange.current = false;
    }, [musics, persons, places, timeTags]);

    const debouncedSave = useDebounce(saveData, 1000);

    useEffect(() => {
        loadData();
    }, [loadData]);

    useEffect(() => {
        debouncedSave();
    }, [debouncedSave]);

    useEffect(() => {
        hasUnsavedChange.current = true;
    }, [musics, places, persons, timeTags]);

    return (
        <DataContext.Provider
            value={{
                places,
                musics,
                persons,
                timeTags,
                addPlace,
                deletePlace,
                updatePlace,
                addMusic,
                deleteMusic,
                updateMusic,
                addPerson,
                deletePerson,
                updatePerson,
                addTimeTag,
                deleteTimeTag,
                updateTimeTag,
            }}
        >
            {children}
        </DataContext.Provider>
    );
}
