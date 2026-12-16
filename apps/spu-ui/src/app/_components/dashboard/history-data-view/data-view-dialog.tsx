import { ChartLineIcon } from "lucide-react";
import type { HistoryItemProps } from "@sophys-web/widgets/history-item-utils";
import { Button } from "@sophys-web/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@sophys-web/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@sophys-web/ui/tooltip";
import { historyItemDataViewMap } from "./data-view-map";

export function DataViewDialog({
  historyItemProps,
}: {
  historyItemProps: HistoryItemProps;
}) {
  const DataViewItem = historyItemDataViewMap[historyItemProps.name];
  const isDataViewAvailable = !!DataViewItem;
  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" disabled={!isDataViewAvailable}>
              <ChartLineIcon className="h-4 w-4" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>
          <p>Data View</p>
        </TooltipContent>
      </Tooltip>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Data View</DialogTitle>
          <DialogDescription>
            Plan name: {historyItemProps.name}
          </DialogDescription>
        </DialogHeader>
        {isDataViewAvailable && <DataViewItem {...historyItemProps} />}
      </DialogContent>
    </Dialog>
  );
}
