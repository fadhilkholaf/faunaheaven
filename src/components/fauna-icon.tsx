/** Small round animal thumbnail; renders nothing when there is no icon. */
export function FaunaIcon({
    src,
    className = "size-10",
}: {
    src: string | null | undefined;
    className?: string;
}) {
    if (!src) return null;
    return (
        <img
            src={src}
            alt=""
            loading="lazy"
            className={`shrink-0 rounded-full border-2 border-surface bg-mint object-cover shadow-sm ${className}`}
        />
    );
}
