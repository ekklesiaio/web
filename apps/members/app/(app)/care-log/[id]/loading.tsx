import { Skeleton } from "@heroui/react/skeleton";
import { card } from "@ekklesiaio/ui/components/primitives";

// Shown while a care log entry loads: header, then the entry card.
export default function CareLogDetailLoading() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-6">
      <Skeleton className="h-4 w-56 rounded" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-16 rounded" />
        <Skeleton className="h-8 w-64 max-w-full rounded" />
      </div>
      <div className={card({ className: "flex flex-col gap-4 p-6" })}>
        <Skeleton className="h-6 w-48 rounded" />
        <Skeleton className="h-16 w-full rounded" />
        <Skeleton className="h-16 w-full rounded" />
      </div>
    </div>
  );
}
