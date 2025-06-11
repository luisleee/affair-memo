import { useCallback, useEffect, type ReactNode } from "react";
import { DataContext } from "./hooks/DataContext";
import { usePlace } from "./hooks/usePlace";
import { useMusic } from "./hooks/useMusic";
import { usePerson } from "./hooks/usePerson";
import { useTimeTag } from "./hooks/useTimeTag";
import type { FullData } from "./types";
import SuperJSON from "superjson";

export function DataProvider({ children }: { children: ReactNode }) {
    const [places, _addPlace, _deletePlace, setPlaces] = usePlace();
    const [musics, _addMusic, _deleteMusic, setMusics] = useMusic();
    const [persons, _addPerson, _deletePerson, setPersons] = usePerson();
    const [timeTags, _addTimeTag, _deleteTimeTag, setTimeTags] = useTimeTag();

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
    }, [musics, persons, places, timeTags]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    useEffect(() => {
        saveData();
    }, [saveData]);

    // TODO: save on exit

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
