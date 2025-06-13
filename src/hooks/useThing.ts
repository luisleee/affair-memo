import { useState } from "react";

export const useThing = <T extends { id: string }>(
    defaultValue?: Record<T["id"], T>
) => {
    type ID = T["id"];
    const [things, setThings] = useState<Record<ID, T>>(
        defaultValue || ({} as Record<ID, T>)
    );

    const addThing = (thing: T): void => {
        setThings((m) => ({
            ...m,
            [thing.id]: thing,
        }));
    };

    const deleteThing = (id: ID): void => {
        setThings((m) => {
            const { [id]: _, ...rest } = m;
            return rest as Record<ID, T>;
        });
    };

    const updateThing = (id: ID, modify: Partial<T>): void => {
        setThings((m) => {
            const { [id]: old, ...rest } = m;
            return {
                ...rest as Record<ID, T>,

                [id]: {
                    ...old,
                    ...modify,
                },
            };
        });
    };

    return [things, setThings, addThing, deleteThing, updateThing] as const;
};
