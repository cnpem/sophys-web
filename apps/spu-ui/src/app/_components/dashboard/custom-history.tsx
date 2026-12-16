import type { HistoryTableColumns } from "@sophys-web/widgets/history-table/columns";
import {
  columnHelper,
  columns,
} from "@sophys-web/widgets/history-table/columns";
import { DataTable as HistoryTable } from "@sophys-web/widgets/history-table/data-table";
import { RerunButton } from "@sophys-web/widgets/history-table/rerun";
import { DataViewDialog } from "./history-data-view/data-view-dialog";

const actionsColumnIndex = columns.findIndex((col) => col.id === "actions");

const customColumns = [
  ...columns.slice(0, actionsColumnIndex),

  columnHelper.display({
    id: "data-view",
    cell: ({ row }) => (
      <div className="flex flex-row gap-2">
        <DataViewDialog historyItemProps={row.original} />
        <RerunButton {...row.original} />
      </div>
    ),
  }),
] as HistoryTableColumns;

export function CustomHistoryTable() {
  return <HistoryTable columns={customColumns} />;
}
