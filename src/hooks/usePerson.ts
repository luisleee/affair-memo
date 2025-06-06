import type { Person } from "../types";
import { useThing } from "./useThing";

export const usePerson = () => useThing<Person>();