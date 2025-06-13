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
    const [places, _addPlace, _deletePlace, setPlaces] = usePlace();
    const [musics, _addMusic, _deleteMusic, setMusics] = useMusic();
    const [persons, _addPerson, _deletePerson, setPersons] = usePerson();
    const [timeTags, _addTimeTag, _deleteTimeTag, setTimeTags] = useTimeTag();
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

    useEffect(()=>{
        hasUnsavedChange.current = true;
    }, [musics, places, persons, timeTags]);

    return (
        <DataContext.Provider
            value={{
                places,
                musics,
                persons,
                timeTags,
            }}
        >
            {children}
        </DataContext.Provider>
    );
}
