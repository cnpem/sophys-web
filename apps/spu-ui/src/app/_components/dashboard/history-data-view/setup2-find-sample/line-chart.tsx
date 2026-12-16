"use client";

import type { MouseHandlerDataParam } from "recharts";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import type { ChartConfig } from "@sophys-web/ui/chart";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@sophys-web/ui/chart";

export const description = "Line Scan View";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

type ChartData = Record<string, string | number | boolean | undefined>;

interface LineChartDataProps {
  xDataKey: string;
  yDataKey: string;
  chartData: ChartData[];
  onClick?: (state: MouseHandlerDataParam) => void;
}

export function LineChartWithClick(props: LineChartDataProps) {
  const xDataValue = props.chartData[0]?.[props.xDataKey];
  const yDataValue = props.chartData[0]?.[props.yDataKey];
  if (xDataValue === undefined || yDataValue === undefined) {
    return <div>No data available for the specified keys.</div>;
  }

  return (
    <ChartContainer
      config={chartConfig}
      style={{ width: "100%", height: "100%" }}
    >
      <LineChart
        accessibilityLayer
        data={props.chartData}
        margin={{
          left: 12,
          right: 12,
        }}
        onClick={props.onClick}
        responsive
      >
        <CartesianGrid vertical={false} />
        <YAxis axisLine={false} tickLine={false} tickMargin={8} />
        <XAxis
          dataKey={props.xDataKey}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value: number) => value.toFixed(2)}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey={props.yDataKey}
          type="linear"
          stroke="var(--color-desktop)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
}
