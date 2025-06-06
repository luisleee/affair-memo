import type { Person, PersonID } from "../types";
import { useThing } from "./useThing";

export const usePerson = (defaultValue: Record<PersonID, Person>) => useThing<Person>(defaultValue);