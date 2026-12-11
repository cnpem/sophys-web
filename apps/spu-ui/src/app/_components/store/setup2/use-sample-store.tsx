import { useCallback, useMemo } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { useStore } from "@sophys-web/api-client/hooks";
import { usePvData } from "@sophys-web/pvws-store";
import { sampleTagSchema } from "../../plans/schemas/common";
import {
  cardCapillaryColumns,
  cardColumns,
  cardIndexOptions,
  cardRows,
  cardSlotRadius,
  cardTypesCapillary,
  cardTypesGrid,
  sampleTypeOptions,
} from "./constants";

const STORE_INSTANCE_NAME = "sampleStoreSetup2";

const validCardIndex = z.enum(cardIndexOptions, {
  message: "Invalid card index",
});
const validCardType = z.enum([cardTypesGrid, cardTypesCapillary], {
  message: "Invalid card type",
});
const validGridRow = z.enum(cardRows, {
  message: "Invalid grid row",
});
const validGridColumn = z.enum(cardColumns, {
  message: "Invalid grid column",
});
const validCapillaryColumn = z.enum(cardCapillaryColumns, {
  message: "Invalid capillary column",
});

export const sampleIdRegex = /^card(\d)-([A-Z]\d?)-(standard|capillary)$/;

const sampleIdSchema = z.object({
  card: validCardIndex,
  position: z.string().regex(/^[A-Z]\d?$/),
  type: validCardType,
});

const sampleIdStringToObject = z.string().transform((id, ctx) => {
  const match = sampleIdRegex.exec(id);
  if (!match) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Invalid ID format: ${id}`,
    });
    return z.NEVER;
  }
  const [_, card, position, type] = match;

  const parsed = sampleIdSchema.safeParse({ card, position, type });
  if (!parsed.success) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Invalid ID components: ${JSON.stringify(parsed.error.issues)}`,
    });
    return z.NEVER;
  }

  return parsed.data;
});

const samplePositionGridSchema = z.object({
  column: validGridColumn,
  row: validGridRow,
});

const samplePositionCapillarySchema = z.object({
  column: validCapillaryColumn,
});

