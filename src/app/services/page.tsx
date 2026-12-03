import React from "react";
import { workerApi } from "@/lib/r2-media";
import { splitServiceCatalog } from "@/lib/service-order";
import ServicesClient from "./ServicesClient";

export const revalidate = 30;

async function getInitialServices() {
  try {
    const res = await workerApi<{ ok?: boolean; content?: any }>(
      "/api/content",
      {},
      { admin: false }
    );
    if (res.response.ok && res.data?.content) {
      const { services } = splitServiceCatalog(res.data.content);
      return services;
    }
  } catch {
    // Client fallback will handle offline mode
  }
  return undefined;
}

export default async function ServicesPage() {
  const initialServices = await getInitialServices();
  return <ServicesClient initialServices={initialServices} />;
}
