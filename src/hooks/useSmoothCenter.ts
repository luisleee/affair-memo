import { useContext } from "react";
import { SmoothCenterContext } from "./SmoothCenterContext";

export function useSmoothCenter() {
    return useContext(SmoothCenterContext).smoothCenterToNodes;
}
