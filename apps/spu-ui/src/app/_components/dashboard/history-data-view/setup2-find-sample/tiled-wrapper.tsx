import { api } from "@sophys-web/api-client/react";
import { SampleStoreWrapper } from "./sample-store-wrapper";

export function MetaDataWrapper({ runUid }: { runUid: string }) {
  const { data: metadata, isPending } = api.tiled.getMetadata.useQuery({
    path: `/${runUid}`,
  });

  const start = metadata?.data?.attributes.metadata?.start as
    | Record<string, unknown>
    | undefined;
  const detectors = start?.detectors as string[] | undefined;
  const detectorName = detectors?.[0] ?? undefined;

  const motors = start?.motors as string[] | undefined;
  const motorName = motors?.[0] ?? undefined;

  if (isPending) {
    return <div>Loading metadata...</div>;
  }

  if (!metadata) {
    return <div>Error loading metadata.</div>;
  }

  if (detectorName && motorName) {
    return (
      <TableDataWrapper
        path={`/${runUid}/primary/internal`}
        columns={["yaskawa_move_capillary_x", "pico02_ch2_value"]}
        yDataKey={detectorName}
        xDataKey={motorName}
      />
    );
  }

  return (
    <div>
      <p>Tiled test</p>
      <p>Metadata: {JSON.stringify(metadata)}</p>
    </div>
  );
}

function TableDataWrapper({
  path,
  columns,
  xDataKey,
  yDataKey,
}: {
  path: string;
  columns: string[];
  xDataKey: string;
  yDataKey: string;
}) {
  const { data: tableData, isPending } = api.tiled.getTable.useQuery({
    path,
    columns,
  });

  const xData = tableData?.[xDataKey];
  const yData = tableData?.[yDataKey];

  if (isPending) {
    return <div>Loading table data...</div>;
  }

  if (!xData || !yData) {
    return (
      <div>
        Error parsing data. Please check the column names and ensure they exist
        in the table data.
        <p>Table Data: {JSON.stringify(tableData)}</p>
      </div>
    );
  }

  const chartData = yData.map((yValue, index) => ({
    [xDataKey]: xData[index],
    [yDataKey]: yValue,
  }));

  return (
    <SampleStoreWrapper
      xDataKey={xDataKey}
      yDataKey={yDataKey}
      chartData={chartData}
    />
  );
}
