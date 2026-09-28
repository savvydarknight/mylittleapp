import { cn } from "../../utils";

export default function Shimmer({ className, style, tone = "light" }) {
  return (
    <div
      className={cn(tone === "dark" ? "shimmer-dark" : "shimmer", "rounded-xl", className)}
      style={style}
      aria-hidden="true"
    />
  );
}
