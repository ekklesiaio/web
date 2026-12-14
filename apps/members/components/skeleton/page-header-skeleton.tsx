import { Skeleton } from "@heroui/react/skeleton";

// The page header's shape (eyebrow, title, description) for a route's loading.tsx: Next shows it
// on navigation until the page's first render, which waits for the session and permissions.
// Decorative: the page is the label.
export default function PageHeaderSkeleton() {
  return (
    <div aria-hidden="true" className="mb-6 flex flex-col gap-2.5">
      <Skeleton className="h-3.5 w-44 rounded" />
      <Skeleton className="h-10 w-60 max-w-full rounded" />
      <Skeleton className="h-4 w-[520px] max-w-full rounded" />
    </div>
  );
}
