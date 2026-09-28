import Shimmer from "../common/Shimmer";
import ProductRowSkeleton from "./ProductRowSkeleton";

const TAB_WIDTHS = ["w-16", "w-12", "w-16", "w-14"];
const FEATURE_WIDTHS = ["w-4/5", "w-3/5", "w-2/3", "w-3/4", "w-1/2", "w-3/5"];
const SPEC_WIDTHS = ["w-24", "w-32", "w-20", "w-28", "w-24", "w-36"];

export default function ProductPageSkeleton() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="lg:hidden flex items-center justify-between px-3 pt-3 pb-1">
        <Shimmer className="h-9 w-[76px] rounded-xl"/>
        <div className="flex items-center gap-2">
          <Shimmer className="w-9 h-9 rounded-xl"/>
          <Shimmer className="w-9 h-9 rounded-xl"/>
        </div>
      </div>

      <div className="hidden lg:block container-x pt-4 pb-2">
        <div className="flex items-center gap-2 h-4">
          <Shimmer className="h-3 w-9"/>
          <Shimmer className="h-3 w-20"/>
          <Shimmer className="h-3 w-56"/>
        </div>
      </div>

      <div className="container-x pb-8 lg:py-4">
        <div className="bg-white lg:rounded-2xl lg:shadow-sm">
          <div className="grid lg:grid-cols-[480px_1fr] xl:grid-cols-[520px_1fr] overflow-hidden lg:rounded-t-2xl">

            <div className="lg:p-5 lg:border-r border-gray-100">
              <Shimmer className="w-full rounded-none" style={{ aspectRatio: "1/1" }}/>
              <div className="flex gap-2 mt-3 px-3 sm:px-0 overflow-hidden">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Shimmer key={i} className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl"/>
                ))}
              </div>
              <div className="hidden lg:flex gap-2 mt-4">
                <Shimmer className="flex-1 h-[42px] rounded-xl"/>
                <Shimmer className="flex-1 h-[42px] rounded-xl"/>
              </div>
            </div>

            <div className="px-4 pb-4 pt-3 sm:px-6 sm:pb-6 flex flex-col gap-4">
              <div>
                <Shimmer className="h-3 w-16"/>
                <Shimmer className="h-6 sm:h-7 w-full mt-2"/>
                <Shimmer className="h-6 sm:h-7 w-2/3 mt-1.5"/>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Shimmer className="h-3.5 w-32"/>
                <Shimmer className="h-3 w-24"/>
              </div>

              <div className="flex items-baseline gap-3">
                <Shimmer className="h-9 w-28"/>
                <Shimmer className="h-5 w-16"/>
                <Shimmer className="h-5 w-11 rounded-md"/>
              </div>
              <Shimmer className="h-3.5 w-32 -mt-2"/>

              <Shimmer className="h-[42px] w-full rounded-xl"/>

              <div className="flex items-center gap-3">
                <Shimmer className="h-4 w-8"/>
                <Shimmer className="h-10 w-[130px] rounded-xl"/>
              </div>

              <div className="hidden lg:grid grid-cols-2 gap-3">
                <Shimmer className="h-12 rounded-xl"/>
                <Shimmer className="h-12 rounded-xl"/>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5 p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                    <Shimmer className="w-4 h-4 rounded-md"/>
                    <Shimmer className="h-2.5 w-14"/>
                    <Shimmer className="h-2 w-10"/>
                  </div>
                ))}
              </div>

              <div>
                <Shimmer className="h-2.5 w-20 mb-3"/>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {FEATURE_WIDTHS.map((w, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Shimmer className="w-3.5 h-3.5 rounded-full shrink-0"/>
                      <Shimmer className={`h-3.5 ${w}`}/>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100">
            <div className="flex border-b border-gray-100 overflow-hidden">
              {TAB_WIDTHS.map((w, i) => (
                <div key={i} className="px-5 py-3.5 shrink-0">
                  <Shimmer className={`h-4 ${w}`}/>
                </div>
              ))}
            </div>

            <div className="divide-y divide-gray-100">
              <div className="p-4 sm:p-6 max-w-4xl space-y-2.5">
                <Shimmer className="h-3.5 w-full"/>
                <Shimmer className="h-3.5 w-full"/>
                <Shimmer className="h-3.5 w-11/12"/>
                <Shimmer className="h-3.5 w-3/5"/>
              </div>

              <div className="p-4 sm:p-6 max-w-4xl">
                <Shimmer className="h-4 w-28 mb-3"/>
                <div>
                  {SPEC_WIDTHS.map((w, i) => (
                    <div key={i} className={`flex items-center py-2.5 px-3 rounded-lg ${i % 2 === 0 ? "bg-gray-50/60" : ""}`}>
                      <div className="w-2/5"><Shimmer className="h-3 w-20"/></div>
                      <Shimmer className={`h-3.5 ${w}`}/>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-6 max-w-4xl">
                <Shimmer className="h-4 w-20 mb-3"/>
                <div className="space-y-2.5 max-w-md">
                  {[44, 28, 36].map((w, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Shimmer className="w-6 h-6 rounded-full shrink-0"/>
                      <Shimmer className="h-3.5" style={{ width: `${w * 4}px`, maxWidth: "70%" }}/>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-6 max-w-4xl">
                <Shimmer className="h-4 w-36 mb-4"/>
                <div className="max-w-2xl">
                  <div className="flex items-start gap-5 mb-5 p-4 bg-gray-50 rounded-2xl">
                    <div className="flex flex-col items-center shrink-0 gap-2">
                      <Shimmer className="h-12 w-16"/>
                      <Shimmer className="h-3 w-16"/>
                      <Shimmer className="h-3 w-14"/>
                    </div>
                    <div className="flex-1 space-y-2.5 pt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Shimmer className="h-2.5 w-3"/>
                          <Shimmer className="h-1.5 flex-1 rounded-full"/>
                          <Shimmer className="h-2.5 w-7"/>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="border border-gray-100 rounded-2xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Shimmer className="w-8 h-8 rounded-full shrink-0"/>
                            <div className="space-y-1.5">
                              <Shimmer className="h-3 w-20"/>
                              <Shimmer className="h-2.5 w-14"/>
                            </div>
                          </div>
                          <Shimmer className="h-3 w-16"/>
                        </div>
                        <Shimmer className="h-3 w-20 mb-3"/>
                        <div className="space-y-2">
                          <Shimmer className="h-3.5 w-full"/>
                          <Shimmer className="h-3.5 w-4/5"/>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <ProductRowSkeleton/>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 px-4 py-3 flex gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <Shimmer className="flex-1 h-11 rounded-xl"/>
        <Shimmer className="flex-1 h-11 rounded-xl"/>
      </div>
      <div className="lg:hidden h-20"/>
    </div>
  );
}