export const sampleIdDecoder = z.string().transform((id, ctx) => {
  const parsed = sampleIdStringToObject.safeParse(id);
  if (!parsed.success) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Invalid sample ID: ${id}`,
    });
    return z.NEVER;
  }
  const { card, position, type } = parsed.data;
  if (type === cardTypesGrid) {
    const [column, row] = position.split("");
    const positionResult = samplePositionGridSchema.safeParse({ column, row });
    if (!positionResult.success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Invalid grid position in sample ID: ${id}`,
      });
      return z.NEVER;
    }
    return { card, position: positionResult.data, type };
  } else {
    const positionResult = samplePositionCapillarySchema.safeParse({
      column: position,
    });
    if (!positionResult.success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Invalid capillary position in sample ID: ${id}`,
      });
      return z.NEVER;
    }
    return { card, position: positionResult.data, type };
  }
});

export const sampleIdEncoder = z
  .object({
    card: validCardIndex,
    position: z.union([
      samplePositionGridSchema,
      samplePositionCapillarySchema,
    ]),
    type: validCardType,
  })
  .transform(({ card, position, type }) => {
    if (type === cardTypesGrid) {
      const { column, row } = position as z.infer<
        typeof samplePositionGridSchema
      >;
      return `card${card}-${column}${row}-${type}`;
    } else {
      const { column } = position as z.infer<
        typeof samplePositionCapillarySchema
      >;
      return `card${card}-${column}-${type}`;
    }
  });

/**
 * The main schema for a sample object, which includes the sample's ID (which encodes its position and type), a sample tag, its position in 2D space, etc.
 */
export const sampleSchema = z.object({
  id: z.string(),
  sampleTag: sampleTagSchema,
  sampleType: z.enum(sampleTypeOptions),
  position: z
    .object({
      x: z.coerce.number(),
      y: z.coerce.number(),
    })
    .optional(),
  notes: z.string().optional(),
});

/**
 * Instantiates a sample store for sampleSchema data.
 * @returns A hook that provides access to the sample store, with the data validated against the sampleSchema.
 */
export const useSampleStore = () =>
  useStore({
    schema: sampleSchema,
    storeInstanceName: STORE_INSTANCE_NAME,
  });

// Type helpers

export type Sample = z.infer<typeof sampleSchema>;
export type SampleStore = ReturnType<typeof useSampleStore>["storeData"];

// Helper functions for generating sample IDs based on their position and type

export function isValidCardCoordinatesGridSlot({
  x,
  y,
}: {
  x: number;
  y: number;
}) {
  return Math.sqrt(x ** 2 + y ** 2) <= cardSlotRadius;
}

export const sampleSchemaValidPosition = sampleSchema.refine(
  (data) =>
    data.position &&
    isValidCardCoordinatesGridSlot({ x: data.position.x, y: data.position.y }),
  {
    message: `Sample position must be within a circle of radius ${cardSlotRadius}.`,
    path: ["position", "x"],
  },
);

/**
 * Determines the status of a card based on its name value.
 * @param cardName
 * @returns
 */
function getCardNameStatus(
  cardName: string | null | undefined,
): "CardNotFound" | "NameNotFound" | "Identified" {
  if (!cardName) {
    return "CardNotFound";
  }
  if (cardName === "Not Identified by Robot") {
    return "CardNotFound";
  }
  if (cardName === "Not Identified by Cam") {
    return "NameNotFound";
  }
  return "Identified";
}

type SampleRecord = Record<
  string,
  {
    decodedId: z.infer<typeof sampleIdDecoder>;
    data: Sample;
  }
>;

interface UseSampleStoreCard {
  cardName: string | undefined;
  cardStatus: "CardNotFound" | "NameNotFound" | "Identified";
  samples: SampleRecord;
  cardType: z.infer<typeof validCardType> | undefined;
  mismatchedSampleIds: string[];
  deleteCardSamples: () => void;
  isPending: boolean;
  isStoreMismatch: boolean;
}

function parseCardTypeFromCardName(
  cardName: string | undefined,
): z.infer<typeof validCardType> | undefined {
  if (!cardName) return undefined;
  const [typeCode, _unusedNumber] = cardName.split("_");
  if (typeCode === "STD") return "standard";
  if (typeCode === "CAP") return "capillary";
  // Default return for unreconized typeCode
  return undefined;
}

export const useSampleStoreCard = (
  cardIndex: (typeof cardIndexOptions)[number],
): UseSampleStoreCard => {
  const pvName = `SPU:B:YASKAWA01:Card${cardIndex}_RBV`;
  const pvData = usePvData(pvName);

  const cardName = pvData?.text ?? undefined;
  const status = getCardNameStatus(cardName);
  const cardTypeDetected = parseCardTypeFromCardName(cardName);

  const { storeData, deleteMultipleSamples, isPending } = useSampleStore();

  // Memoized computation of samples and mismatched IDs
  // 1. Parse the sample IDs in the store
  // 2. Filter out samples that do not belong to the current card
  // 3. Check if the sample type matches the card type and collect mismatched IDs for deletion
  // 4. Return the valid samples and the list of mismatched IDs
  const { samples, mismatchedIds, cardTypeFromStore } = useMemo<{
    samples: SampleRecord;
    mismatchedIds: string[];
    cardTypeFromStore: z.infer<typeof validCardType> | undefined;
  }>(() => {
    const samples: SampleRecord = {};
    const mismatchedIds: string[] = [];
    const cardTypesFromStore = new Set<z.infer<typeof validCardType>>();

    for (const [id, sample] of Object.entries(storeData ?? {})) {
      const parsed = sampleIdDecoder.safeParse(id);

      if (!parsed.success) {
        toast.error("Unrecognized sample ID.", {
          description: `Sample ID ${id} not compatible with the current card. Please check cards or delete the sample record.`,
        });
        mismatchedIds.push(id);
        continue;
      }

      // The store may contain samples for other cards.
      if (parsed.data.card !== cardIndex) continue;

      if (status === "CardNotFound" || status === "NameNotFound") {
        toast.error(`Unrecognized card for index ${cardIndex}: ${status}.`, {
          description: `Record for sample ID ${id} not compatible with the current card. Please check cards or delete the sample record.`,
        });
        mismatchedIds.push(id);
        continue;
      }

      // Check if the sample type matches the card type
      const cardTypeFromSample = parsed.data.type;
      cardTypesFromStore.add(cardTypeFromSample);
      if (!cardTypeDetected || cardTypeFromSample !== cardTypeDetected) {
        toast.error("Invalid sample ID.", {
          description: `Sample ID ${id} has type ${parsed.data.type}, which does not match the card type ${cardTypeDetected}. Sample will be removed from store.`,
        });
        mismatchedIds.push(id);
        continue;
      }

      samples[id] = { decodedId: parsed.data, data: sample };
    }

    //check if there are multiple card types in the store for this card index
    if (cardTypesFromStore.size > 1) {
      toast.error(
        "Multiple card types detected in store for this card index.",
        {
          description: `Card ${cardIndex} has multiple types in the store: ${Array.from(
            cardTypesFromStore,
          ).join(", ")}. Please check the cards or delete the sample records.`,
        },
      );
    }

    const cardTypeFromStore =
      cardTypesFromStore.size === 1
        ? Array.from(cardTypesFromStore)[0]
        : undefined;

    return { samples, mismatchedIds, cardTypeFromStore };
  }, [storeData, cardIndex, cardTypeDetected, status]);

  if (status === "Identified" && !cardTypeDetected) {
    toast.error("Unrecognized card type", {
      description: `Card ${cardIndex} has an unrecognized type in its name: ${cardName}, please check the card and the store.`,
    });
  }

  const deleteCardSamples = useCallback(() => {
    const idsToDelete = Object.keys(samples);
    if (mismatchedIds.length > 0) {
      idsToDelete.push(...mismatchedIds);
    }
    if (idsToDelete.length === 0) {
      toast.error("No samples to delete for this card.");
      return;
    }
    toast.info(
      `Deleting ${idsToDelete.length} samples for card ${cardIndex}.`,
      {
        description: `Deleting samples: ${idsToDelete.join(", ")}`,
      },
    );

    void deleteMultipleSamples(idsToDelete).catch((cause: unknown) => {
      console.error(`Failed to delete samples for card ${cardIndex}:`, cause);
      toast.error(`Failed to remove samples for card ${cardIndex}.`);
    });
  }, [deleteMultipleSamples, samples, mismatchedIds, cardIndex]);

  // Use the card type from the store if there are samples in the store, otherwise use the detected card type from the card name.
  // This ensures the user can still see the samples before deciding to delete the samples or check (detect) the cards
  const cardType = cardTypeFromStore ?? cardTypeDetected;

  return {
    samples,
    cardType: cardType,
    cardName: status === "Identified" ? cardName : undefined,
    cardStatus: status,
    mismatchedSampleIds: mismatchedIds,
    deleteCardSamples,
    isPending,
    isStoreMismatch: mismatchedIds.length > 0,
  };
};
