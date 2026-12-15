import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Table } from "@heroui/react";

import {
  dataTable,
  DataTableFooter,
  DataTableOpenLink,
  DataTablePrimaryCell,
} from "./data-table";
import { StatusBadge } from "./status-badge";

const sampleRows = [
  {
    id: 1,
    name: "Ana Sofía García",
    email: "ana.garcia@ekklesiaio.com",
    group: "GP - #1",
    active: true,
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    email: "carlos.mendoza@ekklesiaio.com",
    group: "GP - #4",
    active: true,
  },
  {
    id: 3,
    name: "Luis Ramírez",
    email: "luis.ramirez@ekklesiaio.com",
    group: "—",
    active: false,
  },
];

function DataTablePreview() {
  const styles = dataTable();

  return (
    <div className={styles.root()}>
      <Table aria-label="Members sample" variant="secondary">
        <Table.ScrollContainer>
          <Table.Content>
            <Table.Header>
              <Table.Column isRowHeader className={styles.column()}>
                Name
              </Table.Column>
              <Table.Column className={styles.column()}>Group</Table.Column>
              <Table.Column className={styles.column()}>Status</Table.Column>
              <Table.Column className={styles.column()} />
            </Table.Header>
            <Table.Body items={sampleRows}>
              {(item) => (
                <Table.Row key={item.id} className={styles.row()}>
                  <Table.Cell className={styles.cell()}>
                    <DataTablePrimaryCell
                      href={`/members/${item.id}`}
                      mutedAvatar={!item.active}
                      name={item.name}
                      secondary={item.email}
                    />
                  </Table.Cell>
                  <Table.Cell className={styles.cell()}>
                    {item.group}
                  </Table.Cell>
                  <Table.Cell className={styles.cell()}>
                    <StatusBadge
                      tone={item.active ? "success" : "neutral"}
                      variant={item.active ? "solid-dot" : "ring-dot"}
                    >
                      {item.active ? "Active" : "Inactive"}
                    </StatusBadge>
                  </Table.Cell>
                  <Table.Cell className={styles.cell()}>
                    <DataTableOpenLink
                      href={`/members/${item.id}`}
                      label={item.name}
                    />
                  </Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <DataTableFooter total={sampleRows.length} />
      </Table>
    </div>
  );
}

const meta: Meta<typeof DataTablePreview> = {
  title: "UI/Display/DataTable",
  component: DataTablePreview,
};

export default meta;
type Story = StoryObj<typeof DataTablePreview>;

export const Default: Story = {};
