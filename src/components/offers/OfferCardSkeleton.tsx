export function OfferCardSkeleton() {
  return (
    <div className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4 animate-pulse">
      <div className="flex items-center justify-between gap-2">
        <div className="h-5 w-24 rounded-full bg-slate-100" />
        <div className="h-4 w-16 rounded bg-slate-100" />
      </div>
      <div className="space-y-2">
        <div className="h-5 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-5/6 rounded bg-slate-100" />
      </div>
      <div className="space-y-1.5 pt-2">
        <div className="h-3.5 w-2/3 rounded bg-slate-100" />
        <div className="h-3.5 w-1/2 rounded bg-slate-100" />
      </div>
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="h-6 w-24 rounded bg-slate-200" />
        <div className="h-9 w-28 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}
