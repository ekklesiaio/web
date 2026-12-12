import PageHeaderSkeleton from "@/components/skeleton/page-header-skeleton";
import TabbedListSkeleton from "@/components/skeleton/tabbed-list-skeleton";

// The header and a few rows until the page renders (instead of the shell's logo loader).
export default function Loading() {
  return (
    <>
      <PageHeaderSkeleton />
      <TabbedListSkeleton rows={5} tabs={false} />
    </>
  );
}
