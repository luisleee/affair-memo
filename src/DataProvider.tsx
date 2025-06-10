import { type ReactNode } from "react";
import { DataContext } from "./hooks/DataContext";
import { usePlace } from "./hooks/usePlace";
import { useMusic } from "./hooks/useMusic";
import { usePerson } from "./hooks/usePerson";
import { useTimeTag } from "./hooks/useTimeTag";
import type { Person, PersonID } from "./types";

export function DataProvider({ children }: { children: ReactNode }) {
    // TODO: Load from local storage

    const psm = new Array(10).fill(0).map((_, i): [PersonID, Person] => {
        const id = i.toString() as PersonID;
        return [
            id,
            {
                id,
                name: "name" + i.toString(),
                nickName: "nick" + i.toString(),
            },
        ];
    });

    const [places, _addPlace, _deletePlace] = usePlace();
    const [musics, _addMusic, _deleteMusic] = useMusic();
    const [persons, _addPerson, _deletePerson] = usePerson(
        Object.fromEntries(psm)
    );
    const [timeTags, _addTimeTag, _deleteTimeTag] = useTimeTag();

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
