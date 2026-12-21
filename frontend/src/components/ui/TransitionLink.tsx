"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "@/components/providers/PageTransition";

type Props = ComponentProps<typeof Link> & { href: string };

/** next/link that plays the curtain transition before navigating. */
export function TransitionLink({ href, onNavigate, ...props }: Props) {
  const transition = usePageTransition();

  return (
    <Link
      href={href}
      onNavigate={(e) => {
        onNavigate?.(e);
        if (!transition) return;
        e.preventDefault();
        transition.navigate(href);
      }}
      {...props}
    />
  );
}
