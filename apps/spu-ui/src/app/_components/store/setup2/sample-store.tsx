import React, { useMemo } from "react";
import { Trash2Icon } from "lucide-react";
import { cn } from "@sophys-web/ui";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@sophys-web/ui/accordion";
import { Button } from "@sophys-web/ui/button";
import { Spinner } from "@sophys-web/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@sophys-web/ui/tooltip";
import { InfoTooltip } from "@sophys-web/widgets/form-components/info-tooltip";
import type { cardModes } from "./constants";
import { PickCardButtonForm } from "../../plans/setup2-pick-card-by-index-form";
import {
  cardCapillaryColumns,
  cardColumns,
  cardIndexOptions,
  cardRows,
} from "./constants";
import { DeleteSamplesDialog } from "./delete-samples";
import { OnDemandActions } from "./on-demand-actions-dropdown";
import { SampleCardState } from "./sample-card-state";
import { SampleItem, sampleTypeVariants } from "./sample-item";
import {
  sampleIdEncoder,
  useSampleStore,
  useSampleStoreCard,
} from "./use-sample-store";

export function SampleStoreSetup2({ className }: { className?: string }) {
  const { error, parseError, isLoading, isPending } = useSampleStore();

  const isError = !!error || !!parseError;
  const isDisabled = isLoading || isPending || isError;

  return (
    <div className={cn("flex min-w-64 flex-col gap-4", className)}>
      <SampleCardState />
      <OnDemandActions />
      <Accordion
        type="single"
        collapsible
        className={cn({ "w-full opacity-50": isDisabled })}
      >
        {cardIndexOptions.map((cardIndex) => (
          <SampleCardAccordionItem key={cardIndex} value={cardIndex} />
        ))}
      </Accordion>
      <div className="mt-2 flex items-center justify-end">
        <DeleteSamplesDialog />
      </div>
      {isError && (
        <div className="text-destructive mt-4 rounded-md bg-red-100 p-3 text-sm">
          {error && "Error loading samples: " + error.message}
          {parseError && "Error parsing samples: " + parseError.message}
        </div>
      )}
    </div>
  );
}

const reverseSortedColumns = [...cardColumns].sort((a, b) =>
  b.localeCompare(a),
);

function generateSampleIds(
  cardIndex: (typeof cardIndexOptions)[number],
  type: "standard",
): string[][];
function generateSampleIds(
  cardIndex: (typeof cardIndexOptions)[number],
  type: "capillary",
): string[];
function generateSampleIds(
  cardIndex: (typeof cardIndexOptions)[number],
  type: SampleCardType,
): string[][] | string[] {
  if (type === "capillary") {
    return cardCapillaryColumns.map((column) =>
      sampleIdEncoder.parse({
        card: cardIndex,
        type: "capillary",
        position: { column },
      }),
    );
  }

  return cardRows.map((row) =>
    reverseSortedColumns.map((column) =>
      sampleIdEncoder.parse({
        card: cardIndex,
        type: "standard",
        position: { row, column },
      }),
    ),
  );
}

