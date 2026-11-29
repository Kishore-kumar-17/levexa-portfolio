import React from "react";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { PRIMARY_CTA } from "@/data/navigation";
import { GoldArcs } from "@/components/ui/GoldArcs";
import { DotGrid } from "@/components/ui/DotGrid";

export const metadata: Metadata = constructMetadata({
  title: "Page Not Found",
  noIndex: true,
});

export default function NotFound() {
  return (
    <div className="relative overflow-hidden pt-24 sm:pt-28 bg-page text-fg flex-1 flex items-center">
      <GoldArcs />
      <DotGrid className="top-28 right-10" />
      <Container className="relative">
        <section className="py-20 lg:py-28 max-w-3xl">

          {/* Dual-Tone Headline */}
          <h1 className="type-display mb-8">
            This page has <br />
            <span className="hl">moved on.</span>
          </h1>

          <div className="w-12 h-[3px] bg-accent rounded-full mb-8" aria-hidden="true" />

          <p className="text-lg sm:text-xl text-fg-2 leading-relaxed mb-10 max-w-xl">
            The page you&apos;re looking for doesn&apos;t exist or may have been renamed. Let&apos;s
            get you back on track.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
            <Link href="/contact" className="btn-secondary">
              {PRIMARY_CTA}
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
