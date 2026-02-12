import * as React from "react";
import { cn } from "@/lib/utils";

export function Button({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn("rounded-md bg-zinc-900 text-white px-3 py-2 text-sm hover:bg-zinc-700 disabled:opacity-50", className)}
      {...props}
    />
  );
}
