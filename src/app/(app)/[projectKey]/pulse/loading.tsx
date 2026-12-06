import { Skeleton } from "@/components/Skeleton";

// Shown while the Daily Pulse page's server data loads.
export default function PulseLoading() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-6">
      <Skeleton className="h-7 w-48" />
      <Skeleton className="mt-2 h-4 w-72" />
      <div className="mt-6 space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border p-4">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-3 h-20 w-full" />
          </div>
        ))}
        <Skeleton className="h-9 w-36" />
      </div>
    </div>
  );
}
