import Shimmer from "../common/Shimmer";
import ProductCardSkeleton from "../common/ProductCardSkeleton";

export default function ProductRowSkeleton({ count = 6 }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <Shimmer className="h-7 w-44"/>
        <div className="flex items-center gap-2">
          <Shimmer className="w-8 h-8 rounded-full hidden sm:block"/>
          <Shimmer className="w-8 h-8 rounded-full hidden sm:block"/>
          <Shimmer className="h-4 w-16"/>
        </div>
      </div>
      <div className="flex gap-3 overflow-hidden pb-2">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex-none w-44 sm:w-52">
            <ProductCardSkeleton/>
          </div>
        ))}
      </div>
    </section>
  );
}
