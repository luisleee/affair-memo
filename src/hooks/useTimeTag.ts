import type { TimeTag } from "../types";
import { useThing } from "./useThing";

export const useTimeTag = () => useThing<TimeTag>();