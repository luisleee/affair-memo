import { type ReactNode } from "react";
import { DataContext } from "./hooks/DataContext";
import { usePlace } from "./hooks/usePlace";
import { useMusic } from "./hooks/useMusic";
import { usePerson } from "./hooks/usePerson";
import { useTimeTag } from "./hooks/useTimeTag";
import type { PersonID } from "./types";

export function DataProvider({ children }: { children: ReactNode }) {
    // TODO: Load from local storage
    const s1 = "s111" as PersonID;
    const s2 = "s12sdf11" as PersonID;


    const [places, _addPlace, _deletePlace] = usePlace();
    const [musics, _addMusic, _deleteMusic] = useMusic();
    const [persons, _addPerson, _deletePerson] = usePerson({
        [s1]: {
            id: s1,
            name: "dick",
            nickName: "tiny dick"
        },
        [s2]: {
            id: s2,
            name: "ppppp",
            nickName: "gross dick"
        }
    });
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
