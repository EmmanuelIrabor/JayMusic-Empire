"use client";

import { useState } from "react";

export function CopyField({ label, value }: Readonly<{ label: string; value: string }>) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="row">
      <p className="label min-w-0 break-all !normal-case">{label}<br /><span className="text-action">{value}</span></p>
      <button type="button" className="btn btn-secondary btn-sm" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}
