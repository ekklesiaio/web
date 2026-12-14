"use client";

import type { GuestListItem, GuestStatusFilter } from "@/api/guests-api/types";
import type { Locale } from "@ekklesiaio/ui/lib/locale-shared";

import { Table } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import {
  DataTableFooter,
  DataTableOpenLink,
  DataTablePrimaryCell,
  dataTable,
} from "@ekklesiaio/ui/components/data-table";
import { GuestInactiveBadge } from "@ekklesiaio/ui/components/guest-inactive-badge";
import { formatCalendarDate } from "@ekklesiaio/ui/lib/format-date";

import { GuestLastSeen } from "./guest-last-seen";
import { GuestGroupCell } from "./guest-group-cell";

export default function GuestsSummaryTable({
  data,
  tab,
  emptyLine,
  total,
  page,
  pageSize,
  onPageChange,
}: {
  data: GuestListItem[];
  tab: GuestStatusFilter;
  /** What an empty tab or search says. */
  emptyLine: string;
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  const t = useTranslations("GuestsBrowser");
  const locale = useLocale() as Locale;
  const { root, column, row, cell } = dataTable();

  const notProvided = <span className="text-muted">{t("notProvided")}</span>;

  return (
    <Table
      aria-label={t("tableLabel")}
      className={root()}
      id="guests-summary-table"
      variant="secondary"
    >
      <Table.ScrollContainer>
        <Table.Content aria-label={t("tableLabel")} className="min-w-[680px]">
          <Table.Header>
            <Table.Column isRowHeader className={column()}>
              {t("columnGuest")}
            </Table.Column>
            {/* Phone steps aside between 1024 and 1280 px, where the sidebar leaves the table too
                narrow to keep the Open link in view. */}
            <Table.Column className={column({ className: "lg:max-xl:hidden" })}>
              {t("columnPhone")}
            </Table.Column>
            <Table.Column className={column()}>
              {tab === "inactive" ? t("colLeft") : t("columnGroup")}
            </Table.Column>
            <Table.Column className={column()}>
              {tab === "inactive" ? t("colLastGroup") : t("columnLastSeen")}
            </Table.Column>
            <Table.Column className={column()}>
              <span className="sr-only">{t("columnActions")}</span>
            </Table.Column>
          </Table.Header>
          <Table.Body
            renderEmptyState={() => (
              <p className="px-[22px] py-6 text-sm text-muted">{emptyLine}</p>
            )}
          >
            {data.map((guest) => {
              const href = `/guests/${guest.id}`;
              const inactive = guest.status === "inactive";

              return (
                <Table.Row key={guest.id} className={row()}>
                  <Table.Cell className={cell()}>
                    <DataTablePrimaryCell
                      badge={
                        tab === "all" && inactive && <GuestInactiveBadge />
                      }
                      href={href}
                      mutedAvatar={inactive}
                      name={guest.name}
                      secondary={
                        guest.firstVisitDate
                          ? t("firstVisit", {
                              date: formatCalendarDate(
                                guest.firstVisitDate,
                                locale,
                              ),
                            })
                          : undefined
                      }
                    />
                  </Table.Cell>
                  <Table.Cell
                    className={cell({
                      className: "whitespace-nowrap lg:max-xl:hidden",
                    })}
                  >
                    {guest.phone ?? notProvided}
                  </Table.Cell>
                  <Table.Cell className={cell()}>
                    <GuestGroupCell guest={guest} />
                  </Table.Cell>
                  <Table.Cell className={cell()}>
                    <GuestLastSeen guest={guest} />
                  </Table.Cell>
                  <Table.Cell className={cell({ className: "text-right" })}>
                    <DataTableOpenLink
                      href={href}
                      label={t("openGuest", { name: guest.name })}
                    />
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
      <DataTableFooter
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={onPageChange}
      />
    </Table>
  );
}
