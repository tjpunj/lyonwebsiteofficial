import * as React from "react";
import { clsx } from "clsx";
export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={clsx("inline-flex rounded-full bg-zinc-800 text-zinc-200 text-xs px-2 py-1", className)} {...props}/>;
}
