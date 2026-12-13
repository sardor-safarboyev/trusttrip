import { cn } from "@/lib/format";

type Variant = "primary" | "sun" | "outline" | "outlineLight" | "ghost" | "soft" | "white";
type Size = "sm" | "md" | "lg" | "icon";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-paper-soft shadow-[0_1px_0_rgba(255,255,255,0.08)_inset] hover:bg-lake-deep",
  sun: "bg-sun text-ink shadow-[0_1px_0_rgba(255,255,255,0.25)_inset] hover:bg-[#e0a043]",
  outline:
    "border border-ink/20 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper-soft",
  outlineLight:
    "border border-paper/25 bg-transparent text-paper-soft hover:border-paper hover:bg-paper-soft hover:text-ink",
  ghost: "bg-transparent text-ink-soft hover:bg-paper-deep/70 hover:text-ink",
  soft: "bg-paper-deep text-ink hover:bg-[#e7deca]",
  white: "bg-paper-soft text-ink shadow-card hover:bg-white",
};

const sizes: Record<Size, string> = {
  sm: "min-h-9 px-3.5 py-2 text-[0.78rem]",
  md: "min-h-11 px-5 py-2.5 text-[0.84rem]",
  lg: "min-h-12 px-6 py-3 text-[0.9rem]",
  icon: "size-10 p-0",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-[-0.01em] transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}
