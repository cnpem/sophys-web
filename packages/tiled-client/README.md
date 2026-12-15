# @sophys-web/tiled-client

This package provides a client for the Tiled API, which is used to interact with the Tiled server.

## Usage

```ts
import { createTiledClient } from "@sophys-web/tiled-client";

const client = createTiledClient({
  baseUrl: "https://your-tiled-server",
  apiKey: "your-api-key",
});

// get a data table
const data = await client.getTable({ path: input.path });
```
