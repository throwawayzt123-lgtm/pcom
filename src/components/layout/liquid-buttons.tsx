"use client";

import { useEffect } from "react";
import { startLiquidButtons } from "@/lib/liquid";

/** Turns on the liquid effect for every `data-liquid` button on the page. */
export function LiquidButtons() {
  useEffect(() => startLiquidButtons(), []);
  return null;
}
