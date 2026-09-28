import Shimmer from "../common/Shimmer";

export default function CategoryGridSkeleton({ count = 12 }) {
  return (
    <section>
      <div className="h-7 mb-4 flex items-center"><Shimmer className="h-6 w-40"/></div>
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-2 p-2.5 sm:p-3 bg-white rounded-2xl border border-gray-100">
            <Shimmer className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl"/>
            <Shimmer className="h-2.5 sm:h-3 w-12 sm:w-14 mb-0.5"/>
          </div>
        ))}
      </div>
    </section>
  );
}
