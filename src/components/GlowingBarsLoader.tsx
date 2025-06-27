import clsx from "clsx";

// TODO：太他妈难看了
const GlowingBarsLoader = ({
    barCount = 10, // 横条数量
    barHeight = "h-4", // 单个横条高度
    gap = "gap-2", // 横条间距
    glowColor = "bg-gray-500", // 发光颜色
    animationDuration = "2s", // 动画时长
}) => {
    return (
        <div className={clsx("w-full h-full flex flex-col", gap)}>
            {[...Array(barCount)].map((_, i) => (
                <div
                    key={i}
                    className={`w-full ${barHeight} rounded-md ${glowColor} opacity-20 
            animate-[pulse_${animationDuration}_infinite_${i * 0.2}s]`}
                />
            ))}
        </div>
    );
};

export default GlowingBarsLoader;
