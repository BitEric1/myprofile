import Link from "next/link";

export function ButtonPrimary({
    href = "#!",
    text,
    isBlank = false,
    isButton = false,
    onClick,
    className = "",
    ...props
}) {
    const base =
        "px-4 py-2 font-medium flex items-center gap-2.5 border border-[#C778DD] hover:bg-[rgba(199,120,221,0.2)] transition duration-250";

    if (isButton) {
        return (
            <button
                type="button"
                onClick={onClick}
                className={`${base} ${className} cursor-pointer`}
                {...props}
            >
                {text}
            </button>
        );
    }

    return (
        <Link
            href={href}
            target={isBlank ? "_blank" : undefined}
            rel="noopener noreferrer"
            className={`${base} ${className}`}
            {...props}
        >
            {text}
        </Link>
    );
}

export function ButtonSecondary({
    href = "#!",
    text,
    isBlank = false,
    isButton = false,
    onClick,
    className = "",
    ...props
}) {
    const base =
        "px-4 py-2 font-medium flex items-center gap-2.5 border border-[#ABB2BF] hover:bg-[rgba(171,178,191,0.2)] transition duration-250";

    if (isButton) {
        return (
            <button
                type="button"
                onClick={onClick}
                className={`${base} ${className} cursor-pointer`}
                {...props}
            >
                {text}
            </button>
        );
    }

    return (
        <Link
            href={href}
            target={isBlank ? "_blank" : undefined}
            rel="noopener noreferrer"
            className={`${base} ${className}`}
            {...props}
        >
            {text}
        </Link>
    );
}
