import { Star, StarHalf } from "lucide-react";
import { cn } from "../../utils";

export default function StarRating({ rating = 0, reviews, size = 14, className }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4 && rating - full < 0.9;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={`f${i}`} size={size} className="text-amber-400 fill-amber-400" />
        ))}
        {half && <StarHalf size={size} className="text-amber-400 fill-amber-400" />}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e${i}`} size={size} className="text-gray-200 fill-gray-200" />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="text-xs text-gray-500">({reviews >= 1000 ? `${(reviews / 1000).toFixed(1)}k` : reviews})</span>
      )}
    </div>
  );
}
