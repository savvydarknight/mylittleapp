import { cn } from "../../utils";
export default function Shimmer({ className }) {
  return <div className={cn("shimmer rounded-xl bg-gray-200", className)} aria-hidden="true" />;
}
