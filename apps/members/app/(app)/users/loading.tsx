import PageHeaderSkeleton from "@/components/skeleton/page-header-skeleton";
import TableSkeleton from "@/components/skeleton/table-skeleton";

// The header and the table's rows until the page renders (instead of the shell's logo loader).
export default function Loading() {
  return (
    <>
      <PageHeaderSkeleton />
      <TableSkeleton columns={4} rows={6} />
    </>
  );
}
