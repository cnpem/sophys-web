import type { HistoryItemProps } from "@sophys-web/widgets/history-item-utils";
import { FindSampleView } from "./setup2-find-sample/find-sample-view";

export const historyItemDataViewMap: Record<
  string,
  React.ComponentType<HistoryItemProps>
> = {
  setup2_find_sample_horizontal_scan: (props) => <FindSampleView {...props} />,
  setup2_find_sample_vertical_scan: (props) => <FindSampleView {...props} />,
};
