import { Skeleton } from "@/components/Skeleton";

// Shown while the AI Review page's server data loads.
export default function AiReviewLoading() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <Skeleton className="h-7 w-44" />
        <Skeleton className="h-9 w-40" />
      </div>
      <div className="space-y-3 px-6 py-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-4">
            <Skeleton className="h-5 w-56" />
            <Skeleton className="mt-3 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}
