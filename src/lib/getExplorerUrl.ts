import type { ClusterNames } from "@/types/network";

export function getExplorerUrl(path: string, cluster: ClusterNames): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (cluster === "mainnet-beta") {
    return `https://explorer.solana.com${normalized}`;
  }
  const clusterParam =
    cluster === "localnet" ? "custom&customUrl=http://127.0.0.1:8899" : cluster;
  return `https://explorer.solana.com${normalized}?cluster=${clusterParam}`;
}
