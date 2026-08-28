"use client";

import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

/** Plain section — scroll-linked opacity/scale was too expensive on mid-range devices. */
const SectionWrapper = ({
  id,
  className,
  children,
  ...props
}: SectionWrapperProps) => {
  return (
    <section id={id} className={cn("relative", className)} {...props}>
      {children}
    </section>
  );
};

export default SectionWrapper;
