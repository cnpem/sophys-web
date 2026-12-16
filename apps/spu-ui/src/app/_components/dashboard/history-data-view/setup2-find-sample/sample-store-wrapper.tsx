"use client";

import type { MouseHandlerDataParam } from "recharts";
import { useCallback, useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@sophys-web/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@sophys-web/ui/card";
import { Field, FieldLabel } from "@sophys-web/ui/field";
import { Input } from "@sophys-web/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sophys-web/ui/select";
import { useSampleStore } from "../../../store/setup2/use-sample-store";
import { LineChartWithClick } from "./line-chart";

interface LineScanViewProps {
  sampleTag?: string;
  xDataKey: string;
  yDataKey: string;
  chartData: Record<string, number | boolean | string | undefined>[];
}

export function SampleStoreWrapper(props: LineScanViewProps) {
  const { setSample, storeData } = useSampleStore();
  const [selectedSampleId, setSelectedSampleId] = useState<string | undefined>(
    undefined,
  );
  const [alignmentPosition, setAlignmentPosition] = useState<
    number | undefined
  >(undefined);

  const handleClick = useCallback((state: MouseHandlerDataParam) => {
    if (state.activeLabel !== undefined) {
      const xDomainValue = state.activeLabel;
      toast.success(`Click! x: ${xDomainValue} `);
      // trigger another dialog for submitting to store as alignment position in x?
      if (typeof xDomainValue === "number") {
        setAlignmentPosition(xDomainValue);
      }
    }
  }, []);

  // saves the alignment position to the first sample in the storeData array
  const handleSave = useCallback(async () => {
    toast.info(`Saving alignment position ${alignmentPosition} to sample...`);
    if (!storeData) {
      toast.error("No sample data available to save alignment position.");
      return;
    }
    if (!selectedSampleId) {
      toast.error("No sample ID selected.");
      return;
    }
    const selectedSample = storeData[selectedSampleId];
    if (!selectedSample) {
      toast.error("No sample data available to save alignment position.");
      return;
    }
    if (alignmentPosition === undefined) {
      toast.error("No alignment position set.");
      return;
    }
    const updatedSample = {
      ...selectedSample,
      position: {
        x: alignmentPosition,
        y: selectedSample.position?.y ?? 0,
      },
    };
    await setSample(updatedSample.id, updatedSample);
    toast.success(
      `Alignment position ${alignmentPosition} saved to sample ${updatedSample.id}.`,
    );
  }, [alignmentPosition, setSample, storeData, selectedSampleId]);

  useEffect(() => {
    if (storeData && props.sampleTag) {
      const sample = Object.values(storeData).find(
        (s) => s.sampleTag === props.sampleTag,
      );
      if (sample) {
        setSelectedSampleId(sample.id);
      }
    }
  }, [storeData, props.sampleTag]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Line Chart - Linear</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex">
        <LineChartWithClick
          chartData={props.chartData}
          xDataKey={props.xDataKey}
          yDataKey={props.yDataKey}
          onClick={handleClick}
        />
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Save alignment position <TrendingUp className="h-4 w-4" />
        </div>
        <div className="align-center flex flex-row items-end gap-2">
          <Field>
            <FieldLabel htmlFor="name">Position</FieldLabel>
            <Input
              id="alignment-position"
              autoComplete="off"
              placeholder="0"
              value={alignmentPosition}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="name">Sample ID</FieldLabel>
            <Select
              value={selectedSampleId}
              onValueChange={(value) => setSelectedSampleId(value)}
              disabled={!storeData || Object.keys(storeData).length === 0}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Sample ID" />
              </SelectTrigger>
              <SelectContent>
                {storeData &&
                  Object.keys(storeData).map((sampleId) => (
                    <SelectItem key={sampleId} value={sampleId}>
                      {sampleId}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </Field>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
