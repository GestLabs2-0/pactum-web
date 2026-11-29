import { useContext } from "react";

import { WalletContext } from "@/context/WalletContext";

export function useWalletContext() {
  return useContext(WalletContext);
}
