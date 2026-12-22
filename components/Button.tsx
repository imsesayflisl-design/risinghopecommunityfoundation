import Link from "next/link";

type Variant = "orange" | "navy" | "outline" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  href?: string;
  className?: string;
  onClick?: () => void;
}

const baseClasses =
  "group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-tl-0 rounded-tr-[2rem] rounded-br-[2rem] rounded-bl-[2rem] transition-transform duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-orange disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<Variant, string> = {
  orange: "bg-brand-orange text-white hover:bg-[#b27612]",
  navy: "bg-brand-navy text-white hover:bg-[#0d1939]",
  outline: "border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white",
  ghost: "text-brand-navy hover:bg-brand-navy/10",
};

const sizeClasses = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  children,
  variant = "orange",
  size = "md",
  href,
  className,
  onClick,
}: ButtonProps) {
  const isLink = Boolean(href);
  const Element: React.ElementType = isLink ? Link : "button";
  const rest = isLink ? { href } : { type: "button" as const, onClick };

  return (
    <Element
      {...rest}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className ?? ""}`}
    >
      {children}
      <svg
        className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="m4 4 4 4M12 4l-4 4" />
      </svg>
    </Element>
  );
}