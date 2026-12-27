import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <Tag className="mt-5 text-4xl text-foreground sm:text-5xl lg:text-6xl">{title}</Tag>
      <div className={cn("hairline mt-6 w-24", align === "center" && "mx-auto")} />
      {description && (
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
