import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
    href?: string;
}

export const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    size = "md",
    children,
    href,
    className = "",
    ...props
}) => {
    const baseStyles =
        "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg cursor-pointer";

    const variantStyles = {
        primary:
            "bg-[var(--accent-prim)] text-[var(--background)] hover:bg-[var(--accent-sec)] hover:shadow-lg hover:shadow-[var(--accent-prim)]/50",
        secondary:
            "bg-[var(--card-bg)] text-[var(--text-prim)] hover:bg-[var(--background-secondary)] border border-[var(--border-color)]",
        outline:
            "border-2 border-[var(--accent-prim)] text-[var(--accent-prim)] hover:bg-[var(--accent-prim)] hover:text-[var(--background)]",
    };

    const sizeStyles = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
};
