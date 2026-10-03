import Shimmer from "./Shimmer";

export default function ProductCardSkeleton({ viewMode = "grid" }) {
  if (viewMode === "list") {
    return (
      <div className="card flex gap-4 p-4 rounded-none shadow-none">
        <Shimmer className="shrink-0 w-28 h-28 sm:w-36 sm:h-36 rounded-xl"/>
        <div className="flex-1 min-w-0 flex flex-col gap-2 py-0.5">
          <Shimmer className="h-2.5 w-16"/>
          <Shimmer className="h-4 w-full max-w-xs"/>
          <Shimmer className="h-4 w-1/2 max-w-[10rem]"/>
          <Shimmer className="h-3 w-24"/>
          <div className="flex items-center gap-2 mt-auto pt-2">
            <Shimmer className="h-6 w-20"/>
            <Shimmer className="h-4 w-12"/>
          </div>
        </div>
        <div className="shrink-0 flex flex-col gap-2">
          <Shimmer className="h-9 w-[74px] rounded-xl"/>
          <Shimmer className="h-9 w-9 rounded-xl"/>
        </div>
      </div>
    );
  }

  return (
    <div className="card flex flex-col overflow-hidden rounded-none shadow-none">
      <Shimmer className="w-full rounded-none" style={{ aspectRatio: "1/1" }}/>
      <div className="flex flex-col flex-1 p-2.5 sm:p-3 gap-1.5">
        <Shimmer className="h-2.5 w-12"/>
        <Shimmer className="h-3.5 w-full"/>
        <Shimmer className="h-3.5 w-2/3"/>
        <Shimmer className="h-2.5 w-16 mt-0.5"/>
        <Shimmer className="h-5 w-20 mt-0.5"/>
        <Shimmer className="h-2.5 w-14"/>
        <Shimmer className="h-9 w-full rounded-xl mt-1.5"/>
      </div>
    </div>
  );
}
