import * as React from "react";
import { cn } from "./utils/cn";

export type AvatarGroupProps = {
  children: React.ReactNode;
  className?: string;
  max?: number; // Optional: max avatars to show
};

export function AvatarGroup({ children, className, max = 5 }: AvatarGroupProps) {
  // Flatten children and optionally limit
  const avatars = React.Children.toArray(children);
  const displayAvatars = typeof max === "number" ? avatars.slice(0, max) : avatars;
  const extraCount = typeof max === "number" && avatars.length > max ? avatars.length - max : 0;

  return (
    <div className={cn("flex items-center", className)}>
      {displayAvatars.map((child, i) => (
        <div
          key={i}
          className={cn(
            "-ml-1 first:ml-0 relative z-0",
            // Make each avatar appear above the previous
            `z-${i + 10}`
          )}
        >
          {child}
        </div>
      ))}
      {extraCount > 0 && (
        <span className="ml-2 text-xs text-neutral-500">+{extraCount}</span>
      )}
    </div>
  );
}
