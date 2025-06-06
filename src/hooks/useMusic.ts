import type { Music } from "../types";
import { useThing } from "./useThing";

export const useMusic = () => useThing<Music>();
