"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { GOATCOUNTER_CODE } from "@/lib/config";

type GC = { count: (o: { path: string }) => void };

// GoatCounter: keine Cookies, keine IP-Speicherung. Seitenwechsel in der App werden von Hand gezählt.
export const OPT_OUT_KEY = "sql-fiae-no-stats";

export function Analytics() {
  const path = usePathname();

  useEffect(() => {
    if (!GOATCOUNTER_CODE || localStorage.getItem(OPT_OUT_KEY) || document.getElementById("gc-script")) return;
    const s = document.createElement("script");
    s.id = "gc-script";
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
    s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
    s.onload = () => (window as unknown as { goatcounter?: GC }).goatcounter?.count({ path: location.pathname });
    document.head.appendChild(s);
  }, []);

  useEffect(() => {
    (window as unknown as { goatcounter?: GC }).goatcounter?.count?.({ path: location.pathname });
  }, [path]);

  return null;
}
