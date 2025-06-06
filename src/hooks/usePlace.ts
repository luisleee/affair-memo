import type { Place } from "../types";
import { useThing } from "./useThing";

export const usePlace = () => useThing<Place>();