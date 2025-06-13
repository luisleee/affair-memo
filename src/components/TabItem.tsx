import type { ReactNode } from "react";

export type TabItemProps = {
    label: string;
    children: ReactNode;
};

export const TabItem: React.FC<TabItemProps> = ({ children }) => {
    return <>{children}</>;
};
