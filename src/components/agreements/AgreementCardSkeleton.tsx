export function AgreementCardSkeleton() {
  return (
    <div className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-4 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2 flex-1">
          <div className="h-5 w-3/4 rounded bg-slate-200" />
          <div className="h-3 w-1/2 rounded bg-slate-100" />
        </div>
        <div className="h-6 w-20 rounded-full bg-slate-200" />
      </div>
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="h-10 rounded-xl bg-slate-100" />
        <div className="h-10 rounded-xl bg-slate-100" />
      </div>
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        <div className="h-4 w-32 rounded bg-slate-100" />
        <div className="h-8 w-24 rounded-lg bg-slate-200" />
      </div>
    </div>
  );
}
