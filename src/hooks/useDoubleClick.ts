import { useRef } from "react";

export const useDoubleClick = (
    callback: (evt: React.MouseEvent | MouseEvent) => void
) => {
    const clickCount = useRef(0);
    const timer = useRef<number>(0);

    return (evt: React.MouseEvent | MouseEvent) => {
        evt.preventDefault();
        clickCount.current += 1;

        if (clickCount.current === 1) {
            timer.current = setTimeout(() => {
                clickCount.current = 0; // 重置计数
            }, 300); // 300ms内没有第二次点击则重置
        } else if (clickCount.current === 2) {
            clearTimeout(timer.current);
            callback(evt);
            clickCount.current = 0; // 立即重置
        }
        // 忽略第三次及以后的点击
    };
};