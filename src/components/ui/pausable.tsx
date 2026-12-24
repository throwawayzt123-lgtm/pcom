"use client";

import { useState, type ReactNode } from "react";
import { MOTION_CONTROL } from "@/config/site";
import { Button, Icon } from "./button";

/** Wraps marquees with a visible pause button, since touch screens have no hover to pause on. */
export function Pausable({ children, className }: { children: ReactNode; className?: string }) {
  const [paused, setPaused] = useState(false);
  return (
    <div data-paused={paused || undefined} className="group/pause motion-reduce:hidden">
      <div className={className}>{children}</div>
      <div className="mt-8 flex justify-center">
        <Button variant="outline" onClick={() => setPaused((p) => !p)}>
          <Icon name={paused ? "ri-play-line" : "ri-pause-line"} />
          {paused ? MOTION_CONTROL.play : MOTION_CONTROL.pause}
        </Button>
      </div>
    </div>
  );
}
