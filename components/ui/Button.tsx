import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary";
}

export default function Button({
    children,
    variant = "primary",
}: ButtonProps) {
    return (
        <button
            className={`
  px-8 py-4 rounded-2xl font-semibold transition-all duration-300 active:scale-95
  ${variant === "primary"
                    ? "bg-yellow-500 text-black hover:scale-105 hover:shadow-[0_0_40px_rgba(234,179,8,0.35)]"
                    : "border border-white/20 hover:bg-white/5"
                }
`}
        >
            {children}
        </button>
    );
}