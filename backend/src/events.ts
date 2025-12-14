import { suiClient } from "./sui";

export async function fetchEvents(packageId: string) {
  return suiClient.queryEvents({
    query: {
      MoveModule: {
        package: packageId,
        module: "events"
      }
    }
  });
}
