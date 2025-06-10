import clsx from "clsx";

export function TaggedBox({
    title,
    children,
    height = 40,
}: {
    title: string;
    children: React.ReactNode;
    height?: number | "auto";
}) {
    return (
        <div
            className={clsx(
                "relative border-2 border-gray-300 rounded-lg p-4 mt-6 w-full max-w-md",
            )}
            style={{
                height: height==="auto" ? "auto" :`calc(var(--spacing) * ${height})`
            }}
        >
            <span className="absolute -top-3 left-4 bg-white px-2 text-gray-600 text-sm font-medium">
                {title}
            </span>
            {children}
        </div>
    );
}