function SampleCardGrid({
  cardIndex,
}: {
  cardIndex: (typeof cardIndexOptions)[number];
}) {
  const sampleIds = useMemo(
    () => generateSampleIds(cardIndex, "standard"),
    [cardIndex],
  );

  return (
    <div
      className={cn(
        "grid grid-flow-row justify-items-center gap-1",
        `grid-cols-5`,
        `grid-rows-7`,
      )}
    >
      {/* first row with column headers*/}
      <div className="flex items-center justify-center text-sm font-normal md:text-base" />
      {reverseSortedColumns.map((col) => (
        <div
          className="flex items-center justify-center text-sm font-normal md:text-base"
          key={`header-${col}`}
        >
          {col}
        </div>
      ))}
      {sampleIds.map((rowSampleIds, rowIndex) => {
        const row = cardRows[rowIndex];
        return (
          <React.Fragment key={`row-${row}`}>
            {/* first column for row header */}
            <div
              className="flex items-center justify-center text-sm font-normal md:text-base"
              key={`header-${row}`}
            >
              {row}
            </div>
            {/* rest of the row with sample items */}
            {rowSampleIds.map((sampleId) => {
              // row 6 column D should not be displayed
              if (row === "6" && sampleId.split("-").includes("D6")) {
                return <div key={sampleId} />;
              }
              return (
                <SampleItem
                  key={sampleId}
                  sampleId={sampleId}
                  cardType="standard"
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function SampleCardCapillary({
  cardIndex,
}: {
  cardIndex: (typeof cardIndexOptions)[number];
}) {
  const sampleIds = useMemo(
    () => generateSampleIds(cardIndex, "capillary"),
    [cardIndex],
  );

  return (
    <div className="mx-1 grid w-80 grid-flow-row grid-cols-11 justify-items-center gap-1">
      {sampleIds.map((sampleId) => (
        <div
          key={`column-${sampleId}`}
          className="flex w-fit flex-col items-center gap-1"
        >
          <SampleItem key={sampleId} sampleId={sampleId} cardType="capillary" />
          <span className="justify-center text-center text-sm">
            {sampleId.split("-")[1]} {/* Display the column letter */}
          </span>
        </div>
      ))}
    </div>
  );
}

interface SampleCardAccordionItemProps
  extends React.ComponentProps<typeof AccordionItem> {
  value: (typeof cardIndexOptions)[number];
}

/**
 * Defines tow types of sample cards: "grid" and "capillary".
 * The "grid" type corresponds to the standard card layout with samples arranged in a grid of rows 1-6 and columns D-A.
 * The "capillary" type corresponds to a different layout that supports 11 samples in vertical capillaries side by side and the samples
 * do not have row and column positions.
 */
type SampleCardType = (typeof cardModes)[number];

function SampleCardItems({
  cardIndex,
  type,
}: {
  cardIndex: (typeof cardIndexOptions)[number];
  type: SampleCardType;
}) {
  if (type === "capillary") {
    return <SampleCardCapillary cardIndex={cardIndex} />;
  }
  // default to "standard" grid layout if type is not "capillary"
  return <SampleCardGrid cardIndex={cardIndex} />;
}

function SampleTypeLegend() {
  return (
    <div className="mt-2 flex flex-row items-center justify-end gap-2 text-xs">
      <span
        className={cn(
          "flex items-center justify-center rounded-full border",
          sampleTypeVariants({
            sampleType: "sample",
            registerState: "registered",
          }),
          "size-5 text-xs",
        )}
      >
        s
      </span>
      <span>sample</span>
      <span
        className={cn(
          "flex items-center justify-center rounded-full border",
          sampleTypeVariants({
            sampleType: "buffer",
            registerState: "registered",
          }),
          "size-5 text-xs",
        )}
      >
        b
      </span>
      <span>buffer</span>
    </div>
  );
}

function SampleCardAccordionItem({ ...props }: SampleCardAccordionItemProps) {
  const cardIndex = props.value;

  const {
    cardType,
    cardName,
    cardStatus,
    deleteCardSamples,
    isPending,
    mismatchedSampleIds,
    isStoreMismatch,
  } = useSampleStoreCard(cardIndex);

  return (
    <AccordionItem className="border-b" {...props}>
      <AccordionTrigger
        className={cn(
          "space-x-2 truncate",
          cardStatus === "CardNotFound" && "text-muted-foreground",
          isStoreMismatch && "text-destructive",
        )}
      >
        {`Card ${cardIndex}: `}
        <span>
          {cardStatus === "Identified" && cardName}
          {cardStatus === "CardNotFound" && "Not found"}
          {cardStatus === "NameNotFound" && "Not identified"}
        </span>
        {isStoreMismatch && (
          <InfoTooltip variant="destructive">
            <div className="mb-2 flex flex-col gap-1">
              <p className="font-semibold">
                {`Store mismatch for card ${cardIndex} type ${cardType ?? "unknown"}:`}
              </p>
              <p className="whitespace-pre-line">
                {`The following sample IDs are not compatible with the current card type:`}
              </p>
              <ul className="list-disc pl-4">
                {mismatchedSampleIds.map((id) => (
                  <li key={id}>{id}</li>
                ))}
              </ul>
              <p className="whitespace-pre-line">
                {`Please check the cards or delete the sample records.`}
              </p>
            </div>
          </InfoTooltip>
        )}
      </AccordionTrigger>
      <AccordionContent className="my-2 flex w-full flex-col space-y-2">
        <div className="flex flex-row items-center justify-between gap-1">
          <PickCardButtonForm
            key={`pick-card-${cardIndex}-${cardType}`} // force re-render when cardType changes
            cardMode={cardType}
            index={cardIndex}
            variant={"ghost"}
            disabled={cardStatus === "CardNotFound"}
          />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className="text-destructive justify-end align-middle"
                onClick={deleteCardSamples}
                disabled={isPending}
              >
                {!isPending && <Trash2Icon />}
                {isPending && <Spinner />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Delete Card Samples</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <SampleCardItems cardIndex={cardIndex} type={cardType ?? "capillary"} />
        <SampleTypeLegend />
      </AccordionContent>
    </AccordionItem>
  );
}
