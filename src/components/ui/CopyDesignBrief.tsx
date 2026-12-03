"use client";

import { useState } from "react";
import ViceIcon from "./ViceIcon";

export default function CopyDesignBrief({ brief, label, copiedLabel, failedLabel, className = "" }: { brief: string; label: string; copiedLabel: string; failedLabel: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setState("copied");
    } catch {
      setState("failed");
    }
  }
  return <button className={className} type="button" onClick={copy}><ViceIcon name={state === "copied" ? "check" : "copy"} size={18} /><span aria-live="polite">{state === "copied" ? copiedLabel : state === "failed" ? failedLabel : label}</span></button>;
}
