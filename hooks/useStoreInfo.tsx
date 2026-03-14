"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

interface StoreInfo {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeEmail: string;
  storeDescription: string;
}

const defaults: StoreInfo = {
  storeName: "Pusat Sembako Situbondo",
  storeAddress: "",
  storePhone: "",
  storeEmail: "",
  storeDescription: "",
};

const StoreContext = createContext<StoreInfo>(defaults);

export function useStoreInfo() {
  return useContext(StoreContext);
}

export function StoreInfoProvider({ children }: { children: ReactNode }) {
  const [info, setInfo] = useState<StoreInfo>(defaults);

  useEffect(() => {
    fetch("/api/store-info")
      .then((r) => r.json())
      .then((data) => setInfo({ ...defaults, ...data }))
      .catch(() => {});
  }, []);

  return <StoreContext value={info}>{children}</StoreContext>;
}
