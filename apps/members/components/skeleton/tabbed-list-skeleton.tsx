import { Skeleton } from "@heroui/react/skeleton";

// The body of a list page that has a tab strip (Care, Prayer, Conversations, Notifications) while
// its data loads, so the header above it can show at once. Decorative: the page is the label.
export default function TabbedListSkeleton({
  rows = 4,
  tabs = true,
}: {
  rows?: number;
  tabs?: boolean;
}) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      {tabs && (
        <Skeleton className="h-[42px] w-[480px] max-w-full rounded-[10px]" />
      )}
      <div className="flex flex-col gap-px overflow-hidden rounded-card border border-border">
        {Array.from({ length: rows }, (_, row) => (
          <Skeleton key={row} className="h-[88px] w-full rounded-none" />
        ))}
      </div>
    </div>
  );
}
