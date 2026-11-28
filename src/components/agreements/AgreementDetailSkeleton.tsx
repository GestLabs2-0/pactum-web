export function AgreementDetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="bg-white border border-[#E3E8EE] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="h-6 w-64 rounded bg-slate-200" />
            <div className="h-3.5 w-80 rounded bg-slate-100" />
          </div>
          <div className="h-6 w-24 rounded-full bg-slate-200" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="h-9 rounded-xl bg-slate-100" />
          <div className="h-9 rounded-xl bg-slate-100" />
          <div className="h-9 rounded-xl bg-slate-100" />
          <div className="h-9 rounded-xl bg-slate-100" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#F1F5F9]">
          <div className="h-12 rounded-xl bg-slate-100" />
          <div className="h-12 rounded-xl bg-slate-100" />
          <div className="h-12 rounded-xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
