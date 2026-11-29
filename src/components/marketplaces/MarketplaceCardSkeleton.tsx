export function MarketplaceCardSkeleton() {
  return (
    <div className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2 flex-1">
          <div className="h-5 w-40 rounded bg-slate-200" />
          <div className="h-3 w-28 rounded bg-slate-100" />
        </div>
        <div className="h-6 w-16 rounded-full bg-slate-200" />
      </div>
      <div className="flex gap-2">
        <div className="h-6 w-24 rounded-lg bg-slate-100" />
        <div className="h-6 w-20 rounded-lg bg-slate-100" />
      </div>
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        <div className="h-4 w-24 rounded bg-slate-100" />
        <div className="h-9 w-28 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}
