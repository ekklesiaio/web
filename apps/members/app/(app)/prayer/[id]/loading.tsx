import { Skeleton } from "@heroui/react/skeleton";
import { card } from "@ekklesiaio/ui/components/primitives";

// Shown while a prayer request loads: header, then the details and the updates stream.
export default function PrayerDetailLoading() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-6">
      <Skeleton className="h-4 w-56 rounded" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-16 rounded" />
        <Skeleton className="h-8 w-64 max-w-full rounded" />
        <Skeleton className="h-4 w-80 max-w-full rounded" />
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className={card({ className: "flex flex-col gap-4 p-6" })}>
          <Skeleton className="h-6 w-40 rounded" />
          <Skeleton className="h-12 w-full rounded" />
          <Skeleton className="h-12 w-full rounded" />
        </div>
        <div className={card({ className: "flex flex-col gap-4 p-6" })}>
          <Skeleton className="h-6 w-48 rounded" />
          <Skeleton className="h-20 w-full rounded" />
          <Skeleton className="h-20 w-full rounded" />
        </div>
      </div>
    </div>
  );
}
