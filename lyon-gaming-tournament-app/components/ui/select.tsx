"use client";
import * as React from "react";
type Props = {
  value?: string;
  onValueChange?: (v: string) => void;
  children?: React.ReactNode;
};
export function Select({ value, onValueChange, children }: Props) {
  return <div data-select value={value} onChange={()=>{}}>{children}</div>;
}
export function SelectTrigger({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={"rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 "+(className||"")}>{children}</div>;
}
export function SelectValue({ placeholder }: { placeholder?: string }) {
  return <span>{placeholder}</span>;
}
export function SelectContent({ className, children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={"mt-2 rounded-xl border border-zinc-800 bg-zinc-900 p-2 "+(className||"")}>{children}</div>;
}
export function SelectItem({ value, children }: { value: string; children: React.ReactNode }) {
  return <div data-value={value} className="cursor-pointer rounded-lg px-2 py-1 hover:bg-zinc-800 text-sm">{children}</div>;
}
