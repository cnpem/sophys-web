import type { HistoryItemProps } from "@sophys-web/widgets/history-item-utils";
import { MetaDataWrapper } from "./tiled-wrapper";

export function FindSampleView(props: HistoryItemProps) {
  const runUid = props.result.runUids?.[0];

  if (!runUid) {
    return <div>No run UID found for this history item.</div>;
  }

  return <MetaDataWrapper runUid={runUid} />;
}
