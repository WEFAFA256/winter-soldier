import React from "react";
import { workerApi } from "@/lib/r2-media";
import MobileMassageClient, { normaliseMobileCard } from "./MobileMassageClient";

export const revalidate = 30;

async function getInitialMobileServices() {
  try {
    const res = await workerApi<{ ok?: boolean; content?: any }>(
      "/api/content",
      {},
      { admin: false }
    );
    const raw = res.response.ok ? res.data?.content?.mobileMassage : null;
    if (Array.isArray(raw)) {
      return raw
        .map(normaliseMobileCard)
        .filter((c): c is NonNullable<typeof c> => Boolean(c));
    }
  } catch {
    // Client fallback will handle offline mode
  }
  return undefined;
}

export default async function MobileMassagePage() {
  const initialServices = await getInitialMobileServices();
  return <MobileMassageClient initialServices={initialServices} />;
}
