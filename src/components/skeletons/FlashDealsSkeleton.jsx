import Shimmer from "../common/Shimmer";

export default function FlashDealsSkeleton() {
  return (
    <section className="bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 rounded-2xl overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Shimmer tone="dark" className="w-9 h-9 rounded-xl"/>
            <div className="space-y-2">
              <Shimmer tone="dark" className="h-6 w-32"/>
              <Shimmer tone="dark" className="h-3.5 w-48"/>
            </div>
          </div>
          <Shimmer tone="dark" className="h-9 w-36 rounded-xl"/>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white/10 rounded-xl p-3">
              <Shimmer tone="dark" className="w-full h-28 rounded-xl mb-2"/>
              <Shimmer tone="dark" className="h-3 w-full mb-1.5"/>
              <Shimmer tone="dark" className="h-3 w-2/3 mb-2.5"/>
              <div className="flex items-center gap-2">
                <Shimmer tone="dark" className="h-5 w-14"/>
                <Shimmer tone="dark" className="h-4 w-10 rounded-full"/>
              </div>
              <Shimmer tone="dark" className="h-3 w-12 mt-1.5"/>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
