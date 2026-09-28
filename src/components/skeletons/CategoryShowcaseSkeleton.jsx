import Shimmer from "../common/Shimmer";

export default function CategoryShowcaseSkeleton({ count = 6 }) {
  return (
    <section>
      <div className="h-7 mb-4 flex items-center"><Shimmer className="h-6 w-52"/></div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-5 flex items-center gap-4">
            <Shimmer className="w-11 h-11 rounded-xl shrink-0"/>
            <div className="flex-1 min-w-0 space-y-2">
              <Shimmer className="h-4 w-24"/>
              <Shimmer className="h-3 w-full max-w-[9rem]"/>
              <Shimmer className="h-3 w-16"/>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
