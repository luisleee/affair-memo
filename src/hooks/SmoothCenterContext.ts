import React from "react";
import type { Node } from "@xyflow/react";
import type { Affair } from "../types";

// 定义 context 类型
export type SmoothCenterContextType = {
    smoothCenterToNodes: (targetNodes: Node<Affair>[], factor: number) => void;
};

// 默认值为空函数
export const SmoothCenterContext = React.createContext<SmoothCenterContextType>({
    smoothCenterToNodes: () => {},
});
