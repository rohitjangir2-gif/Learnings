import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "solid" | "outlined" | "ghost";
type ButtonSize = "lg" | "md" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    ariaLabel?: string;
    children?: ReactNode;
    className?: string;
    endIcon?: ReactNode;
    grayscale?: boolean;
    loading?: boolean;
    size?: ButtonSize;
    startIcon?: ReactNode;
    variant?: ButtonVariant;
}

function cx(...parts: Array<string | false | null | undefined>) {
    return parts.filter(Boolean).join(" ");
}

function LoadingSpinner() {
    return (
        <svg aria-hidden="true" className="h-4 w-4 animate-spin" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" className="opacity-25" />
            <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

export function Button({
    ariaLabel,
    children = "Button",
    className,
    disabled,
    endIcon,
    grayscale = false,
    loading = false,
    size = "lg",
    startIcon,
    type = "button",
    variant = "solid",
    ...props
}: ButtonProps) {
    const isDisabled = Boolean(disabled);
    const isMuted = grayscale || isDisabled;
    const isIconOnly = size === "icon";

    const baseClassName = cx(
        "inline-flex items-center justify-center whitespace-nowrap rounded-[12px] font-bold transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "lg" && "min-h-12 gap-2 px-6 text-label-md",
        size === "md" && "min-h-10 gap-2 px-5 text-label-md",
        size === "icon" && "h-10 w-10 rounded-xl text-headline-md",
        isDisabled && "cursor-not-allowed",
    );

    const variantClassName = {
        solid: cx(
            isDisabled
                ? "bg-text-muted text-text-inverse"
                : "bg-brand-yellow text-text-primary hover:bg-brand-yellow-hover",
        ),
        outlined: cx(
            "border bg-background shadow-[0_1px_4px_rgba(12,33,62,0.04)]",
            isMuted
                ? "border-border-muted text-text-primary"
                : "border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-text-inverse",
            isDisabled && "border-text-muted text-text-muted",
        ),
        ghost: cx(
            isIconOnly ? "rounded-xl" : "min-h-0 rounded-[8px] px-0",
            isDisabled ? "text-text-muted" : "text-brand-blue hover:underline hover:underline-offset-4",
        ),
    }[variant];

    const iconClassName = cx(
        "shrink-0",
        variant === "solid"
            ? isDisabled
                ? "text-text-inverse"
                : "text-text-primary"
            : isMuted
            ? "text-text-primary"
            : "text-brand-blue",
        isDisabled && variant !== "solid" && "text-text-muted",
    );

    return (
        <button
            type={type}
            aria-label={ariaLabel}
            disabled={isDisabled}
            className={cx(baseClassName, variantClassName, className)}
            {...props}
        >
            {loading ? (
                <span className={iconClassName}>
                    <LoadingSpinner />
                </span>
            ) : startIcon ? (
                <span className={iconClassName}>{startIcon}</span>
            ) : null}
            {!isIconOnly ? <span>{loading ? "loading..." : children}</span> : null}
            {!loading && endIcon ? <span className={iconClassName}>{endIcon}</span> : null}
        </button>
    );
}

export function ButtonArrowIcon() {
    return (
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
            <path
                d="M3.5 8h8M8.5 4.5 12 8l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ButtonCircleIcon() {
    return (
        <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="4.75" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}
