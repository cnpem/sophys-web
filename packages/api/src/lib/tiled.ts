import type { TiledClientType } from "@sophys-web/tiled-client";
import { createTiledClient } from "@sophys-web/tiled-client";
import { env } from "../../env";

/**
 * Generic singleton factory for synchronous clients
 * Handles memoization and error handling automatically
 */
const createSyncClientFactory = <T>(factory: () => T | null, name: string) => {
  let client: T | null = null;

  return (): T | null => {
    if (client === null) {
      try {
        client = factory();
      } catch (error) {
        console.error(`Failed to initialize ${name}:`, error);
        client = null; // Reset on error
      }
    }
    return client;
  };
};

const tiledFactory = (): TiledClientType | null => {
  const tiledUrl = env.TILED_URL;
  const tiledApiKey = env.TILED_API_KEY;

  if (!tiledUrl) {
    console.warn("TILED_URL is not defined. Tiled client will not be created.");
    return null;
  }
  if (!tiledApiKey) {
    console.warn(
      "TILED_API_KEY is not defined. Tiled client will not be created.",
    );
    return null;
  }

  const client = createTiledClient({
    baseUrl: tiledUrl,
    apiKey: tiledApiKey,
  });
  return client;
};

export const getTiledClient = createSyncClientFactory(tiledFactory, "Tiled");
