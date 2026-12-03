import React from "react";
import { workerApi } from "@/lib/r2-media";
import { isRealServiceTitle, orderServices, splitServiceCatalog } from "@/lib/service-order";
import VipPackagesClient from "./VipPackagesClient";

export const revalidate = 30;

async function getInitialVipPackages() {
  try {
    const res = await workerApi<{ ok?: boolean; content?: any }>(
      "/api/content",
      {},
      { admin: false }
    );
    if (res.response.ok && res.data?.content) {
      const { vipServices } = splitServiceCatalog(res.data.content);
      return orderServices(
        vipServices.filter((s: any) => isRealServiceTitle(s?.title)),
        "vip"
      );
    }
  } catch {
    // Client fallback will handle offline mode
  }
  return undefined;
}

export default async function VipPackagesPage() {
  const initialPackages = await getInitialVipPackages();
  return <VipPackagesClient initialPackages={initialPackages} />;
}
