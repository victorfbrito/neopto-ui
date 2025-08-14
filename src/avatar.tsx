import * as React from "react";
import { cn } from "./utils/cn";
import { Typo } from "./typo";

export type AvatarProps = {
  name: string;
  image?: any;
  size?: "sm" | "md";
  color?: string; // Tailwind or hex color
  className?: string;
};

const sizeStyles = {
  sm: "w-[28px] h-[28px] text-xs",
  md: "w-[60px] h-[60px] text-2xl",
};

function getInitials(name: string) {
  if (!name) return "...";
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0][0]?.toUpperCase() || "";
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export function Avatar({
  name,
  image,
  size = "sm",
  className,
}: AvatarProps) {
  const initials = getInitials(name);

  return (
    <div
      className={cn(
        "box-border flex flex-col justify-center items-center p-0 border border-[#E1E1E1] rounded-full overflow-hidden neutral-100",
        sizeStyles[size],
        className
      )}
      style={size === "md" && image ? { filter: "drop-shadow(0px 0px 2px rgba(255,255,255,0.06))" } : undefined}
    >
      {image ? (
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <Typo
            variant={size === "sm" ? "label-md" : "headline-md"}
            className={cn(
                'font-normal --neutral-300 select-none'
            )}
        >
            {initials}
        </Typo>
      )}
    </div>
  );
}
