"use client";

import { createContext, useContext, useState } from "react";
import { services } from "./data";

type Ctx = { service: string; setService: (s: string) => void };
const ServiceContext = createContext<Ctx | null>(null);

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [service, setService] = useState(services[0].title);
  return <ServiceContext.Provider value={{ service, setService }}>{children}</ServiceContext.Provider>;
}

export function useService() {
  const ctx = useContext(ServiceContext);
  if (!ctx) throw new Error("useService must be used inside <ServiceProvider>");
  return ctx;
}
