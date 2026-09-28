import Shimmer from "../common/Shimmer";

export default function HeroSliderSkeleton() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-2xl shadow-xl"
      style={{ aspectRatio: "21/10" }}
      aria-hidden="true">
      <Shimmer className="absolute inset-0 rounded-none"/>
      <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 lg:px-20 gap-2.5 sm:gap-4">
        <div className="h-5 sm:h-6 w-20 sm:w-24 rounded-full bg-white/70"/>
        <div className="space-y-2 sm:space-y-3">
          <div className="h-5 sm:h-9 lg:h-14 w-3/4 sm:w-2/3 max-w-2xl rounded-lg bg-white/70"/>
          <div className="h-5 sm:h-9 lg:h-14 w-1/2 sm:w-2/5 max-w-xl rounded-lg bg-white/70"/>
        </div>
        <div className="h-3 sm:h-5 w-2/3 sm:w-1/2 max-w-xl rounded-md bg-white/60 hidden xs:block sm:block"/>
        <div className="hidden sm:flex gap-3 mt-1">
          <div className="h-10 w-32 rounded-full bg-white/70"/>
          <div className="h-10 w-28 rounded-full bg-white/50"/>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        <div className="w-6 h-1.5 rounded-full bg-white/80"/>
        <div className="w-1.5 h-1.5 rounded-full bg-white/50"/>
        <div className="w-1.5 h-1.5 rounded-full bg-white/50"/>
      </div>
    </section>
  );
}
